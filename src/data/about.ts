/**
 * 关于我 —— 真实经历（2026-09 用户确认版）
 *
 * 全部从用户口述/简历提炼，不编造年限、公司名、数字。
 * 公司名脱敏：对外展示用「某XX科技股份有限公司」「某智能科技有限公司」。
 */
export const about = {
  /** 头像位：占位首字母（后续可换成真实头像 URL） */
  avatarInitial: 'Z',
  /** 一句话定位 */
  headline: '从需求到上线，逐版本推进 B 端 SaaS 产品',
  /** 简介段落 */
  intro:
    '主导 SaaS 签约平台、数据中台、等保合规与计费体系的产品设计，逐版本推进迭代，累计服务 2000+ 企业客户。',
  /** 关键标签（方向性分类） */
  highlights: ['SaaS 平台', '合规体系', '计费设计', '多终端', '数据中台', '需求分析'],
  /** 技能标签 */
  skills: ['Axure', 'Figma', 'SQL', 'Visio', 'AI 工作流 · Hermes Agent/ChatGPT/Gemini'],
  /** 数据点：全部原文直接取用 */
  stats: [
    { value: '3', label: '年 B 端产品经验' },
    { value: '2000+', label: '服务企业客户' },
    { value: '30+', label: '项目接入' },
    { value: '10+', label: '医院上线' },
  ],
} as const;

/** 工作经历时间线（脱敏） */
export const workExperience = [
  {
    company: '某科技股份有限公司',
    role: '产品经理',
    period: '2023.06 — 至今',
    points: [
      '主导电子签署产品线从需求到上线的产品设计',
      '设计订单+账单+套餐三级计费架构，推动平台商业化落地',
      '协调售前、法务、商务等团队，推动版本按节奏交付',
      '制定迭代计划与需求优先级排序机制',
    ],
  },
  {
    company: '某智能科技有限公司',
    role: '产品助理',
    period: '2022.06 — 2023.06',
    points: [
      '参与省级数据中台项目，对接 30+ 省级部门，梳理跨部门业务流程与数据需求',
      '推动分散数据资源统一归集，建立数据标准与共享机制',
    ],
  },
] as const;

export type WorkExperience = (typeof workExperience)[number];
