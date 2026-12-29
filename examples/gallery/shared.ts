import { designs, scenesFor } from './catalog';

const params = new URLSearchParams(location.search);
export const english = params.get('lang') === 'en';
export const t = (ja: string, en: string) => english ? en : ja;

export const profiles = designs.map(option => ({
  id: option.id,
  key: option.letter,
  title: t(option.ja, option.en),
}));
export type Profile = typeof profiles[number]['id'];
export const scenes = scenesFor(t);
export type Scene = typeof scenes[number]['id'];
