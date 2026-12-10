/**
 * 房间交互点数据 —— 单一数据源
 *
 * 场景中每个可点击物件对应一个面板。文案复用既有数据源，
 * 不新增未经确认的信息；联系方式按决定仅提供引导说明。
 */

import { caseStudies } from '@/data/cases';
import { site } from '@/data/site';

export type RoomPanelId = 'products' | 'career' | 'education' | 'honors' | 'contact';

export interface RoomPanelItem {
  title: string;
  sub?: string;
  desc?: string;
  href?: string;
}

export interface RoomPanel {
  id: RoomPanelId;
  /** 物件上的短标签 */
  label: string;
  /** 物件上的英文小字 */
  en: string;
  /** 面板标题 */
  title: string;
  intro: string;
  items: RoomPanelItem[];
}

const featured = ['case-3', 'case-1', 'case-4', 'case-2', 'case-5'];

export const roomPanels: readonly RoomPanel[] = [
  {
    id: 'products',
    label: '产品经历',
    en: 'PRODUCTS',
    title: '产品经历',
    intro: '按流程自动化与平台化能力排序，点击任一条可查看完整案例。',
    items: featured
      .map((slug) => caseStudies.find((c) => c.slug === slug))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map((c) => ({
        title: c.title,
        sub: `${c.domain} · ${c.year}`,
        desc: c.summary,
        href: `/cases/${c.slug}`,
      })),
  },
  {
    id: 'career',
    label: '过往经历',
    en: 'CAREER',
    title: '过往经历',
    intro: '两段 B 端产品经历，覆盖内部审核中台、商业化平台与数据流转方向。',
    items: [
      {
        title: '某科技股份有限公司 · B 端产品经理',
        sub: '2023.05 — 至今',
        desc:
          '负责业务受理与 AI 审核中台，主导 SaaS 签约平台计费体系自零搭建；' +
          'AI 预审使人工审核工作量下降约 40%，平台累计入驻企业逾 2000 家。',
      },
      {
        title: '某智能科技有限公司 · 产品经理',
        sub: '2022.06 — 2023.04',
        desc:
          '参与企业级产品的需求调研与原型设计，将线下流程转化为线上可配置需求，' +
          '独立输出需求文档并推动落地。',
      },
    ],
  },
  {
    id: 'education',
    label: '教育背景',
    en: 'EDUCATION',
    title: '教育背景',
    intro: '学历与专业背景。',
    items: [
      {
        title: '华南理工大学',
        sub: '数字媒体技术 · 非全日制本科',
        desc: '2019.09 — 2022.06',
      },
    ],
  },
  {
    id: 'honors',
    label: '关键成果',
    en: 'OUTCOMES',
    title: '关键成果',
    intro: '三项可对应到具体动作、并在面谈中经得起追问的结果。',
    items: [
      {
        title: 'AI 预审',
        sub: '人工审核工作量下降约 40%',
        desc: '将申请材料的自动校验接入审核链路，异常项自动标记并转入人工队列，替代逐条人工核对。',
      },
      {
        title: '计费平台',
        sub: '新行业接入由定制开发转为后台配置',
        desc: '自零构建 SaaS 计费体系，新行业接入当日即可上线，不再排期改动代码。',
      },
      {
        title: '签署落地',
        sub: '10 家以上医院完成上线',
        desc: '主导电子签署在医疗场景落地，覆盖挂号、住院与知情同意等签署环节。',
      },
      {
        title: '年度优秀员工',
        sub: '工作表现',
        desc: '在职期间获评年度优秀员工。',
      },
    ],
  },
  {
    id: 'contact',
    label: '联系方式',
    en: 'CONTACT',
    title: '联系方式',
    intro: site.contact.guide,
    items: site.contact.channels.map((c) => ({ title: c })),
  },
];

export function getRoomPanel(id: RoomPanelId): RoomPanel | undefined {
  return roomPanels.find((p) => p.id === id);
}
