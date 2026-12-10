import { NormalTabs } from '@/components/normal/NormalTabs';
import '@/components/normal/normal.css';

/**
 * 普通模式 —— 应用式 tab 布局
 *
 * 与首页 2.5D 房间并存：首页是场景化浏览，这里是结构化的 tab 浏览。
 * 页面本身不铺开长内容，四个面板由底部悬浮 tab 条切换。
 *
 * 静态导出（output: 'export'）下不能读 searchParams，
 * 因此初始面板由客户端读取 location.hash 决定（#career / #cases / #contact）。
 */
export default function NormalPage() {
  return <NormalTabs />;
}
