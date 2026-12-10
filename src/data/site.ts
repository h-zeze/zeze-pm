/**
 * 站点配置 —— 单一数据源
 *
 * 文案口径：面向招聘方与业务负责人的正式书面语。
 * 陈述事实与结果，不使用口语化表述，不使用行业套话。
 *
 * ⚠️ 占位说明
 * 标注 PLACEHOLDER 的字段是「引导展示」字段，页面以可见样式渲染，
 * 不伪造看似真实的值；联系方式按决定不公开展示。
 */

/** 标记某字段是占位 —— 组件据此渲染引导样式 */
export const PLACEHOLDER = '__PLACEHOLDER__' as const;

export function isPlaceholder(v: string): boolean {
  return v.startsWith(PLACEHOLDER);
}

/** 生成一个带说明文字的占位值 */
export function ph(hint: string): string {
  return `${PLACEHOLDER}${hint}`;
}

/** 取出占位的提示文字 */
export function phText(v: string): string {
  return v.replace(PLACEHOLDER, '');
}

export const site = {
  /** 站点标识 */
  logo: '泽泽',
  logoFull: '泽泽 · 产品作品集',
  role: 'B 端产品经理',

  /** 迎宾语：场景首页与房间共用 */
  greeting: '欢迎您的到来',
  greetingSub: '愿您诸事顺遂，万事胜意',

  /** 对外展示名（线上统一用「泽泽」，简历用真名） */
  name: '泽泽',

  title: 'B 端产品经理',
  titlePlain: 'B 端产品',
  titleAccent: '经理',

  tagline:
    '四年 B 端产品经验，主要方向为流程自动化、业务审核中台与企业级 SaaS 平台建设。',
  intro:
    '主导面向内部运营的业务受理与 AI 审核中台建设，人工审核工作量下降约 40%；' +
    '构建 SaaS 计费体系，使新行业接入由定制开发转为后台配置、当日即可上线；' +
    '平台累计入驻企业逾 2000 家。',

  domains: '流程自动化 / 业务审核中台 / 企业级 SaaS',

  /**
   * 联系方式 —— 不公开展示真实值。
   * 统一用占位标记，组件渲染为引导文案，避免 mailto:/tel: 无效链接。
   */
  contact: {
    email: ph('通过招聘渠道联系'),
    phone: ph('通过招聘渠道联系'),
    linkedin: ph('通过招聘渠道联系'),
    /** 联系引导：页脚与联系面板共用 */
    guide:
      '出于隐私考虑，本站不公开个人联系方式。如您希望进一步了解我的工作经历，' +
      '欢迎通过获取本作品集的招聘渠道与我联系，我会在收到后尽快回复。',
    /** 建议渠道 */
    channels: ['招聘平台私信', '猎头 / 内推', '面试邀约邮件'],
  },
} as const;
