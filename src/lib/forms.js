// Forms are written inside page files as a short, readable block:
//
//   ```form
//   name: צור קשר
//   ## פרטים אישיים                  ← small heading inside the form
//   text*: שם פרטי                   ← * = required
//   tel* half: טלפון                 ← half = half width
//   email: אימייל ~ לא חובה          ← text after ~ is the grey hint
//   select*: יום ~ בחרו יום | ראשון | שני
//   checkbox: נושאים | צעדים | מסורות
//   radio*: עישון | ללא עישון | מעשנים
//   textarea: הודעה
//   submit: שליחה
//   ```
//
// Field types: text, email, tel, number, date, time, url, file, textarea,
// select, checkbox, radio. The label is also the field name you'll see in
// the email / Netlify dashboard.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function renderFormSpec(spec) {
  let name = 'טופס';
  let submit = 'שליחה';
  let hasFile = false;
  const out = [];

  for (const rawLine of spec.split('\n')) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('name:')) { name = line.slice(5).trim() || name; continue; }
    if (line.startsWith('submit:')) { submit = line.slice(7).trim() || submit; continue; }
    if (line.startsWith('## ')) { out.push(`<p class="form-heading">${esc(line.slice(3))}</p>`); continue; }

    const m = line.match(/^([a-z]+)(\*)?(?:\s+(half|full))?:\s*(.*)$/);
    if (!m) { out.push(`<p class="form-note">${esc(line)}</p>`); continue; }
    const [, type, star, width = '', rest] = m;
    const parts = rest.split(' | ').map((s) => s.trim());
    const [label, rawHint = ''] = parts.shift().split(' ~ ').map((s) => s.trim());
    const hint = rawHint === label ? '' : rawHint;
    const req = star ? ' required' : '';
    const mark = star ? ' <span class="req" aria-hidden="true">*</span>' : '';
    const ph = hint ? ` placeholder="${esc(hint)}"` : '';
    const cls = `field${width ? ' ' + width : ''}`;
    const n = esc(label);

    if (type === 'select') {
      const opts = (hint ? [`<option value="">${esc(hint === '—' ? '' : hint)}</option>`] : [])
        .concat(parts.map((o) => `<option>${esc(o)}</option>`));
      out.push(`<label class="${cls}"><span>${esc(label)}${mark}</span><select name="${n}"${req}>${opts.join('')}</select></label>`);
    } else if (type === 'checkbox' || type === 'radio') {
      if (!parts.length) {
        out.push(`<label class="field full choice"><input type="checkbox" name="${n}" value="כן"${req}> ${esc(label)}${mark}</label>`);
      } else {
        const items = parts.map((o, i) =>
          `<label class="choice"><input type="${type}" name="${n}" value="${esc(o)}"${type === 'radio' && i === 0 ? req : ''}> ${esc(o)}</label>`);
        out.push(`<fieldset class="field full"><legend>${esc(label)}${mark}</legend>${items.join('')}</fieldset>`);
      }
    } else if (type === 'textarea') {
      out.push(`<label class="field full"><span>${esc(label)}${mark}</span><textarea name="${n}" rows="4"${ph}${req}></textarea></label>`);
    } else {
      const t = ['email', 'tel', 'number', 'date', 'time', 'url', 'file'].includes(type) ? type : 'text';
      if (t === 'file') hasFile = true;
      out.push(`<label class="${cls}"><span>${esc(label)}${mark}</span><input type="${t}" name="${n}"${ph}${req}></label>`);
    }
  }

  // Keep every form's `name:` unique across the site – Netlify groups
  // submissions by it.
  const unique = name;

  return [
    `<form class="site-form" name="${esc(unique)}" method="POST" data-site-form data-netlify="true" netlify-honeypot="bot-field"${hasFile ? ' enctype="multipart/form-data"' : ''}>`,
    `<input type="hidden" name="form-name" value="${esc(unique)}">`,
    `<p class="hp" aria-hidden="true"><label>השאירו ריק <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>`,
    ...out,
    `<p class="form-actions"><button type="submit">${esc(submit)}</button></p>`,
    `<p class="form-status" role="status" aria-live="polite"></p>`,
    `</form>`,
  ].join('\n');
}
