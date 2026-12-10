import Link from 'next/link';
import '@/components/normal/normal.css';

export default function NotFound() {
  return (
    <div
      className="nm-scope"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--nm-bg)',
        padding: '40px 24px',
        textAlign: 'center',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: '-0.04em',
          color: 'rgba(28,26,21,0.12)',
        }}
      >
        404
      </span>
      <h1 className="nm-h2" style={{ marginTop: 16 }}>页面未找到</h1>
      <p className="nm-lead" style={{ marginTop: 12, fontSize: 14.5, textAlign: 'center' }}>
        所访问的页面不存在或已被移除。
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 26 }}>
        <Link
          href="/"
          prefetch={false}
          className="nm-pill"
          style={{ background: 'var(--nm-ink)', color: '#fbf7ec', borderColor: 'transparent', height: 36 }}
        >
          返回场景首页
        </Link>
        <Link href="/normal" prefetch={false} className="nm-pill" style={{ height: 36 }}>
          普通模式
        </Link>
      </div>
    </div>
  );
}
