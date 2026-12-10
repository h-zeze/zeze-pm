'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Boxes } from 'lucide-react';
import Link from 'next/link';
import { site } from '@/data/site';
import { NORMAL_TABS, type NormalTabId } from '@/data/normal';
import { ProfilePanel } from './ProfilePanel';
import { CareerPanel } from './CareerPanel';
import { CasesPanel } from './CasesPanel';
import { ContactPanel } from './ContactPanel';
import { ThemeSwitch } from './ThemeSwitch';
import { useReveal } from './useReveal';

/**
 * 普通模式 —— 应用式 tab 布局
 *
 * 与首页 2.5D 场景是两套并行界面：这里不再是长页铺开，
 * 而是四个面板一次只显示一个，由底部居中的悬浮 tab 条切换。
 *
 * 交互约定：
 *   - 点击 tab / 左右方向键 / Alt+1..4 切换面板
 *   - hash 同步（#about / #career / #cases / #contact），刷新与分享能定位到对应面板
 *   - 面板切换时视窗独立滚动，页面本身不滚动；切换后回到面板顶部
 *   - 视觉与 2.5D 场景同源：纸白、墨黑、金线，由 normal.css 的 --nm-* 变量驱动
 */
export function NormalTabs({ initialTab }: { initialTab?: NormalTabId }) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<NormalTabId>(initialTab ?? 'about');
  const [dir, setDir] = useState(1);
  const [progress, setProgress] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // 面板内块级内容的滚动入场（切换面板即重新编排）
  useReveal(viewportRef, tab);

  const index = NORMAL_TABS.findIndex((t) => t.id === tab);
  const currentTab = NORMAL_TABS[index] ?? NORMAL_TABS[0];

  const select = useCallback(
    (next: NormalTabId, fromKeyboard = false) => {
      if (next === tab) return;
      const cur = NORMAL_TABS.findIndex((t) => t.id === tab);
      const nxt = NORMAL_TABS.findIndex((t) => t.id === next);
      setDir(nxt > cur ? 1 : -1);
      setTab(next);
      if (fromKeyboard) {
        // 键盘切换时把焦点移到目标 tab，屏幕阅读器与可见焦点保持一致
        requestAnimationFrame(() => tabRefs.current[next]?.focus());
      }
    },
    [tab],
  );

  // hash 同步：进入与前进后退时读取
  const hashSeeded = useRef(false);
  useEffect(() => {
    const readHash = () => {
      const id = window.location.hash.replace('#', '');
      if (NORMAL_TABS.some((t) => t.id === id)) {
        hashSeeded.current = true;
        setTab(id as NormalTabId);
      }
    };
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  // 切换面板后写回 hash（用 replaceState，避免污染历史栈）
  // 首次渲染若地址里已带合法 hash，则以地址为准，不覆盖
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!hashSeeded.current && NORMAL_TABS.some((t) => t.id === id)) return;
    hashSeeded.current = true;
    const url = `${window.location.pathname}${window.location.search}#${tab}`;
    window.history.replaceState(null, '', url);
  }, [tab]);

  // 切换后视窗回到顶部
  useEffect(() => {
    viewportRef.current?.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }, [tab, reduce]);

  // 顶部金线：反映当前面板的阅读进度
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max <= 0 ? 0 : Math.min(1, Math.max(0, el.scrollTop / max)));
      // 供装饰大序号的轻微视差使用（CSS 里按 0.055 的系数消费）
      el.style.setProperty('--nm-scroll-y', String(el.scrollTop));
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', onScroll);
      ro.disconnect();
    };
  }, [tab]);

  // 键盘：左右方向键切 tab；Alt+数字直达
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return;

      if (e.altKey && /^[1-4]$/.test(e.key)) {
        const t = NORMAL_TABS[Number(e.key) - 1];
        if (t) {
          e.preventDefault();
          select(t.id, true);
        }
        return;
      }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      // 只在焦点位于 tab 条内或页面空白时响应，避免打断文本浏览
      const inTablist = target?.closest('[role="tablist"]');
      if (!inTablist) return;
      e.preventDefault();
      const next = NORMAL_TABS[(index + (e.key === 'ArrowRight' ? 1 : -1) + NORMAL_TABS.length) % NORMAL_TABS.length];
      select(next.id, true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, select]);

  return (
    <div className="nm-shell">
      <h1 className="sr-only">{site.logo} · {site.title} · 作品集</h1>

      {/* 顶栏：品牌 + 当前页说明 + 返回场景 */}
      <header className="nm-topbar">
        <Link href="/normal" prefetch={false} className="nm-brand" aria-label={`${site.logo} 作品集`}>
          <span className="nm-brand-mark">{site.logo}</span>
          <span className="nm-brand-sub">{site.role}</span>
        </Link>

        <span className="nm-topbar-caption" aria-live="polite">
          <i className="nm-topbar-dot" aria-hidden="true" />
          {currentTab.en} · {currentTab.caption}
        </span>

        <div className="nm-topbar-right">
          <ThemeSwitch />
          <Link href="/" prefetch={false} className="nm-pill">
            <Boxes className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
            返回 2.5D 房间
          </Link>
        </div>
      </header>

      {/* 面板视窗 */}
      <div className="nm-viewport" ref={viewportRef}>
        <span className="nm-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
        <div className="nm-panel" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              className="nm-panel-fade"
              initial={reduce ? false : { opacity: 0, y: 14 * dir }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 * dir }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {tab === 'about' && <ProfilePanel onGoCases={() => select('cases')} />}
              {tab === 'career' && <CareerPanel />}
              {tab === 'cases' && <CasesPanel />}
              {tab === 'contact' && <ContactPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 底部居中悬浮 tab 条 */}
      <div className="nm-tabbar-wrap">
        <div className="nm-tabbar" role="tablist" aria-label="内容切换" aria-orientation="horizontal">
          {NORMAL_TABS.map((t, i) => {
            const selected = t.id === tab;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                ref={(el) => { tabRefs.current[t.id] = el; }}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  select(t.id);
                  // 重复点击当前页时回到顶部，等于「回到开头」
                  if (t.id === tab) viewportRef.current?.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
                }}
                className="nm-tab"
              >
                {selected && (
                  <motion.span
                    layoutId="nm-tab-pill"
                    className="nm-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="nm-tab-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="nm-tab-ico">
                  <Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="nm-tab-label">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
