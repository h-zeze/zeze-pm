'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Palette, Check } from 'lucide-react';
import {
  NM_THEMES,
  NM_THEME_KEY,
  applyNmTheme,
  isNmDark,
  isNmThemeId,
  type NmTheme,
  type NmThemeId,
} from '@/data/nmTheme';

/**
 * 配色切换器
 *
 * 九套方案分两组（纸面 / 暗色）。选中时以按钮为圆心做一次墨迹扩散
 * 覆盖视口（View Transitions），不支持该 API 的浏览器直接瞬时换色，
 * prefers-reduced-motion 下也走瞬时路径。
 *
 * 选择写 localStorage，首屏由 layout 的内联脚本在水合前先套上，避免闪白。
 */
export function ThemeSwitch() {
  const [theme, setTheme] = useState<NmThemeId>('paper');
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(NM_THEME_KEY);
    if (isNmThemeId(saved)) setTheme(saved);
  }, []);

  // 多标签页同步
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== NM_THEME_KEY) return;
      const next = isNmThemeId(e.newValue) ? e.newValue : 'paper';
      setTheme(next);
      applyNmTheme(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // 点击外部 / Esc 收起
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const commit = useCallback((id: NmThemeId) => {
    setTheme(id);
    applyNmTheme(id);
    window.localStorage.setItem(NM_THEME_KEY, id);
  }, []);

  /** 以按钮位置为圆心换色；不支持 View Transitions 时直接换 */
  const pick = (id: NmThemeId) => {
    setOpen(false);
    if (id === theme) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startView = (
      document as Document & { startViewTransition?: (cb: () => void) => unknown }
    ).startViewTransition;
    if (reduce || typeof startView !== 'function') {
      commit(id);
      return;
    }

    const rect = btnRef.current?.getBoundingClientRect();
    const root = document.documentElement;
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 80;
    const y = rect ? rect.top + rect.height / 2 : 40;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.style.setProperty('--nm-vt-x', `${Math.round(x)}px`);
    root.style.setProperty('--nm-vt-y', `${Math.round(y)}px`);
    root.style.setProperty('--nm-vt-r', `${Math.ceil(r)}px`);

    startView.call(document, () => commit(id));
  };

  const current = NM_THEMES.find((t) => t.id === theme) ?? NM_THEMES[0];
  const groups: NmTheme['group'][] = ['纸面', '暗色'];

  return (
    <div className="nm-theme" ref={boxRef}>
      <button
        ref={btnRef}
        type="button"
        className="nm-pill nm-theme-btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`配色方案：${current.label}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="nm-theme-swatch" aria-hidden="true">
          <i style={{ background: current.swatch[0] }} />
          <i style={{ background: current.swatch[1] }} />
        </span>
        <Palette className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
        <span className="nm-theme-label">{current.label}</span>
      </button>

      {open && (
        <div className="nm-theme-pop" role="menu" aria-label="选择配色方案">
          {groups.map((g) => (
            <div key={g} className="nm-theme-group">
              <span className="nm-theme-glabel" aria-hidden="true">
                {g}
              </span>
              {NM_THEMES.filter((t) => t.group === g).map((t) => {
                const on = t.id === theme;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={on}
                    className="nm-theme-opt"
                    onClick={() => pick(t.id)}
                  >
                    <span className="nm-theme-sw" aria-hidden="true">
                      <i style={{ background: t.swatch[0] }} />
                      <i style={{ background: t.swatch[1] }} />
                    </span>
                    <span className="nm-theme-txt">
                      <b>{t.label}</b>
                      <em>{t.hint}</em>
                    </span>
                    {on && (
                      <Check
                        className="h-3.5 w-3.5 nm-theme-check"
                        strokeWidth={2.4}
                        aria-hidden="true"
                        style={{ color: isNmDark(t.id) ? 'var(--nm-gold)' : 'var(--nm-ink)' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
