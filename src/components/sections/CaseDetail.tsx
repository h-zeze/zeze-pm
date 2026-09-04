'use client';

import { useEffect, useLayoutEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, Lightbulb, BarChart3, Monitor } from 'lucide-react';
import { isPlaceholder, phText } from '@/data/site';
import type { CaseStudy } from '@/data/cases';
import { CountUp } from '@/components/ui/CountUp';

/**
 * 案例详情页 —— 大厂式「结论先行 + 配图位 + 产品查看 tab」
 */

export function CaseDetail({ data }: { data: CaseStudy }) {
  const hasProductView = data.productView && data.productView.length > 0;
  const blockIds = data.blocks.map((b) => `block-${b.no}`);
  const productId = hasProductView ? ['product-view'] : [];
  const ids = ['summary', ...blockIds, ...productId];
  const active = useCaseSpy(ids);
  const [previewIdx, setPreviewIdx] = useState<number | null>(null);

  useLayoutEffect(() => {
    // 禁用浏览器滚动恢复 + 同步滚到顶部，确保每次进页面都在顶部概览
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  /* lightbox 键盘支持：Esc 关闭，左右箭头切换 */
  useEffect(() => {
    if (previewIdx === null || !hasProductView) return;
    const pv = data.productView!;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewIdx(null);
      if (e.key === 'ArrowLeft') setPreviewIdx((i) => (i !== null ? Math.max(0, i - 1) : null));
      if (e.key === 'ArrowRight') setPreviewIdx((i) => (i !== null ? Math.min(pv.length - 1, i + 1) : null));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewIdx, hasProductView, data.productView]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 24;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  return (
    <article className="shell max-w-shell pb-16 pt-12 lg:pb-16">
      {/* 移动端返回按钮 */}
      <Link
        href="/#cases"
        className="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm text-sm font-medium text-muted no-underline transition-colors hover:text-fg lg:hidden"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        返回案例列表
      </Link>
      <nav className="case-tabbar" aria-label="案例章节">
        <button onClick={() => go('summary')} className={active === 'summary' ? 'on' : ''} aria-label="概览">00</button>
        {data.blocks.map((b) => (
          <button key={b.no} onClick={() => go(`block-${b.no}`)} className={active === `block-${b.no}` ? 'on' : ''} aria-label={b.title}>
            {b.no}
          </button>
        ))}
        {hasProductView && (
          <button onClick={() => go('product-view')} className={active === 'product-view' ? 'on' : ''} aria-label="产品查看">
            <Monitor className="h-3.5 w-3.5" />
          </button>
        )}
      </nav>

      <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-14 lg:items-start">
        {/* 左侧目录 */}
        <aside className="case-aside hidden lg:block">
          <Link
            href="/#cases"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm text-sm font-medium text-muted no-underline transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            返回案例列表
          </Link>
          <ol className="mt-6 space-y-0.5 border-l border-line-soft pl-0">
            <li>
              <a
                href="#summary"
                onClick={(e) => { e.preventDefault(); go('summary'); }}
                className={`flex items-center gap-2.5 rounded-md border-l-2 px-3 py-2 text-[13.5px] transition-colors ${active === 'summary' ? 'border-accent bg-accent-soft font-semibold text-fg' : 'border-transparent text-muted hover:bg-surface hover:text-fg'}`}
              >
                <span className="font-mono text-[11px] text-meta">00</span> 概览
              </a>
            </li>
            {data.blocks.map((b) => (
              <li key={b.no}>
                <a
                  href={`#block-${b.no}`}
                  onClick={(e) => { e.preventDefault(); go(`block-${b.no}`); }}
                  className={`flex items-center gap-2.5 rounded-md border-l-2 px-3 py-2 text-[13.5px] transition-colors ${active === `block-${b.no}` ? 'border-accent bg-accent-soft font-semibold text-fg' : 'border-transparent text-muted hover:bg-surface hover:text-fg'}`}
                >
                  <span className="font-mono text-[11px] text-meta">{b.no}</span> {b.title}
                </a>
              </li>
            ))}
            {hasProductView && (
              <li>
                <a
                  href="#product-view"
                  onClick={(e) => { e.preventDefault(); go('product-view'); }}
                  className={`flex items-center gap-2.5 rounded-md border-l-2 px-3 py-2 text-[13.5px] transition-colors ${active === 'product-view' ? 'border-accent bg-accent-soft font-semibold text-fg' : 'border-transparent text-muted hover:bg-surface hover:text-fg'}`}
                >
                  <Monitor className="h-3.5 w-3.5 text-meta" /> 产品查看
                </a>
              </li>
            )}
          </ol>
        </aside>

        {/* 右侧主内容 */}
        <div className="min-w-0">
          {/* Hero 概览 */}
          <header id="summary" className="scroll-mt-24">
            <span className="font-mono text-[11px] uppercase tracking-capsx text-meta">{data.domain} · {isPlaceholder(data.year) ? '年份待填' : data.year}</span>
            <h1 className="mt-3 font-display text-[clamp(28px,4vw,40px)] font-bold leading-tight tracking-display text-fg">
              {isPlaceholder(data.title) ? (
                <span className="rounded-sm border border-dashed border-line bg-surface-2 px-2 py-0.5 font-mono text-[16px] font-medium uppercase tracking-capsx text-meta">{phText(data.title)}</span>
              ) : data.title}
            </h1>
            <p className="mt-4 max-w-[60ch] text-[17px] font-medium leading-relaxed text-fg-2">{data.summary}</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line-soft pt-5">
              <Meta label="我的角色" value={data.overview.role} />
              <Meta label="协作团队" value={data.overview.team} />
              <Meta label="项目周期" value={data.overview.period} />
            </div>
          </header>

          {/* 主体区块 */}
          {data.blocks.map((b) => {
            const Icon = b.no === '01' ? Search : b.no === '02' ? Lightbulb : BarChart3;
            return (
              <section key={b.no} id={`block-${b.no}`} className="mt-12 scroll-mt-24 border-t border-line-soft pt-9">
                <div className="flex items-center gap-2.5">
                  <span className="h-5 w-1 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold text-accent">{b.no}</span>
                  <h2 className="font-display text-[20px] font-bold tracking-tightish text-fg">{b.title}</h2>
                  <Icon className="ml-1 h-4 w-4 text-accent" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <p className="mt-4 text-[16.5px] font-semibold leading-relaxed text-fg">{b.claim}</p>
                <p className="mt-2 max-w-[64ch] text-[14.5px] leading-relaxed text-muted">{b.detail}</p>
                <Figure figure={b.figure} />
              </section>
            );
          })}

          {/* 产品查看 tab */}
          {hasProductView && (
            <section id="product-view" className="mt-12 scroll-mt-24 border-t border-line-soft pt-9">
              <div className="flex items-center gap-2.5">
                <span className="h-5 w-1 rounded-full bg-accent" aria-hidden="true" />
                <Monitor className="h-4 w-4 text-accent" strokeWidth={1.8} aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold tracking-tightish text-fg">产品查看</h2>
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">点击图片可查看大图，左右滑动查看更多终端</p>

              {/* 横向滚动画廊 */}
              <div className="mt-6 -mx-4 px-4 lg:-mx-0 lg:px-0 overflow-x-auto overflow-y-hidden pb-3 overscroll-x-contain">
                <div className="flex gap-4 lg:gap-5" style={{ minWidth: 'min-content' }}>
                  {data.productView!.map((s, i) => (
                    <div
                      key={s.title}
                      className="group relative flex-none w-[200px] sm:w-[230px] lg:w-[260px] cursor-pointer"
                      onClick={() => setPreviewIdx(i)}
                    >
                      {/* 统一外框：圆角边框 + 微阴影 */}
                      <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-e1 transition-all duration-200 group-hover:shadow-e2 group-hover:-translate-y-1">
                        {/* 图片区：响应式高度，object-contain 完整展示 */}
                        <div className="relative h-[260px] sm:h-[290px] lg:h-[320px] overflow-hidden bg-[#f8f8fb]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={s.img}
                            alt={s.title}
                            className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          {/* hover 浮层 */}
                          <div className="absolute inset-0 flex items-center justify-center bg-fg/0 transition-colors duration-200 group-hover:bg-fg/08">
                            <span className="flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-[12px] font-medium text-fg shadow-e2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                              查看大图
                            </span>
                          </div>
                        </div>
                        {/* 标题区 */}
                        <div className="border-t border-line-soft px-4 py-3">
                          <h3 className="font-display text-[14px] font-semibold text-fg leading-snug">{s.title}</h3>
                          <p className="mt-1 text-[12px] leading-relaxed text-muted line-clamp-2">{s.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 全屏大图预览 */}
          {previewIdx !== null && hasProductView && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-fg/70 backdrop-blur-sm"
              onClick={() => setPreviewIdx(null)}
            >
              <div
                className="relative max-h-[92vh] max-w-[92vw] overflow-hidden rounded-2xl bg-white shadow-e3"
                onClick={(e) => e.stopPropagation()}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={data.productView![previewIdx].img}
                  alt={data.productView![previewIdx].title}
                  className="max-h-[88vh] w-auto max-w-full object-contain"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-fg/90 via-fg/50 to-transparent p-6">
                  <h3 className="font-display text-[16px] font-semibold text-white">
                    {data.productView![previewIdx].title}
                  </h3>
                  <p className="mt-1 text-[13px] text-white/80">
                    {data.productView![previewIdx].desc}
                  </p>
                </div>
                <button
                  onClick={() => setPreviewIdx(null)}
                  className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-fg shadow-e1 transition-colors hover:bg-white"
                  aria-label="关闭预览"
                >
                  <span className="text-lg leading-none">&times;</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* —— 子组件 —— */

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] text-meta">{label}</div>
      <div className="mt-1 text-[14px] font-medium text-fg">{value}</div>
    </div>
  );
}

function Figure({ figure }: { figure: { title: string; desc: string; img?: string } }) {
  if (figure.img) {
    return (
      <figure className="mt-5 overflow-hidden rounded-xl border border-line bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={figure.img} alt={figure.title} className="w-full object-contain" style={{ maxHeight: '720px' }} />
        <figcaption className="border-t border-line-soft px-4 py-2.5 text-[12.5px] text-muted">{figure.title}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="mt-5 flex aspect-[16/9] sm:aspect-[16/7] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-surface-2 px-4 sm:px-6 text-center">
      <figcaption className="font-mono text-[12px] font-semibold tracking-capsx text-accent">{figure.title}</figcaption>
      <p className="max-w-[46ch] text-[13px] text-muted">{figure.desc}</p>
    </figure>
  );
}

/** 侧边目录滚动高亮 */
function useCaseSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = ids[0];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        const bottom = top + el.offsetHeight;
        if (top <= line && bottom > line) { current = ids[i]; break; }
        if (top <= line) current = ids[i];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);
  return active;
}
