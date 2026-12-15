// /just-for-today/12-16.json – used to show today's reading on the home page
// and on /just-for-today/ without rebuilding the site every day.
import type { APIRoute } from 'astro';
import { getReadings, toJson } from '../../lib/jft';

export async function getStaticPaths() {
  const all = await getReadings();
  return all.map((entry) => ({ params: { day: entry.data.day }, props: { entry } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(toJson(props.entry)), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
