'use client';

/**
 * 落福 —— 每次回到小岛时的一阵轻雨
 *
 * 不再让单枚福袋从顶上直坠，改为小尺寸福袋与爱心交错缓落：
 * 外层负责匀速下落，内层负责左右轻摆与轻转，两层叠加才柔。
 * 只在回到视野（小岛态）时短暂出现，落完即卸载，会话内不会堆积 DOM。
 */

import { useEffect, useMemo, useState } from 'react';

type Glyph = 'bag' | 'heart' | 'dot';

interface Drop {
  id: number;
  glyph: Glyph;
  left: number;
  size: number;
  delay: number;
  dur: number;
  sway: number;
  amp: number;
  rot: number;
  peak: number;
}

/** 线性同余伪随机：同一 playKey 得到同一场雨，避免每次抖动不一 */
function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildDrops(playKey: number, count: number): Drop[] {
  const rand = rng(playKey * 7919 + 104729);
  const drops: Drop[] = [];

  for (let i = 0; i < count; i += 1) {
    const r = rand();
    const glyph: Glyph = r < 0.5 ? 'bag' : r < 0.8 ? 'heart' : 'dot';
    const big = glyph === 'bag' && rand() > 0.74;
    const size =
      glyph === 'dot' ? 4 + rand() * 3.5 : big ? 40 + rand() * 8 : glyph === 'bag' ? 25 + rand() * 9 : 15 + rand() * 7;

    drops.push({
      id: i,
      glyph,
      left: 4 + rand() * 92,
      size,
      delay: rand() * 3.6,
      dur: 7.4 + rand() * 3.4,
      sway: 3.2 + rand() * 2.4,
      amp: 10 + rand() * 18,
      rot: 5 + rand() * 7,
      peak: glyph === 'dot' ? 0.32 + rand() * 0.2 : 0.5 + rand() * 0.34,
    });
  }

  return drops.sort((a, b) => a.delay - b.delay);
}

const HEART_D =
  'M16 29S2.6 20.2 2.6 10.9C2.6 5.9 6.4 2.4 10.6 2.4c2.6 0 4.5 1.3 5.4 2.7.9-1.4 2.8-2.7 5.4-2.7 4.2 0 8 3.5 8 8.5C29.4 20.2 16 29 16 29Z';

function GlyphSvg({ glyph, size }: { glyph: Glyph; size: number }) {
  if (glyph === 'dot') {
    return (
      <svg viewBox="0 0 8 8" width={size} height={size} role="presentation">
        <circle cx="4" cy="4" r="3.4" fill="#d9b25c" opacity="0.85" />
      </svg>
    );
  }

  if (glyph === 'heart') {
    return (
      <svg viewBox="0 0 32 30" width={size} height={size * 0.94} role="presentation">
        <defs>
          <linearGradient id={`hr${size}`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#e2705c" />
            <stop offset="58%" stopColor="#c9483a" />
            <stop offset="100%" stopColor="#a3332a" />
          </linearGradient>
        </defs>
        <path d={HEART_D} fill={`url(#hr${size})`} />
        <ellipse cx="10.4" cy="9.4" rx="3" ry="2.2" fill="#fff" opacity="0.34" transform="rotate(-28 10.4 9.4)" />
      </svg>
    );
  }

  const h = size * 1.15;
  return (
    <svg viewBox="0 0 40 48" width={size} height={h} role="presentation">
      <defs>
        <linearGradient id={`bg${size}`} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor="#e2765f" />
          <stop offset="38%" stopColor="#c8402f" />
          <stop offset="100%" stopColor="#8b1d16" />
        </linearGradient>
        <linearGradient id={`gd${size}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f9e6b0" />
          <stop offset="100%" stopColor="#c39738" />
        </linearGradient>
      </defs>

      {/* 提绳：两道向上收拢的弧 + 结，读作系口绳而不像果柄 */}
      <path
        d="M15.4 8.4c0-3.6 2-5.6 4.6-5.6s4.6 2 4.6 5.6"
        fill="none"
        stroke={`url(#gd${size})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="20" cy="2.4" r="1.4" fill="none" stroke={`url(#gd${size})`} strokeWidth="1" />

      {/* 袋身：窄口束腰，向下外扩成圆底 —— 口袋而不是果子 */}
      <path
        d="M14.4 13.2C12 21 5.4 25.2 5.8 31.2c.5 7 6.4 11 14.2 11s13.7-4 14.2-11c.4-6-6.2-10.2-8.6-18Z"
        fill={`url(#bg${size})`}
      />
      {/* 底部收口的暗面，给一点体积 */}
      <path
        d="M5.8 31.2c.5 7 6.4 11 14.2 11s13.7-4 14.2-11c-2.6 4.6-7.6 7.4-14.2 7.4s-11.6-2.8-14.2-7.4Z"
        fill="#6d150f"
        opacity="0.32"
      />

      {/* 束口金边：宽度明显窄于腹身 */}
      <rect x="13.1" y="9.2" width="13.8" height="4.6" rx="2.3" fill={`url(#gd${size})`} />
      {/* 束口两侧的褶 */}
      <path
        d="M13.6 13.6l-1.5 2.6M26.4 13.6l1.5 2.6"
        stroke={`url(#gd${size})`}
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* 两侧短飘带 */}
      <path d="M12.4 14.6c-3 2-4.4 4.8-4.1 8" stroke={`url(#gd${size})`} strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.85" />
      <path d="M27.6 14.6c3 2 4.4 4.8 4.1 8" stroke={`url(#gd${size})`} strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.85" />

      {/* 福字 */}
      {size >= 24 && (
        <text
          x="20"
          y="31.6"
          textAnchor="middle"
          fontSize={size >= 34 ? 12 : 9.6}
          fontWeight="700"
          fill={`url(#gd${size})`}
          style={{ fontFamily: 'var(--font-display, serif)' }}
        >
          福
        </text>
      )}

      {/* 左上高光 */}
      <ellipse cx="13.8" cy="25" rx="2.4" ry="4.2" fill="#fff" opacity="0.18" transform="rotate(-26 13.8 25)" />
    </svg>
  );
}

export function BlessRain({ playKey, active }: { playKey: number; active: boolean }) {
  const [on, setOn] = useState(false);
  const [count, setCount] = useState(16);

  useEffect(() => {
    if (!active) {
      setOn(false);
      return;
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setOn(false);
      return;
    }
    setCount(window.innerWidth <= 720 ? 14 : 22);
    setOn(true);
    const t = window.setTimeout(() => setOn(false), 11800);
    return () => window.clearTimeout(t);
  }, [active, playKey]);

  const drops = useMemo(() => (on ? buildDrops(playKey, count) : []), [on, playKey, count]);

  if (!on) return null;

  return (
    <div className="bless-rain" aria-hidden="true" key={playKey}>
      {drops.map((d) => (
        <span
          key={d.id}
          className="bless-drop"
          style={
            {
              left: `${d.left}%`,
              '--dur': `${d.dur}s`,
              '--delay': `${d.delay}s`,
              '--peak': d.peak,
            } as React.CSSProperties
          }
        >
          <span
            className="bless-sway"
            style={
              {
                '--sway': `${d.sway}s`,
                '--amp': `${d.amp}px`,
                '--rot': `${d.rot}deg`,
                '--delay': `${d.delay}s`,
              } as React.CSSProperties
            }
          >
            <GlyphSvg glyph={d.glyph} size={d.size} />
          </span>
        </span>
      ))}
    </div>
  );
}
