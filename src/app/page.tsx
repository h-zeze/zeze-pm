import { Hero } from '@/components/sections/Hero';
import { Capabilities } from '@/components/sections/Capabilities';
import { Cases } from '@/components/sections/Cases';
import { About } from '@/components/sections/About';
import { Methodology } from '@/components/sections/Methodology';

/**
 * 首页
 *
 * 区块顺序必须与 site.ts 的 navItems / sectionOrder 一致（scrollspy 高亮才不跳）：
 *   首页(Hero) → 关于我(About) → 产品案例(Cases) → 产品能力(Capabilities) → 产品方法论(Methodology)
 *   联系方式由 Footer 承担（id=contact，避免重复锚点）
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Cases />
      <Capabilities />
      <Methodology />
    </>
  );
}
