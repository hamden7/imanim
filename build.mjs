/**
 * Builds the İmanım store pages.
 *
 *   node build.mjs
 *
 * Reads the Markdown in content/ and writes one static HTML file per document
 * per language, plus the index. The Markdown is the source of truth: to change
 * wording, edit content/*.md and run this again. Nothing is fetched at build
 * time and the output has no JavaScript dependency, so the pages open for an
 * App Store or Play reviewer even with scripts disabled.
 *
 * The subset of Markdown understood here is exactly what the documents use:
 * headings, paragraphs, bold, inline code, links, bullet and numbered lists,
 * blockquotes, horizontal rules and pipe tables. Anything else is passed
 * through as text rather than silently dropped.
 */

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const CONTENT = join(ROOT, 'content');

const LANGS = ['tr', 'en', 'ar'];
const RTL = new Set(['ar']);

/** Everything the chrome around a document needs, per language. */
const UI = {
  tr: {
    label: 'Türkçe',
    brand: 'İmanım',
    kicker: 'Quran & Namaz Vakitleri',
    home: 'Ana sayfa',
    docs: { privacy: 'Gizlilik Politikası', support: 'Destek' },
    footNote: 'İmanım · Sürüm 1.0.0 · com.imanim.app',
  },
  en: {
    label: 'English',
    brand: 'İmanım',
    kicker: 'Quran & Prayer Times',
    home: 'Home',
    docs: { privacy: 'Privacy Policy', support: 'Support' },
    footNote: 'İmanım · Version 1.0.0 · com.imanim.app',
  },
  ar: {
    label: 'العربية',
    brand: 'إيماني',
    kicker: 'القرآن ومواقيت الصلاة',
    home: 'الصفحة الرئيسية',
    docs: { privacy: 'سياسة الخصوصية', support: 'الدعم' },
    footNote: 'إيماني · الإصدار 1.0.0 · com.imanim.app',
  },
};

/** One short sentence per page, for the <meta name="description">. */
const DESCRIPTION = {
  'privacy-tr': 'İmanım uygulamasının gizlilik politikası. Hesap yok, sunucu yok, veri toplanmıyor.',
  'privacy-en': 'Privacy policy for the İmanım app. No account, no server of ours, no data collected.',
  'privacy-ar': 'سياسة الخصوصية لتطبيق «إيماني». لا حساب، ولا خادم لنا، ولا جمع لأي بيانات.',
  'support-tr': 'İmanım destek sayfası: sık sorulan sorular ve iletişim.',
  'support-en': 'İmanım support: frequently asked questions and how to reach us.',
  'support-ar': 'دعم «إيماني»: الأسئلة الشائعة وطريقة التواصل.',
};

/** The home page, which has no Markdown source of its own. */
const HOME = {
  tr: {
    lede: 'Namaz vakitleri, Kur’an-ı Kerim, kıble ve zikirmatik — hepsi cihazında, internetsiz çalışır.',
    cards: [
      ['privacy-tr.html', 'Gizlilik Politikası', 'Hangi verinin nereye gittiği — ve neden hiçbirinin bize gelmediği.'],
      ['support-tr.html', 'Destek', 'Sık sorulan sorular, bildirim ve kıble ayarları, iletişim.'],
    ],
  },
  en: {
    lede: 'Prayer times, the Qur’an, the qibla and a tasbih counter — all on your device, working offline.',
    cards: [
      ['privacy-en.html', 'Privacy Policy', 'What data goes where — and why none of it comes to us.'],
      ['support-en.html', 'Support', 'Frequently asked questions, notification and qibla help, contact.'],
    ],
  },
  ar: {
    lede: 'مواقيت الصلاة، والقرآن الكريم، والقبلة، والمسبحة — كلها على جهازك وتعمل بلا إنترنت.',
    cards: [
      ['privacy-ar.html', 'سياسة الخصوصية', 'أي بيانات تذهب إلى أين — ولماذا لا يصلنا منها شيء.'],
      ['support-ar.html', 'الدعم', 'الأسئلة الشائعة، وضبط التنبيهات والقبلة، والتواصل.'],
    ],
  },
};

/**
 * The app's own icon (assets/images/icon.png in the app repo, scaled down).
 * It is decorative here — the brand name sits beside it — so the alt is empty.
 */
const MARK = '<img src="assets/icon-256.png" alt="" width="46" height="46" decoding="async">';

// ---------------------------------------------------------------------------
// Inline Markdown
// ---------------------------------------------------------------------------

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Inline formatting. Code spans are lifted out first so that a `**` or a
 * bracket inside backticks is left alone.
 */
