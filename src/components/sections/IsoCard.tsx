'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import type { RoomPanel } from '@/data/room';
import { caseStudies } from '@/data/cases';

/**
 * 2.5D 场景专用详情卡。
 *
 * 两层结构都在这一张纸卡里完成，不跳转到普通模式：
 *   第一层 —— 房间物件的条目列表；
 *   第二层 —— 点进某个产品案例后的详情（图 + 概述 + 分块说明）。
 * 第二层用同一张卡翻页，返回时回到列表，房间状态全程不丢失。
 *
 * 独立组件 + 独立 iso-card-* 样式，与普通模式的案例详情页互不共用。
 */
export function IsoCard({ panel, onClose }: { panel: RoomPanel; onClose: () => void }) {
  const [caseSlug, setCaseSlug] = useState<string | null>(null);
  const activeCase = caseSlug ? caseStudies.find((c) => c.slug === caseSlug) : undefined;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (caseSlug) setCaseSlug(null);
      else onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [caseSlug, onClose]);

  const title = activeCase ? activeCase.title : panel.title;
  const intro = activeCase ? activeCase.summary : panel.intro;
  const kicker = activeCase ? 'CASE STUDY' : panel.en;

  return (
    <>
      <motion.div
        className="iso-scrim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
        onClick={activeCase ? () => setCaseSlug(null) : onClose}
      />

      <div className="iso-card-wrap">
        <motion.span
          className="iso-card-shadow"
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0, scaleX: 0.6 }}
          transition={{ duration: 0.34, ease: [0.22, 0.61, 0.36, 1] }}
        />

        <motion.aside
          className="iso-card"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          data-panel={panel.id}
          data-level={activeCase ? 'case' : 'list'}
          initial={{ opacity: 0, rotateX: 52, y: 46, scale: 0.94 }}
          animate={{ opacity: 1, rotateX: 2, y: 0, scale: 1 }}
          exit={{ opacity: 0, rotateX: 44, y: 34, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 210, damping: 26, mass: 0.9 }}
          style={{ transformPerspective: 1500 }}
        >
          <div className="iso-card-head">
            <div className="iso-card-kicker">
              <span className="iso-card-dot" />
              {kicker}
            </div>

            {activeCase && (
              <button
                type="button"
                onClick={() => setCaseSlug(null)}
                className="iso-card-back"
                aria-label="返回列表"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.1} aria-hidden="true" />
                返回列表
              </button>
            )}

            <h2 className="iso-card-title">{title}</h2>
            <p className="iso-card-intro">{intro}</p>

            <button type="button" onClick={onClose} className="iso-card-close" aria-label="关闭面板">
              <X className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>

          <div className="iso-card-body">
            <AnimatePresence mode="wait" initial={false}>
              {activeCase ? (
                <motion.div
                  key={activeCase.slug}
                  initial={{ opacity: 0, x: 26 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.26, ease: [0.22, 0.61, 0.36, 1] }}
                >
                  {activeCase.cover && (
                    <div className="iso-case-cover">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={activeCase.cover} alt={`${activeCase.title} 封面`} loading="lazy" />
                      <div className="iso-case-tags">
                        {activeCase.tags.map((t) => (
                          <span key={t} className="iso-case-tag">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <dl className="iso-case-meta">
                    <div><dt>角色</dt><dd>{activeCase.overview.role}</dd></div>
                    <div><dt>协作</dt><dd>{activeCase.overview.team}</dd></div>
                    <div><dt>周期</dt><dd>{activeCase.overview.period}</dd></div>
                  </dl>

                  <ul className="iso-case-blocks">
                    {activeCase.blocks.map((b) => (
                      <li key={b.no} className="iso-case-block">
                        <div className="iso-case-block-head">
                          <span className="iso-case-block-no">{b.no}</span>
                          <span className="iso-case-block-title">{b.title}</span>
                        </div>
                        <p className="iso-case-block-claim">{b.claim}</p>
                        <p className="iso-case-block-detail">{b.detail}</p>
                        {b.figure?.img && (
                          <figure className="iso-case-figure">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={b.figure.img} alt={b.figure.title} loading="lazy" />
                            <figcaption>{b.figure.title}</figcaption>
                          </figure>
                        )}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : (
                <motion.ul
                  key="list"
                  className="iso-card-list"
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 22 }}
                  transition={{ duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
                >
                  {panel.items.map((item, i) => {
                    const inner = (
                      <>
                        <span className="iso-card-index">{String(i + 1).padStart(2, '0')}</span>
                        <span className="iso-card-item-main">
                          <span className="iso-card-item-top">
                            <span className="iso-card-item-title">{item.title}</span>
                            {item.href && <ArrowUpRight className="iso-card-item-arrow" aria-hidden="true" />}
                          </span>
                          {item.sub && <span className="iso-card-item-sub">{item.sub}</span>}
                          {item.desc && <span className="iso-card-item-desc">{item.desc}</span>}
                        </span>
                      </>
                    );
                    const slug = item.href?.startsWith('/cases/') ? item.href.replace('/cases/', '') : null;
                    return (
                      <li key={i}>
                        {slug ? (
                          <button
                            type="button"
                            className="iso-card-item iso-card-item-link"
                            onClick={() => setCaseSlug(slug)}
                          >
                            {inner}
                          </button>
                        ) : (
                          <div className="iso-card-item">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <div className="iso-card-foot">
            <Link href="/normal" prefetch={false} className="iso-card-all">
              在普通模式中查看完整版本
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </div>
        </motion.aside>
      </div>
    </>
  );
}
