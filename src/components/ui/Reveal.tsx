'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * 进场动画封装（批次 4 的滚动动画也复用它）
 *
 * 约束（frontend-design skill §2.5）：
 *   - 只动 transform + opacity（GPU 合成）
 *   - 尊重 prefers-reduced-motion：用户关动效时直接显示最终态
 *   - 时长 320ms、cubic-bezier(0.22,1,0.36,1)（与 tailwind 的 animate-fade-up 一致）
 */
interface RevealProps {
  children: ReactNode;
  /** 延迟（秒），用于 stagger 入场 */
  delay?: number;
  /** 入场方向：上移距离 */
  y?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'span';
}

export function Reveal({ children, delay = 0, y = 10, className, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, transform: `translateY(${y}px)` }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.32, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
