// 详情页 9 图位生成：每案例 架构图(B) + 流程对比(B) + 数据可视化(C)，精修标准
import { readFileSync, writeFileSync } from 'fs';

const b64 = (p) => readFileSync(p).toString('base64');
const f = {
  sg400: b64('public/fonts/sg-400.woff2'), sg500: b64('public/fonts/sg-500.woff2'), sg700: b64('public/fonts/sg-700.woff2'),
  pjs400: b64('public/fonts/pjs-400.woff2'), pjs600: b64('public/fonts/pjs-600.woff2'), pjs800: b64('public/fonts/pjs-800.woff2'),
};
const ic = (paths, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const I = {
  layers: ic('<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>'),
  box: ic('<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="m12 13v8"/>'),
  shield: ic('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>'),
  check: ic('<path d="M20 6 9 17l-5-5"/>'),
  route: ic('<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h6a3 3 0 0 0 3-3V8"/>'),
  chart: ic('<path d="M3 3v18h18"/><rect x="7" y="10" width="3" height="8"/><rect x="13" y="6" width="3" height="12"/>'),
  pie: ic('<path d="M21 12a9 9 0 1 1-9-9v9Z"/><path d="M21 12A9 9 0 0 0 12 3"/>'),
  clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  flag: ic('<path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/>'),
};
const FF = `
  @font-face{font-family:'Space Grotesk';src:url(data:font/woff2;base64,${f.sg400}) format('woff2');font-weight:400;font-display:swap}
  @font-face{font-family:'Space Grotesk';src:url(data:font/woff2;base64,${f.sg500}) format('woff2');font-weight:500;font-display:swap}
  @font-face{font-family:'Space Grotesk';src:url(data:font/woff2;base64,${f.sg700}) format('woff2');font-weight:700;font-display:swap}
  @font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,${f.pjs400}) format('woff2');font-weight:400;font-display:swap}
  @font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,${f.pjs600}) format('woff2');font-weight:600;font-display:swap}
  @font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,${f.pjs800}) format('woff2');font-weight:800;font-display:swap}
`;
const C = `
  :root{--accent:#1677FF;--accent-soft:#EAF1FF;--ink:#1F2733;--muted:#8A8F99;--line:#EAE7E3;--surface:#F5F3F1;--bg:#FBFAF9;--green:#15A05A;}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--bg);color:var(--ink);padding:40px 44px;-webkit-font-smoothing:antialiased}
  .wrap{max-width:880px}
  .ttl{font-size:19px;font-weight:700;letter-spacing:-.01em;font-family:'Space Grotesk',sans-serif}
  .sub{font-size:12.5px;color:var(--muted);margin-top:5px;margin-bottom:24px}
  .legend{display:flex;gap:18px;margin-top:16px;font-size:11.5px;color:var(--muted)}
  .legend span{display:inline-flex;align-items:center;gap:6px}
  .dot{width:12px;height:12px;border-radius:3px;border:1.5px solid var(--line);background:#fff}
  .dot.a{border-color:var(--accent);background:var(--accent-soft)}
  /* 架构图 */
  .arch{display:flex;flex-direction:column;gap:14px}
  .layer{display:flex;gap:14px;align-items:stretch}
  .ll{width:118px;flex:none;display:flex;flex-direction:column;justify-content:center;font-size:13.5px;font-weight:700}
  .ll small{font-size:11px;color:var(--muted);font-weight:500;margin-top:2px}
  .lcs{display:flex;gap:12px;flex:1}
  .cd{flex:1;background:#fff;border:1.5px solid var(--line);border-radius:10px;padding:14px 13px;box-shadow:0 1px 2px rgba(16,24,40,.03)}
  .cd.acc{background:var(--accent-soft);border-color:var(--accent)}
  .cd .k{font-size:10px;font-weight:700;letter-spacing:.05em;color:var(--accent);text-transform:uppercase;font-family:'Space Grotesk'}
  .cd .v{font-size:13.5px;font-weight:700;margin-top:5px}
  .cd .d{font-size:11.5px;color:var(--muted);margin-top:3px}
  /* 流程对比 */
  .cols{display:flex;gap:54px}
  .col{flex:1}
  .ch{font-size:13.5px;font-weight:700;margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid var(--line)}
  .ch.before{color:var(--muted)}
  .ch.after{color:var(--accent)}
  .st{display:flex;align-items:center;gap:11px;background:#fff;border:1.5px solid var(--line);border-radius:10px;padding:12px 13px;margin-bottom:9px;font-size:12.5px;font-weight:600}
  .st.after{background:var(--accent-soft);border-color:var(--accent)}
  .st .n{width:21px;height:21px;flex:none;border-radius:50%;background:var(--surface);color:var(--muted);font-size:10.5px;display:grid;place-items:center;font-weight:700;font-family:'Space Grotesk'}
  .st.after .n{background:var(--accent);color:#fff}
  .note{margin-top:22px;background:var(--surface);border-radius:12px;padding:16px 18px}
  .note b{font-size:12.5px}
  .note ul{margin:8px 0 0;padding-left:17px;font-size:12px;color:var(--muted);line-height:1.85}
  .note li::marker{color:var(--accent)}
  /* 数据可视化 */
  .kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:22px}
  .kpi{background:#fff;border:1px solid var(--line);border-radius:12px;padding:18px 16px;box-shadow:0 1px 2px rgba(16,24,40,.03)}
  .kpi .t{font-size:11.5px;color:var(--muted);font-weight:600}
  .kpi .n{font-size:30px;font-weight:700;font-family:'Space Grotesk',sans-serif;letter-spacing:-.02em;margin-top:7px}
  .kpi .n small{font-size:14px;color:var(--muted);font-family:'Plus Jakarta Sans';font-weight:600;margin-left:3px}
  .kpi .bar{height:7px;border-radius:999px;background:var(--surface);margin-top:11px;overflow:hidden}
  .kpi .bar i{display:block;height:100%;background:var(--accent);border-radius:999px}
  .bars{background:#fff;border:1px solid var(--line);border-radius:12px;padding:20px 18px;box-shadow:0 1px 2px rgba(16,24,40,.03)}
  .bars .bt{font-size:12px;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:7px}
  .barrow{display:flex;align-items:center;gap:12px;margin-bottom:13px}
  .barrow .lab{width:96px;font-size:12px;color:var(--muted);font-weight:500}
  .barrow .track{flex:1;height:24px;background:var(--surface);border-radius:7px;overflow:hidden}
  .barrow .track i{display:block;height:100%;background:linear-gradient(90deg,#1677FF,#3B8CFF);border-radius:7px}
  .barrow .val{width:54px;text-align:right;font-size:13px;font-weight:700;font-family:'Space Grotesk'}
`;

// 架构图模板
const arch = (title, sub, layers) => `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head><body><div class="wrap">
  <div class="ttl">${title}</div><div class="sub">${sub}</div>
  <div class="arch">${layers.map(L => `<div class="layer"><div class="ll">${L[0]}<small>${L[1]}</small></div><div class="lcs">${L[2].map(c=>`<div class="cd ${c.acc?'acc':''}"><div class="k">${c.k}</div><div class="v">${c.v}</div><div class="d">${c.d}</div></div>`).join('')}</div></div>`).join('')}</div>
</div></body></html>`;

// 流程对比模板
const compare = (title, sub, before, after, notes) => `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head><body><div class="wrap">
  <div class="ttl">${title}</div><div class="sub">${sub}</div>
  <div class="cols">
    <div class="col"><div class="ch before">整改前 · 各版本分散</div>${before.map(s=>`<div class="st"><span class="n">${s.n}</span>${s.v}</div>`).join('')}</div>
    <div class="col"><div class="ch after">整改后 · 统一基线</div>${after.map(s=>`<div class="st after"><span class="n">${s.n}</span>${s.v}</div>`).join('')}</div>
  </div>
  <div class="note"><b>关键成效</b><ul>${notes.map(n=>`<li>${n}</li>`).join('')}</ul></div>
</div></body></html>`;

// 数据可视化模板（KPI + 横向条形）
const dataviz = (title, sub, kpis, bars) => `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head><body><div class="wrap">
  <div class="ttl">${title}</div><div class="sub">${sub}</div>
  <div class="kpis">${kpis.map(k=>`<div class="kpi"><div class="t">${k.t}</div><div class="n">${k.n}${k.u?`<small>${k.u}</small>`:''}</div><div class="bar"><i style="width:${k.p}%"></i></div></div>`).join('')}</div>
  <div class="bars"><div class="bt">${I.chart} 能力分布 / 成效对比</div>
    ${bars.map(b=>`<div class="barrow"><div class="lab">${b.l}</div><div class="track"><i style="width:${b.p}%"></i></div><div class="val">${b.v}</div></div>`).join('')}
  </div>
</div></body></html>`;

const out = {};
// ── case1 ──
out['case1-arch'] = arch('签署全链路 · 统一合规底座', '某数字签署平台 · 合规化改造 — 分层架构',
  [['应用层','门户/H5/APP',[{k:'Portal',v:'统一签署门户',d:'多端一致入口'},{k:'H5',v:'移动签署页',d:'扫码即签'},{k:'APP',v:'原生集成',d:'SDK接入'}]],
   ['业务层','签署/认证',[{k:'State',v:'统一状态机',d:'合规拦截内置',acc:true},{k:'Auth',v:'身份核验',d:'实名+意愿'},{k:'Sign',v:'签署引擎',d:'多版本适配'}]],
   ['数据层','密钥/留痕',[{k:'Cert',v:'证书管理',d:'全生命周期'},{k:'Key',v:'密钥管理',d:'不落地'},{k:'Log',v:'审计留痕',d:'全程可追溯'}]],
   ['集成层','CA/审计',[{k:'CA',v:'移动CA',d:'扫码标准'},{k:'KMS',v:'密钥服务',d:'合规对接'},{k:'Audit',v:'监管上报',d:'整改核查'}]]]);
out['case1-compare'] = compare('整改前后链路对比', '统一合规底座 — 接入方式演进',
  [{n:1,v:'改代码接入'},{n:2,v:'各线自管密钥'},{n:3,v:'分散审计'}],
  [{n:1,v:'配规则接入'},{n:2,v:'统一密钥托管'},{n:3,v:'全链路审计'}],
  ['新增业务线接入从「改代码」变为「配规则」','密钥不落地、证书全生命周期统一管理','整改周期内全链路合规化，零事故切换']);
out['case1-data'] = dataviz('合规改造成效', '某数字签署平台 — 量化结果',
  [{t:'落地功能点',n:'1037',p:88},{t:'覆盖模块',n:'15',u:'个',p:62},{t:'接入成本',n:'-70',u:'%',p:30}],
  [{l:'整改前自管',p:100,v:'各线'},{l:'整改后配置',p:32,v:'配规则'},{l:'审计覆盖',p:96,v:'96%'},{l:'事故数',p:6,v:'0'}]);

// ── case2 ──
out['case2-arch'] = arch('多版本签署 · 统一合规基线', '某签署系统 · 医疗/招投标 — 链路架构',
  [['终端层','多端',[{k:'后台',v:'管理端',d:'配置'},{k:'H5',v:'移动页',d:'签署'},{k:'APP',v:'原生',d:'集成'},{k:'小程序',v:'轻量',d:'扫码'}]],
   ['链路层','统一基线',[{k:'核验',v:'身份核验',d:'标准化',acc:true},{k:'手写',v:'手写签名',d:'已接入'},{k:'AI',v:'AI检测',d:'实时'},{k:'意愿',v:'意愿确认',d:'强制',acc:true}]],
   ['合规层','不暴露',[{k:'留痕',v:'全程审计',d:'可追溯',acc:true},{k:'口径',v:'对外统一',d:'不露内实现'},{k:'模板',v:'版本模板',d:'医疗/招投'}]],
   ['数据层','存储',[{k:'Cert',v:'证书',d:'托管'},{k:'Log',v:'日志',d:'留痕'},{k:'Store',v:'业务数据',d:'隔离'}]]]);
out['case2-compare'] = compare('整改前后流程对比', '某签署系统 — 医疗/招投标多版本',
  [{n:1,v:'身份核验(各版)'},{n:2,v:'手写签名'},{n:3,v:'签署提交'},{n:4,v:'人工对齐'}],
  [{n:1,v:'身份核验(标准化)'},{n:2,v:'手写签名'},{n:3,v:'AI检测'},{n:4,v:'意愿确认(强制)'},{n:5,v:'提交(全审计)'}],
  ['多端多版本共用一套合规基线','一处配置、全端生效','对外口径统一，不暴露内部实现']);
out['case2-data'] = dataviz('整改升级成效', '某签署系统 — 量化结果',
  [{t:'覆盖终端',n:'4',u:'端',p:70},{t:'合规基线',n:'2',u:'版',p:50},{t:'配置生效',n:'1',u:'处',p:40}],
  [{l:'整改前版本',p:100,v:'分散'},{l:'整改后基线',p:45,v:'统一'},{l:'人工对齐',p:20,v:'-80%'},{l:'合规达标',p:94,v:'94%'}]);

// ── case3 ──
out['case3-arch'] = arch('能力抽象模型', '某 B 端平台 · 从 0 到 1 — 能力市场',
  [['业务线','多线',[{k:'A',v:'业务线 A',d:'取用'},{k:'B',v:'业务线 B',d:'取用'},{k:'C',v:'业务线 C',d:'取用'}]]],
  (()=>{const hub=[{k:'权限',v:'统一权限',d:'RBAC'},{k:'审批',v:'审批流',d:'编排'},{k:'消息',v:'消息中心',d:'多渠道'}];return ['能力市场','抽象层',hub.map(c=>({...c,acc:true}))];})(),
  [['接入层','规范',[{k:'SDK',v:'配置化接入',d:'低阻力'},{k:'Ver',v:'版本规范',d:'治理'},{k:'Doc',v:'接入文档',d:'标准'}]],
   ['底座层','基础设施',[{k:'Auth',v:'认证',d:'统一'},{k:'Store',v:'存储',d:'隔离'},{k:'Obs',v:'可观测',d:'监控'}]]]);
out['case3-compare'] = compare('建设前后对比', '某 B 端平台 — 能力复用',
  [{n:1,v:'各线自建能力'},{n:2,v:'重复开发'},{n:3,v:'体验不一致'}],
  [{n:1,v:'平台取用能力'},{n:2,v:'配置化组合'},{n:3,v:'体验统一'}],
  ['共性能力收敛为平台级可复用底座','业务线从「各线自建」变为「平台取用」','新业务线启动周期显著缩短']);
out['case3-data'] = dataviz('平台沉淀成效', '某 B 端平台 — 量化结果',
  [{t:'沉淀能力',n:'30',u:'+',p:75},{t:'复用业务线',n:'8',u:'条',p:66},{t:'启动周期',n:'-60',u:'%',p:28}],
  [{l:'重复建设',p:100,v:'改造前'},{l:'平台取用',p:30,v:'改造后'},{l:'能力接入',p:40,v:'配置'},{l:'启动提速',p:60,v:'+60%'}]);

for (const [name, html] of Object.entries(out)) {
  writeFileSync(`scripts/figs/${name}.html`, html);
}
console.log('wrote', Object.keys(out).length, 'fig html');
