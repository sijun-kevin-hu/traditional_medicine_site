import type { Category, Language } from './i18n';
import { demoArticles } from './demo';

export interface Image { url: string; alt: string }
export interface TextSpan { _type: 'span'; text: string; marks?: string[] }
export interface TextBlock {
  _type: 'block'; _key?: string; style?: string; listItem?: 'bullet' | 'number';
  children: TextSpan[]; markDefs?: { _key: string; _type: string; href?: string }[];
}
export interface ImageBlock { _type: 'image'; _key?: string; url: string; alt: string; caption?: string }
export type BodyBlock = TextBlock | ImageBlock;
export interface Article {
  _id: string; lang: Language; slug: string; translationKey: string; title: string;
  summary: string; category: Category; publishedAt: string; featured?: boolean;
  cover?: Image; body: BodyBlock[]; references?: { title: string; url?: string }[];
  demo?: boolean;
}
export interface Author {
  name?: Partial<Record<Language, string>>;
  biography?: Partial<Record<Language, string>>;
  portrait?: Image;
}

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || 'production';
const token = import.meta.env.SANITY_READ_TOKEN;
export const demoMode = !projectId;
const imageFields = '"url":asset->url,alt';
const articleQuery = `*[_type == "article" && defined(slug.current) && defined(publishedAt)] | order(publishedAt desc) {
  _id,lang,"slug":slug.current,translationKey,title,summary,category,publishedAt,featured,
  cover{${imageFields}},body[]{..., _type == "image" => {"url":asset->url}},references
}`;

async function query<T>(groq: string): Promise<T> {
  if (!projectId) throw new Error('Sanity project is not configured.');
  const endpoint = new URL(`https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  endpoint.searchParams.set('query', groq);
  endpoint.searchParams.set('perspective', 'published');
  const response = await fetch(endpoint, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!response.ok) throw new Error(`Sanity query failed: ${response.status}`);
  return (await response.json() as { result: T }).result;
}

let articlesPromise: Promise<Article[]> | undefined;
export function getArticles(): Promise<Article[]> {
  articlesPromise ??= demoMode ? Promise.resolve(demoArticles) : query<Article[]>(articleQuery);
  return articlesPromise;
}

let authorPromise: Promise<Author | null> | undefined;
export function getAuthor(): Promise<Author | null> {
  authorPromise ??= demoMode ? Promise.resolve(null) : query<Author | null>(
    `*[_type == "author" && _id == "author"][0]{name,biography,portrait{${imageFields}}}`
  );
  return authorPromise;
}

export const articlePath = (article: Article) => `/${article.lang}/articles/${article.slug}/`;
export const articlesFor = (articles: Article[], lang: Language) => articles.filter(article => article.lang === lang);

export function readingMinutes(article: Article): number {
  const text = article.body.flatMap(block => block._type === 'block'
    ? block.children.map(span => span.text)
    : []).join(' ');
  const hanCharacters = text.match(/\p{Script=Han}/gu)?.length || 0;
  const otherWords = text.replace(/\p{Script=Han}/gu, ' ').match(/[\p{L}\p{N}]+/gu)?.length || 0;
  return Math.max(1, Math.ceil(hanCharacters / 300 + otherWords / 220));
}
export const safeUrl = (url?: string) => {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : undefined;
  } catch { return undefined; }
};
