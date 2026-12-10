/**
 * 普通模式（tab 应用式）分页定义 —— 单一数据源
 *
 * 此处只定义分页结构；每页内容各自取自既有数据源，不重复保存业务文案。
 */

import { UserRound, Route, Layers, Send } from 'lucide-react';

export type NormalTabId = 'about' | 'career' | 'cases' | 'contact';

export interface NormalTab {
  id: NormalTabId;
  /** tab 条上的中文标签 */
  label: string;
  /** 面板标题上方的英文小字 */
  en: string;
  /** 面板一句话说明 */
  caption: string;
  icon: typeof UserRound;
}

export const NORMAL_TABS: readonly NormalTab[] = [
  {
    id: 'about',
    label: '关于我',
    en: 'PROFILE',
    caption: '定位、关键成果与工作方式',
    icon: UserRound,
  },
  {
    id: 'career',
    label: '经历',
    en: 'EXPERIENCE',
    caption: '工作履历与教育背景',
    icon: Route,
  },
  {
    id: 'cases',
    label: '产品案例',
    en: 'SELECTED WORK',
    caption: '五个完整项目',
    icon: Layers,
  },
  {
    id: 'contact',
    label: '联系方式',
    en: 'GET IN TOUCH',
    caption: '联系渠道与说明',
    icon: Send,
  },
] as const;

export const NORMAL_TAB_IDS = NORMAL_TABS.map((t) => t.id);

export function isNormalTabId(v: string): v is NormalTabId {
  return NORMAL_TAB_IDS.includes(v as NormalTabId);
}
