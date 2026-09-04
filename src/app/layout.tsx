import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollRestore } from '@/components/ui/ScrollRestore';

export const metadata: Metadata = {
  title: 'Z. — 高级 B 端产品经理作品集',
  description:
    '专注企业级 B 端产品、数字签署、身份认证领域。从业务洞察到产品落地，打造安全可靠、可规模化的软件产品。',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Z. — 高级 B 端产品经理作品集',
    description:
      '专注企业级 B 端产品、数字签署、身份认证领域。从业务洞察到产品落地，打造安全可靠、可规模化的软件产品。',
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
      <body className="min-h-[100dvh]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4
                     focus:z-50 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2
                     focus:text-sm focus:font-medium focus:text-bg"
        >
          跳到主内容
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollRestore />
      </body>
    </html>
  );
}
