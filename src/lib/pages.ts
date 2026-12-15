import { getCollection, type CollectionEntry } from 'astro:content';

/** Addresses built by their own page files instead of src/content/pages. */
export const RESERVED = new Set(['', 'meetings', 'just-for-today', 'for-na-members/events-and-announcements']);

export async function getPages() {
  return getCollection('pages', (e) => !e.data.draft);
}

/** Breadcrumbs from the parent pages that exist, e.g. אודות › שאלות נפוצות */
export function crumbsFor(entry: CollectionEntry<'pages'>, all: CollectionEntry<'pages'>[]) {
  const byPath = new Map(all.map((e) => [e.data.path, e]));
  const parts = entry.data.path.split('/');
  const crumbs: { label: string; href?: string }[] = [];
  for (let i = 1; i < parts.length; i++) {
    const p = parts.slice(0, i).join('/');
    const parent = byPath.get(p);
    if (parent) crumbs.push({ label: parent.data.title, href: `/${p}/` });
  }
  if (entry.data.type === 'post') crumbs.push({ label: 'הודעות ואירועים', href: '/for-na-members/events-and-announcements/' });
  crumbs.push({ label: entry.data.title });
  return crumbs;
}

export const formatDate = (d?: Date) =>
  d ? new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long', year: 'numeric' }).format(d) : '';
