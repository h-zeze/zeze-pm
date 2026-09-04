// 严格对齐的架构图生成器：坐标全程序计算，保证等距/居中/箭头贴合
import { readFileSync, writeFileSync } from 'fs';

const b64 = (p) => readFileSync(p).toString('base64');
const f = {
  sg400: b64('public/fonts/sg-400.woff2'), sg500: b64('public/fonts/sg-500.woff2'), sg700: b64('public/fonts/sg-700.woff2'),
  pjs400: b64('public/fonts/pjs-400.woff2'), pjs600: b64('public/fonts/pjs-600.woff2'), pjs800: b64('public/fonts/pjs-800.woff2'),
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
  :root{--bg:#FBFAF9;--frame:#F1F4F9;--muted:#6B7280;--ink:#1F2733;--accent:#1677FF;
    --c-net:#8B5CF6;--c-sec:#15A05A;--c-db:#06B6D4;--c-store:#F59E0B;
    --b-compute:#EAF1FF;--b-net:#F3EEFE;--b-sec:#E7F7EE;--b-db:#E2F7FB;--b-store:#FEF3E2;}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Plus Jakarta Sans','Space Grotesk',system-ui,sans-serif;background:var(--bg);color:var(--ink);padding:34px 40px;-webkit-font-smoothing:antialiased}
  .ttl{font-size:17px;font-weight:700;font-family:'Space Grotesk',sans-serif;letter-spacing:-.01em}
  .sub{font-size:11.5px;color:var(--muted);margin-top:4px;margin-bottom:14px}
  svg{display:block;width:100%;max-width:960px;height:auto;font-family:'Plus Jakarta Sans',sans-serif}
  .frame{fill:var(--frame);stroke:#D8DEE8;stroke-width:1.3;stroke-dasharray:5 4}
  .frame-t{fill:var(--muted);font-size:11.5px;font-weight:700;font-family:'Space Grotesk';letter-spacing:.04em}
  .node{stroke-width:1.6}
  .ct{fill:var(--ink);font-size:12.5px;font-weight:700;text-anchor:middle}
  .cs{fill:var(--muted);font-size:9.5px;text-anchor:middle;font-family:'Space Grotesk'}
  .edge{fill:none;stroke-width:1.8}
  .lbl{fill:var(--muted);font-size:9px;font-weight:700;font-family:'Space Grotesk'}
  .legend{margin-top:14px;display:flex;flex-wrap:wrap;gap:9px 16px;font-size:10px;color:var(--muted)}
  .legend span{display:inline-flex;align-items:center;gap:6px}
  .chip{width:11px;height:11px;border-radius:3px}
`;

// 严格对齐布局参数
const W = 960, PADX = 24, FRAME_W = W - PADX * 2;
const TIER_GAP = 14, TIER_H = 84, TOP = 54;
const NODE_W = 180, NODE_H = 46, NODE_PAD_Y = 19; // 节点垂直居中层内

const COLORS = { compute: 'var(--accent)', net: 'var(--c-net)', sec: 'var(--c-sec)', db: 'var(--c-db)', store: 'var(--c-store)' };
const BG = { compute: 'var(--b-compute)', net: 'var(--b-net)', sec: 'var(--b-sec)', db: 'var(--b-db)', store: 'var(--b-store)' };

const arch = (title, sub, tiers) => {
  const maxCols = Math.max(...tiers.map((t) => t.nodes.length));
  const H = TOP + tiers.length * (TIER_H + TIER_GAP) + 16;
  let s = `<svg viewBox="0 0 ${W} ${H}"><defs>
    <marker id="ab" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 Z" fill="var(--accent)"/></marker>
    <marker id="ag" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 Z" fill="#94A3B8"/></marker>
  </defs>`;
  tiers.forEach((tier, i) => {
    const fy = TOP + i * (TIER_H + TIER_GAP);
    s += `<rect class="frame" x="${PADX}" y="${fy}" width="${FRAME_W}" height="${TIER_H}" rx="13"/>`;
    s += `<text class="frame-t" x="${PADX + 16}" y="${fy - 7}">${tier.name}</text>`;
    // 统一列网格：列数 = 全局最大节点数，保证跨层同列 cx 一致
    const cols = maxCols;
    const slot = FRAME_W / cols;
    const n = tier.nodes.length;
    // 该层节点在网格内居中：起始偏移让整体水平居中
    const startCol = Math.floor((cols - n) / 2);
    const ny = fy + (TIER_H - NODE_H) / 2;
    tier.nodes.forEach((nd, j) => {
      const col = startCol + j;
      const cx = PADX + slot * (col + 0.5);
      const nx = cx - NODE_W / 2;
      const col2 = COLORS[nd.c] || 'var(--accent)';
      const bg = BG[nd.c] || 'var(--b-compute)';
      s += `<rect class="node" x="${nx}" y="${ny}" width="${NODE_W}" height="${NODE_H}" rx="7" fill="${bg}" stroke="${col2}"/>`;
      s += `<text class="ct" x="${cx}" y="${ny + 19}">${nd.t}</text>`;
      if (nd.s) s += `<text class="cs" x="${cx}" y="${ny + 34}">${nd.s}</text>`;
      nd._cx = cx; nd._top = ny; nd._bot = ny + NODE_H;
    });
    tier._ny = ny;
  });
  // 连线：层i每个节点 -> 层i+1 中cx最近的节点（正交折线，错位时弯弯绕绕）
  for (let i = 0; i < tiers.length - 1; i++) {
    const a = tiers[i].nodes, b = tiers[i + 1].nodes;
    a.forEach((na) => {
      let nb = b[0], best = 1e9;
      b.forEach((n) => { const d = Math.abs(n._cx - na._cx); if (d < best) { best = d; nb = n; } });
      const y1 = Math.round(na._bot), y2 = Math.round(nb._top);
      const sync = na.c === 'compute' || nb.c === 'compute';
      const mk = sync ? 'ab' : 'ag';
      const col = sync ? 'var(--accent)' : '#94A3B8';
      if (Math.abs(na._cx - nb._cx) < 0.6) {
        s += `<path class="edge" stroke="${col}" marker-end="url(#${mk})" d="M${na._cx},${y1} V${y2}"/>`;
      } else {
        // 正交折线：出节点 -> 下走半程 -> 水平移到目标列 -> 进节点
        const midY = Math.round((y1 + y2) / 2);
        s += `<path class="edge" stroke="${col}" marker-end="url(#${mk})" d="M${na._cx},${y1} V${midY} H${nb._cx} V${y2}"/>`;
      }
    });
  }
  s += `</svg>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head><body>
    <div class="ttl">${title}</div><div class="sub">${sub}</div>${s}
    <div class="legend"><span><i class="chip" style="background:var(--b-compute);border:1px solid var(--accent)"></i>接入</span><span><i class="chip" style="background:var(--b-net);border:1px solid var(--c-net)"></i>业务</span><span><i class="chip" style="background:var(--b-sec);border:1px solid var(--c-sec)"></i>安全</span><span><i class="chip" style="background:var(--b-db);border:1px solid var(--c-db)"></i>数据</span><span><i class="chip" style="background:var(--b-store);border:1px solid var(--c-store)"></i>存储</span></div>
  </body></html>`;
};

const case1 = arch('统一合规签署底座 · 系统架构', '某数字签署平台 · 合规化改造 — 严格对齐版', [
  { name: 'CLIENT · 接入域', nodes: [
    { t: '统一签署门户', s: 'Web/H5', c: 'compute' }, { t: '移动签署 H5', s: '扫码即签', c: 'compute' }, { t: 'APP 原生', s: 'SDK', c: 'compute' } ] },
  { name: 'BUSINESS · 业务域', nodes: [
    { t: '统一状态机', s: '合规拦截', c: 'net' }, { t: '身份核验', s: '实名+意愿', c: 'sec' }, { t: '签署引擎', s: '多版本', c: 'net' }, { t: '意愿确认', s: '强制', c: 'sec' } ] },
  { name: 'DATA · 数据域', nodes: [
    { t: '证书库', s: '全生命周期', c: 'db' }, { t: '密钥库', s: '不落地', c: 'store' }, { t: '审计日志', s: '可追溯', c: 'db' } ] },
  { name: 'INTEGRATION · 集成域', nodes: [
    { t: '移动 CA', s: '扫码标准', c: 'sec' }, { t: 'KMS 服务', s: '合规对接', c: 'store' }, { t: '监管上报', s: '核查', c: 'sec' } ] },
]);
writeFileSync('scripts/figs/arch-fix2-sample.html', case1);
console.log('wrote arch-fix2-sample');
