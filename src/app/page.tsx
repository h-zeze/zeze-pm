import { RoomExperience } from '@/components/sections/RoomExperience';

/**
 * 首页 = 纯 3D 房间工作台
 *
 * 只有一个全屏房间，没有其它内容区块：移动鼠标环顾，点击房间里
 * 的物件（电脑/书架/荣誉墙/相框/联系卡）查看对应经历面板。
 * 右上角「切换普通模式」进入 /normal 的完整作品集页面。
 */
export default function HomePage() {
  return <RoomExperience />;
}
