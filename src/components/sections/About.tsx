'use client';

import { isPlaceholder, phText } from '@/data/site';
import { about, workExperience } from '@/data/about';
import { Reveal } from '@/components/ui/Reveal';
import { CountUp } from '@/components/ui/CountUp';

/**
 * 关于我 —— 锚点 id=about
 *
 * 结构：头像位 + 定位 + 简介 + 关键标签 + 数据点 + 工作经历时间线
 */
export function About() {
  return (
    <section id="about" className="border-t border-line-soft bg-surface py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
        {/* 左：技能标签 + 数据点 */}
        <div>
          <Reveal>
            {/* 技能药丸 */}
            <div className="flex flex-wrap gap-2">
              {about.skills.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-[12px] font-medium text-accent transition-all duration-200 hover:-translate-y-px hover:shadow-sm"
                >
                  {s}
                </span>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {about.stats.map((s) => (
                <div key={s.label} className="border-l border-line-soft pl-3">
                  <dt className="font-display text-[24px] font-bold leading-none tracking-tightish text-fg">
                    <CountUp value={s.value} />
                  </dt>
                  <dd className="mt-1.5 text-[12.5px] leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* 右：定位 + 简介 + 标签 + 工作经历 */}
        <div>
          <Reveal>
            <span className="strip-label">关于我</span>
            <h2 className="mt-4 font-display text-[clamp(28px,3.4vw,40px)] font-bold leading-tight tracking-display text-fg">
              {isPlaceholder(about.headline) ? (
                <span className="rounded-sm border border-dashed border-line bg-surface-2 px-2 py-0.5 font-mono text-[15px] font-medium uppercase tracking-capsx text-meta">
                  {phText(about.headline)}
                </span>
              ) : (
                about.headline
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-muted">
              {isPlaceholder(about.intro) ? (
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-dashed border-line bg-surface-2 px-3 py-2 font-mono text-[12px] font-medium uppercase tracking-capsx text-meta">
                  {phText(about.intro)}
                </span>
              ) : (
                about.intro
              )}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="mt-7 flex flex-wrap gap-2">
              {about.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-full border border-line-soft bg-bg px-3 py-1.5 text-[13px] font-medium text-fg-2"
                >
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* 工作经历时间线 */}
          <Reveal delay={0.18}>
            <div className="mt-10">
              <h3 className="font-display text-[18px] font-semibold tracking-tightish text-fg">
                工作经历
              </h3>
              <div className="mt-6 space-y-8">
                {workExperience.map((w) => (
                  <div key={w.company} className="relative border-l border-line-soft pl-6">
                    <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-surface" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-[16px] font-semibold text-fg">
                        {w.company}
                      </h4>
                      <span className="font-mono text-[11px] uppercase tracking-capsx text-meta">
                        {w.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[14px] font-medium text-accent">{w.role}</p>
                    <ul className="mt-3 space-y-1.5">
                      {w.points.map((p, i) => (
                        <li key={i} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-muted">
                          <span className="mt-[7px] h-1 w-1 flex-none rounded-full bg-line-strong" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
