/**
 * 站点配置 —— 单一数据源
 *
 * ⚠️ 占位说明（重要）
 * 凡是标注 PLACEHOLDER 的字段都是「待用户填写」的真实信息占位，
 * 页面会以可见的占位样式渲染（而不是伪造一个看似真实的值）。
 * frontend-design skill 的 anti-slop P0 规则禁止编造姓名/邮箱/客户名/指标，
 * 所以这里宁可留空也不虚构。用户提供后直接替换本文件即可，无需改组件。
 */

/** 标记某字段是占位 —— 组件据此渲染虚线框提示样式 */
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
  /** Logo 文字 */
  logo: 'ZEZE-PM',
  logoFull: 'ZEZE-PM',
  role: '',

  /** 对外展示名（线上统一用「泽泽」，简历用真名） */
  name: '泽泽',

  title: 'B 端 SaaS 产品经理',
  titlePlain: 'B 端 SaaS',
  titleAccent: '产品经理',

  tagline: '4 年 B 端产品经验，主攻 SaaS 平台、合规体系与计费设计。',
  intro:
    '主导电子签署 SaaS 平台与计费体系的产品设计，参与省级数据中台建设，逐版本推进迭代，平台累计入驻企业 2000+。',

  domains: 'SaaS 平台 / 合规体系 / 计费设计',

  /** 联系方式 —— 全部待填 */
  contact: {
    email: '15776451**qq.com',
    phone: '18664****14',
    linkedin: ph('LinkedIn 链接待填'),
  },
} as const;

/**
 * 顶部导航
 *
 * sectionId 用于滚动监听（scroll spy）判断当前所处区块。
 * 首页项的 sectionId 为 null —— 表示「还没滚到任何区块」时它激活。
 */
export const navItems = [
  { label: '首页', href: '/', sectionId: null },
  { label: '关于我', href: '/#about', sectionId: 'about' },
  { label: '产品案例', href: '/#cases', sectionId: 'cases' },
  { label: '产品能力', href: '/#skills', sectionId: 'skills' },
  { label: '联系方式', href: '/#contact', sectionId: 'contact' },
] as const;

/** 参与滚动监听的区块 id，顺序必须与页面从上到下一致 */
export const sectionOrder = ['about', 'cases', 'skills', 'contact'] as const;
