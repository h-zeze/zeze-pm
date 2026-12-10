'use client';

import { ArrowUpRight, Sparkles } from 'lucide-react';
import { about, methodology, workExperience } from '@/data/about';
import { site } from '@/data/site';
import { capabilities } from '@/data/content';

/**
 * 首页 · 关于我
 *
 * 一屏之内交代：定位、关键成果、工作方式与能力结构。
 * 所有文案取自 about.ts / content.ts / site.ts，不在此处另写。
 */
export function ProfilePanel({ onGoCases }: { onGoCases?: () => void }) {
  const current = workExperience[0];

  return (
    <div>
      <span className="nm-panel-mark" aria-hidden="true">01</span>
      <span className="nm-eyebrow">{site.title} / 四年 B 端</span>
      <h2 className="nm-h1">{about.headline}</h2>
      <p className="nm-lead">{about.intro}</p>

      <div className="nm-chips" style={{ marginTop: 22 }}>
        {about.highlights.map((h) => (
          <span key={h} className="nm-chip">
            {h}
          </span>
        ))}
      </div>

      {/* 关键成果：不使用数字看板，以三条可对应到具体动作的结果呈现 */}
      <ul className="nm-facts">
        {about.facts.map((f) => (
          <li key={f.no} className="nm-fact">
            <span className="nm-fact-no" aria-hidden="true">{f.no}</span>
            <span className="nm-fact-label">{f.label}</span>
            <span className="nm-fact-text">{f.text}</span>
          </li>
        ))}
      </ul>

      <hr className="nm-rule" style={{ marginTop: 44 }} />

      {/* 当前任职 */}
      <div style={{ marginTop: 34 }}>
        <span className="nm-mono">当前 / CURRENT</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 14px', marginTop: 10 }}>
          <h3 className="nm-h3">{current.company}</h3>
          <span className="nm-mono" style={{ color: 'var(--nm-gold)' }}>{current.period}</span>
        </div>
        <p className="nm-body" style={{ marginTop: 6, color: 'var(--nm-gold)', fontWeight: 600 }}>
          {current.role}
        </p>
        <ul className="nm-points" style={{ marginTop: 14 }}>
          {current.points.slice(0, 3).map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>

      <hr className="nm-rule" style={{ marginTop: 40 }} />

      {/* 方法论 */}
      <div style={{ marginTop: 34 }}>
        <span className="nm-mono">工作方式 / APPROACH</span>
        <div style={{ display: 'grid', gap: 16, marginTop: 18 }} className="nm-approach">
          {methodology.map((m) => (
            <div key={m.no} className="nm-card" style={{ padding: '18px 19px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 13,
                    fontWeight: 700,
                    color: 'var(--nm-gold)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {m.no}
                </span>
                <h3 className="nm-h3">{m.title}</h3>
              </div>
              <p className="nm-body" style={{ marginTop: 8, fontSize: 13.5 }}>
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <hr className="nm-rule" style={{ marginTop: 40 }} />

      {/* 能力结构 */}
      <div style={{ marginTop: 34 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
          <span className="nm-mono">能力结构 / CAPABILITIES</span>
          <span className="nm-mono" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
            共 {capabilities.length} 项
          </span>
        </div>

        <div style={{ display: 'grid', gap: 14, marginTop: 18 }} className="nm-cap-grid">
          {capabilities.map((c) => {
            const Icon = c.icon;
            return (
              <article key={c.title} className="nm-cap">
                <span className="nm-cap-ico">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="nm-cap-title">{c.title}</div>
                <p className="nm-cap-desc" style={{ margin: 0 }}>{c.desc}</p>
                <div className="nm-cap-tags">
                  {c.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 指向案例 */}
      <div
        className="nm-card nm-cta"
        style={{
          marginTop: 40,
          padding: '22px 22px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <Sparkles className="h-5 w-5" strokeWidth={1.8} style={{ color: 'var(--nm-gold)' }} aria-hidden="true" />
        <div style={{ flex: '1 1 260px', minWidth: 0 }}>
          <div className="nm-h3">如需查看落地结果</div>
          <p className="nm-body" style={{ marginTop: 4, fontSize: 13.5 }}>
            五个完整项目，均包含可复用的方法与可验证的数据。
          </p>
        </div>
        <button type="button" className="nm-btn nm-btn-gold" onClick={onGoCases}>
          前往「产品案例」
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
