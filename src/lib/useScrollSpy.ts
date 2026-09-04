'use client';

import { useEffect, useState } from 'react';

/**
 * 滚动监听（scroll spy）—— 判断当前视口处于哪个区块
 *
 * 判定规则（v2，修复矮区块亮不起来）：
 *   从后往前遍历区块，优先命中「跨越判定线」的区块（top<=line 且 bottom>line），
 *   它就是当前主导视口的区块；若没有区块恰好跨越判定线（区块间有空隙），
 *   兜底取「顶部已越过判定线」的最后一个区块。
 *
 * 踩过的坑：
 *   - 从前往后遍历 + break：滞后一档
 *   - 只用「顶部越线」：矮区块（about）滚到顶部时，前面更高的
 *     区块（skills）仍「最后越线」被选走，矮区块亮不起来 —— 已修复
 *   - IntersectionObserver：多区块同时可见时来回跳
 *
 * @param ids      要监听的区块 id，顺序需与页面从上到下一致
 * @param offsetRatio 判定线距视口顶部比例，默认 1/3
 * @returns        当前区块 id；都没滚到时为 null（首页项激活）
 */
export function useScrollSpy(ids: readonly string[], offsetRatio = 1 / 3): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (ids.length === 0) return;

    let raf = 0;

    const compute = () => {
      const line = window.innerHeight * offsetRatio;

      // 滚到文档底部时强制激活最后一个区块
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      // 从后往前找「主导视口」的区块
      let current: string | null = null;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        const bottom = top + el.offsetHeight;
        // 区块跨越判定线 → 当前主导
        if (top <= line && bottom > line) {
          current = ids[i];
          break;
        }
        // 兜底：顶部已越线且尚无命中
        if (top <= line && !current) current = ids[i];
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        compute();
      });
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, offsetRatio]);

  return activeId;
}
