'use client';

import { isPlaceholder, phText } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';

/**
 * 产品方法论 —— 锚点 id=methodology
 *
 * 结构（对齐 AB 混合样稿的 A 段）：三段「逻辑块」——
 *   大序号（01/02/03）+ 标题 + 描述，横排三列。
 * 文案走占位机制，不编造。
 */
const logicBlocks = [
  {
    no: '01',
    title: '复杂系统拆解',
    desc: '把跨部门、跨平台的链路拆成可独立演进的能力模块，让每一期改造都有清晰边界。',
  },
  {
    no: '02',
    title: '合规驱动设计',
    desc: '将等保、工信部整改等硬性要求前置为产品约束，而非上线后的补丁。',
  },
  {
    no: '03',
    title: '数据化决策',
    desc: '用功能点、覆盖率、延期预警等指标替代主观判断，让复盘有据可依。',
  },
];

export function Methodology() {
  return (
    <section id="methodology" className="border-t border-line-soft bg-bg py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <span className="strip-label">关于 · 我如何处理复杂系统</span>
        </Reveal>

        <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {logicBlocks.map((b, i) => (
            <Reveal key={b.no} delay={i * 0.06}>
              <article className="h-full">
                <div className="font-display text-[40px] font-bold leading-none tracking-tightish text-muted">
                  {b.no}
                </div>
                <h3 className="mt-4 font-display text-[22px] font-semibold tracking-tightish text-fg">
                  {isPlaceholder(b.title) ? (
                    <span className="rounded-sm border border-dashed border-line bg-surface-2 px-2 py-0.5 font-mono text-[12px] font-medium uppercase tracking-capsx text-meta">
                      {phText(b.title)}
                    </span>
                  ) : (
                    b.title
                  )}
                </h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                  {isPlaceholder(b.desc) ? (
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-dashed border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-capsx text-meta">
                      {phText(b.desc)}
                    </span>
                  ) : (
                    b.desc
                  )}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
