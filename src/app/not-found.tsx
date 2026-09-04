import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-8 text-center">
      <span className="font-display text-[72px] font-bold leading-none tracking-display text-fg/10">
        404
      </span>
      <h1 className="mt-4 font-display text-[24px] font-bold tracking-tightish text-fg">
        页面未找到
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
        你访问的页面不存在或已被移除。
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        返回首页
      </Link>
    </section>
  );
}
