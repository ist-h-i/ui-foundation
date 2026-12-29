import { copyFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chapters } from './chapters.ts';
import { designs as profiles } from '../catalog.ts';
import { arrow, mark, editionFile as filename, demo, directory } from '../static.mjs';

const number = index => String(index + 1).padStart(2, '0');

// A gap in the horizon, a fork in the wind and a curved wake, as drawn in the notebook.
const drawings = {
  dawn: `<path d="M2 38q60-2 124 0t87 0m54 0q42 1 86 0t125 0m-334 4 60 1m89-1 43 1m-140 5h28m34 0h18m-65 5h14m27 0h11"/>
    <path class="ink" d="M222 37a18 18 0 0 1 36 0z"/>
    <path d="M288 13q8-2 13 3 3-6 11-7m-2 13q4-1 8 2 3-4 8-4m-55-12q4-2 8 1 2-4 6-5"/>`,
  wind: `<path d="M2 44q63 3 138-9c45-7 74-24 123-18 38 4 69 26 114 29 34 3 68 0 101-4M75 46q63-1 113-16m99-5q36 16 65 19"/>
    <path class="ink" d="M194 27q29-12 58-14 34-3 50-13-15 11-45 15 16 3 36 14-49-21-99-2Z"/>
    <path d="M335 35q18-22 47-19m-39 22q17-14 40-12m-24 15q10-10 26-8m-47-7q8-12 25-14m-42 17q9-16 25-20"/>`,
  ferry: `<path d="M2 25q80-2 172 0t200 0l104 1M79 32l60 1m202-2q26 0 60-2m-94 6q8 0 14-1M188 61c111-14 120-21 43-29m-49 24q41-5 62-12m-34 10 21-3"/>
    <path class="ink" d="M182 22h13v-6h10v-5h2v5h9v6h12l-5 8h-33Zm15-4v3h4v-3zm6 0v3h4v-3zm6 0v3h4v-3z" fill-rule="evenodd"/>`,
};

function chapter(entry, index) {
  return `<section class="chapter" aria-labelledby="${entry.id}">
    <h2 id="${entry.id}" tabindex="-1">
      <span class="dateline"><span>${number(index)}</span> ${entry.period} <time>${entry.time}</time></span>
      <span class="headline">${entry.title}</span>
    </h2>
    <img src="assets/observatory/${entry.id}.webp" width="1122" height="1402" alt="${entry.alt}">
    <div class="story">
      ${entry.paragraphs.map(text => `<p>${text}</p>`).join('\n      ')}
      <svg class="drawing" viewBox="0 0 480 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round">
        ${drawings[entry.id]}
      </svg>
    </div>
  </section>`;
}

function edition(profile, lang) {
  const t = (ja, en) => lang === 'ja' ? ja : en;
  const other = t('en', 'ja');
  const name = t('島の手帖', 'Island Journal');
  const issue = t('夏号', 'Summer');
  const home = t('島の観測所', 'Island Observatory');
  const gallery = demo('journal', profile, lang);
  const entries = chapters(t);
  const styles = profiles.map(option => `<a class="ui-entry" href="${filename(option.id, lang)}"
      aria-label="${option.letter} ${option[lang]}" title="${option[lang]}"${profile === option.id ? ' aria-current="page"' : ''}>
      ${option.letter}<span>${option[lang]}</span>
    </a>`);

  return `<!doctype html>
<html lang="${lang}" data-ui-profile="${profile}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${name} · ${issue} | ${home}</title>
  <link rel="icon" href="data:,">
  <link rel="alternate" hreflang="${other}" href="${filename(profile, other)}">
  <link rel="stylesheet" href="gallery-tokens.css">
  <link rel="stylesheet" href="gallery-controls.css">
  <link rel="stylesheet" href="gallery-composition.css">
  <link rel="stylesheet" href="gallery-layout.css">
  <link rel="stylesheet" href="journal.css">
</head>
<body class="ui-composition">
  <header class="bar ui-toolbar" id="top" tabindex="-1">
    <a class="brand" href="${gallery}">${mark}${home}</a>
    <div class="options">
      <nav class="styles" aria-label="${t('デザインを選ぶ', 'Choose a design')}">
        ${styles.join('\n        ')}
      </nav>
      <a class="language" href="${filename(profile, other)}" lang="${other}" hreflang="${other}">${t('English', '日本語')}</a>
    </div>
  </header>
  <main>
    <div class="masthead">
      <div class="issue">
        <h1 class="ui-title">${name} <span>${issue}</span></h1>
        <p><time datetime="08-12">${t('八月十二日', 'August 12')}</time> · ${t('東の岬', 'East Cape')}</p>
      </div>
      <nav class="contents" aria-label="${t('目次', 'Contents')}">
        ${entries.map((entry, index) => `<a href="#${entry.id}"><span>${number(index)}</span> ${entry.title}</a>`).join('\n        ')}
      </nav>
    </div>
    ${entries.map(chapter).join('\n    ')}
  </main>
  <footer class="ui-toolbar">
    <a href="${gallery}">${arrow('M20 12H4m6-6-6 6 6 6')} ${t('ギャラリーに戻る', 'Back to gallery')}</a>
    <a href="${directory(lang)}">${t('サンプル一覧', 'All samples')}</a>
    <a href="#top">${t('先頭へ', 'Back to top')} ${arrow('M12 20V4m-6 6 6-6 6 6')}</a>
  </footer>
</body>
</html>
`;
}

// The fixture build supplies the same local assets and generated CSS as the interactive gallery.
export async function buildEdition(output) {
  await copyFile(new URL('./edition.css', import.meta.url), join(output, 'journal.css'));
  for (const { id } of profiles) {
    for (const lang of ['ja', 'en']) {
      await writeFile(join(output, filename(id, lang)), edition(id, lang));
    }
  }
}
