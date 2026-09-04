'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { site, isPlaceholder } from '@/data/site';
import { about } from '@/data/about';
import { Reveal } from '@/components/ui/Reveal';
import { CountUp } from '@/components/ui/CountUp';

/**
 * Hero —— 主角
 *
 * 布局（B+ 工程精密 · 暖化）：
 *   左：定位文案 + 数据带（真实指标 3/2000+/30+/10+）
 *   右：元数据栏（核心领域 / 代表成果）
 */
export function Hero() {
  const nameUnset = isPlaceholder(site.name);
  const emailUnset = isPlaceholder(site.contact.email);
  const [showContactModal, setShowContactModal] = useState(false);

  return (
    <section id="hero" className="relative overflow-hidden bg-bg">
      {/* 暖光晕（B+ 的暖度来源，克制不抢戏） */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[680px]
                   rounded-full bg-[radial-gradient(circle_at_70%_30%,rgba(255,247,237,0.85),rgba(255,247,237,0)_62%)]"
      />

      <div className="shell grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
        {/* 左：文案 + 数据带 */}
        <div>
          <Reveal>
            <span className="strip-label">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Product Manager · B 端复杂系统
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 font-display text-[clamp(38px,5.4vw,62px)] font-bold leading-[1.02] tracking-display text-fg">
              {site.titlePlain}
              <span className="text-accent">{site.titleAccent}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
              {site.tagline}
              <br />
              {site.intro}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {emailUnset ? (
                <span className="btn btn-primary cursor-not-allowed opacity-55" aria-disabled="true">
                  联系我
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              ) : (
                <button onClick={() => setShowContactModal(true)} className="btn btn-primary">
                  联系我
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
              <span className="font-mono text-[12px] uppercase tracking-capsx text-meta">
                {nameUnset ? '真实姓名待填' : site.name}
              </span>
            </div>
          </Reveal>

          {/* 数据带 —— 真实指标，不虚构；滚动进入时数字增长 */}
          <Reveal delay={0.22}>
            <dl className="mt-11 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {about.stats.map((s) => (
                <div key={s.label} className="border-l border-line-soft pl-4">
                  <dt className="font-display text-[30px] font-bold leading-none tracking-tightish text-fg">
                    <CountUp value={s.value} />
                  </dt>
                  <dd className="mt-2 text-[13px] leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* 右：元数据栏（核心领域 / 代表成果） */}
        <Reveal delay={0.12} className="relative">
          <HeroMeta />
        </Reveal>
      </div>

      {/* 联系弹窗 */}
      {showContactModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-fg/50 backdrop-blur-sm"
          onClick={() => setShowContactModal(false)}
        >
          <div
            className="mx-4 max-w-sm rounded-lg bg-white p-8 text-center shadow-e3"
            style={{ boxShadow: '0px 0px 0px 1px rgba(0,0,0,0.08), 0px 8px 30px rgba(0,0,0,0.12)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[15px] font-medium leading-relaxed text-fg">
              感谢您的关注
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              如果您对我的经历感兴趣，欢迎通过您获取到本网站的渠道与我联系。
            </p>
            <button
              onClick={() => setShowContactModal(false)}
              className="btn btn-primary mt-6 mx-auto"
            >
              我知道了
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/** 右侧元数据栏 */
function HeroMeta() {
  const items = [
    { k: '核心领域', v: site.domains },
    {
      k: '代表成果',
      v: 'SaaS 签约平台 · 手写签名系统 · 业务受理平台',
    },
  ];
  return (
    <div className="border-l border-line pl-8">
      {items.map((it) => (
        <div key={it.k} className="py-[18px] first:pt-0 last:pb-0 border-b border-line-soft last:border-b-0">
          <div className="strip-label mb-1.5">{it.k}</div>
          <div className="text-[16px] font-medium leading-relaxed text-fg">{it.v}</div>
        </div>
      ))}
    </div>
  );
}
