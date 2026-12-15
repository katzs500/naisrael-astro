// Meetings list: reads src/data/meetings.csv.
// Plain JavaScript so it also runs in Node scripts without a build step.

/** Column headers of src/data/meetings.csv. */
export const COLUMNS = {
  category: 'קטגוריה',
  day: 'יום',
  start: 'שעה',
  end: 'סיום',
  city: 'ישוב',
  info: 'מידע',
  language: 'שפה',
  smoking: 'עישון',
  map: 'מפה',
  waze: 'ניווט',
  link: 'קישור לפגישה',
  contact1: 'איש קשר',
  email1: 'אימייל',
  phone1: 'טלפון',
  contact2: 'איש קשר 2',
  email2: 'אימייל 2',
  phone2: 'טלפון 2',
};

/** Allowed values of the קטגוריה column, in the order the tabs appear. */
export const CATEGORIES = [
  { key: 'physical', csv: 'פיזית', label: 'פגישות פיזיות' },
  { key: 'online', csv: 'אונליין', label: 'פגישות אונליין' },
  { key: 'open', csv: 'פתוחה', label: 'פגישות פתוחות לקהל הרחב' },
  { key: 'open-online', csv: 'פתוחה אונליין', label: 'פגישות פתוחות אונליין' },
];

export const DAYS = [
  { key: 'א', name: 'ראשון' },
  { key: 'ב', name: 'שני' },
  { key: 'ג', name: 'שלישי' },
  { key: 'ד', name: 'רביעי' },
  { key: 'ה', name: 'חמישי' },
  { key: 'ו', name: 'שישי' },
  { key: 'ש', name: 'שבת' },
];

/** Parse CSV text (quoted fields, "" escapes, line breaks inside quotes). */
export function parseCSV(text) {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

/** Turn the CSV into meeting objects, sorted by day and start time. */
export function parseMeetings(text) {
  const [header = [], ...rows] = parseCSV(text);
  const idx = Object.fromEntries(Object.entries(COLUMNS).map(([k, h]) => [k, header.findIndex((x) => x.trim() === h)]));
  const get = (r, k) => (idx[k] >= 0 ? (r[idx[k]] ?? '').replace(/[‎‏⁦-⁩]/g, '').trim() : '');
  // Same value written in different ways → one value, so the filters stay tidy.
  const SAME = { 'רוסית': 'Русский', 'אנגלית': 'English', 'ללא': 'ללא עישון', 'לא': 'ללא עישון' };
  const norm = (v) => SAME[v] ?? v;
  const dayOrder = (d) => { const i = DAYS.findIndex((x) => x.key === d); return i < 0 ? 9 : i; };
  return rows
    .filter((r) => get(r, 'day') || get(r, 'city') || get(r, 'info'))
    .map((r, i) => {
      const cat = CATEGORIES.find((c) => c.csv === get(r, 'category')) ?? CATEGORIES[0];
      const contacts = [1, 2]
        .map((n) => ({ name: get(r, `contact${n}`), email: get(r, `email${n}`), phone: get(r, `phone${n}`) }))
        .filter((c) => c.name || c.email || c.phone);
      let waze = get(r, 'waze');
      if (waze.startsWith('waze://')) waze = 'https://waze.com/ul' + waze.slice('waze://'.length);
      return {
        id: i + 1,
        category: cat.key,
        day: get(r, 'day'),
        start: get(r, 'start'),
        end: get(r, 'end'),
        city: get(r, 'city'),
        info: get(r, 'info'),
        language: norm(get(r, 'language')),
        smoking: norm(get(r, 'smoking')),
        map: get(r, 'map'),
        waze,
        link: get(r, 'link'),
        contacts,
      };
    })
    .sort((a, b) => dayOrder(a.day) - dayOrder(b.day) || a.start.localeCompare(b.start) || a.city.localeCompare(b.city, 'he'));
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Safe mini-formatting for the מידע column and for notices:
 * new lines, **bold**, [text](https://…) links and bare https:// links.
 */
export function formatText(src) {
  const links = [];
  let s = String(src ?? '').replace(/\[([^\]]+)\]\(((?:https?:|mailto:|tel:|\/)[^\s)]*)\)/g, (_, t, u) => {
    links.push(`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`);
    return `\u0000${links.length - 1}\u0000`;
  });
  s = esc(s)
    .replace(/https?:\/\/[^\s<\u0000]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u.length > 40 ? u.slice(0, 37) + '…' : u}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => links[+i])
    .replace(/\n/g, '<br>');
  return s;
}
