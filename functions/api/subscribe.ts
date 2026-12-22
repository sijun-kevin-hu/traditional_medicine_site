interface Environment {
  RESEND_API_KEY?: string;
  RESEND_NEWSLETTER_SEGMENT_ID?: string;
}

interface Context { request: Request; env: Environment }

function reply(request: Request, lang: string, status: number, message: string) {
  if (request.headers.get('Accept')?.includes('application/json')) {
    return Response.json({ ok: status === 200, message }, { status, headers: { 'Cache-Control': 'no-store' } });
  }
  const zh = lang === 'zh';
  return new Response(`<!doctype html><html lang="${zh ? 'zh-Hans' : 'en'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${zh ? '订阅' : 'Subscribe'}</title><body><main><p>${message}</p><a href="/${zh ? 'zh' : 'en'}/#newsletter">${zh ? '返回首页' : 'Return home'}</a></main></body></html>`, {
    status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return new Response('Forbidden', { status: 403 });
  if (Number(request.headers.get('Content-Length')) > 4096) return new Response('Payload too large', { status: 413 });

  let form: FormData;
  try { form = await request.formData(); }
  catch { return reply(request, 'en', 400, 'Invalid subscription request.'); }

  const lang = form.get('lang') === 'zh' ? 'zh' : 'en';
  const success = lang === 'zh' ? '感谢订阅！' : 'Thank you for subscribing!';
  const unavailable = lang === 'zh' ? '邮件订阅暂时不可用，请稍后再试。' : 'Subscriptions are temporarily unavailable. Please try again later.';
  const invalid = lang === 'zh' ? '请填写有效的邮箱并确认订阅意愿。' : 'Enter a valid email address and confirm your consent.';
  const email = String(form.get('email') || '').trim().toLowerCase();
  if (form.get('website')) return reply(request, lang, 200, success);
  if (form.get('consent') !== 'yes' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(request, lang, 400, invalid);
  if (!env.RESEND_API_KEY || !env.RESEND_NEWSLETTER_SEGMENT_ID) return reply(request, lang, 503, unavailable);

  const headers = { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' };
  try {
    // Preserve existing global unsubscribe preferences. Existing contacts are never silently re-enabled.
    const existing = await fetch(`https://api.resend.com/contacts/${encodeURIComponent(email)}`, { headers });
    if (existing.ok) {
      const contact = await existing.json() as { unsubscribed: boolean };
      if (contact.unsubscribed) return reply(request, lang, 200, success);
      const added = await fetch(`https://api.resend.com/contacts/${encodeURIComponent(email)}/segments/${encodeURIComponent(env.RESEND_NEWSLETTER_SEGMENT_ID)}`, { method: 'POST', headers });
      return reply(request, lang, added.ok || added.status === 409 ? 200 : 502, added.ok || added.status === 409 ? success : unavailable);
    }
    if (existing.status !== 404) return reply(request, lang, 502, unavailable);
    const created = await fetch('https://api.resend.com/contacts', {
      method: 'POST', headers,
      body: JSON.stringify({ email, unsubscribed: false, segments: [{ id: env.RESEND_NEWSLETTER_SEGMENT_ID }] }),
    });
    return reply(request, lang, created.ok ? 200 : 502, created.ok ? success : unavailable);
  } catch {
    return reply(request, lang, 502, unavailable);
  }
}
