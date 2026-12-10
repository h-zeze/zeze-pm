'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { featuredCaseStudies } from '@/data/cases';
import { isPlaceholder } from '@/data/site';

/**
 * 产品案例 · 五个完整项目
 *
 * 按 featuredCaseStudies 的顺序呈现（流程自动化与审核中台优先）。
 * 卡片点进去是独立详情页 /cases/[slug]，保留可分享的 URL。
 */
export function CasesPanel() {
  const cases = featuredCaseStudies.filter(
    (c) => c.blocks.length > 0 && !isPlaceholder(c.title),
  );

  return (
    <div>
      <span className="nm-panel-mark" aria-hidden="true">03</span>
      <span className="nm-eyebrow">SELECTED WORK</span>
      <h2 className="nm-h1">五个项目，覆盖从内部中台到企业级平台</h2>
      <p className="nm-lead">
        从内部审核中台到企业级 SaaS 平台，每个案例均按「背景、判断、方案、结果」四个层次展开，
        同时保留过程中的取舍说明。
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 8, marginTop: 26 }}>
        <span className="nm-mono">{cases.length} 个案例</span>
        <span className="nm-mono" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
          · 可查看完整案例
        </span>
      </div>

      <div className="nm-cases">
        {cases.map((c, i) => (
          <Link key={c.slug} href={`/cases/${c.slug}`} prefetch={false} className="nm-case">
            <div className="nm-case-cover">
              <span className="nm-case-no">{String(i + 1).padStart(2, '0')}</span>
              {c.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.cover} alt="" />
              ) : null}
              <span className="nm-case-veil" aria-hidden="true" />
            </div>
            <div className="nm-case-body">
              <div className="nm-case-domain">{c.domain}</div>
              <h3 className="nm-case-title">{c.title}</h3>
              <p className="nm-case-claim" style={{ margin: '9px 0 0' }}>{c.summary}</p>
              <div className="nm-chips" style={{ marginTop: 14 }}>
                {c.tags.slice(0, 3).map((t) => (
                  <span key={t} className="nm-chip" style={{ height: 25, fontSize: 11.8 }}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="nm-case-go">
                查看完整案例
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="nm-card" style={{ marginTop: 34, padding: '20px 22px' }}>
        <span className="nm-mono">关于数据</span>
        <p className="nm-body" style={{ marginTop: 8, fontSize: 13.5 }}>
          案例中的平台名、客户名与技术组件均已脱敏，统一表述为「监管整改 / 合规升级」；
          涉及的具体数据来自实际项目，可在面谈时提供更完整的过程材料。
        </p>
      </div>
    </div>
  );
}
