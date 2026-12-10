/**
 * 核心能力 —— 六张能力卡
 *
 * 对应普通模式「关于我」页的能力结构区块。
 * 口径：陈述承担的工作与产出，不使用形容词堆叠。
 *
 * 注意：页面统计数据统一由 about.ts 提供，此处不重复导出，避免不一致。
 */

import { GitBranch, LayoutGrid, ShieldCheck, Bot, Database, PenLine } from 'lucide-react';

export interface Capability {
  icon: typeof LayoutGrid;
  title: string;
  desc: string;
  tags: readonly string[];
}

export const capabilities: readonly Capability[] = [
  {
    icon: GitBranch,
    title: '流程自动化与审核中台',
    desc:
      '面向内部运营的业务受理与审核中台，贯通受理、自动校验、异常转人工与断点续办全链路，' +
      '将线下流转转为线上可追踪的系统能力。',
    tags: ['审核流转', '异常兜底', '断点续办', '状态追踪'],
  },
  {
    icon: Bot,
    title: 'AI 能力落地',
    desc:
      '以 AI 预审承担关键字段识别与格式校验，异常项自动标记并转入人工队列，' +
      '人工审核工作量下降约 40%；另有 AI 笔迹识别的产品化落地经验。',
    tags: ['AI 预审', '笔迹识别', '自动校验', '降本增效'],
  },
  {
    icon: LayoutGrid,
    title: 'SaaS 计费与配置化',
    desc:
      '订单、账单与套餐三级计费架构，支持多租户差异化定价；' +
      '将行业差异沉淀为后台配置，新行业接入由定制开发转为当日上线。',
    tags: ['计费体系', '多租户', '后台配置', '快速接入'],
  },
  {
    icon: PenLine,
    title: '电子签署产品',
    desc:
      '覆盖实名认证、电子签章与存证全链路，管理后台、门户端、小程序与 APP 四端协同设计。',
    tags: ['实名认证', '电子签章', '多终端', '存证'],
  },
  {
    icon: ShieldCheck,
    title: '合规与风险兜底',
    desc:
      '将监管整改与合规要求转化为可落地的产品方案，设计状态追踪与证据留痕，' +
      '保障业务过程真实可追溯。',
    tags: ['合规整改', '状态追踪', '可追溯'],
  },
  {
    icon: Database,
    title: '数据流转中台',
    desc:
      '具备数据标准与共享机制的设计经验，统一归集分散数据资源，' +
      '支撑跨部门业务协同与数据驱动的决策链路。',
    tags: ['数据标准', '跨部门', '共享机制'],
  },
] as const;
