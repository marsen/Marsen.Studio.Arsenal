import { memo, useId, type ReactNode } from 'react';
import { ARCHETYPE_CORNERS } from './scoring';
import type { ArchetypeId } from './types';

/**
 * 八個角色的虛擬頭像徽章。三個維度都看得出來：
 * 外框：八角形＝收斂結構、花瓣形＝發散探索
 * 背景：有同伴＝群體互動、一圈光環＝獨立自主
 * 臉部：戴眼鏡／護目鏡＝認知邏輯、有腮紅＝身體體感
 */

type Look = {
  bg: string;
  deep: string;
  outfit: string;
  skin: string;
  hair: string;
  hairBack?: ReactNode;
  hairFront: ReactNode;
  extras: ReactNode;
  mouth: ReactNode;
  closedEyes?: boolean;
};

const INK = '#27203A';

const OCTAGON = 'M64 8H136L192 64V136L136 192H64L8 136V64Z';

/** 十二瓣的花形外框。 */
const PETALS = (() => {
  const count = 12;
  const point = (i: number) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    return `${(100 + 86 * Math.cos(angle)).toFixed(1)} ${(100 + 86 * Math.sin(angle)).toFixed(1)}`;
  };
  const arcs = Array.from({ length: count }, (_, i) => `A23 23 0 0 1 ${point(i + 1)}`).join('');
  return `M${point(0)}${arcs}Z`;
})();

const smile = <path d="M90 116Q100 125 110 116" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />;
const calm = <path d="M92 118Q100 122 108 118" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />;
const grin = <path d="M87 113H113Q111 128 100 128Q89 128 87 113Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />;

