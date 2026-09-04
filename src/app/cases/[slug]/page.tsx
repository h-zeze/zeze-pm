import { notFound } from 'next/navigation';
import { getCaseBySlug, caseStudies } from '@/data/cases';
import { CaseDetail } from '@/components/sections/CaseDetail';

/**
 * 案例详情动态路由 —— /cases/[slug]
 *
 * generateStaticParams：预渲染所有已知案例（SSG，无服务端运行时）
 * params 在 Next 16 为 Promise，需 await
 */
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getCaseBySlug(slug);
  if (!data) notFound();

  return <CaseDetail data={data} />;
}
