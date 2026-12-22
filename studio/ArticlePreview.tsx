import { PortableText } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { useClient } from 'sanity';
import type { UserViewComponent } from 'sanity/structure';

type Draft = {
  title?: string; summary?: string; lang?: 'zh' | 'en'; cover?: SanityImageSource & { alt?: string };
  body?: PortableTextBlock[]; references?: { title?: string; url?: string }[];
};
const ArticlePreview: UserViewComponent = ({ document }) => {
  const draft = (document.displayed || {}) as Draft;
  const client = useClient({ apiVersion: '2025-02-19' });
  const image = (source: SanityImageSource) => imageUrlBuilder(client).image(source).width(900).url();
  const zh = draft.lang !== 'en';
  const disclaimer = zh ? '本站内容仅供文化交流与健康教育参考，不能替代专业医疗诊断或治疗。有关个人健康的问题，请咨询合格的医疗专业人员。' : 'Content is for cultural and educational purposes only and cannot replace professional medical diagnosis or treatment. Consult a qualified healthcare professional about personal health concerns.';
  return <div style={{ padding: '24px', background: '#f8f5ed', color: '#25382d', minHeight: '100%', overflowWrap: 'anywhere' }}>
    <article style={{ maxWidth: 700, margin: 'auto', lineHeight: 1.8, fontFamily: 'Georgia, Songti SC, serif' }}>
      <p style={{ fontSize: 13, color: '#4f6c56' }}>草稿预览 · 仅作者可见</p>
      <h1 style={{ fontSize: 32, lineHeight: 1.35 }}>{draft.title || '未命名文章'}</h1>
      <p>{draft.summary}</p>
      {draft.cover && 'asset' in draft.cover && draft.cover.asset && <img src={image(draft.cover)} alt={draft.cover.alt || ''} style={{ width: '100%', height: 'auto' }} />}
      <PortableText value={draft.body || []} components={{ types: { image: ({ value }) => value.asset && <figure style={{ margin: '20px 0' }}><img src={image(value)} alt={value.alt || ''} style={{ maxWidth: '100%' }} />{value.caption && <figcaption>{value.caption}</figcaption>}</figure> } }} />
      {!!draft.references?.length && <><h2>{zh ? '参考资料' : 'References'}</h2><ol>{draft.references.map((ref, index) => <li key={index}>{ref.title} {ref.url && <small>{ref.url}</small>}</li>)}</ol></>}
      <aside style={{ padding: 16, background: '#e8e9dd', fontSize: 14 }}>{disclaimer}</aside>
    </article>
  </div>;
};
export default ArticlePreview;
