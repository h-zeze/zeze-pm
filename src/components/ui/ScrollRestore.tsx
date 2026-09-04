'use client';

import { useLayoutEffect } from 'react';

/**
 * 禁用浏览器滚动恢复 + 每次页面显示都滚到顶部
 * 解决：首次打开页面时浏览器自动恢复上次滚动位置的问题
 */
export function ScrollRestore() {
  // 1. 禁用浏览器原生的滚动恢复（防止 bfcache 恢复旧位置）
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // 2. pageshow 事件处理 bfcache（浏览器前进/后退恢复页面时）
  useLayoutEffect(() => {
    const onPageShow = () => {
      // 延迟一帧确保在浏览器恢复滚动位置之后执行
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  return null;
}
