'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { caseStudies } from '@/data/cases';
import { isPlaceholder } from '@/data/site';

/**
 * 精选案例 —— 图文卡片式
 *
 * 过滤掉占位案例（title 含 PLACEHOLDER 或 blocks 为空），
 * 只展示已完成的真实项目。4 项用 md:grid-cols-2（2+2 平衡布局）。
 */
export function Cases() {
  const completedCases = caseStudies.filter(
    (c) => c.blocks.length > 0 && !isPlaceholder(c.title),
  );

  return (
    <section id="cases" className="shell max-w-shell scroll-mt-24 py-20 lg:py-28">
      <div className="flex items-end justify-between gap-6">
        <div>
          <span className="strip-label">SELECTED WORK</span>
          <h2 className="mt-3 font-display text-[clamp(26px,3.4vw,38px)] font-bold leading-tight tracking-display text-fg">
            精选案例
          </h2>
        </div>
        <p className="hidden max-w-sm text-[14px] leading-relaxed text-muted sm:block">
          从合规改造到从 0 到 1 平台搭建，看复杂 B 端问题如何被拆解为可落地的产品方案。
        </p>
      </div>

      <Reveal className="mt-10 grid gap-6 md:grid-cols-2">
        {completedCases.map((c, i) => (
          <Link
            key={c.slug}
            href={`/cases/${c.slug}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-e1 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1.5 hover:shadow-e2"
          >
            {/* 封面图 */}
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
              {c.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.cover} alt="" className="h-full w-full object-cover object-top" />
              ) : (
                <>
                  <span className="absolute left-4 top-4 rounded-sm bg-white px-2 py-1 font-mono text-[10px] uppercase tracking-capsx text-accent-soft">
                    示意图
                  </span>
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 font-display text-[72px] font-bold leading-none text-accent/10">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </>
              )}
            </div>

            {/* 内容 */}
            <div className="flex flex-1 flex-col p-6">
              <div className="font-mono text-[11px] uppercase tracking-capsx text-meta">{c.domain}</div>
              <h3 className="mt-2 font-display text-[19px] font-bold leading-snug text-fg">{c.title}</h3>

              {/* 结论 claim（结论优先，加粗） */}
              <p className="mt-2.5 flex-1 text-[15px] font-semibold leading-relaxed text-fg">
                {c.summary}
              </p>

              {/* 勾选要点（取 blocks 标题，带 accent 勾） */}
              <ul className="mt-4 space-y-2 border-t border-line-soft pt-4">
                {c.blocks.map((b) => (
                  <li key={b.no} className="flex items-start gap-2 text-[13.5px] text-fg-2">
                    <svg
                      className="mt-1 h-3.5 w-3.5 flex-none text-accent"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{b.title}</span>
                  </li>
                ))}
              </ul>

              {/* 常驻 CTA */}
              <div className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent">
                查看详情
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.8} aria-hidden="true" />
              </div>
            </div>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
