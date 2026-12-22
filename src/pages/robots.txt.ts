import type { APIRoute } from 'astro';
import { demoMode } from '../lib/content';
export const GET: APIRoute = ({ site }) => new Response(demoMode ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', site)}\n`, { headers: { 'Content-Type': 'text/plain' } });
