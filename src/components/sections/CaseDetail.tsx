'use client';

import { useEffect, useLayoutEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, Lightbulb, BarChart3, Monitor, X } from 'lucide-react';
import type { CaseStudy } from '@/data/cases';
import '@/components/normal/normal.css';

/**
 * 案例详情页 —— 与普通模式 tab 界面同一套纸质语汇
 *
 * 结构：概览（结论先行）→ 分块正文 → 产品截图。
 * 左侧目录 + 右侧长文在 lg 以上；移动端用顶部编号跳转条。
 */
export function CaseDetail({ data }: { data: CaseStudy }) {
  const hasProductView = data.productView && data.productView.length > 0;
  const blockIds = data.blocks.map((b) => `block-${b.no}`);
  const ids = ['summary', ...blockIds, ...(hasProductView ? ['product-view'] : [])];
  const active = useCaseSpy(ids);
  const [previewIdx, setPreviewIdx] = useState<number | null>(null);

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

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
    const y = el.getBoundingClientRect().top + window.scrollY - 68;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  return (
    <div className="nm-scope" style={{ background: 'var(--nm-bg)', minHeight: '100dvh' }}>
      {/* 顶栏：返回 + 编号跳转 */}
      <div className="cv-topbar">
        <Link
          href="/normal#cases"
          prefetch={false}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            height: 33,
            padding: '0 13px',
            borderRadius: 999,
            border: '1px solid var(--nm-line)',
            background: 'var(--nm-paper)',
            color: 'var(--nm-ink-2)',
            fontSize: 12.5,
            fontWeight: 600,
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          返回案例
        </Link>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            marginLeft: 'auto',
            overflowX: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          <TabNo on={active === 'summary'} onClick={() => go('summary')} label="00" title="概览" />
          {data.blocks.map((b) => (
            <TabNo
              key={b.no}
              on={active === `block-${b.no}`}
              onClick={() => go(`block-${b.no}`)}
              label={b.no}
              title={b.title}
            />
          ))}
          {hasProductView && (
            <TabNo on={active === 'product-view'} onClick={() => go('product-view')} icon label="产品查看" title="产品查看" />
          )}
        </div>
      </div>

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '32px 24px 80px' }}>
        <div className="lg:grid lg:grid-cols-[196px_minmax(0,1fr)] lg:gap-14 lg:items-start">
          {/* 左侧目录 */}
          <aside className="hidden lg:block" style={{ position: 'sticky', top: 76, alignSelf: 'start' }}>
            <span className="nm-mono">章节</span>
            <ol style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, borderLeft: '1px solid var(--nm-line)' }}>
              <AsideItem on={active === 'summary'} onClick={() => go('summary')} no="00" label="概览" />
              {data.blocks.map((b) => (
                <AsideItem
                  key={b.no}
                  on={active === `block-${b.no}`}
                  onClick={() => go(`block-${b.no}`)}
                  no={b.no}
                  label={b.title}
                />
              ))}
              {hasProductView && (
                <AsideItem on={active === 'product-view'} onClick={() => go('product-view')} no="05" label="产品查看" icon />
              )}
            </ol>
          </aside>

          <div style={{ minWidth: 0 }}>
            {/* 概览 */}
            <header id="summary" style={{ scrollMarginTop: 76 }}>
              <span className="nm-eyebrow">{data.domain}</span>
              <h1 className="nm-h1" style={{ fontSize: 'clamp(27px, 4vw, 42px)' }}>{data.title}</h1>
              <p className="nm-lead" style={{ marginTop: 16, fontWeight: 500, color: 'var(--nm-ink-2)' }}>
                {data.summary}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '14px 40px',
                  marginTop: 26,
                  paddingTop: 20,
                  borderTop: '1px solid var(--nm-line-soft)',
                }}
              >
                <Meta label="我的角色" value={data.overview.role} />
                <Meta label="协作团队" value={data.overview.team} />
                <Meta label="项目周期" value={data.overview.period} />
              </div>

              <div className="nm-chips" style={{ marginTop: 20 }}>
                {data.tags.map((t) => (
                  <span key={t} className="nm-chip nm-chip-gold">{t}</span>
                ))}
              </div>
            </header>

            {/* 分块正文 */}
            {data.blocks.map((b) => {
              const Icon = b.no === '01' ? Search : b.no === '02' ? Lightbulb : BarChart3;
              return (
                <section key={b.no} id={`block-${b.no}`} className="cv-section" style={{ scrollMarginTop: 76 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      style={{
                        width: 3,
                        height: 18,
                        borderRadius: 999,
                        background: 'var(--nm-gold)',
                        flex: 'none',
                      }}
                      aria-hidden="true"
                    />
                    <span className="nm-mono" style={{ color: 'var(--nm-gold)' }}>{b.no}</span>
                    <h2 className="nm-h3" style={{ fontSize: 19 }}>{b.title}</h2>
                    <Icon className="h-4 w-4" strokeWidth={1.8} style={{ color: 'var(--nm-gold)' }} aria-hidden="true" />
                  </div>

                  <p
                    style={{
                      margin: '16px 0 0',
                      fontSize: 16,
                      fontWeight: 600,
                      lineHeight: 1.68,
                      color: 'var(--nm-ink)',
                    }}
                  >
                    {b.claim}
                  </p>
                  <p className="nm-body" style={{ margin: '9px 0 0', maxWidth: '64ch' }}>{b.detail}</p>

                  <Figure figure={b.figure} />
                </section>
              );
            })}

            {/* 产品查看 */}
            {hasProductView && (
              <section id="product-view" className="cv-section" style={{ scrollMarginTop: 76 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 3, height: 18, borderRadius: 999, background: 'var(--nm-gold)', flex: 'none' }} aria-hidden="true" />
                  <Monitor className="h-4 w-4" strokeWidth={1.8} style={{ color: 'var(--nm-gold)' }} aria-hidden="true" />
                  <h2 className="nm-h3" style={{ fontSize: 19 }}>产品查看</h2>
                </div>
                <p className="nm-body" style={{ margin: '12px 0 0' }}>
                  点击任一截图查看大图，左右方向键切换。
                </p>

                <div className="cv-gallery">
                  {data.productView!.map((s, i) => (
                    <div key={s.title} className="cv-shot" onClick={() => setPreviewIdx(i)} role="button" tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPreviewIdx(i); } }}
                    >
                      <div className="cv-shot-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.img} alt={s.title} />
                      </div>
                      <div className="cv-shot-cap">
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* 大图预览 */}
      {previewIdx !== null && hasProductView && (
        <div
          onClick={() => setPreviewIdx(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'color-mix(in srgb, var(--nm-ink) 78%, transparent)',
            backdropFilter: 'blur(6px)',
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '92vw',
              maxHeight: '90vh',
              overflow: 'hidden',
              borderRadius: 16,
              background: 'var(--nm-paper)',
              boxShadow: 'var(--nm-shadow-lg)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data.productView![previewIdx].img}
              alt={data.productView![previewIdx].title}
              style={{ maxHeight: '84vh', width: 'auto', maxWidth: '100%', objectFit: 'contain', display: 'block' }}
            />
            <div style={{ padding: '13px 18px', borderTop: '1px solid var(--nm-line-soft)' }}>
              <h3 className="nm-h3" style={{ fontSize: 15 }}>{data.productView![previewIdx].title}</h3>
              <p className="nm-body" style={{ margin: '4px 0 0', fontSize: 12.8 }}>{data.productView![previewIdx].desc}</p>
            </div>
            <button
              onClick={() => setPreviewIdx(null)}
              aria-label="关闭预览"
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                display: 'grid',
                placeItems: 'center',
                width: 34,
                height: 34,
                borderRadius: 999,
                border: '1px solid var(--nm-line)',
                background: 'var(--nm-surface-2)',
                color: 'var(--nm-ink)',
                cursor: 'pointer',
              }}
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* —— 子组件 —— */

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="nm-mono" style={{ fontSize: 9.5 }}>{label}</div>
      <div style={{ marginTop: 5, fontSize: 13.5, fontWeight: 600, color: 'var(--nm-ink)' }}>{value}</div>
    </div>
  );
}

function TabNo({
  on,
  onClick,
  label,
  title,
  icon,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
  title: string;
  icon?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={title}
      aria-current={on ? 'true' : undefined}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        height: 28,
        padding: icon ? '0 10px' : '0',
        minWidth: icon ? undefined : 28,
        justifyContent: 'center',
        border: 0,
        borderRadius: 7,
        background: on ? 'var(--nm-solid)' : 'transparent',
        color: on ? 'var(--nm-on-solid)' : 'var(--nm-meta)',
        fontFamily: 'var(--font-display)',
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: '0.06em',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        transition: 'background-color 160ms ease, color 160ms ease',
      }}
    >
      {label}
    </button>
  );
}

function AsideItem({
  on,
  onClick,
  no,
  label,
  icon,
}: {
  on: boolean;
  onClick: () => void;
  no: string;
  label: string;
  icon?: boolean;
}) {
  return (
    <li>
      <button
        onClick={onClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          width: '100%',
          textAlign: 'left',
          padding: '8px 11px',
          marginLeft: -1,
          border: 0,
          borderLeft: `2px solid ${on ? 'var(--nm-gold)' : 'transparent'}`,
          background: on ? 'var(--nm-gold-soft)' : 'transparent',
          color: on ? 'var(--nm-ink)' : 'var(--nm-muted)',
          fontFamily: 'inherit',
          fontSize: 13,
          fontWeight: on ? 700 : 500,
          cursor: 'pointer',
          transition: 'background-color 160ms ease, color 160ms ease, border-color 160ms ease',
        }}
      >
        <span className="nm-mono" style={{ fontSize: 9.5, opacity: 0.8 }}>{no}</span>
        <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {label}
        </span>
        {icon && <Monitor className="h-3 w-3" strokeWidth={2} style={{ flex: 'none', opacity: 0.6 }} aria-hidden="true" />}
      </button>
    </li>
  );
}

function Figure({ figure }: { figure: { title: string; desc: string; img?: string } }) {
  if (figure.img) {
    return (
      <figure className="cv-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={figure.img} alt={figure.title} style={{ maxHeight: 720 }} />
        <figcaption>{figure.title}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="cv-figure cv-figure-empty">
      <figcaption>
        <span className="nm-mono" style={{ color: 'var(--nm-gold)' }}>{figure.title}</span>
        <p className="nm-body" style={{ margin: '8px 0 0', fontSize: 13 }}>{figure.desc}</p>
      </figcaption>
    </figure>
  );
}

/** 目录滚动高亮 */
function useCaseSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.32;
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
