/**
 * 首页内容数据 —— 核心能力
 *
 * 注意：Hero 数据带(stats) 已统一到 about.ts 的 about.stats，
 * 此处不再重复导出 heroStats，避免数据不一致。
 */
import { LayoutGrid, ShieldCheck, KeyRound, Users, LineChart } from 'lucide-react';

/** 核心能力 —— 5 张卡，对应导航「产品能力」锚点（id=skills） */
export interface Capability {
  icon: typeof LayoutGrid;
  title: string;
  desc: string;
  tags: readonly string[];
}

export const capabilities: readonly Capability[] = [
  {
    icon: KeyRound,
    title: '电子签署产品',
    desc: '覆盖实名认证→签章→存证全链路，管理后台/门户/小程序/APP 四端协同设计。',
    tags: ['实名认证', '电子签章', '多终端', '存证'],
  },
  {
    icon: LayoutGrid,
    title: 'SaaS 计费体系',
    desc: '订单+账单+套餐三级架构，多租户差异化定价（证书授权/加解密/签署次数）。',
    tags: ['订单', '账单', '套餐', '多租户'],
  },
  {
    icon: ShieldCheck,
    title: '合规与密码服务',
    desc: '熟悉数字证书与密码服务底层逻辑，将等保/工信部整改要求转化为可落地方案。',
    tags: ['等保', '整改', '数字证书', '密码服务'],
  },
  {
    icon: Users,
    title: '数据流转中台',
    desc: '省级数据中台经验，对接 30+ 部门，统一归集分散数据资源、建立标准与共享机制。',
    tags: ['跨部门', '数据标准', '共享机制'],
  },
  {
    icon: LineChart,
    title: 'AI 能力落地',
    desc: 'AI 笔迹识别（采集→验证→存证）、AI 预审（关键字段识别+异常标记，人工工作量降 40%）。',
    tags: ['笔迹识别', 'AI预审', '自动化'],
  },
] as const;
