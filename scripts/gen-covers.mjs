// 精修版封面仿真界面：真实字体(base64内联) + Lucide真SVG图标 + 微质感
import { readFileSync, writeFileSync } from 'fs';

const b64 = (p) => readFileSync(p).toString('base64');
const f = {
  sg400: b64('public/fonts/sg-400.woff2'),
  sg500: b64('public/fonts/sg-500.woff2'),
  sg700: b64('public/fonts/sg-700.woff2'),
  pjs400: b64('public/fonts/pjs-400.woff2'),
  pjs600: b64('public/fonts/pjs-600.woff2'),
  pjs800: b64('public/fonts/pjs-800.woff2'),
};

const ic = (paths, size = 17) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const ICONS = {
  shield: ic('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>'),
  sliders: ic('<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>'),
  file: ic('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>'),
  key: ic('<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3"/><path d="m16 5 3 3"/><path d="m18 7 2-2"/>'),
  audit: ic('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="m9 14 2 2 4-4"/>'),
  grid: ic('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
  home: ic('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>'),
  layers: ic('<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>'),
  check: ic('<path d="M20 6 9 17l-5-5"/>'),
  user: ic('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  alert: ic('<path d="m10.3 3.6-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.4l-8-14Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>'),
  box: ic('<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="m12 13v8"/>'),
  route: ic('<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h6a3 3 0 0 0 3-3V8"/>'),
};

const FONT_FACE = `
  @font-face{font-family:'Space Grotesk';src:url(data:font/woff2;base64,${f.sg400}) format('woff2');font-weight:400;font-display:swap}
  @font-face{font-family:'Space Grotesk';src:url(data:font/woff2;base64,${f.sg500}) format('woff2');font-weight:500;font-display:swap}
  @font-face{font-family:'Space Grotesk';src:url(data:font/woff2;base64,${f.sg700}) format('woff2');font-weight:700;font-display:swap}
  @font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,${f.pjs400}) format('woff2');font-weight:400;font-display:swap}
  @font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,${f.pjs600}) format('woff2');font-weight:600;font-display:swap}
  @font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,${f.pjs800}) format('woff2');font-weight:800;font-display:swap}
`;

const CSS = `
  :root{--accent:#1677FF;--accent-soft:#EAF1FF;--ink:#1F2733;--muted:#8A8F99;--line:#EAE7E3;--surface:#F5F3F1;--bg:#FBFAF9;--green:#15A05A;--amber:#C9821A;}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--bg);color:var(--ink);display:flex;height:540px;overflow:hidden;-webkit-font-smoothing:antialiased}
  .sb{width:224px;flex:none;background:#fff;border-right:1px solid var(--line);padding:22px 14px;display:flex;flex-direction:column;gap:3px}
  .logo{display:flex;align-items:center;gap:10px;margin-bottom:26px;padding:0 8px}
  .logo .sq{width:30px;height:30px;border-radius:8px;background:var(--accent);color:#fff;font-family:'Space Grotesk';font-weight:700;display:grid;place-items:center;font-size:14px;box-shadow:0 2px 6px rgba(22,119,255,.35)}
  .logo .nm{font-size:14px;font-weight:700;letter-spacing:.01em}
  .nav{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--muted);padding:9px 11px;border-radius:9px;font-weight:500}
  .nav svg{width:17px;height:17px;opacity:.85}
  .nav.on{background:var(--accent-soft);color:var(--accent);font-weight:600}
  .nav.on svg{opacity:1}
  .nav .badge{margin-left:auto;background:var(--accent);color:#fff;border-radius:999px;font-size:9px;padding:2px 7px;font-weight:700;font-family:'Space Grotesk'}
  .main{flex:1;padding:24px 28px;overflow:hidden}
  .crumb{font-size:11px;color:var(--muted);margin-bottom:5px;font-weight:500}
  .ph{font-size:18px;font-weight:700;margin-bottom:18px;letter-spacing:-.01em}
  .panel{background:#fff;border:1px solid var(--line);border-radius:13px;overflow:hidden;box-shadow:0 1px 2px rgba(16,24,40,.04)}
  .phead{display:flex;align-items:center;padding:13px 17px;border-bottom:1px solid var(--line);font-size:13px;font-weight:700}
  .phead .tag{margin-left:auto;font-size:10px;font-weight:600;color:var(--accent);background:var(--accent-soft);padding:4px 10px;border-radius:7px}
  .row{display:flex;align-items:center;padding:12px 17px;border-bottom:1px solid var(--surface);font-size:12.5px}
  .row:last-child{border-bottom:0}
  .row .nm{font-weight:600;width:172px}
  .row .ds{color:var(--muted);flex:1;font-size:12px}
  .sw{width:40px;height:23px;border-radius:999px;background:var(--accent);position:relative;flex:none;box-shadow:inset 0 1px 2px rgba(0,0,0,.1)}
  .sw::after{content:"";position:absolute;width:19px;height:19px;border-radius:50%;background:#fff;top:2px;right:2px;box-shadow:0 1px 3px rgba(0,0,0,.25)}
  .sw.off{background:#DCDAD6}
  .pill{font-size:10px;font-weight:700;padding:4px 10px;border-radius:999px;flex:none;font-family:'Space Grotesk',sans-serif;letter-spacing:.02em}
  .pill.ok{background:#E7F7EE;color:var(--green)}
  .pill.warn{background:#FCF1E0;color:var(--amber)}
  .flow{display:flex;align-items:stretch;gap:0;margin-bottom:18px}
  .st{flex:1;background:#fff;border:1.5px solid var(--line);border-radius:11px;padding:15px 8px;text-align:center;position:relative}
  .st .k{font-size:9.5px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:.06em;font-family:'Space Grotesk'}
  .st .v{font-size:13px;font-weight:600;margin-top:7px}
  .st .meta{font-size:10px;color:var(--muted);margin-top:3px}
  .st .arr{position:absolute;right:-10px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:17px;z-index:2;background:var(--bg);padding:0 2px}
  .st.done{border-color:var(--accent);background:var(--accent-soft)}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .card{background:#fff;border:1px solid var(--line);border-radius:11px;padding:14px 16px;box-shadow:0 1px 2px rgba(16,24,40,.03)}
  .card .t{font-size:11px;color:var(--muted);font-weight:600}
  .card .n{font-size:21px;font-weight:700;margin-top:6px;font-family:'Space Grotesk',sans-serif;letter-spacing:-.01em}
  .card .n span{font-size:12px;color:var(--green);margin-left:6px;font-family:'Plus Jakarta Sans'}
  .card .bar{height:6px;border-radius:999px;background:var(--surface);margin-top:10px;overflow:hidden}
  .card .bar i{display:block;height:100%;background:var(--accent);border-radius:999px}
  .cats{display:flex;gap:8px;margin-bottom:15px}
  .cat{font-size:11px;font-weight:600;padding:6px 13px;border-radius:999px;background:var(--surface);color:var(--muted)}
  .cat.on{background:var(--accent);color:#fff}
  .cap{background:#fff;border:1.5px solid var(--line);border-radius:13px;padding:16px;position:relative;overflow:hidden;box-shadow:0 1px 2px rgba(16,24,40,.03)}
  .cap .ic{width:36px;height:36px;border-radius:10px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;margin-bottom:11px}
  .cap .t{font-size:13.5px;font-weight:700}
  .cap .d{font-size:11px;color:var(--muted);margin-top:4px;line-height:1.5}
  .cap .use{position:absolute;top:15px;right:15px;font-size:10px;font-weight:700;color:var(--accent);background:var(--accent-soft);padding:3px 9px;border-radius:7px;font-family:'Space Grotesk'}
  .cap.feat{border-color:var(--accent)}
`;

const sidebar = (active, items) => `<aside class="sb">
  <div class="logo"><div class="sq">Z</div><div class="nm">SignPlatform</div></div>
  ${items.map((it) => `<div class="nav ${it[0] === active ? 'on' : ''}">${it[1]}${it[0]}${it[2] ? `<span class="badge">${it[2]}</span>` : ''}</div>`).join('')}
</aside>`;

const case1 = `<!doctype html><html><head><meta charset="utf-8"><style>${FONT_FACE}${CSS}</style></head>
<body>
  ${sidebar('合规配置', [['概览',ICONS.home],['合规配置',ICONS.sliders,'12'],['签署管理',ICONS.file],['证书中心',ICONS.key],['审计日志',ICONS.audit],['能力市场',ICONS.grid]])}
  <main class="main">
    <div class="crumb">合规配置 / 签署链路规则</div>
    <div class="ph">统一合规基线 · 规则中心</div>
    <div class="panel">
      <div class="phead">生效中的合规规则 <span class="tag">一处配置 · 全端生效</span></div>
      <div class="row"><div class="nm">实名核验强制</div><div class="ds">所有签署场景接入移动端意愿验证</div><div class="sw"></div></div>
      <div class="row"><div class="nm">密钥不落地</div><div class="ds">证书全生命周期统一托管</div><div class="sw"></div></div>
      <div class="row"><div class="nm">审计留痕</div><div class="ds">关键操作全程可追溯</div><div class="sw"></div></div>
      <div class="row"><div class="nm">医疗版基线</div><div class="ds">独立合规模板已挂载</div><span class="pill ok">已生效</span></div>
      <div class="row"><div class="nm">招投标版基线</div><div class="ds">独立合规模板已挂载</div><span class="pill ok">已生效</span></div>
      <div class="row"><div class="nm">遗留接口兼容</div><div class="ds">旧业务线灰度迁移中</div><span class="pill warn">迁移中</span></div>
    </div>
  </main>
</body></html>`;

const case2 = `<!doctype html><html><head><meta charset="utf-8"><style>${FONT_FACE}${CSS}</style></head>
<body>
  ${sidebar('签署流程监控', [['概览',ICONS.home],['合规配置',ICONS.sliders],['签署流程监控',ICONS.route],['版本管理',ICONS.layers],['审计日志',ICONS.audit]])}
  <main class="main">
    <div class="crumb">签署流程监控 / 统一基线</div>
    <div class="ph">多版本签署链路 · 合规监控台</div>
    <div class="flow">
      <div class="st done"><div class="k">Step 1</div><div class="v">身份核验</div><div class="meta">标准化</div><div class="arr">→</div></div>
      <div class="st done"><div class="k">Step 2</div><div class="v">手写签名</div><div class="meta">已接入</div><div class="arr">→</div></div>
      <div class="st done"><div class="k">Step 3</div><div class="v">AI 检测</div><div class="meta">实时</div><div class="arr">→</div></div>
      <div class="st done"><div class="k">Step 4</div><div class="v">意愿确认</div><div class="meta">强制</div><div class="arr">→</div></div>
      <div class="st done"><div class="k">Step 5</div><div class="v">提交审计</div><div class="meta">全留痕</div></div>
    </div>
    <div class="grid">
      <div class="card"><div class="t">覆盖业务线</div><div class="n">3 <span>+2 新增</span></div><div class="bar"><i style="width:75%"></i></div></div>
      <div class="card"><div class="t">合规基线版本</div><div class="n">2 <span>医疗/招投标</span></div><div class="bar"><i style="width:50%"></i></div></div>
      <div class="card"><div class="t">本月签署量</div><div class="n">12.4K</div><div class="bar"><i style="width:62%"></i></div></div>
      <div class="card"><div class="t">合规异常</div><div class="n">0 <span>达标</span></div><div class="bar"><i style="width:8%"></i></div></div>
    </div>
  </main>
</body></html>`;

const case3 = `<!doctype html><html><head><meta charset="utf-8"><style>${FONT_FACE}${CSS}</style></head>
<body>
  ${sidebar('能力市场', [['概览',ICONS.home],['合规配置',ICONS.sliders],['签署管理',ICONS.file],['能力市场',ICONS.grid],['审计日志',ICONS.audit]])}
  <main class="main">
    <div class="crumb">能力市场 / 通用能力</div>
    <div class="ph">能力市场 · 可复用能力中心</div>
    <div class="cats"><div class="cat on">全部</div><div class="cat">权限</div><div class="cat">审批</div><div class="cat">消息</div></div>
    <div class="grid" style="grid-template-columns:repeat(3,1fr)">
      <div class="cap feat"><div class="use">×8 业务线</div><div class="ic">${ICONS.shield}</div><div class="t">统一权限</div><div class="d">RBAC 模型，配置化接入</div></div>
      <div class="cap"><div class="ic">${ICONS.check}</div><div class="t">审批流</div><div class="d">可视化编排，多分支</div></div>
      <div class="cap"><div class="ic">${ICONS.box}</div><div class="t">消息中心</div><div class="d">站内 / 短信 / 邮件</div></div>
      <div class="cap"><div class="ic">${ICONS.user}</div><div class="t">实名认证</div><div class="d">多要素核验</div></div>
      <div class="cap"><div class="ic">${ICONS.file}</div><div class="t">电子签署</div><div class="d">多版本适配</div></div>
      <div class="cap"><div class="ic">${ICONS.audit}</div><div class="t">审计留痕</div><div class="d">全链路可追溯</div></div>
    </div>
  </main>
</body></html>`;

writeFileSync('scripts/figs/case1-cover.html', case1);
writeFileSync('scripts/figs/case2-cover.html', case2);
writeFileSync('scripts/figs/case3-cover.html', case3);
console.log('wrote 3 refined covers');