function inline(src) {
  const spans = [];
  let out = src.replace(/`([^`]+)`/g, (_, code) => {
    spans.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000${spans.length - 1}\u0000`;
  });

  out = escapeHtml(out);
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Explicit links are parked alongside the code spans, so the email pass
  // below cannot wrap an anchor that already exists.
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => {
    spans.push(`<a href="${href}">${text}</a>`);
    return `\u0000${spans.length - 1}\u0000`;
  });
  // Bare email addresses become mailto links; the documents print them plainly.
  // The domain must end on a word character, or a sentence's full stop would
  // be swallowed into the address.
  out = out.replace(/(^|[\s(])([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g, (_, pre, mail) =>
    `${pre}<a href="mailto:${mail}">${mail}</a>`);

  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => spans[Number(i)]);
}

// ---------------------------------------------------------------------------
// Block Markdown
// ---------------------------------------------------------------------------

const isTableRow = (line) => /^\|.*\|\s*$/.test(line);
const isTableRule = (line) => /^\|[\s:|-]+\|\s*$/.test(line);
const cells = (line) => line.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());

/**
 * Turns the document body into HTML. Returns the rendered body and the title
 * taken from the single `#` heading.
 */
function render(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let title = '';
  let para = [];
  let i = 0;

  /** A run of lines that are each entirely bold is the metadata block. */
  const flushParagraph = () => {
    if (para.length === 0) return;
    const allBold = para.every((l) => /^\*\*.*\*\*$/.test(l.trim()));
    if (allBold && out.length <= 2) {
      out.push(`<div class="meta">${para.map((l) => `<p>${inline(l.trim())}</p>`).join('')}</div>`);
    } else {
      out.push(`<p>${inline(para.join(' '))}</p>`);
    }
    para = [];
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === '') { flushParagraph(); i++; continue; }

    const heading = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (heading) {
      flushParagraph();
      const level = heading[1].length;
      const text = heading[2];
      if (level === 1 && !title) title = text.replace(/\*\*/g, '');
      out.push(`<h${level}>${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    if (/^(-{3,}|\*{3,})$/.test(trimmed)) { flushParagraph(); out.push('<hr>'); i++; continue; }

    if (isTableRow(trimmed) && isTableRule((lines[i + 1] || '').trim())) {
      flushParagraph();
      const head = cells(trimmed);
      i += 2;
      const body = [];
      while (i < lines.length && isTableRow(lines[i].trim())) {
        body.push(cells(lines[i].trim()));
        i++;
      }
      out.push(
        '<div class="table-wrap"><table><thead><tr>'
        + head.map((c) => `<th>${inline(c)}</th>`).join('')
        + '</tr></thead><tbody>'
        + body.map((row) => `<tr>${row.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')
        + '</tbody></table></div>',
      );
      continue;
    }

    if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      flushParagraph();
      const ordered = /^\d+\.\s+/.test(trimmed);
      const tag = ordered ? 'ol' : 'ul';
      const items = [];
      while (i < lines.length) {
        const t = lines[i].trim();
        const match = ordered ? /^\d+\.\s+(.*)$/.exec(t) : /^[-*]\s+(.*)$/.exec(t);
        if (!match) break;
        // A wrapped list item continues on the following indented lines.
        let text = match[1];
        i++;
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s/.test(lines[i])) {
          text += ' ' + lines[i].trim();
          i++;
        }
        items.push(`<li>${inline(text)}</li>`);
      }
      out.push(`<${tag}>${items.join('')}</${tag}>`);
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      flushParagraph();
      const quoted = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoted.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<blockquote><p>${inline(quoted.join(' '))}</p></blockquote>`);
      continue;
    }

    para.push(trimmed);
    i++;
  }

  flushParagraph();
  return { html: out.join('\n'), title };
}

// ---------------------------------------------------------------------------
// Page shell
// ---------------------------------------------------------------------------

function shell({ lang, title, description, body, langLinks, footLinks }) {
  const rtl = RTL.has(lang);
  const ui = UI[lang];
  const fonts = rtl
    ? '\n  <link rel="preconnect" href="https://fonts.googleapis.com">'
      + '\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
      + '\n  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap">'
    : '';

  return `<!doctype html>
<html lang="${lang}"${rtl ? ' dir="rtl"' : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="color-scheme" content="light dark">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <link rel="icon" href="assets/icon-256.png" type="image/png">
  <link rel="apple-touch-icon" href="assets/icon-256.png">${fonts}
  <link rel="stylesheet" href="assets/style.css">
</head>
<body${rtl ? ' dir="rtl"' : ''}>
  <main class="page">
    <header class="masthead">
      <span class="mark">${MARK}</span>
      <span class="masthead-text">
        <span class="brand">${escapeHtml(ui.brand)}</span>
        <span class="kicker">${escapeHtml(ui.kicker)}</span>
      </span>
    </header>

    <nav class="langbar" aria-label="${rtl ? 'اللغة' : 'Language'}">
${langLinks}
    </nav>

${body}

    <footer class="foot">
      <p>${footLinks}</p>
      <p>${escapeHtml(ui.footNote)}</p>
    </footer>
  </main>
</body>
</html>
`;
}

const langbar = (docs, lang) =>
  LANGS.map((l) => {
    const current = l === lang ? ' aria-current="page"' : '';
    return `      <a href="${docs(l)}" lang="${l}"${current}>${UI[l].label}</a>`;
  }).join('\n');

// ---------------------------------------------------------------------------
// Build
// ---------------------------------------------------------------------------

mkdirSync(join(ROOT, 'assets'), { recursive: true });

const sources = readdirSync(CONTENT).filter((f) => f.endsWith('.md'));
const written = [];

for (const file of sources) {
  const match = /^([a-z]+)-([a-z]{2})\.md$/.exec(file);
  if (!match) {
    console.warn(`skipping ${file}: name must be <doc>-<lang>.md`);
    continue;
  }
  const [, doc, lang] = match;
  if (!LANGS.includes(lang)) {
    console.warn(`skipping ${file}: unknown language "${lang}"`);
    continue;
  }

  const { html, title } = render(readFileSync(join(CONTENT, file), 'utf8'));
  const ui = UI[lang];
  const other = doc === 'privacy' ? 'support' : 'privacy';

  const page = shell({
    lang,
    title: `${ui.brand} — ${ui.docs[doc]}`,
    description: DESCRIPTION[`${doc}-${lang}`] ?? title,
    body: html.split('\n').map((l) => '    ' + l).join('\n'),
    langLinks: langbar((l) => `${doc}-${l}.html`, lang),
    footLinks: [
      `<a href="index.html">${escapeHtml(ui.home)}</a>`,
      `<a href="${other}-${lang}.html">${escapeHtml(ui.docs[other])}</a>`,
    ].join(' · '),
  });

  const name = `${doc}-${lang}.html`;
  writeFileSync(join(ROOT, name), page, 'utf8');
  written.push(name);
}

// The index carries all three languages at once, so a reviewer landing on the
// bare domain always sees a language they can read.
{
  const body = LANGS.map((lang) => {
    const home = HOME[lang];
    const rtl = RTL.has(lang);
    return `    <section lang="${lang}"${rtl ? ' dir="rtl"' : ''}>
      <h2>${escapeHtml(UI[lang].label)}</h2>
      <p>${escapeHtml(home.lede)}</p>
      <div class="cards">
${home.cards.map(([href, t, sub]) => `        <a class="card" href="${href}">
          <span class="card-title">${escapeHtml(t)}</span>
          <span class="card-sub">${escapeHtml(sub)}</span>
          <span class="card-lang">${escapeHtml(UI[lang].label)}</span>
        </a>`).join('\n')}
      </div>
    </section>`;
  }).join('\n\n');

  const page = shell({
    lang: 'tr',
    title: 'İmanım — Quran & Namaz Vakitleri',
    description: 'İmanım uygulamasının gizlilik politikası ve destek sayfaları. Türkçe, English, العربية.',
    body: `    <h1>İmanım</h1>\n    <p>Quran &amp; Namaz Vakitleri · Quran &amp; Prayer Times · القرآن ومواقيت الصلاة</p>\n\n${body}`,
    langLinks: LANGS.map((l) => `      <a href="#" lang="${l}" data-jump="${l}">${UI[l].label}</a>`).join('\n'),
    footLinks: '<a href="privacy-tr.html">Gizlilik</a> · <a href="support-tr.html">Destek</a>',
  })
    // The index's language bar scrolls rather than navigates.
    .replace(/<a href="#" lang="(\w+)" data-jump="\1">/g, (_, l) => `<a href="#${l}" lang="${l}">`)
    .replace(/<section lang="(\w+)"/g, (_, l) => `<section id="${l}" lang="${l}"`);

  writeFileSync(join(ROOT, 'index.html'), page, 'utf8');
  written.push('index.html');
}

// GitHub Pages runs Jekyll unless told not to; these are plain files.
writeFileSync(join(ROOT, '.nojekyll'), '', 'utf8');

console.log(`built ${written.length} page(s):`);
for (const name of written.sort()) console.log('  ' + name);
