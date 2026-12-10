/**
 * 2.5D 场景主题系统 —— 白天 / 黄昏 / 夜晚
 *
 * 参考参考实现的做法：整套场景的每个面（顶/左/右）都由「基础色 + 明暗推导」
 * 得到，因此只需要为三套主题各写一份基础色，换主题时所有面自动跟着变。
 * 颜色在 CSS 变量里过渡（见 globals.css 的 .iso-scene-* 段），
 * 所以切主题是「整场景颜色缓缓变化」，不是硬切换。
 */

export type SceneTheme = 'day' | 'dusk' | 'night';

export interface ThemeColors {
  /** 天空四段渐变色 */
  sky: [string, string, string, string];
  /** 地面草地 */
  grass: string;
  /** 土壤（岛的剖面） */
  soil: string;
  /** 岩石 */
  rock: string;
  /** 屋顶 */
  roof: string;
  /** 墙体 */
  wall: string;
  /** 门 */
  door: string;
  /** 窗户透出的光 */
  window: string;
  /** 木器（书桌、书架、相框） */
  wood: string;
  /** 屏幕 */
  screen: string;
  /** 奖杯金属 */
  gold: string;
  /** 叶片 */
  leaf: string;
  /** 花盆 */
  pot: string;
  /** 房间地板 */
  floor: string;
  /** 房间墙面 */
  roomWall: string;
  /** 地毯 */
  rug: string;
  /** 天空是否有星星 */
  stars: boolean;
  /** 天体（太阳/月亮/夕阳）在天空的相对位置与种类 */
  body: { kind: 'sun' | 'lowSun' | 'moon'; x: number; y: number; r: number };
  /** 场景整体暗角强度 */
  vignette: number;
  /** 阴影浓度 */
  shadow: number;
  /** 雾气 */
  haze: string;
}

export const themeColors: Record<SceneTheme, ThemeColors> = {
  day: {
    sky: ['#5FA8DC', '#93CCEC', '#D4EDF8', '#FBF6E9'],
    grass: '#9CC078',
    soil: '#C9A483',
    rock: '#B8B0A2',
    roof: '#D07A56',
    wall: '#F2E8D8',
    door: '#8AA0B8',
    window: '#FFF3CF',
    wood: '#B98A5C',
    screen: '#4A7A9A',
    gold: '#D4AF52',
    leaf: '#6BA678',
    pot: '#D99A78',
    floor: '#D9C6A8',
    roomWall: '#F6EFE2',
    rug: '#8FA9C4',
    stars: false,
    body: { kind: 'sun', x: 792, y: 120, r: 44 },
    vignette: 0.16,
    shadow: 0.2,
    haze: 'rgba(200,225,235,0.45)',
  },
  dusk: {
    sky: ['#3A2E5C', '#8A5A7E', '#E08A6A', '#F8C888'],
    grass: '#8A7A56',
    soil: '#A88060',
    rock: '#A89880',
    roof: '#A85840',
    wall: '#C9A487',
    door: '#7A6250',
    window: '#FFDCA0',
    wood: '#8A6A4A',
    screen: '#3A6A8A',
    gold: '#E8A86A',
    leaf: '#5E5040',
    pot: '#B07A58',
    floor: '#9A7E5E',
    roomWall: '#C8A684',
    rug: '#8A6A70',
    stars: false,
    body: { kind: 'lowSun', x: 690, y: 430, r: 58 },
    vignette: 0.42,
    shadow: 0.34,
    haze: 'rgba(220,160,120,0.4)',
  },
  night: {
    sky: ['#06090F', '#0C1524', '#142A40', '#1E3A52'],
    grass: '#18212E',
    soil: '#2A2C34',
    rock: '#262C37',
    roof: '#212833',
    wall: '#39404E',
    door: '#1F2732',
    window: '#FFEAC4',
    wood: '#4E3A28',
    screen: '#1B3A55',
    gold: '#D4A96E',
    leaf: '#1B2A23',
    pot: '#4A3428',
    floor: '#2E251C',
    roomWall: '#3E3831',
    rug: '#3A4452',
    stars: true,
    body: { kind: 'moon', x: 780, y: 140, r: 40 },
    vignette: 0.62,
    shadow: 0.48,
    haze: 'rgba(26,36,50,0.5)',
  },
};

/* ---------- 颜色推导工具：从基础色得到三个面的明暗 ---------- */
function hexToRgb(h: string): [number, number, number] {
  const s = h.replace('#', '');
  const full = s.length === 3 ? s.split('').map((c) => c + c).join('') : s;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function clamp255(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

/** amount > 0 提亮，< 0 压暗 */
export function shade(hex: string, amount: number): string {
  const [r, g, b] = hexToRgb(hex);
  const f = (t: number) => clamp255(amount >= 0 ? t + (255 - t) * amount : t * (1 + amount));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

/** 生成某物件三面的 CSS 变量：.iso 里的 box() 直接取用 */
export function faceVars(name: string, base: string): Record<string, string> {
  return {
    [`--${name}-t`]: shade(base, 0.16),
    [`--${name}-l`]: shade(base, -0.02),
    [`--${name}-r`]: shade(base, -0.3),
  };
}

/** 把一套主题展开成完整 CSS 变量表 */
export function themeVars(t: ThemeColors): Record<string, string> {
  const v: Record<string, string> = {};
  Object.assign(v, faceVars('roof', t.roof));
  Object.assign(v, faceVars('wall', t.wall));
  Object.assign(v, faceVars('soil', t.soil));
  Object.assign(v, faceVars('rock', t.rock));
  Object.assign(v, faceVars('door', t.door));
  Object.assign(v, faceVars('wood', t.wood));
  Object.assign(v, faceVars('pot', t.pot));
  Object.assign(v, faceVars('room', t.roomWall));

  v['--iso-grass'] = t.grass;
  v['--iso-grass-lt'] = shade(t.grass, 0.14);
  v['--iso-grass-dk'] = shade(t.grass, -0.18);
  v['--iso-window'] = t.window;
  v['--iso-screen'] = t.screen;
  v['--iso-screen-dk'] = shade(t.screen, -0.35);
  v['--iso-gold'] = t.gold;
  v['--iso-gold-lt'] = shade(t.gold, 0.3);
  v['--iso-leaf'] = t.leaf;
  v['--iso-leaf-lt'] = shade(t.leaf, 0.18);
  v['--iso-leaf-dk'] = shade(t.leaf, -0.2);
  v['--iso-floor'] = t.floor;
  v['--iso-floor-line'] = shade(t.floor, -0.16);
  v['--iso-rug'] = t.rug;
  v['--iso-haze'] = t.haze;
  v['--iso-shadow-op'] = String(t.shadow);
  v['--iso-vignette'] = String(t.vignette);
  v['--iso-sky-1'] = t.sky[0];
  v['--iso-sky-2'] = t.sky[1];
  v['--iso-sky-3'] = t.sky[2];
  v['--iso-sky-4'] = t.sky[3];
  return v;
}
