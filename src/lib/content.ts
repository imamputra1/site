import type { ContentMeta } from './types';
import { normalizeTag, isValidPair } from './taxonomy';

function normalize(
  meta: Record<string, unknown>,
  slug: string,
  type: ContentMeta['type']
): ContentMeta {
  const publishedDate = (meta.publishedDate as string) ?? '';
  const year = publishedDate ? new Date(publishedDate).getFullYear() : 0;
  const topic = (meta.topic as string) ?? 'sosial-humaniora';
  const rawSub = (meta.subtopic as string) ?? '';
  const subtopic = rawSub && isValidPair(topic, rawSub) ? rawSub : '';
  const rawA = (meta.authors ?? meta.author ?? ['Imam Putra']);
  const authors = Array.isArray(rawA) ? rawA.map(String) : [String(rawA)];
  const tags = ((meta.tags as string[]) ?? []).map((x) => normalizeTag(String(x))).filter(Boolean);
  return {
    slug,
    title: (meta.title as string) ?? slug,
    description: (meta.description as string) ?? '',
    publishedDate,
    type,
    topic,
    subtopic,
    format: (meta.format as string) ?? 'penjelas',
    tags,
    authors,
    readingTime: (meta.readingTime as number) ?? 0,
    year,
    poster: (meta.poster as string) ?? undefined
  };
}

export function getAllArticles(): ContentMeta[] {
  const paths = import.meta.glob('/src/contents/articles/*.md', { eager: true });
  const out: ContentMeta[] = [];
  for (const path in paths) {
    const file = paths[path] as { metadata?: Record<string, unknown> };
    const slug = path.split('/').at(-1)?.replace('.md', '');
    if (file?.metadata && slug) out.push(normalize(file.metadata, slug, 'article'));
  }
  return out.sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());
}

export function getAllProjects(): ContentMeta[] {
  const paths = import.meta.glob('/src/contents/projects/*.md', { eager: true });
  const out: ContentMeta[] = [];
  for (const path in paths) {
    const file = paths[path] as { metadata?: Record<string, unknown> };
    const slug = path.split('/').at(-1)?.replace('.md', '');
    if (file?.metadata && slug) out.push(normalize(file.metadata, slug, 'project'));
  }
  return out.sort((a, b) => a.title.localeCompare(b.title));
}

export function getAllLibrary(): ContentMeta[] {
  const paths = import.meta.glob('/src/contents/library/*.md', { eager: true });
  const out: ContentMeta[] = [];
  for (const path in paths) {
    const file = paths[path] as { metadata?: Record<string, unknown> };
    const slug = path.split('/').at(-1)?.replace('.md', '');
    if (file?.metadata && slug) out.push(normalize(file.metadata, slug, 'book'));
  }
  return out.sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());
}

export function getAllContent(): ContentMeta[] {
  return [...getAllArticles(), ...getAllProjects(), ...getAllLibrary()].sort(
    (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );
}

export interface FilterState {
  topic?: string;
  subtopic?: string;
  format?: string;
  type?: string;
  tag?: string;
  query?: string;
  year?: string;
  sort?: 'newest' | 'oldest' | 'shortest';
}

export function filterContent(items: ContentMeta[], f: FilterState): ContentMeta[] {
  let out = items;
  if (f.topic) out = out.filter((i) => i.topic === f.topic);
  if (f.subtopic) out = out.filter((i) => i.subtopic === f.subtopic);
  if (f.format) out = out.filter((i) => i.format === f.format);
  if (f.type) out = out.filter((i) => i.type === f.type);
  if (f.tag) out = out.filter((i) => i.tags.includes(normalizeTag(f.tag ?? '')));
  if (f.query) {
    const q = f.query.toLowerCase();
    out = out.filter((i) => `${i.title} ${i.description} ${i.tags.join(' ')}`.toLowerCase().includes(q));
  }
  if (f.year) out = out.filter((i) => String(i.year) === f.year);
  if (f.sort === 'oldest') return [...out].sort((a, b) => new Date(a.publishedDate).getTime() - new Date(b.publishedDate).getTime());
  if (f.sort === 'shortest') return [...out].sort((a, b) => a.readingTime - b.readingTime);
  return [...out].sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());
}
