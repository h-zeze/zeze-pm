import { Mail, Linkedin, Phone } from 'lucide-react';
import { site, isPlaceholder } from '@/data/site';
import { Placeholder } from '@/components/ui/Placeholder';

/**
 * 页脚 —— 联系方式区
 * 两条渠道：邮箱 / LinkedIn
 * 未提供的一律渲染为可见占位，不编造假地址。
 */

type Channel = {
  icon: typeof Mail;
  label: string;
  value: string;
  href: (v: string) => string;
};

const channels: Channel[] = [
  { icon: Mail, label: 'Email', value: site.contact.email, href: (v) => `mailto:${v}` },
  { icon: Phone, label: 'Phone', value: (site.contact as Record<string, string>).phone || '', href: (v) => `tel:${v}` },
  { icon: Linkedin, label: 'LinkedIn', value: site.contact.linkedin, href: (v) => v },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-line-soft bg-surface">
      <div className="shell py-16">
        <div className="mb-7 flex items-center gap-3.5">
          <span className="strip-label">Get in touch</span>
          <div className="h-px flex-1 bg-line-soft" />
        </div>

        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h2 className="font-display text-[26px] font-bold tracking-display text-fg">
              聊聊 B 端产品的落地问题
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
              如果你正在做数字签署、身份认证或其他企业级复杂系统，
              欢迎交流业务抽象与产品架构上的具体问题。
            </p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-1">
            {channels.map((c) => {
              const unset = isPlaceholder(c.value);
              const Icon = c.icon;

              const inner = (
                <>
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-md bg-surface-2 text-fg-2">
                    <Icon className="h-[17px] w-[17px]" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-capsx text-meta">
                      {c.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-semibold text-fg">
                      {unset ? <Placeholder value={c.value} /> : c.value}
                    </span>
                  </span>
                </>
              );

              return (
                <li key={c.label}>
                  {unset ? (
                    <div className="card card-lift flex items-center gap-3 px-4 py-3 opacity-80">
                      {inner}
                    </div>
                  ) : (
                    <a
                      href={c.href(c.value)}
                      target="_blank"
                      rel="noreferrer"
                      className="card card-lift flex items-center gap-3 px-4 py-3 no-underline"
                    >
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-line-soft pt-6">
          <span className="font-display text-[15px] font-bold tracking-tightish text-fg">
            {site.logoFull}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-capsx text-meta">
            {site.role}
          </span>
          <span className="ml-auto text-[12.5px] text-meta">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
