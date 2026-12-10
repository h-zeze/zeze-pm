'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import type { RoomPanelId } from '@/data/room';
import type { SceneTheme } from '@/data/sceneTheme';

export type SceneMode = 'island' | 'room';

interface IsoSceneProps {
  mode: SceneMode;
  theme: SceneTheme;
  /** 窄屏：视野收窄到主体，避免宽画幅在竖屏里被缩成一条 */
  compact?: boolean;
  onEnter: () => void;
  onHoverChange: (info: { label: string; x: number; y: number } | null) => void;
  onClick: (id: RoomPanelId) => void;
}

/* ---------- 等距投影 ---------- */
const COS30 = 0.866;
const S = 22;
const iso = (x: number, y: number, z: number): [number, number] => [
  500 + (x - z) * COS30 * S,
  250 + (x + z) * 0.5 * S - y * S,
];
const P = (a: [number, number]) => `${a[0].toFixed(1)},${a[1].toFixed(1)}`;
const poly = (arr: [number, number][]) => arr.map(P).join(' ');
const L = (a: [number, number], b: [number, number]) => `M${P(a)} L${P(b)}`;

/**
 * 等距立方体三面。返回每个面的「顶点串 + 该面的主题色」。
 * v 是主题变量前缀（如 'wood' → var(--wood-t/-l/-r)）。
 */
function box(x: number, y: number, z: number, w: number, h: number, d: number, v: string) {
  const X = x + w, Y = y + h, Z = z + d;
  return {
    top:    { points: poly([iso(x, Y, z), iso(X, Y, z), iso(X, Y, Z), iso(x, Y, Z)]), color: `var(--${v}-t)` },
    left:   { points: poly([iso(x, y, Z), iso(X, y, Z), iso(X, Y, Z), iso(x, Y, Z)]), color: `var(--${v}-l)` },
    right:  { points: poly([iso(X, y, z), iso(X, y, Z), iso(X, Y, Z), iso(X, y, Z)]), color: `var(--${v}-r)` },
  };
}

type BoxFaces = ReturnType<typeof box>;

/** 一次画出立方体三面（顺序：右 → 左 → 顶，保证遮挡正确） */
function Cube({ f, filter, opacity }: { f: BoxFaces; filter?: string; opacity?: number }) {
  return (
    <g filter={filter} opacity={opacity}>
      <polygon points={f.right.points} fill={f.right.color} />
      <polygon points={f.left.points} fill={f.left.color} />
      <polygon points={f.top.points} fill={f.top.color} />
    </g>
  );
}

const HIT = { fill: 'transparent', stroke: 'none', pointerEvents: 'all' as const };

/** 星星位置固定，避免每次渲染跳动 */
const STARS = Array.from({ length: 90 }, (_, i) => {
  const a = (i * 9301 + 49297) % 233280;
  const b = (i * 4177 + 12345) % 233280;
  const c = (i * 7331 + 7331) % 233280;
  return {
    x: ((a / 233280) * 1000).toFixed(0),
    y: ((b / 233280) * 430).toFixed(0),
    r: (0.4 + (c / 233280) * 1.2).toFixed(1),
    o: (0.18 + (a / 233280) * 0.6).toFixed(2),
  };
});

