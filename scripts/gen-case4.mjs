// case-4 智慧双录面签系统 —— 封面 + 架构图 + 流程图 + 数据可视化
import { readFileSync, writeFileSync } from 'fs';

const b64 = (p) => readFileSync(p).toString('base64');
const f = {
  sg400: b64('public/fonts/sg-400.woff2'), sg500: b64('public/fonts/sg-500.woff2'), sg700: b64('public/fonts/sg-700.woff2'),
  pjs400: b64('public/fonts/pjs-400.woff2'), pjs600: b64('public/fonts/pjs-600.woff2'), pjs800: b64('public/fonts/pjs-800.woff2'),
};
const ic = (paths, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const I = {
  video: ic('<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>'),
  mic: ic('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>'),
  shield: ic('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>'),
  user: ic('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  check: ic('<path d="M20 6 9 17l-5-5"/>'),
  clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  layers: ic('<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>'),
  box: ic('<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="m12 13v8"/>'),
  route: ic('<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h6a3 3 0 0 0 3-3V8"/>'),
  chart: ic('<path d="M3 3v18h18"/><rect x="7" y="10" width="3" height="8"/><rect x="13" y="6" width="3" height="12"/>'),
  alert: ic('<path d="m10.3 3.6-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.4l-8-14Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>'),
  key: ic('<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3"/><path d="m16 5 3 3"/><path d="m18 7 2-2"/>'),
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
  :root{--accent:#1677FF;--accent-soft:#EAF1FF;--ink:#1F2733;--muted:#8A8F99;--line:#EAE7E3;--surface:#F5F3F1;--bg:#FBFAF9;--green:#15A05A;--amber:#C9821A;--red:#D92D20;}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased}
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
  /* 流程图 */
  .flow{display:flex;align-items:stretch;gap:0}
  .st{flex:1;background:#fff;border:1.5px solid var(--line);border-radius:11px;padding:15px 8px;text-align:center;position:relative}
  .st .k{font-size:9.5px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:.06em;font-family:'Space Grotesk'}
  .st .v{font-size:13px;font-weight:600;margin-top:7px}
  .st .meta{font-size:10px;color:var(--muted);margin-top:3px}
  .st .arr{position:absolute;right:-10px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:17px;z-index:2;background:var(--bg);padding:0 2px}
  .st.done{border-color:var(--accent);background:var(--accent-soft)}
  .cols{display:flex;gap:54px}
  .col{flex:1}
  .ch{font-size:13.5px;font-weight:700;margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid var(--line)}
  .ch.before{color:var(--muted)}
  .ch.after{color:var(--accent)}
  .step{display:flex;align-items:center;gap:11px;background:#fff;border:1.5px solid var(--line);border-radius:10px;padding:12px 13px;margin-bottom:9px;font-size:12.5px;font-weight:600}
  .step.after{background:var(--accent-soft);border-color:var(--accent)}
  .step .n{width:21px;height:21px;flex:none;border-radius:50%;background:var(--surface);color:var(--muted);font-size:10.5px;display:grid;place-items:center;font-weight:700;font-family:'Space Grotesk'}
  .step.after .n{background:var(--accent);color:#fff}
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
  /* 封面 */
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
  .pill.live{background:#FFE4E4;color:var(--red)}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .card{background:#fff;border:1px solid var(--line);border-radius:11px;padding:14px 16px;box-shadow:0 1px 2px rgba(16,24,40,.03)}
  .card .t{font-size:11px;color:var(--muted);font-weight:600}
  .card .n{font-size:21px;font-weight:700;margin-top:6px;font-family:'Space Grotesk',sans-serif;letter-spacing:-.01em}
  .card .n span{font-size:12px;color:var(--green);margin-left:6px;font-family:'Plus Jakarta Sans'}
  .card .bar{height:6px;border-radius:999px;background:var(--surface);margin-top:10px;overflow:hidden}
  .card .bar i{display:block;height:100%;background:var(--accent);border-radius:999px}
`;

const sidebar = (active, items) => `<aside class="sb">
  <div class="logo"><div class="sq">Z</div><div class="nm">DualRecord</div></div>
  ${items.map((it) => `<div class="nav ${it[0] === active ? 'on' : ''}">${it[1]}${it[0]}${it[2] ? `<span class="badge">${it[2]}</span>` : ''}</div>`).join('')}
</aside>`;

// ── 封面：面签任务管理后台 ──
const cover = `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head>
<body style="display:flex;height:540px;overflow:hidden">
  ${sidebar('面签任务', [['概览',I.clock],['面签任务',I.video,'24'],['质检中心',I.alert,'3'],['存证归档',I.box],['终端管理',I.layers],['系统设置',I.shield]])}
  <main class="main">
    <div class="crumb">面签任务 / 进行中</div>
    <div class="ph">面签任务管理 · 双录监控台</div>
    <div class="panel">
      <div class="phead">进行中的面签任务 <span class="tag">实时双录</span></div>
      <div class="row"><div class="nm">公积金贷款面签 #2024-0892</div><div class="ds">张某某 · 工商银行城东支行</div><span class="pill live">录制中</span></div>
      <div class="row"><div class="nm">金融产品销售确认 #2024-0891</div><div class="ds">李某某 · 招商银行分行</div><span class="pill live">录制中</span></div>
      <div class="row"><div class="nm">保险投保确认 #2024-0890</div><div class="ds">王某某 · 平安保险营业部</div><span class="pill warn">待签名</span></div>
      <div class="row"><div class="nm">公积金提取面签 #2024-0889</div><div class="ds">赵某某 · 建设银行支行</div><span class="pill ok">已完成</span></div>
      <div class="row"><div class="nm">信贷审批面签 #2024-0888</div><div class="ds">刘某某 · 农业银行支行</div><span class="pill ok">已完成</span></div>
    </div>
  </main>
</body></html>`;

// ── 流程图：面签双录全流程 ──
const flow = `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head>
<body style="padding:40px 44px">
  <div class="ttl">面签双录 · 端到端流程</div>
  <div class="sub">智慧双录面签系统 — 业务发起到存证归档全链路</div>
  <div class="flow">
    <div class="st done"><div class="k">Step 1</div><div class="v">业务发起</div><div class="meta">公积金/金融/保险</div><div class="arr">→</div></div>
    <div class="st done"><div class="k">Step 2</div><div class="v">身份核验</div><div class="meta">活体+证件</div><div class="arr">→</div></div>
    <div class="st done"><div class="k">Step 3</div><div class="v">音视频采集</div><div class="meta">同步双录</div><div class="arr">→</div></div>
    <div class="st done"><div class="k">Step 4</div><div class="v">关键节点确认</div><div class="meta">自动打标</div><div class="arr">→</div></div>
    <div class="st done"><div class="k">Step 5</div><div class="v">电子签名</div><div class="meta">意愿确认</div><div class="arr">→</div></div>
    <div class="st done"><div class="k">Step 6</div><div class="v">存证归档</div><div class="meta">结构化存储</div></div>
  </div>
  <div class="note"><b>流程特性</b><ul>
    <li>音视频同步采集，关键业务节点自动打标（风险提示朗读、产品确认、签名意愿）</li>
    <li>AI 辅助质检：实时检测画面异常（遮挡/离场/多人）、语音断续、关键话术缺失</li>
    <li>签署完成后自动生成结构化存证文件（含时间戳、节点标注、签名快照），对接业务系统回传</li>
  </ul></div>
</body></html>`;

// ── 架构图：系统分层架构 ──
const arch = `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head>
<body style="padding:32px 36px">
  <div class="ttl">双录面签 · 系统架构</div>
  <div class="sub">智慧双录面签系统 — 四层分层架构</div>
  <div style="display:flex;flex-direction:column;gap:14px">
    <div class="layer"><div class="ll">终端采集层<small>多端适配</small></div><div class="lcs">
      <div class="cd"><div class="k">PAD</div><div class="v">面签终端</div><div class="d">音视频采集+签名</div></div>
      <div class="cd"><div class="k">Mobile</div><div class="v">手机端</div><div class="d">轻量面签</div></div>
      <div class="cd"><div class="k">PC</div><div class="v">柜面终端</div><div class="d">大屏操作</div></div>
    </div></div>
    <div class="layer"><div class="ll">实时处理层<small>核心引擎</small></div><div class="lcs">
      <div class="cd acc"><div class="k">Record</div><div class="v">音视频同步采集</div><div class="d">双流录制+时间戳对齐</div></div>
      <div class="cd acc"><div class="k">Detect</div><div class="v">AI 实时质检</div><div class="d">画面/语音/话术检测</div></div>
      <div class="cd"><div class="k">Mark</div><div class="v">节点自动打标</div><div class="d">关键业务节点标注</div></div>
    </div></div>
    <div class="layer"><div class="ll">存证归档层<small>合规存储</small></div><div class="lcs">
      <div class="cd acc"><div class="k">Evidence</div><div class="v">结构化存证</div><div class="d">时间戳+节点+签名快照</div></div>
      <div class="cd"><div class="k">Archive</div><div class="v">归档检索</div><div class="d">按业务/时间/人员检索</div></div>
      <div class="cd"><div class="k">Audit</div><div class="v">审计留痕</div><div class="d">全链路可追溯</div></div>
    </div></div>
    <div class="layer"><div class="ll">业务对接层<small>系统集成</small></div><div class="lcs">
      <div class="cd"><div class="k">API</div><div class="v">开放接口</div><div class="d">对接公积金/金融/保险</div></div>
      <div class="cd"><div class="k">Sign</div><div class="v">电子签名</div><div class="d">意愿确认+签名回传</div></div>
      <div class="cd"><div class="k">Push</div><div class="v">业务回传</div><div class="d">存证文件推送业务系统</div></div>
    </div></div>
  </div>
  <div class="legend"><span><i class="dot a"></i>合规关键节点</span><span><i class="dot"></i>普通能力</span><span>↓ 数据流向</span></div>
</body></html>`;

// ── 数据可视化：落地成效 ──
const data = `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head>
<body style="padding:40px 44px">
  <div class="ttl">面签双录 · 落地成效</div>
  <div class="sub">智慧双录面签系统 — 量化结果</div>
  <div class="kpis">
    <div class="kpi"><div class="t">面签完成率</div><div class="n">98.5<small>%</small></div><div class="bar"><i style="width:92%"></i></div></div>
    <div class="kpi"><div class="t">合规达标率</div><div class="n">100<small>%</small></div><div class="bar"><i style="width:100%"></i></div></div>
    <div class="kpi"><div class="t">人工复核减少</div><div class="n">-60<small>%</small></div><div class="bar"><i style="width:38%"></i></div></div>
  </div>
  <div class="bars"><div class="bt">${I.chart} 能力分布 / 成效对比</div>
    <div class="barrow"><div class="lab">整改前纸质</div><div class="track"><i style="width:100%"></i></div><div class="val">人工</div></div>
    <div class="barrow"><div class="lab">整改后双录</div><div class="track"><i style="width:35%"></i></div><div class="val">自动化</div></div>
    <div class="barrow"><div class="lab">质检通过率</div><div class="track"><i style="width:94%"></i></div><div class="val">94%</div></div>
    <div class="barrow"><div class="lab">举证响应</div><div class="track"><i style="width:18%"></i></div><div class="val">&lt;2min</div></div>
  </div>
</body></html>`;

writeFileSync('scripts/figs/case4-cover.html', cover);
writeFileSync('scripts/figs/case4-flow.html', flow);
writeFileSync('scripts/figs/case4-arch.html', arch);
writeFileSync('scripts/figs/case4-data.html', data);
console.log('wrote 4 case4 fig html (cover/flow/arch/data)');
