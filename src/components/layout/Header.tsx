'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, sectionOrder, site } from '@/data/site';
import { useScrollSpy } from '@/lib/useScrollSpy';

/**
 * 顶部导航
 * - sticky + 毛玻璃底
 * - 桌面端横排导航；lg 以下收进抽屉式菜单
 * - 当前位置三重冗余指示（文字 + 下划线/竖条 + aria-current）
 * - 案例详情页（/cases/ 下）不显示全局顶部导航
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isCasePage, setIsCasePage] = useState(false);

  useEffect(() => {
    setIsCasePage(!!pathname && pathname.startsWith('/cases/'));
  }, [pathname]);

  const activeSection = useScrollSpy(sectionOrder);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (sectionId: string | null) => sectionId === activeSection;

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-[14px] backdrop-saturate-150
                  transition-[background-color,border-color] duration-200
                  ${scrolled ? 'border-b border-line-soft bg-white/85' : 'border-b border-transparent bg-white/60'}
                  ${isCasePage ? 'hidden' : ''}`}
    >
      <div className="shell flex h-16 items-center gap-9">
        <Link href="/" className="flex min-h-[44px] items-center gap-[11px] no-underline">
          <span
            className="grid h-[29px] min-w-[72px] place-items-center rounded-md bg-fg px-2
                       font-display text-[13px] font-bold tracking-[-0.04em] text-white shadow-e1"
          >
            {site.logo}
          </span>
          {site.role && (
            <span className="font-mono text-[11px] font-medium uppercase tracking-caps text-muted">
              {site.role}
            </span>
          )}
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navItems.map((item) => {
            const active = isActive(item.sectionId);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex min-h-[44px] items-center rounded-sm px-[13px] text-sm
                            no-underline transition-colors duration-200
                            ${
                              active
                                ? 'font-semibold text-fg'
                                : 'font-medium text-muted hover:bg-surface-2 hover:text-fg'
                            }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-[13px] bottom-[9px] h-[2px]
                              origin-left rounded-full bg-accent
                              transition-transform duration-200 ease-out
                              ${active ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          className="ml-auto grid h-11 w-11 place-items-center rounded-sm border border-line
                     bg-white text-fg shadow-e1 transition-colors hover:bg-surface lg:hidden"
        >
          {open ? (
            <X className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Menu className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-line-soft bg-white/95 backdrop-blur-[14px] lg:hidden"
        >
          <nav className="shell flex flex-col gap-1 py-4" aria-label="移动端导航">
            {navItems.map((item) => {
              const active = isActive(item.sectionId);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex min-h-[44px] items-center rounded-sm pl-4 pr-3
                              text-[15px] no-underline transition-colors
                              ${
                                active
                                  ? 'bg-accent-soft font-semibold text-fg'
                                  : 'font-medium text-fg-2 hover:bg-surface-2 hover:text-fg'
                              }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full
                                bg-accent transition-opacity duration-200
                                ${active ? 'opacity-100' : 'opacity-0'}`}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