export function IsoScene({ mode, theme, compact, onEnter, onHoverChange, onClick }: IsoSceneProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const hover = (id: string, label: string) => (e: MouseEvent<SVGGElement>) => {
    setHovered(id);
    onHoverChange({ label, x: e.clientX, y: e.clientY });
  };
  const move = (e: MouseEvent<SVGGElement>) => {
    onHoverChange({ label: e.currentTarget.dataset.label || '', x: e.clientX, y: e.clientY });
  };
  const leave = () => { setHovered(null); onHoverChange(null); };
  const glow = (id: string) => (hovered === id ? 'iso-hover' : '');

  const isNight = theme === 'night';
  const isDusk = theme === 'dusk';

  return (
    <div className="iso-stage absolute inset-0 overflow-hidden" data-scene-theme={theme}>
      {/* 天空：四段渐变，换主题时 CSS 变量过渡 */}
      <div className="iso-sky" aria-hidden="true" />

      {/* 星空：只在夜晚淡入 */}
      <svg className="iso-stars" viewBox="0 0 1000 430" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
        ))}
      </svg>

      {/* 天体：太阳 / 夕阳 / 月亮 */}
      <div className="iso-celestial" aria-hidden="true">
        <span className={`iso-body iso-body--${isNight ? 'moon' : isDusk ? 'lowSun' : 'sun'}`} />
        <span className={`iso-halo iso-halo--${isNight ? 'moon' : isDusk ? 'lowSun' : 'sun'}`} />
      </div>

      {/* 云：夜晚几乎隐去，黄昏偏紫红 */}
      <svg className="iso-clouds" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[[165, 132, 1.05, 0], [838, 168, 0.85, 1.6], [672, 96, 0.62, 3.1]].map(([cx, cy, sc, d], i) => (
          <g key={i} className="iso-cloud" style={{ animationDelay: `${d}s` }}>
            <ellipse cx={cx} cy={cy + 10 * sc} rx={48 * sc} ry={15 * sc} fill="#8fa6c4" opacity="0.22" />
            <ellipse cx={cx} cy={cy} rx={46 * sc} ry={15 * sc} fill="var(--iso-cloud)" />
            <ellipse cx={cx - 22 * sc} cy={cy - 7 * sc} rx={23 * sc} ry={18 * sc} fill="var(--iso-cloud)" />
            <ellipse cx={cx + 13 * sc} cy={cy - 11 * sc} rx={28 * sc} ry={21 * sc} fill="var(--iso-cloud)" />
          </g>
        ))}
      </svg>

      <svg
        /* 视野按模式与屏宽收放：窄屏把镜头推近主体，避免整幅场景在竖屏里被缩成一条 */
        viewBox={
          mode === 'island'
            ? compact
              ? '150 55 700 505'
              : '0 0 1000 640'
            : compact
              ? '232 88 536 440'
              : '142 90 716 442'
        }
        className="relative z-[2] h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={mode === 'island' ? '等距小岛场景' : '等距房间场景，可查看各区域内容'}
      >
        <defs>
          {/* 光晕：暖光（窗/灯）与冷光（屏幕/月光） */}
          <radialGradient id="warmGlow">
            <stop offset="0%" stopColor="var(--iso-window)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--iso-window)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="coolGlow">
            <stop offset="0%" stopColor="var(--iso-screen)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--iso-screen)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="goldGlow">
            <stop offset="0%" stopColor="var(--iso-gold)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--iso-gold)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="winGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--iso-window)" />
            <stop offset="100%" stopColor="var(--iso-window)" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--iso-screen)" />
            <stop offset="100%" stopColor="var(--iso-screen-dk)" />
          </linearGradient>
          <linearGradient id="grassGrad" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="var(--iso-grass-lt)" />
            <stop offset="55%" stopColor="var(--iso-grass)" />
            <stop offset="100%" stopColor="var(--iso-grass-dk)" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--iso-floor)" />
            <stop offset="100%" stopColor="var(--iso-floor-line)" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--iso-gold-lt)" />
            <stop offset="55%" stopColor="var(--iso-gold)" />
            <stop offset="100%" stopColor="var(--iso-gold)" stopOpacity="0.75" />
          </linearGradient>

          <filter id="softShadow" x="-40%" y="-40%" width="180%" height="200%">
            <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#1a2434" floodOpacity="var(--iso-shadow-op)" />
          </filter>
          <filter id="deepShadow" x="-50%" y="-50%" width="200%" height="220%">
            <feDropShadow dx="0" dy="24" stdDeviation="18" floodColor="#16202e" floodOpacity="var(--iso-shadow-op)" />
          </filter>
          <filter id="tinyShadow" x="-60%" y="-60%" width="220%" height="240%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#243044" floodOpacity="var(--iso-shadow-op)" />
          </filter>
          <filter id="glowFilter" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="var(--iso-gold)" floodOpacity="0.85" />
          </filter>
          <filter id="blurSoft" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="blurLg" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
        </defs>

        {mode === 'island' ? (
          /* ==================== 小岛 ==================== */
          <g>
            {/* 地平线雾气 */}
            <ellipse cx="500" cy="430" rx="560" ry="110" fill="var(--iso-haze)" filter="url(#blurLg)" />

            {/* 远山剪影 */}
            <path d="M0 430 Q150 360 300 420 Q470 350 640 415 Q820 350 1000 420 L1000 640 L0 640 Z"
              fill="var(--iso-grass-dk)" opacity="0.4" />
            <path d="M0 470 Q180 410 360 465 Q560 405 760 462 Q890 425 1000 468 L1000 640 L0 640 Z"
              fill="var(--iso-grass-dk)" opacity="0.55" />

            {/* 岛在地面的投影 */}
            <ellipse cx="500" cy="548" rx="208" ry="30" fill="#0f1826" opacity="var(--iso-shadow-op)" filter="url(#blurSoft)" />

            <g filter="url(#deepShadow)">
              {/* 岛体下层 */}
              <polygon points="278,352 500,472 500,500 278,380" fill="var(--soil-l)" />
              <polygon points="500,472 722,352 722,380 500,500" fill="var(--soil-r)" />
              {/* 岛体上层 */}
              <polygon points="270,340 500,462 500,528 270,406" fill="var(--soil-l)" />
              <polygon points="500,462 730,340 730,406 500,528" fill="var(--soil-r)" />
              {/* 土层纹理 */}
              <path d="M292 392 L440 472 M560 472 L708 392 M310 424 L410 480 M590 480 L690 424"
                stroke="var(--soil-r)" strokeWidth="2.4" strokeOpacity="0.4" fill="none" strokeLinecap="round" />
              {/* 草地顶面 */}
              <polygon points="500,212 730,340 500,468 270,340" fill="url(#grassGrad)" />
              <polygon points="500,212 730,340 500,468 270,340" fill="none"
                stroke="var(--iso-grass-lt)" strokeWidth="2.5" strokeOpacity="0.5" />
            </g>

            {/* 石头 */}
            <g filter="url(#tinyShadow)">
              <ellipse cx="620" cy="378" rx="20" ry="11" fill="var(--rock-r)" />
              <ellipse cx="616" cy="374" rx="13" ry="7" fill="var(--rock-t)" opacity="0.75" />
              <ellipse cx="365" cy="368" rx="14" ry="8" fill="var(--rock-r)" />
            </g>

            {/* 石板小路 */}
            {[[500, 320, 26, 12], [502, 342, 24, 11], [498, 362, 22, 10], [500, 380, 20, 9]].map(([cx, cy, rx, ry], i) => (
              <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="var(--rock-t)" stroke="var(--rock-r)" strokeWidth="1" opacity="0.9" />
            ))}

            {/* 小花：夜间收成暗点 */}
            {[[430, 360], [470, 400], [576, 350], [540, 412], [410, 325]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3.2"
                fill={isNight ? 'var(--iso-grass-dk)' : ['#f2a8b8', '#f6d27a', '#cbb2ec', '#f2a8b8', '#a8d8f0'][i]}
                opacity={isNight ? 0.5 : 1} />
            ))}

            {/* 树（左） */}
            <g transform="translate(348 316)" filter="url(#tinyShadow)">
              <path d="M-5 6 L5 6 L3 34 L-3 34 Z" fill="var(--wood-r)" />
              <circle cx="0" cy="-18" r="27" fill="var(--iso-leaf-dk)" />
              <circle cx="-17" cy="-4" r="19" fill="var(--iso-leaf)" />
              <circle cx="16" cy="-6" r="20" fill="var(--iso-leaf-lt)" />
              <circle cx="2" cy="-30" r="17" fill="var(--iso-leaf-lt)" opacity="0.85" />
            </g>
            {/* 树（右） */}
            <g transform="translate(660 340)" filter="url(#tinyShadow)">
              <path d="M-4 4 L4 4 L3 24 L-3 24 Z" fill="var(--wood-r)" />
              <circle cx="0" cy="-14" r="22" fill="var(--iso-leaf-lt)" />
              <circle cx="-13" cy="-2" r="15" fill="var(--iso-leaf)" />
              <circle cx="13" cy="-3" r="14" fill="var(--iso-leaf-lt)" />
            </g>

            {/* ===== 小屋（可点击） ===== */}
            <g
              className={`iso-clickable ${glow('house')}`}
              data-label="我的房间"
              tabIndex={0}
              role="button"
              aria-label="我的房间"
              onMouseEnter={hover('house', '我的房间')}
              onMouseMove={move}
              onMouseLeave={leave}
              onClick={onEnter}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onEnter(); }}
            >
              <polygon points="404,232 500,280 596,232 500,368" fill="#0f1826" opacity="0.14" />
              {/* 墙体 */}
              <polygon points="410,232 500,278 500,352 410,306" fill="var(--wall-l)" />
              <polygon points="500,278 590,232 590,306 500,352" fill="var(--wall-r)" />
              <path d="M410 232 L500 278 L590 232" stroke="var(--wall-t)" strokeWidth="1.2" fill="none" opacity="0.6" />
              {/* 门 */}
              <polygon points="426,263 470,285 470,338 426,314" fill="var(--door-r)" />
              <polygon points="430,265 466,283 466,334 430,312" fill="var(--door-l)" />
              <circle cx="459" cy="306" r="2.4" fill="var(--iso-gold)" />
              {/* 窗：透出暖光 */}
              <circle cx="544" cy="266" r="34" fill="url(#warmGlow)" opacity="0.55" />
              <polygon points="514,261 572,232 572,272 514,301" fill="var(--wall-t)" />
              <polygon points="517,263 569,235 569,270 517,298" fill="url(#winGrad)" />
              <path d="M543 249 L543 284 M517 281 L569 252" stroke="var(--wall-l)" strokeWidth="2" opacity="0.75" />
              {/* 屋顶 */}
              <polygon points="452,204 548,158 500,182 404,228" fill="var(--roof-r)" />
              <polygon points="452,204 548,158 600,224 504,270" fill="var(--roof-l)" />
              <polygon points="452,204 548,158 600,224 504,270" fill="none" stroke="var(--roof-t)" strokeWidth="1.5" opacity="0.7" />
              <path d="M452 204 L504 270 M476 181 L528 247" stroke="var(--roof-t)" strokeWidth="1" opacity="0.28" />
              {/* 烟囱 */}
              <polygon points="546,166 566,156 566,126 546,136" fill="var(--rock-r)" />
              <polygon points="566,156 578,150 578,121 566,126" fill="var(--rock-l)" />
              {/* 炊烟：夜晚更明显 */}
              <g className="iso-smoke" fill="var(--iso-cloud)" opacity={isNight ? 0.3 : 0.42}>
                <circle cx="572" cy="112" r="7" /><circle cx="580" cy="96" r="9" /><circle cx="570" cy="78" r="11" />
              </g>
              <polygon points="398,120 606,120 606,356 398,356" {...HIT} />
            </g>

            {/* 居中祝福牌由外层 HTML 渲染（RoomExperience 的 iso-blessing），
                保持与按钮同一套文字渲染，避免 SVG 文字在小屏上模糊 */}
          </g>
        ) : (
          /* ==================== 房间 ==================== */
          <g>
            <ellipse cx="500" cy="486" rx="250" ry="30" fill="#0f1826" opacity="var(--iso-shadow-op)" filter="url(#blurSoft)" />

            {/* 地板 */}
            <g filter="url(#softShadow)">
              <polygon points={poly([iso(0, 0, 0), iso(12, 0, 0), iso(12, 0, 10), iso(0, 0, 10)])} fill="url(#floorGrad)" />
            </g>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((x) => (
              <path key={`vx${x}`} d={L(iso(x, 0.01, 0), iso(x, 0.01, 10))} stroke="var(--iso-floor-line)" strokeWidth="0.7" opacity="0.4" />
            ))}
            {Array.from({ length: 10 }, (_, i) => i + 1).map((z) => (
              <path key={`vz${z}`} d={L(iso(0, 0.01, z), iso(12, 0.01, z))} stroke="var(--iso-floor-line)" strokeWidth="0.7" opacity="0.4" />
            ))}

            {/* 地毯 */}
            <polygon points={poly([iso(3.4, 0.02, 4.0), iso(8.8, 0.02, 4.0), iso(8.8, 0.02, 7.6), iso(3.4, 0.02, 7.6)])} fill="var(--iso-rug)" opacity="0.9" />
            <polygon points={poly([iso(3.7, 0.03, 4.3), iso(8.5, 0.03, 4.3), iso(8.5, 0.03, 7.3), iso(3.7, 0.03, 7.3)])} fill="none" stroke="var(--iso-gold)" strokeWidth="1.3" opacity="0.7" />

            {/* 后墙 */}
            <polygon points={poly([iso(0, 0, 0), iso(0, 0, 10), iso(0, 6.6, 10), iso(0, 6.6, 0)])} fill="var(--room-l)" />
            <polygon points={poly([iso(0, 0, 0), iso(12, 0, 0), iso(12, 6.6, 0), iso(0, 6.6, 0)])} fill="var(--room-r)" />
            {/* 墙裙 */}
            <polygon points={poly([iso(0, 0, 0), iso(0, 0, 10), iso(0, 1.15, 10), iso(0, 1.15, 0)])} fill="var(--room-r)" opacity="0.6" />
            <polygon points={poly([iso(0, 0, 0), iso(12, 0, 0), iso(12, 1.15, 0), iso(0, 1.15, 0)])} fill="var(--room-r)" opacity="0.6" />
            <path d={L(iso(0, 6.6, 10), iso(0, 6.6, 0)) + ' ' + L(iso(0, 6.6, 0), iso(12, 6.6, 0))}
              stroke="var(--room-t)" strokeWidth="3" fill="none" opacity="0.7" />

            {/* 吊灯 */}
            <ellipse cx={iso(6, 0, 0)[0]} cy={iso(6, 6.4, 0)[1] + 60} rx="130" ry="95"
              fill="url(#warmGlow)" opacity={isNight ? 1 : 0.5} pointerEvents="none" />
            {[3.4, 6, 8.6].map((x) => {
              const top = iso(x, 6.6, 0.02);
              const bulb = iso(x, 5.45, 0.02);
              return (
                <g key={x}>
                  <line x1={top[0]} y1={top[1]} x2={bulb[0]} y2={bulb[1]} stroke="var(--room-r)" strokeWidth="1.6" />
                  <circle cx={bulb[0]} cy={bulb[1]} r="7" fill="url(#warmGlow)" />
                  <circle cx={bulb[0]} cy={bulb[1]} r="3.6" fill="var(--iso-window)" />
                </g>
              );
            })}

            {/* ===== 产品经历：书桌 + 电脑 ===== */}
            <g
              className={`iso-clickable ${glow('products')}`}
              data-label="产品经历"
              role="button"
              aria-label="查看产品经历"
              onMouseEnter={hover('products', '产品经历')}
              onMouseMove={move}
              onMouseLeave={leave}
              onClick={() => onClick('products')}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick('products'); }}
            >
              {[[5.0, 0.9], [9.0, 0.9], [5.0, 3.0], [9.0, 3.0]].map(([x, z], i) => (
                <Cube key={i} f={box(x, 0, z, 0.16, 2.45, 0.16, 'wood')} />
              ))}
              <Cube f={box(4.8, 2.35, 0.7, 4.4, 0.18, 2.5, 'wood')} filter="url(#tinyShadow)" />
              {/* 显示器 */}
              {(() => {
                const base = box(6.2, 2.54, 1.55, 1.6, 0.06, 0.7, 'rock');
                const stand = box(6.85, 2.6, 1.78, 0.3, 0.6, 0.22, 'rock');
                const scr = box(6.3, 3.1, 1.62, 1.5, 1.35, 0.16, 'rock');
                return (
                  <g>
                    <polygon points={stand.right.points} fill={stand.right.color} />
                    <polygon points={stand.left.points} fill={stand.left.color} />
                    <polygon points={base.top.points} fill={base.top.color} />
                    <polygon points={scr.right.points} fill="var(--iso-screen-dk)" />
                    <polygon points={scr.left.points} fill="url(#screenGrad)" />
                    <polygon points={scr.top.points} fill={scr.top.color} />
                    {/* 屏幕 UI */}
                    <path d={L(iso(6.4, 4.2, 1.79), iso(7.7, 4.2, 1.79))} stroke="var(--iso-window)" strokeWidth="3" opacity="0.9" strokeLinecap="round" />
                    <path d={L(iso(6.4, 3.92, 1.79), iso(7.35, 3.92, 1.79))} stroke="var(--iso-window)" strokeWidth="2.4" opacity="0.6" strokeLinecap="round" />
                    <circle cx={iso(7.55, 3.3, 1.79)[0]} cy={iso(7.55, 3.3, 1.79)[1]} r="3.5" fill="var(--iso-gold)" opacity="0.9" />
                    {/* 屏幕辉光：夜里更亮 */}
                    <ellipse cx={iso(7.05, 3.6, 1.8)[0]} cy={iso(7.05, 3.6, 1.8)[1]} rx="46" ry="34"
                      fill="url(#coolGlow)" opacity={isNight ? 0.75 : 0.3} />
                  </g>
                );
              })()}
              {/* 键盘 */}
              {(() => {
                const f = box(6.25, 2.54, 2.5, 1.7, 0.05, 0.55, 'rock');
                return (
                  <g>
                    <polygon points={f.right.points} fill={f.right.color} />
                    <polygon points={f.top.points} fill={f.top.color} />
                  </g>
                );
              })()}
              {/* 咖啡杯 */}
              {(() => {
                const c = iso(8.4, 2.54, 2.0);
                return (
                  <g>
                    <ellipse cx={c[0]} cy={c[1]} rx="6" ry="3.4" fill="var(--iso-window)" opacity="0.85" />
                    <ellipse cx={c[0]} cy={c[1] - 1} rx="4.6" ry="2.2" fill="var(--wood-r)" />
                  </g>
                );
              })()}
              <polygon points={poly([iso(4.7, 4.6, 0.6), iso(9.3, 4.6, 0.6), iso(9.3, 0, 3.5), iso(4.7, 0, 3.5)])} {...HIT} />
            </g>

            {/* ===== 教育背景：书架 ===== */}
            <g
              className={`iso-clickable ${glow('education')}`}
              data-label="教育背景"
              role="button"
              aria-label="查看教育背景"
              onMouseEnter={hover('education', '教育背景')}
              onMouseMove={move}
              onMouseLeave={leave}
              onClick={() => onClick('education')}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick('education'); }}
            >
              <g filter="url(#tinyShadow)">
                <Cube f={box(0.6, 0, 3.8, 1.35, 4.6, 4.4, 'wood')} />
              </g>
              {[1.5, 3.0].map((y, i) => (
                <polygon key={i} points={poly([iso(0.62, y, 3.85), iso(0.62, y, 8.15), iso(1.92, y, 8.15), iso(1.92, y, 3.85)])} fill="var(--wood-r)" opacity="0.75" />
              ))}
              {/* 彩色书脊 → 改用主题色系，换主题整体协调 */}
              {([[4.1, 'var(--iso-screen)', 1], [4.5, 'var(--iso-gold)', 0.9], [5.0, 'var(--iso-leaf)', 1.05], [5.7, 'var(--iso-rug)', 0.95], [6.4, 'var(--iso-grass-dk)', 1.1], [7.1, 'var(--iso-pot)', 0.9]] as [number, string, number][]).map(([z, c, h], i) => {
                const f = box(0.66, 3.0, z, 0.95, 1.4 * h, 0.3, 'wood');
                return (
                  <g key={i}>
                    <polygon points={f.right.points} fill={c} />
                    <polygon points={f.top.points} fill={c} opacity="0.85" />
                  </g>
                );
              })}
              {([[4.3, 'var(--iso-rug)', 1], [4.9, 'var(--iso-leaf-lt)', 0.85], [5.5, 'var(--iso-screen)', 1.05], [6.2, 'var(--iso-pot)', 0.95], [6.9, 'var(--iso-gold)', 1], [7.5, 'var(--iso-grass)', 0.9]] as [number, string, number][]).map(([z, c, h], i) => {
                const f = box(0.66, 1.5, z, 0.95, 1.35 * h, 0.3, 'wood');
                return (
                  <g key={i}>
                    <polygon points={f.right.points} fill={c} />
                    <polygon points={f.top.points} fill={c} opacity="0.85" />
                  </g>
                );
              })}
              {/* 顶部盆栽 */}
              <g transform={`translate(${iso(1.25, 4.6, 5.9)[0]} ${iso(1.25, 4.6, 5.9)[1]})`}>
                <path d="M-7 0 q-8 -14 -3 -20 q4 8 5 14" fill="var(--iso-leaf)" />
                <path d="M7 0 q8 -16 3 -22 q-4 9 -6 15" fill="var(--iso-leaf-lt)" />
                <path d="M0 0 q-4 -18 1 -25 q5 12 0 25" fill="var(--iso-leaf-lt)" />
              </g>
              <polygon points={poly([iso(0.4, 5.0, 3.6), iso(2.2, 5.0, 3.6), iso(2.2, 0, 8.4), iso(0.4, 0, 8.4)])} {...HIT} />
            </g>

            {/* ===== 关键成果：荣誉展示柜 ===== */}
            <g
              className={`iso-clickable ${glow('honors')}`}
              data-label="关键成果"
              role="button"
              aria-label="查看关键成果"
              onMouseEnter={hover('honors', '关键成果')}
              onMouseMove={move}
              onMouseLeave={leave}
              onClick={() => onClick('honors')}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick('honors'); }}
            >
              {/* 柜体：木框 + 深色背板 */}
              <polygon points={poly([iso(8.15, 5.95, 0.05), iso(11.55, 5.95, 0.05), iso(11.55, 3.15, 0.05), iso(8.15, 3.15, 0.05)])}
                fill="var(--wood-l)" stroke="var(--wood-r)" strokeWidth="1.2" />
              <polygon points={poly([iso(8.4, 5.7, 0.06), iso(11.3, 5.7, 0.06), iso(11.3, 3.4, 0.06), iso(8.4, 3.4, 0.06)])}
                fill="var(--iso-screen-dk)" opacity="0.22" />
              {/* 两层隔板 */}
              <path d={L(iso(8.4, 4.5, 0.07), iso(11.3, 4.5, 0.07))} stroke="var(--wood-t)" strokeWidth="3" />
              <path d={L(iso(8.4, 4.5, 0.07), iso(11.3, 4.5, 0.07))} stroke="var(--iso-gold)" strokeWidth="1" opacity="0.55" />
              <path d={L(iso(8.4, 3.42, 0.07), iso(11.3, 3.42, 0.07))} stroke="var(--wood-t)" strokeWidth="2.4" />

              {/* 上层：奖杯（坐在隔板上） */}
              <ellipse cx={iso(9.9, 4.62, 0.09)[0]} cy={iso(9.9, 4.62, 0.09)[1]} rx="30" ry="20"
                fill="url(#goldGlow)" opacity={isNight ? 0.9 : 0.5} />
              <g transform={`translate(${iso(9.9, 4.6, 0.1)[0]} ${iso(9.9, 4.6, 0.1)[1]})`}>
                <ellipse cx="0" cy="1" rx="13" ry="4" fill="#000" opacity="0.18" />
                <rect x="-12" y="-5" width="24" height="6" rx="1.6" fill="url(#goldGrad)" />
                <rect x="-3.2" y="-16" width="6.4" height="11" fill="var(--iso-gold)" />
                <path d="M-13 -34 L13 -34 L9.6 -17 Q0 -11 -9.6 -17 Z" fill="url(#goldGrad)" stroke="var(--iso-gold)" strokeWidth="1" />
                <path d="M-13 -32 Q-24 -29 -19 -19 Q-15 -25 -12 -24 M13 -32 Q24 -29 19 -19 Q15 -25 12 -24"
                  fill="none" stroke="var(--iso-gold)" strokeWidth="2.4" />
                <circle cx="0" cy="-24" r="3.2" fill="var(--iso-window)" opacity="0.9" />
              </g>

              {/* 上层右侧：一枚立牌 */}
              <polygon points={poly([iso(10.75, 4.55, 0.08), iso(11.2, 4.55, 0.08), iso(11.2, 3.95, 0.08), iso(10.75, 3.95, 0.08)])}
                fill="var(--room-t)" stroke="var(--iso-gold)" strokeWidth="0.9" opacity="0.95" />

              {/* 下层：三本证书并排 */}
              {[8.62, 9.24, 9.86].map((xx, i) => (
                <g key={i}>
                  <polygon points={poly([iso(xx, 4.42, 0.08), iso(xx + 0.5, 4.42, 0.08), iso(xx + 0.5, 3.55, 0.08), iso(xx, 3.55, 0.08)])}
                    fill="var(--room-t)" stroke="var(--room-r)" strokeWidth="0.8" />
                  <path d={L(iso(xx + 0.09, 4.1, 0.085), iso(xx + 0.41, 4.1, 0.085))} stroke="var(--iso-gold)" strokeWidth="1.1" opacity="0.7" />
                  <path d={L(iso(xx + 0.09, 3.92, 0.085), iso(xx + 0.34, 3.92, 0.085))} stroke="var(--room-r)" strokeWidth="0.8" opacity="0.6" />
                </g>
              ))}
              <polygon points={poly([iso(8.0, 6.1, 0), iso(11.7, 6.1, 0), iso(11.7, 3.0, 0), iso(8.0, 3.0, 0)])} {...HIT} />
            </g>

            {/* ===== 过往经历：墙面相框 ===== */}
            <g
              className={`iso-clickable ${glow('career')}`}
              data-label="过往经历"
              role="button"
              aria-label="查看过往经历"
              onMouseEnter={hover('career', '过往经历')}
              onMouseMove={move}
              onMouseLeave={leave}
              onClick={() => onClick('career')}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick('career'); }}
            >
              {([[1.1, 4.8, 'var(--iso-screen)'], [2.9, 5.05, 'var(--iso-leaf)'], [4.7, 4.6, 'var(--iso-gold)']] as [number, number, string][]).map(([z, y, tint], i) => (
                <g key={i} filter="url(#tinyShadow)">
                  <polygon points={poly([iso(0.05, y, z), iso(0.05, y, z + 1.4), iso(0.05, y - 1.6, z + 1.4), iso(0.05, y - 1.6, z)])}
                    fill="var(--room-t)" stroke="var(--room-r)" strokeWidth="1.5" />
                  <polygon points={poly([iso(0.06, y - 0.18, z + 0.2), iso(0.06, y - 0.18, z + 1.2), iso(0.06, y - 1.42, z + 1.2), iso(0.06, y - 1.42, z + 0.2)])}
                    fill={tint} opacity="0.78" />
                  <circle cx={iso(0.07, y - 0.9, z + 0.7)[0]} cy={iso(0.07, y - 0.9, z + 0.7)[1]} r="4" fill="var(--iso-window)" opacity="0.5" />
                </g>
              ))}
              <polygon points={poly([iso(0, 5.3, 0.8), iso(0, 5.3, 6.4), iso(0, 2.6, 6.4), iso(0, 2.6, 0.8)])} {...HIT} />
            </g>

            {/* ===== 联系方式：绿植 + 联系卡 ===== */}
            <g
              className={`iso-clickable ${glow('contact')}`}
              data-label="联系方式"
              role="button"
              aria-label="查看联系方式"
              onMouseEnter={hover('contact', '联系方式')}
              onMouseMove={move}
              onMouseLeave={leave}
              onClick={() => onClick('contact')}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick('contact'); }}
            >
              {(() => {
                const pot = box(0.7, 0, 8.2, 0.9, 0.85, 0.9, 'pot');
                return (
                  <g filter="url(#tinyShadow)">
                    <polygon points={pot.right.points} fill={pot.right.color} />
                    <polygon points={pot.left.points} fill={pot.left.color} />
                    <polygon points={pot.top.points} fill={pot.top.color} />
                  </g>
                );
              })()}
              <g transform={`translate(${iso(1.15, 0.85, 8.65)[0]} ${iso(1.15, 0.85, 8.65)[1]})`}>
                <path d="M0 0 Q-26 -20 -16 -46 Q-2 -30 0 0" fill="var(--iso-leaf)" />
                <path d="M0 0 Q24 -24 16 -50 Q2 -32 0 0" fill="var(--iso-leaf-lt)" />
                <path d="M0 0 Q-8 -34 3 -58 Q12 -34 0 0" fill="var(--iso-leaf)" />
              </g>
              {(() => {
                const f = box(7.7, 2.54, 2.6, 1.1, 0.03, 0.7, 'rock');
                return (
                  <g>
                    <polygon points={f.right.points} fill={f.right.color} />
                    <polygon points={f.top.points} fill="var(--room-t)" stroke="var(--room-r)" strokeWidth="0.8" />
                    <path d={L(iso(7.85, 2.58, 2.75), iso(8.6, 2.58, 2.75))} stroke="var(--iso-screen)" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
                  </g>
                );
              })()}
              <polygon points={poly([iso(0.4, 2.0, 7.9), iso(2.1, 2.0, 7.9), iso(2.1, 0, 9.7), iso(0.4, 0, 9.7)])} {...HIT} />
            </g>
          </g>
        )}
      </svg>

      {/* 暗角：随主题强度变化 */}
      <div className="iso-vignette" aria-hidden="true" />
    </div>
  );
}