const LOOKS: Record<ArchetypeId, Look> = {
  architect: {
    bg: '#A9B8F5',
    deep: '#4F5FC4',
    outfit: '#2E3270',
    skin: '#F3C9A5',
    hair: '#2B2440',
    hairFront: <path d="M68 96C64 62 84 54 104 55C128 56 136 72 132 96C128 84 122 78 116 76C100 82 84 80 78 74C72 80 70 86 68 96Z" />,
    // 高領與圓規
    extras: (
      <>
        <path d="M84 138H116V154Q100 160 84 154Z" fill="#454A9A" />
        <g transform="translate(-6 -20)" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M152 126L140 166M152 126L166 164M145 150H160" />
          <circle cx="152" cy="121" r="4.5" fill="#FFD66B" stroke="#FFD66B" />
        </g>
      </>
    ),
    mouth: calm,
  },
  craftsman: {
    bg: '#F4CD8C',
    deep: '#B9742B',
    outfit: '#FFF3DC',
    skin: '#C98C61',
    hair: '#4A2C1C',
    hairFront: (
      <>
        <path d="M69 98C66 82 70 76 74 72H126C130 76 134 82 131 98L125 84H75Z" />
        <path d="M66 78C62 52 88 44 106 46C130 48 140 62 134 78Z" fill="#7A4A24" />
        <path d="M62 80Q100 66 126 78Q100 88 64 86Z" fill="#5E3719" />
      </>
    ),
    // 工作圍裙與節拍器
    extras: (
      <>
        <path d="M72 200V170H128V200Z" fill="#8A5426" />
        <path d="M76 172L84 148M124 172L116 148" stroke="#8A5426" strokeWidth="6" />
        <g transform="translate(-6 -20)">
          <path d="M146 168L153 132H163L170 168Z" fill="#7A4A24" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
          <path d="M158 160L167 134" stroke="#FFD66B" strokeWidth="3" strokeLinecap="round" />
        </g>
      </>
    ),
    mouth: smile,
  },
  tactician: {
    bg: '#9ADBD0',
    deep: '#22877C',
    outfit: '#14564F',
    skin: '#FFDCC0',
    hair: '#6B2F2A',
    hairBack: <path d="M62 98C58 56 84 48 100 48C118 48 142 56 138 98V128H62Z" />,
    hairFront: <path d="M70 92C70 66 84 60 100 60C118 60 130 68 130 92C122 88 118 82 116 76C104 88 86 92 70 92Z" stroke="#6B2F2A" strokeWidth="5" strokeLinejoin="round" />,
    // 哨子與戰術板
    extras: (
      <>
        <path d="M84 150L100 176L116 150" fill="none" stroke="#FFD66B" strokeWidth="3" />
        <circle cx="100" cy="179" r="6" fill="#FFD66B" />
        <g transform="translate(-10 -24)">
          <rect x="134" y="128" width="40" height="46" rx="5" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <circle cx="145" cy="141" r="4.5" fill="none" stroke="#E2574C" strokeWidth="3" />
          <path d="M159 159L167 167M167 159L159 167M148 149Q152 162 158 154" fill="none" stroke="#22877C" strokeWidth="3" strokeLinecap="round" />
        </g>
      </>
    ),
    mouth: smile,
  },
  synchronizer: {
    bg: '#A5D4F7',
    deep: '#2F7DBD',
    outfit: '#F7FBFF',
    skin: '#8D5A3C',
    hair: '#1F1A24',
    hairBack: <path d="M118 56C150 40 164 66 152 98C148 84 140 76 124 74Z" />,
    hairFront: (
      <>
        <path d="M69 94C66 62 84 54 100 54C118 54 134 62 131 94C126 78 116 72 100 72C84 72 74 78 69 94Z" />
        <path d="M69 84Q100 66 131 84L131 75Q100 57 69 75Z" fill="#FF7A59" />
      </>
    ),
    // 隊服條紋與八拍徽章
    extras: (
      <>
        <path d="M50 178Q100 160 150 178" fill="none" stroke="#FF7A59" strokeWidth="7" />
        <circle cx="100" cy="174" r="12" fill="#2F7DBD" />
        <text x="100" y="180" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" fontFamily="sans-serif">8</text>
      </>
    ),
    mouth: smile,
  },
  inventor: {
    bg: '#CDB5F5',
    deep: '#7448C2',
    outfit: '#F4F0FF',
    skin: '#F6D0AE',
    hair: '#E9E4F2',
    hairBack: <path d="M66 112L50 104L60 92L44 80L62 74L54 54L74 58L78 40L94 52L104 36L114 52L130 42L132 60L150 58L142 76L156 84L140 94L148 108L134 112Z" />,
    hairFront: <path d="M70 90L74 70L86 78L94 66L104 78L114 66L122 78L130 90C132 66 118 60 100 60C82 60 68 66 70 90Z" />,
    // 實驗袍與燈泡
    extras: (
      <>
        <path d="M84 150L100 200L116 150" fill="#7448C2" />
        <circle cx="156" cy="134" r="14" fill="#FFE27A" stroke={INK} strokeWidth="2.5" />
        <path d="M150 149H162V157H150Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M151 134L156 139L161 134" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    mouth: smile,
  },
  'free-spirit': {
    bg: '#F8B9C4',
    deep: '#C44D6C',
    outfit: '#8E2F55',
    skin: '#E3AC82',
    hair: '#A2412B',
    hairBack: <path d="M66 82C64 50 86 46 102 47C126 48 140 62 136 90C134 108 152 116 142 136C136 150 148 158 138 172H64C50 158 64 148 56 134C48 118 68 106 66 82Z" />,
    hairFront: <path d="M69 98C64 66 84 56 102 57C122 58 134 72 131 98C124 92 118 82 110 70C100 84 82 90 69 98Z" />,
    // 花與音符
    extras: (
      <>
        <g fill="#fff">
          <circle cx="128" cy="62" r="6" />
          <circle cx="138" cy="69" r="6" />
          <circle cx="134" cy="80" r="6" />
          <circle cx="122" cy="80" r="6" />
          <circle cx="118" cy="69" r="6" />
        </g>
        <circle cx="128" cy="72" r="5.5" fill="#FFC94D" />
        <path d="M38 98V74L54 70V94" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="33.5" cy="99" r="5.5" fill="#fff" />
        <circle cx="49.5" cy="95" r="5.5" fill="#fff" />
      </>
    ),
    mouth: calm,
    closedEyes: true,
  },
  catalyst: {
    bg: '#FFC596',
    deep: '#DB6426',
    outfit: '#24545C',
    skin: '#7B4B32',
    hair: '#2A1A18',
    hairBack: (
      <g>
        <circle cx="100" cy="70" r="36" />
        <circle cx="68" cy="82" r="22" />
        <circle cx="132" cy="82" r="22" />
        <circle cx="80" cy="54" r="20" />
        <circle cx="120" cy="54" r="20" />
      </g>
    ),
    hairFront: <path d="M69 92C68 70 84 62 100 62C116 62 132 70 131 92C124 80 114 76 100 76C86 76 76 80 69 92Z" stroke="#2A1A18" strokeWidth="5" strokeLinejoin="round" />,
    // 對話框與火花
    extras: (
      <>
        <g transform="translate(-14 12)">
          <path d="M146 24H176Q184 24 184 32V50Q184 58 176 58H160L148 68V58H146Q138 58 138 50V32Q138 24 146 24Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M163 29L154 43H161L158 54L169 39H162Z" fill="#FFB629" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
        <path d="M82 151L100 170L118 151" fill="none" stroke="#FFC94D" strokeWidth="5" strokeLinejoin="round" />
      </>
    ),
    mouth: grin,
  },
  jammer: {
    bg: '#FFE07A',
    deep: '#D9518F',
    outfit: '#D9518F',
    skin: '#FAD3B4',
    hair: '#3558C9',
    hairFront: <path d="M69 94C60 70 70 50 90 52C96 42 126 42 130 58C140 68 134 84 131 94C128 82 122 76 114 78C106 70 96 80 88 74C78 78 72 84 69 94Z" />,
    // 耳機與彩紙
    extras: (
      <>
        <path d="M66 100C60 38 140 38 134 100" fill="none" stroke={INK} strokeWidth="6" />
        <rect x="58" y="90" width="15" height="25" rx="7" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <rect x="127" y="90" width="15" height="25" rx="7" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <g strokeWidth="5" strokeLinecap="round">
          <path d="M40 54L46 62" stroke="#3558C9" />
          <path d="M160 48L154 56" stroke="#1FA38E" />
          <path d="M30 82H38" stroke="#D9518F" />
          <path d="M162 80L170 84" stroke="#E2574C" />
          <path d="M64 28L68 36" stroke="#1FA38E" />
          <path d="M134 26L130 34" stroke="#3558C9" />
        </g>
        <path d="M100 160L104 170L115 171L107 178L109 189L100 183L91 189L93 178L85 171L96 170Z" fill="#FFE07A" />
      </>
    ),
    mouth: grin,
  },
};

type Props = { id: ArchetypeId; className?: string; /** 有文字說明時留空，讓螢幕閱讀器略過。 */ title?: string };

/** 角色的代表色。 */
export const badgeColor = (id: ArchetypeId) => LOOKS[id].deep;

function Badge({ id, className, title }: Props) {
  const clipId = useId();
  const look = LOOKS[id];
  const { corner } = ARCHETYPE_CORNERS.find((c) => c.id === id)!;
  const frame = corner.y > 0 ? OCTAGON : PETALS;

  return (
    <svg
      viewBox="-4 -4 208 208"
      className={className}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={frame} />
        </clipPath>
      </defs>
      <path d={frame} fill={look.bg} />
      <g clipPath={`url(#${clipId})`}>
        {corner.z > 0 ? (
          <circle cx="100" cy="100" r="66" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="5" />
        ) : (
          <g fill={look.deep} opacity="0.5">
            <circle cx="42" cy="118" r="19" />
            <path d="M6 200C6 160 22 144 42 144C62 144 78 160 78 200Z" />
            <circle cx="158" cy="118" r="19" />
            <path d="M122 200C122 160 138 144 158 144C178 144 194 160 194 200Z" />
          </g>
        )}
        <g fill={look.hair}>{look.hairBack}</g>
        <path d="M40 204C40 166 68 150 100 150C132 150 160 166 160 204Z" fill={look.outfit} />
        <path d="M88 122H112V150Q100 162 88 150Z" fill={look.skin} />
        <path d="M88 132Q100 142 112 132V138Q100 148 88 138Z" fill={INK} opacity="0.14" />
        <ellipse cx="69" cy="102" rx="6" ry="8" fill={look.skin} />
        <ellipse cx="131" cy="102" rx="6" ry="8" fill={look.skin} />
        <path d="M69 92C69 68 82 60 100 60C118 60 131 68 131 92C131 120 118 136 100 136C82 136 69 120 69 92Z" fill={look.skin} />
        <g fill={look.hair}>{look.hairFront}</g>
        {look.closedEyes ? (
          <path d="M82 101Q87 106 92 101M108 101Q113 106 118 101" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        ) : (
          <g fill={INK}>
            <circle cx="87" cy="101" r="3.5" />
            <circle cx="113" cy="101" r="3.5" />
          </g>
        )}
        {corner.x > 0 ? (
          <g fill="#fff" fillOpacity="0.25" stroke={INK} strokeWidth="3">
            <circle cx="87" cy="101" r="10.5" />
            <circle cx="113" cy="101" r="10.5" />
            <path d="M97.5 100Q100 98 102.5 100" fill="none" />
          </g>
        ) : (
          <g fill="#E8505B" opacity="0.35">
            <circle cx="79" cy="112" r="6" />
            <circle cx="121" cy="112" r="6" />
          </g>
        )}
        {look.mouth}
        {look.extras}
      </g>
      <path d={frame} fill="none" stroke={look.deep} strokeWidth="7" strokeLinejoin="round" />
    </svg>
  );
}

export default memo(Badge);
