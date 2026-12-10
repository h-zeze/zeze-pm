'use client';

import { usePathname } from 'next/navigation';
import { Footer } from './Footer';

/**
 * 全站外壳
 *
 * - 首页 `/`：2.5D 场景，整屏自持，不要全局 Header/Footer
 * - 普通模式 `/normal`：应用式 tab 布局，自带顶栏与底部 tab 条，不要全局 Header/Footer
 * - 案例详情 `/cases/[slug]`：保留页脚
 *
 * 注意：next.config.js 开了 trailingSlash，usePathname() 返回的是 `/normal/`（带尾斜杠），
 * 判断前必须归一化，否则两种模式会被误判成普通页面而多挂一份页脚。
 *
 * 全局 Header 已下线：两种模式的导航各自内建，避免出现两套导航打架。
 */
export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const path = (pathname || '/').replace(/\/+$/, '') || '/';
  const selfContained = path === '' || path === '/' || path === '/normal';

  if (selfContained) return <>{children}</>;

  return (
    <>
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
