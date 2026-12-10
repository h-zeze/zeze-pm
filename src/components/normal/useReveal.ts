'use client';

import { useEffect } from 'react';

/**
 * 滚动入场
 *
 * 给面板里的「块」依次挂 .nm-reveal，进入视口后加 .is-in。
 * 实现用 scroll + rAF 判定，不用 IntersectionObserver：
 * 快速滚动（滚轮一次到底、锚点跳转）时 IO 可能整段越过而不回调，
 * 造成已滑到上方却仍是 opacity:0 的残留。逐块 rect 判断没有这个问题。
 *
 * 两条讲究：
 *   1. 首屏已可见的块直接置为可见，避免打开面板时闪一下；
 *   2. 每块只触发一次，滚回去不再重放。
 *
 * reduced-motion 下 CSS 已强制可见，这里直接返回，不做任何观察。
 */
export function useReveal(
  rootRef: React.RefObject<HTMLElement | null>,
  dep: string,
  selector = '.nm-panel-fade > div > *:not(.nm-panel-mark)',
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const blocks = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (!blocks.length) return;

    const view = root.getBoundingClientRect();

    blocks.forEach((el, i) => {
      el.classList.add('nm-reveal');
      const r = el.getBoundingClientRect();
      if (r.top < view.bottom && r.bottom > view.top) {
        el.style.transitionDelay = `${Math.min(i * 55, 260)}ms`;
        el.classList.add('is-in');
        window.setTimeout(() => {
          el.style.transitionDelay = '';
        }, 900);
      }
    });

    let raf = 0;
    const check = () => {
      raf = 0;
      const box = root.getBoundingClientRect();
      for (const el of blocks) {
        if (el.classList.contains('is-in')) continue;
        const r = el.getBoundingClientRect();
        if (r.top < box.bottom - box.height * 0.06) {
          el.classList.add('is-in');
        }
      }
    };
    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(check);
    };

    check();
    root.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // 切换面板时内容高度会变，补一次
    const t = window.setTimeout(check, 320);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
      root.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [rootRef, dep, selector]);
}
