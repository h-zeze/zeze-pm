import { Mail, Linkedin, Phone } from 'lucide-react';
import { site } from '@/data/site';
import '@/components/normal/normal.css';

/**
 * 页脚 —— 仅案例详情页使用（普通模式自带的联系面板已覆盖这一职责）
 *
 * 按用户决定：不公开真实联系方式，统一渲染为引导文案，不生成 mailto:/tel: 死链。
 */

const channels = [
  { icon: Mail, label: '邮箱渠道', value: '通过获取本作品集的招聘渠道联系' },
  { icon: Phone, label: '电话渠道', value: '面试邀约后另行提供' },
  { icon: Linkedin, label: '职业社交', value: '可通过内推 / 猎头对接' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="nm-scope" style={{ borderTop: '1px solid var(--nm-line-soft)', background: 'var(--nm-bg-2)' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '52px 24px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26 }}>
          <span className="nm-mono">GET IN TOUCH</span>
          <div style={{ flex: 1, height: 1, background: 'var(--nm-line-soft)' }} />
        </div>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          <div>
            <h2 className="nm-h2" style={{ marginTop: 0 }}>联系方式与沟通渠道</h2>
            <p className="nm-lead" style={{ marginTop: 14, fontSize: 14.5 }}>{site.contact.guide}</p>
            <div className="nm-chips" style={{ marginTop: 20 }}>
              {site.contact.channels.map((c) => (
                <span key={c} className="nm-chip nm-chip-gold">{c}</span>
              ))}
            </div>
          </div>

          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
            {channels.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.label} className="nm-card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 15px' }}>
                  <span className="nm-contact-ico" style={{ flex: 'none', width: 30, height: 30 }}>
                    <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span className="nm-mono" style={{ display: 'block', fontSize: 9.5 }}>{c.label}</span>
                    <span style={{ display: 'block', marginTop: 3, fontSize: 13, fontWeight: 600, color: 'var(--nm-ink)' }}>
                      {c.value}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 10,
            marginTop: 40,
            paddingTop: 20,
            borderTop: '1px solid var(--nm-line-soft)',
          }}
        >
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: 'var(--nm-ink)' }}>
            {site.logoFull}
          </span>
          <span className="nm-mono" style={{ fontSize: 9.5 }}>{site.role}</span>
          <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--nm-meta)' }}>© {year}</span>
        </div>
      </div>
    </footer>
  );
}
