'use client';

import { Mail, Phone, Linkedin, ShieldCheck } from 'lucide-react';
import { site } from '@/data/site';

/**
 * 联系方式
 *
 * 按用户决定：不公开真实邮箱与手机号。
 * 这一页只给「怎么联系到我」的路径说明，不生成任何 mailto:/tel: 死链。
 */

const channels = [
  {
    icon: Mail,
    label: '邮箱渠道',
    value: '通过获取本作品集的招聘渠道联系',
    note: '通常于当日回复',
  },
  {
    icon: Phone,
    label: '电话渠道',
    value: '面试邀约后另行提供',
    note: '可由招聘方转达',
  },
  {
    icon: Linkedin,
    label: '职业社交',
    value: '可通过内推 / 猎头对接',
    note: '接受同行交流',
  },
] as const;

export function ContactPanel() {
  return (
    <div>
      <span className="nm-panel-mark" aria-hidden="true">04</span>
      <span className="nm-eyebrow">GET IN TOUCH</span>
      <h2 className="nm-h1">联系方式与沟通渠道</h2>
      <p className="nm-lead">{site.contact.guide}</p>

      <div className="nm-contact-grid">
        {channels.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="nm-contact-item">
              <span className="nm-contact-ico">
                <Icon className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="nm-contact-label">{c.label}</span>
              <span className="nm-contact-value">{c.value}</span>
              <span className="nm-body" style={{ fontSize: 12.5, margin: 0 }}>{c.note}</span>
            </div>
          );
        })}
      </div>

      <hr className="nm-rule" style={{ marginTop: 40 }} />

      <div style={{ marginTop: 32 }}>
        <span className="nm-mono">建议渠道 / CHANNELS</span>
        <div className="nm-chips" style={{ marginTop: 14 }}>
          {site.contact.channels.map((c) => (
            <span key={c} className="nm-chip nm-chip-gold">{c}</span>
          ))}
        </div>
      </div>

      <div className="nm-card" style={{ marginTop: 34, padding: '20px 22px', display: 'flex', gap: 14 }}>
        <ShieldCheck
          className="h-5 w-5 flex-none"
          strokeWidth={1.8}
          style={{ color: 'var(--nm-gold)', marginTop: 2 }}
          aria-hidden="true"
        />
        <div>
          <div className="nm-h3" style={{ fontSize: 15 }}>关于不公开联系方式的说明</div>
          <p className="nm-body" style={{ marginTop: 7, fontSize: 13.5 }}>
            公开页面存在信息被采集的风险，邮箱与手机号一旦流出将持续收到无关信息。
            因此本页仅保留渠道说明；如您通过招聘平台、内推或猎头渠道获得本作品集，
            沿原渠道联系即可，我会尽快回复。
          </p>
        </div>
      </div>

      <div style={{ marginTop: 34 }}>
        <span className="nm-mono">可深入交流的方向 / TOPICS</span>
        <ul className="nm-points" style={{ marginTop: 14 }}>
          <li>流程自动化与业务审核中台的产品设计取舍</li>
          <li>AI 预审类能力的边界界定与人工兜底设计</li>
          <li>企业级 SaaS 的计费体系与配置化接入</li>
          <li>B 端产品自零到一的节奏控制与跨部门推进</li>
        </ul>
      </div>

      <p className="nm-body" style={{ marginTop: 36, fontSize: 12.5, color: 'var(--nm-meta)' }}>
        {site.logoFull} · {site.role} · 内容更新于 2026 年 12 月
      </p>
    </div>
  );
}
