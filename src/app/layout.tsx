import type { Metadata } from 'next';
import './globals.css';
import { AppChrome } from '@/components/layout/AppChrome';
import { ScrollRestore } from '@/components/ui/ScrollRestore';

const SITE_DESCRIPTION =
  '泽泽 · B 端产品经理作品集。走进 3D 小房间，点击物件查看过往经历、教育背景与产品经历；' +
  '也可切换到普通模式浏览完整内容。专注流程自动化、业务审核中台与企业级 SaaS。';

export const metadata: Metadata = {
  title: '泽泽 · B 端产品经理作品集',
  description: SITE_DESCRIPTION,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: '泽泽 · B 端产品经理作品集',
    description: SITE_DESCRIPTION,
    type: 'website',
    locale: 'zh_CN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 水合前先套用已保存的配色，避免普通模式闪一下默认白底 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('nm-theme');var v=['paper','vermilion','indigo','graphite','moss','clay','mono','night','pine'];if(t&&v.indexOf(t)>-1&&t!=='paper'){document.documentElement.setAttribute('data-nm-theme',t);document.documentElement.style.colorScheme=(t==='night'||t==='pine')?'dark':'light';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-[100dvh]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4
                     focus:z-50 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2
                     focus:text-sm focus:font-medium focus:text-bg"
        >
          跳到主内容
        </a>
        <AppChrome>{children}</AppChrome>
        <ScrollRestore />
      </body>
    </html>
  );
}
