/**
 * 時間軸上的世界大事：只收對這檔展覽的畫家有直接影響的事件，
 * impact 說明它怎麼改變了藝術，盡量連到展中的作品或畫家。
 */
export type HistoryEvent = {
  id: string;
  /** 顯示用的年份，例如「1914–1918」 */
  yearLabel: string;
  /** 排序與分到哪個年代用（取開始那一年） */
  sortYear: number;
  titleZh: string;
  titleEn: string;
  impact: string;
  /** 跟事件直接相關的作品（不屬托雷多館藏），例如 1933 年附上的希特勒水彩 */
  works?: EventWorks;
};

export type EventWork = {
  id: string;
  titleZh: string;
  titleEn: string;
  year: string;
  medium: string;
  /** public/images/exhibitions/modern-art/events/ 底下的檔名 */
  file: string;
};

export type EventWorks = {
  titleZh: string;
  artistZh: string;
  /** 藝術家逝世年，用來確認圖片已屬公有領域 */
  artistDied: number;
  items: EventWork[];
  credit: string;
  sourceUrl: string;
};

export const HISTORY_EVENTS: HistoryEvent[] = [
  {
    id: 'revolutions-1848',
    yearLabel: '1848',
    sortYear: 1848,
    titleZh: '歐洲革命潮',
    titleEn: 'Revolutions of 1848',
    impact:
      '法國推翻七月王朝、成年男性普選上路，工人和農民第一次被當成一股政治力量。畫家開始用原本留給神話與英雄的大畫幅去畫普通人，寫實主義因此成了話題。米勒的《採石工人》比革命早兩年，可見這股風氣早已在醞釀。',
  },
  {
    id: 'american-civil-war',
    yearLabel: '1861–1865',
    sortYear: 1861,
    titleZh: '美國南北戰爭',
    titleEn: 'American Civil War',
    impact:
      '戰後美國工業快速擴張，鐵路、鋼鐵、玻璃造就一批新富。他們大量收藏歐洲繪畫，也讓年輕畫家到歐洲學畫；托雷多美術館正是玻璃商人利比在 1901 年創辦的。展中蔡斯、希區考克這一代美國畫家，就是在這個環境裡成長。',
  },
  {
    id: 'franco-prussian-war',
    yearLabel: '1870–1871',
    sortYear: 1870,
    titleZh: '普法戰爭與巴黎公社',
    titleEn: 'Franco-Prussian War and the Paris Commune',
    impact:
      '巴黎被圍城，莫內和畢沙羅避居倫敦，在那裡結識日後力挺他們的畫商杜朗–胡埃；畢沙羅留在家中的大量畫作被普魯士士兵毀掉，同伴巴吉耶則戰死。戰後不到三年，這群畫家自己辦展，也就是 1874 年的第一屆印象派展覽。',
  },
  {
    id: 'world-war-1',
    yearLabel: '1914–1918',
    sortYear: 1914,
    titleZh: '第一次世界大戰',
    titleEn: 'World War I',
    impact:
      '許多畫家被徵召上前線。雷捷在凡爾登附近中了毒氣，戰後畫風轉向機械般的圓柱與金屬感；貝克曼當醫護兵時精神崩潰，筆下人物從此擁擠而扭曲；布拉克一入伍，和畢卡索並肩開創立體派的合作就此中斷，他自己則在 1915 年頭部重傷。在中立的蘇黎世，達達主義用荒謬回應這場屠殺。',
  },
  {
    id: 'great-depression',
    yearLabel: '1929',
    sortYear: 1929,
    titleZh: '華爾街股災與大蕭條',
    titleEn: 'Wall Street Crash and the Great Depression',
    impact:
      '藝術市場一夕崩盤。1935 年起，羅斯福新政的聯邦藝術計畫雇用數千名藝術家畫公共壁畫，讓一整代美國畫家撐過來；展中的波洛托夫斯基就畫過這類壁畫，並在 1936 年參與創立「美國抽象藝術家」協會。',
  },
  {
    id: 'nazi-seizure-of-power',
    yearLabel: '1933',
    sortYear: 1933,
    titleZh: '納粹在德國上台',
    titleEn: 'Nazi Seizure of Power',
    impact:
      '包浩斯被迫關閉，現代藝術被打成「墮落藝術」。克利、貝克曼被學院解聘，亞伯斯當年就到美國黑山學院任教，莫荷利–納吉 1934 年出走、1937 年落腳芝加哥，費寧格也在 1937 年離開德國。這批流亡者把歐洲前衛的方法帶進了美國的藝術學校。諷刺的是，希特勒年輕時也想當畫家，1907、1908 年兩度報考維也納美術學院都落榜，之後靠賣建築風景水彩維生；他的畫停在十九世紀的寫實風格，掌權後卻把現代藝術打成「墮落藝術」，1937 年還在慕尼黑辦展公開羞辱。',
    works: {
      titleZh: '希特勒自己的畫',
      artistZh: '阿道夫・希特勒',
      artistDied: 1945,
      items: [
        {
          id: 'hitler-alter-hof',
          titleZh: '慕尼黑舊王宮庭院',
          titleEn: 'The Courtyard of the Old Residency in Munich',
          year: '1914',
          medium: '水彩',
          file: 'hitler-alter-hof-1914.jpg',
        },
        {
          id: 'hitler-messines',
          titleZh: '梅西訥修道院廢墟',
          titleEn: 'Ruins of a Cloister in Messines',
          year: '1914',
          medium: '水彩',
          file: 'hitler-messines-1914.jpg',
        },
      ],
      credit: '翻拍自 1935–36 年納粹官方出版的畫冊，經 Calvin University German Propaganda Archive',
      sourceUrl: 'https://research.calvin.edu/german-propaganda-archive/hitlerpaintings.htm',
    },
  },
  {
    id: 'world-war-2',
    yearLabel: '1939–1945',
    sortYear: 1939,
    titleZh: '第二次世界大戰',
    titleEn: 'World War II',
    impact:
      '大戰前後，超現實主義者與抽象畫家大批逃往紐約，唐吉、蒙德里安都在這時抵達。歐洲前衛和美國年輕畫家在同一座城市碰撞，戰後藝術的中心從巴黎移到紐約，抽象表現主義由此而生。',
  },
  {
    id: 'cold-war',
    yearLabel: '1947 起',
    sortYear: 1947,
    titleZh: '冷戰',
    titleEn: 'The Cold War',
    impact:
      '美蘇對峙延伸到文化。蘇聯推崇歌頌體制的社會主義寫實，美國則把自由揮灑的抽象畫當成「自由世界」的象徵，透過美術館的巡迴展送到歐洲；展中的哈蒂根就在 1958 年「新美國繪畫」巡展之列。',
  },
];
