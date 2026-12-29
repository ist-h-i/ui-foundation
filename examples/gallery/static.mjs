// All routes and strings are authored in the repository, never taken from query parameters.
import { glyphs } from './pictograms.ts';

export const mark = `<svg viewBox="-1 -1 35 36" aria-hidden="true" stroke="currentColor" fill="none" stroke-linecap="round">
  <path d="M30 13A16 16 0 1 1 18 1M1 18q6-5 15 0t16 0M4 25q4-4 12-1q6 3 12 0"/>
  <path d="M24 0Q24 6 30 6Q24 6 24 12Q24 6 18 6Q24 6 24 0Z" fill="currentColor" stroke="none"/>
  <circle cx="12" cy="10" r="1.8" fill="currentColor" stroke="none"/>
</svg>`;

export const arrow = path => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
    stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;

export const symbol = name => arrow(glyphs[name]);
export const directory = lang => lang === 'ja' ? 'samples.html' : 'samples-en.html';
export const editionFile = (profile, lang) => `journal-${profile}-${lang}.html`;
export const demo = (scene, profile, lang) => `gallery.html?scene=${scene}&amp;profile=${profile}&amp;lang=${lang}`;
