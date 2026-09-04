'use client';

import { Reveal } from '@/components/ui/Reveal';
import { capabilities } from '@/data/content';

/**
 * 核心能力 —— 5 张卡（对应导航锚点 id=skills）
 *
 * B+ 风格：白卡 + 发丝边框 + 左侧图标；hover 时轻微上浮 + 阴影加深
 * （skill §8：工具类产品卡片 hover 用 lift+shadow，不用变色）
 */
export function Capabilities() {
  return (
    <section id="skills" className="border-t border-line-soft bg-surface py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <span className="strip-label">产品能力</span>
          <h2 className="mt-4 max-w-2xl font-display text-[clamp(28px,3.4vw,40px)] font-bold leading-tight tracking-display text-fg">
            把复杂业务，落成可交付的产品
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={i * 0.05}>
                <article
                  className="group h-full rounded-lg border border-line bg-white p-6
                             shadow-e1 transition-[transform,box-shadow] duration-200
                             hover:-translate-y-1 hover:shadow-e2"
                >
                  <span
                    className="grid h-11 w-11 place-items-center rounded-md bg-accent-soft
                               text-accent transition-colors group-hover:bg-accent group-hover:text-white"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 font-display text-[19px] font-semibold tracking-tightish text-fg">
                    {c.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{c.desc}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {c.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line-soft bg-surface px-2.5 py-1
                                   text-[12px] font-medium text-fg-2"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
