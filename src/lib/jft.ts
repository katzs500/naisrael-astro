import { getCollection, type CollectionEntry } from 'astro:content';

/** "MM-DD" for a date, in Israel time. */
export function dayKey(date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem', month: '2-digit', day: '2-digit' }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '01';
  return `${get('month')}-${get('day')}`;
}

export async function getReadings() {
  return (await getCollection('jft')).sort((a, b) => a.data.day.localeCompare(b.data.day));
}

/** The reading for the build date, or the closest earlier one we have. */
export async function getBuildDayReading(): Promise<CollectionEntry<'jft'> | undefined> {
  const all = await getReadings();
  const today = dayKey();
  return all.find((r) => r.data.day === today) ?? [...all].reverse().find((r) => r.data.day < today) ?? all.at(-1);
}

export function toJson(entry: CollectionEntry<'jft'>) {
  return { ...entry.data, html: entry.rendered?.html ?? '' };
}
