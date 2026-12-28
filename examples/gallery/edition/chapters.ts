// The three short entries in the observatory open each chapter of the summer issue.
export function chapters(t: (ja: string, en: string) => string) {
  return [
    {
      id: 'dawn',
      period: t('朝', 'Dawn'),
      time: '05:12',
      title: t('光の届く岬', 'First light'),
      alt: t('赤い朝日と灯台の間に、海鳥が三羽。', 'Three seabirds glide between the rising sun and the lighthouse.'),
      paragraphs: [
        t('夜が明ける前、東の岬に登った。雲と海のあいだに細い光が差すと、波の輪郭が一つずつ浮かんだ。',
          'Before dawn we climbed the eastern cape. A thin band of sunlight traced the edge of each wave.'),
        t('水平線を引こうと、手帖を横にした。紙の端から端まで、ひと息で鉛筆を走らせる。顔を上げると、もう太陽が半分、海から出ていた。',
          'I turned my notebook sideways to draw the horizon. In a single breath I ran my pencil from one edge of the page to the other. By the time I looked up, half the sun was out of the sea.'),
        t('光の通るところだけ、指でこすって線を消した。',
          'I rubbed out the line with my thumb just where the light came through.'),
      ],
    },
    {
      id: 'wind',
      period: t('昼', 'Day'),
      time: '14:00',
      title: t('午後の風', 'Sea breeze'),
      alt: t('風速計の向こうに白波が立ち、灯台の上には大きな入道雲。', 'Whitecaps beyond a wind gauge, with a towering cloud above the lighthouse.'),
      paragraphs: [
        t('海風が吹き始めると、丘の草は斜面の下から順に揺れた。岬の風速計が一日の最高値を記録した。',
          'The sea breeze moved up the hillside, bending the grass in waves. The cape recorded its strongest wind of the day.'),
        t('足もとの穂がいっせいに白く裏返る。その白いところを目で追うと、風がどの道を通って丘を越えたのかがわかる。',
          'The seed heads at my feet flashed silver all at once. I followed that patch of white with my eyes and saw the path the wind took over the hill.'),
        t('手帖に一本、曲線を引く。紙を押さえた親指のところで、風は二つに分かれた。',
          'I traced its course in pencil. The wind forked around my thumb where I held the page down.'),
      ],
    },
    {
      id: 'ferry',
      period: t('夕', 'Dusk'),
      time: '19:20',
      title: t('灯台の帰り道', 'Last ferry'),
      alt: t('細い月の下、灯台の光が夕暮れの海を照らす。', 'Under a crescent moon, the lighthouse beam reaches across the water.'),
      paragraphs: [
        t('沖に小さな灯りがともる。灯台の影を横切って、港に向かう最後の船が長い航跡を残した。',
          'Beyond the lighthouse a light flickered into view. The last ferry turned into the bay, drawing a long wake.'),
        t('船が見えなくなっても、白い線はしばらく消えない。鉛筆を取り出したところで、灯台の光が手もとを横切った。',
          'The white line lingered long after the boat was gone. As I reached for my pencil, the beam from the lighthouse swept across the page.'),
        t('朝のページを開いた。消したはずのところに、紙のへこみが一本、光っていた。',
          'I turned back to the morning. Where I had rubbed out the line, a fine groove in the paper caught the light.'),
      ],
    },
  ];
}
