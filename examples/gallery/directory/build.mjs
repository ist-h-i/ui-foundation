import { copyFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { shore } from '../weather/shore.ts';
import { designs, scenesFor } from '../catalog.ts';
import { arrow, demo, directory, editionFile, mark, symbol } from '../static.mjs';

function page(lang) {
  const t = (ja, en) => lang === 'ja' ? ja : en;
  const other = t('en', 'ja');
  const title = t('デザインサンプル', 'Design samples');
  const scenes = scenesFor(t);
  const scene = id => scenes.find(item => item.id === id);
  const download = arrow('M12 2v14m-6-6 6 6 6-6M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3');
  const covers = designs.map(({ id, letter, [lang]: design }) => `
    <a class="cover" data-ui-profile="${id}" href="${demo('signal', id, lang)}"
        aria-label="${letter} ${design} · ${t('風速', 'Wind')}">
      <img alt="" src="assets/observatory/${id}.${id === 'flow' ? 'svg' : 'webp'}">
      <span class="cover-title">
        <span class="letter">${letter}</span>${design}${symbol('arrow')}
      </span>
    </a>`);
  const map = `<svg viewBox="0 0 480 360" aria-hidden="true"><path d="${shore}" fill="var(--ui-color-shore)"/>
      <circle cx="399" cy="160" r="22" fill="var(--ui-color-action)"/>
      <circle cx="100" cy="210" r="15"/><circle cx="277" cy="293" r="15"/><circle cx="241" cy="168" r="15"/><circle cx="177" cy="82" r="15"/></svg>`;
  const arc = `<svg viewBox="0 0 160 100" aria-hidden="true">
      <path d="M16 70 Q80 -26 144 70" fill="none" stroke="currentColor"/>
      <circle cx="60" cy="27" r="6" fill="currentColor"/></svg>`;
  const entries = [
    { ...scene('edit'), art: 'folder.svg', note: t('変更内容を見比べて保存', 'Review changes and save a draft') },
    { ...scene('orbit'), art: 'sky.webp', note: t('アニメーションを再生・一時停止', 'Animation of a 12-minute pass') },
    { id: 'static', title: t('島の手帖　夏号', 'Island Journal · Summer'), art: 'dawn.webp',
      note: t('静的ページで読む・印刷する', 'Static page for reading and printing') },
    { ...scene('dense'), note: t('地図と表で5地点を比較', 'Compare five stations on the map and in a table') },
    { ...scene('guided'), art: 'observatory.webp', note: t('日付と人数を選んで確認', 'Choose a date and review your visit') },
    { ...scene('journal'), art: 'ferry.webp', note: t('目次から一話ずつ読む', 'Browse one chapter at a time') },
  ];
  const rows = entries.map(({ id, title, art, note }) => `
    <li id="${id}">
      <div class="subject">
        <div class="thumbnail">${art ? `<img alt="" src="assets/observatory/${art}">` : map}${id === 'orbit' ? arc : ''}</div>
        <div><h3>${title}</h3><p>${note}</p></div>
      </div>
      <div class="links">
        ${designs.map(({ id: profile, letter, [lang]: design }) => `<a
          href="${id === 'static' ? editionFile(profile, lang) : demo(id, profile, lang)}"
          aria-label="${letter} ${design} · ${title}">
          <span class="key" data-ui-profile="${profile}">${letter}</span><span class="name">${design}</span>${symbol('chevron')}
        </a>`).join('\n        ')}
      </div>
    </li>`);
  return `<!doctype html>
<html lang="${lang}" data-ui-profile="coast">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · UI Foundation</title>
  <link rel="icon" href="data:,">
  <link rel="alternate" hreflang="${other}" href="${directory(other)}">
  <link rel="stylesheet" href="gallery-tokens.css">
  <link rel="stylesheet" href="gallery-composition.css">
  <link rel="stylesheet" href="gallery-layout.css">
  <link rel="stylesheet" href="samples.css">
</head>
<body class="ui-composition">
  <header class="ui-toolbar" id="top" tabindex="-1">
    <div class="brand">${mark}UI Foundation</div>
    <nav aria-label="${t('設定と表示言語', 'Settings and language')}">
      <a lang="${other}" hreflang="${other}" href="${directory(other)}">${t('English', '日本語')}</a>
      <a class="download" href="ui.config.showcase.yaml" download
          aria-label="${t('設定をダウンロード', 'Download settings')} · YAML">${download}<span>${t('設定をダウンロード', 'Download settings')}</span><b>YAML</b></a>
    </nav>
  </header>
  <main>
    <div class="intro">
      <h1 class="ui-title">${title}</h1>
      <p>${t('風速の画面を3つのデザインで比較できます。', 'Explore the same wind readings in three designs.')}</p>
    </div>
    <nav class="covers" aria-label="${t('風速を見比べる', 'Compare wind displays')}">${covers.join('')}
    </nav>
    <section>
      <h2>${t('画面から選ぶ', 'More screens')}</h2>
      <ul>${rows.join('')}
      </ul>
    </section>
  </main>
  <footer>
    <p>${t('データは架空です。保存した申請は、ページを閉じるか再読み込みすると消えます。',
      'Sample data is fictional. Saved requests last until you leave or reload the page.')}</p>
    <a href="#top">${t('先頭へ', 'Back to top')}${arrow('M12 20V4m-6 6 6-6 6 6')}</a>
  </footer>
</body>
</html>
`;
}

export async function buildDirectory(output, download = new URL('../../ui.config.showcase.yaml', import.meta.url)) {
  await copyFile(new URL('./directory.css', import.meta.url), join(output, 'samples.css'));
  await copyFile(download, join(output, 'ui.config.showcase.yaml'));
  for (const lang of ['ja', 'en']) await writeFile(join(output, directory(lang)), page(lang));
}
