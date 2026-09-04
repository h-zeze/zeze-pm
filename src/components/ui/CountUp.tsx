'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/**
 * 数字增长动效 —— 滚动进入视口时从 0 涨到目标值
 *
 * 支持：整数（10）、带 + 后缀（10+）、百分比（95%）、小数（1.5）。
 * reduced-motion：直接显示最终值，不动画。
 * a11y：动画元素 aria-hidden，旁边用 sr-only 给出静态最终文本。
 */
export function CountUp({
  value,
  duration = 1.1,
  className = '',
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const [display, setDisplay] = useState('0');

  // 解析数值与后缀（如 "10+" -> num=10, suffix="+"；"95%" -> num=95, suffix="%"）
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const hasDecimal = match ? match[1].includes('.') : false;

  useEffect(() => {
    // 未进入视口：保持初始 0（不提前显示最终值）
    if (!inView) {
      setDisplay('0');
      return;
    }
    // reduced-motion：直接显示最终值，不动画
    if (reduce) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const cur = target * eased;
      setDisplay(hasDecimal ? cur.toFixed(1) : Math.round(cur).toString());
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target, duration, hasDecimal]);

  return (
    <span ref={ref} className={className} aria-hidden="true">
      {display}
      {suffix}
    </span>
  );
}
