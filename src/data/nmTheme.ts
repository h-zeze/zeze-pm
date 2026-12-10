/**
 * 普通模式的配色方案
 *
 * 色值不写在这里 —— 真正的色板在 normal.css 的 token 层：
 *   :root                              纸白（默认）
 *   :root[data-nm-theme='indigo']      靛青
 *   :root[data-nm-theme='night']       深夜
 *   :root[data-nm-theme='moss']        苔绿
 *   :root[data-nm-theme='clay']        陶土
 *   :root[data-nm-theme='mono']        铅白
 *   :root[data-nm-theme='vermilion']   朱砂
 *   :root[data-nm-theme='graphite']    石墨
 *   :root[data-nm-theme='pine']        深松
 *
 * 这里只放「有哪些方案、叫什么、给色板预览用的两个代表色」，
 * 预览色仅用于切换器上的小色块，正文颜色一律由 CSS 变量决定。
 */

export type NmThemeId =
  | 'paper'
  | 'indigo'
  | 'night'
  | 'moss'
  | 'clay'
  | 'mono'
  | 'vermilion'
  | 'graphite'
  | 'pine';

export interface NmTheme {
  id: NmThemeId;
  label: string;
  /** 切换器上的色块：底色 + 强调色 */
  swatch: [string, string];
  hint: string;
  /** 分组，用于下拉里的两级列表 */
  group: '纸面' | '暗色';
}

export const NM_THEMES: NmTheme[] = [
  { id: 'paper', label: '纸白', swatch: ['#f2ecdd', '#96690f'], hint: '纸面暖白 + 黄铜金', group: '纸面' },
  { id: 'vermilion', label: '朱砂', swatch: ['#f3f1ec', '#b03a24'], hint: '冷白纸 + 印章朱红', group: '纸面' },
  { id: 'indigo', label: '靛青', swatch: ['#edf1f5', '#2a5d84'], hint: '青灰纸面 + 花青', group: '纸面' },
  { id: 'graphite', label: '石墨', swatch: ['#eceef0', '#8a6a35'], hint: '中性灰 + 暗铜', group: '纸面' },
  { id: 'moss', label: '苔绿', swatch: ['#ebeee6', '#4f6b3a'], hint: '灰绿纸面，久读不刺眼', group: '纸面' },
  { id: 'clay', label: '陶土', swatch: ['#f6ebe3', '#a34e2e'], hint: '暖赭 + 奶白', group: '纸面' },
  { id: 'mono', label: '铅白', swatch: ['#f0f0ee', '#2b2b2b'], hint: '近乎无彩，靠字重与线条', group: '纸面' },
  { id: 'night', label: '深夜', swatch: ['#12151c', '#d4a96e'], hint: '近黑 + 黄铜，同场景夜晚', group: '暗色' },
  { id: 'pine', label: '深松', swatch: ['#0f1512', '#c9a15c'], hint: '墨绿 + 松针金', group: '暗色' },
];

export const NM_THEME_KEY = 'nm-theme';

export function isNmThemeId(v: string | null | undefined): v is NmThemeId {
  return !!v && NM_THEMES.some((t) => t.id === v);
}

/** 深色方案：决定 color-scheme，也决定切换器的图标语义 */
export function isNmDark(id: NmThemeId): boolean {
  return id === 'night' || id === 'pine';
}

/** 把主题写到 <html data-nm-theme>，纸白时移除属性回到默认 */
export function applyNmTheme(id: NmThemeId) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (id === 'paper') root.removeAttribute('data-nm-theme');
  else root.setAttribute('data-nm-theme', id);
  root.style.colorScheme = isNmDark(id) ? 'dark' : 'light';
}

/** 内联脚本与本文件共用的取值列表，避免两处各写一份 */
export const NM_THEME_IDS: NmThemeId[] = NM_THEMES.map((t) => t.id);
