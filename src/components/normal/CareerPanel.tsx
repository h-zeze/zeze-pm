'use client';

import { GraduationCap } from 'lucide-react';
import { education, workExperience } from '@/data/about';

/**
 * 经历 · 工作履历与教育背景
 *
 * 时间线结构：公司 → 角色 → 时间 → 做了什么。
 * 教育背景单列，避免和主履历混在一起抢注意力。
 */
export function CareerPanel() {
  return (
    <div>
      <span className="nm-panel-mark" aria-hidden="true">02</span>
      <span className="nm-eyebrow">EXPERIENCE</span>
      <h2 className="nm-h1">两段 B 端产品经历，方向持续收敛</h2>
      <p className="nm-lead">
        从参与需求调研到独立负责中台与平台能力，工作主线保持一致：将依赖人工跟进的线下流程，转为线上可追踪、可配置、可复用的系统能力。
      </p>

      {/* 工作经历 */}
      <div style={{ marginTop: 44 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
          <span className="nm-mono">工作经历 / CAREER</span>
          <span className="nm-mono" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
            共 {workExperience.length} 段
          </span>
        </div>

        <div className="nm-timeline">
          {workExperience.map((w) => (
            <div key={w.company} className="nm-timeline-item">
              <div className="nm-timeline-head">
                <h3 className="nm-h3">{w.company}</h3>
                <span className="nm-mono">{w.period}</span>
              </div>
              <div className="nm-timeline-role">{w.role}</div>
              <ul className="nm-points">
                {w.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 教育背景 */}
      <div style={{ marginTop: 48 }}>
        <span className="nm-mono">教育背景 / EDUCATION</span>
        <div style={{ display: 'grid', gap: 14, marginTop: 18 }}>
          {education.map((e) => (
            <article key={e.school} className="nm-card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <span className="nm-contact-ico" style={{ flex: 'none' }}>
                  <GraduationCap className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '4px 12px' }}>
                    <h3 className="nm-h3">{e.school}</h3>
                    <span className="nm-mono">{e.period}</span>
                  </div>
                  <p className="nm-body" style={{ marginTop: 5, color: 'var(--nm-gold)', fontWeight: 600, fontSize: 13.5 }}>
                    {e.major} · {e.degree}
                  </p>
                  <p className="nm-body" style={{ marginTop: 6, fontSize: 13.5 }}>{e.note}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 自我说明 */}
      <div
        className="nm-card"
        style={{ marginTop: 40, padding: '22px', background: 'linear-gradient(135deg, var(--nm-paper), var(--nm-bg-2))' }}
      >
        <span className="nm-mono">补充说明</span>
        <p className="nm-body" style={{ marginTop: 10, fontSize: 14 }}>
        出于保密要求，上述公司与项目信息已作脱敏处理，具体业务背景与客户情况可在面谈时进一步说明。
          案例中的职责、方法与数据均来自实际经历，未作修饰。
        </p>
      </div>
    </div>
  );
}
