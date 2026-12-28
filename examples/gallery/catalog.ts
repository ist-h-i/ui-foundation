// Both the browser and the two script-free publications use this order and copy.
export const designs = [
  { id: 'coast', letter: 'A', ja: '光と余白', en: 'Daylight' },
  { id: 'flow', letter: 'B', ja: '風の軌跡', en: 'Slipstream' },
  { id: 'print', letter: 'C', ja: '版画と活字', en: 'Woodcut' },
] as const;

export function scenesFor(t: (ja: string, en: string) => string) {
  return [
    { id: 'orbit', icon: 'moon', title: t('衛星の軌道', 'Satellite'), short: t('衛星', 'Sky') },
    { id: 'journal', icon: 'book', title: t('島の手帖', 'Journal'), short: t('手帖', 'Log') },
    { id: 'signal', icon: 'wind', title: t('風速', 'Wind'), short: t('風速', 'Wind') },
    { id: 'guided', icon: 'calendar', title: t('観測会', 'Visit'), short: t('観測会', 'Visit') },
    { id: 'dense', icon: 'map', title: t('観測地点', 'Stations'), short: t('地点', 'Sites') },
    { id: 'edit', icon: 'doc', title: t('申請の編集', 'Edit request'), short: t('申請', 'Drafts') },
  ] as const;
}
