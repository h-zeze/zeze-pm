// A 风格真实 SVG 架构图生成器：节点 + 正交连线 + 箭头 + 虚线泳道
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
  :root{--accent:#1677FF;--ink:#1F2733;--muted:#6B7280;--line:#C9D3E0;--bg:#FBFAF9;--node-b:#E4EAF3;}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Plus Jakarta Sans','Space Grotesk',system-ui,sans-serif;background:var(--bg);color:var(--ink);padding:32px 36px;-webkit-font-smoothing:antialiased}
  .ttl{font-size:18px;font-weight:700;font-family:'Space Grotesk',sans-serif;letter-spacing:-.01em}
  .sub{font-size:12px;color:var(--muted);margin-top:4px;margin-bottom:10px}
  svg{display:block;width:100%;max-width:940px;height:auto;font-family:'Plus Jakarta Sans',sans-serif}
  .lane{fill:#F6F8FC;stroke:var(--line);stroke-width:1.2;stroke-dasharray:4 4}
  .lane-t{fill:var(--muted);font-size:12px;font-weight:700;font-family:'Space Grotesk'}
  .node{fill:#fff;stroke:var(--node-b);stroke-width:1.5}
  .node.acc{stroke:var(--accent);stroke-width:2}
  .node-t{fill:var(--ink);font-size:13px;font-weight:700;text-anchor:middle}
  .node-s{fill:var(--muted);font-size:10.5px;text-anchor:middle}
  .edge{fill:none;stroke:var(--line);stroke-width:1.6}
  .edge.acc{stroke:var(--accent);stroke-width:2}
  .arrow{fill:var(--accent)}
  .flow-l{fill:var(--accent);font-size:9.5px;font-weight:700;font-family:'Space Grotesk'}
  .legend{margin-top:12px;font-size:11px;color:var(--muted);display:flex;gap:20px}
  .legend span{display:inline-flex;align-items:center;gap:6px}
  .sw{width:14px;height:10px;border-radius:2px;border:1.5px solid var(--node-b);background:#fff}
  .sw.acc{border-color:var(--accent)}
`;

// 生成架构图：tiers = [{name, y, nodes:[{t,s,acc}]}]，节点横向均分
const arch = (title, sub, tiers) => {
  const W = 940, x0 = 20, laneH = 86, top = 64, gap = 14;
  const laneY = (i) => top + i * (laneH + gap);
  const nodesPerTier = Math.max(...tiers.map((t) => t.nodes.length));
  const slot = (W - x0 * 2) / nodesPerTier;
  const nW = Math.min(210, slot - 24);
  let svg = `<svg viewBox="0 0 ${W} ${laneY(tiers.length - 1) + laneH + 20}">`;
  tiers.forEach((t, i) => {
    const y = laneY(i);
    svg += `<rect class="lane" x="${x0}" y="${y}" width="${W - x0 * 2}" height="${laneH}" rx="8"/>`;
    svg += `<text class="lane-t" x="${x0 + 14}" y="${y - 8}">${t.name}</text>`;
    const n = t.nodes.length;
    const step = (W - x0 * 2) / n;
    t.nodes.forEach((nd, j) => {
      const cx = x0 + step * (j + 0.5);
      const nx = cx - nW / 2;
      const ny = y + 18;
      svg += `<rect class="node ${nd.acc ? 'acc' : ''}" x="${nx}" y="${ny}" width="${nW}" height="50" rx="7"/>`;
      svg += `<text class="node-t" x="${cx}" y="${ny + 21}">${nd.t}</text>`;
      svg += `<text class="node-s" x="${cx}" y="${ny + 37}">${nd.s || ''}</text>`;
      nd._cx = cx; nd._by = ny; nd._ty = y;
    });
  });
  // 连线：层 i -> 层 i+1，按节点位置竖直连接
  for (let i = 0; i < tiers.length - 1; i++) {
    const a = tiers[i].nodes, b = tiers[i + 1].nodes;
    const pairs = Math.max(a.length, b.length);
    for (let k = 0; k < pairs; k++) {
      const ca = a[Math.min(k, a.length - 1)]._cx;
      const cb = b[Math.min(k, b.length - 1)]._cx;
      const y1 = a[Math.min(k, a.length - 1)]._by + 50;
      const y2 = b[Math.min(k, b.length - 1)]._ty;
      const my = (y1 + y2) / 2;
      const acc = a[Math.min(k, a.length - 1)].acc || b[Math.min(k, b.length - 1)].acc;
      svg += `<path class="edge ${acc ? 'acc' : ''}" d="M${ca},${y1} V${my} H${cb} V${y2}"/>`;
      svg += `<path class="arrow" d="M${cb - 6},${y2} h12 l-6,-7 z"/>`;
    }
  }
  svg += `</svg>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${FF}${C}</style></head><body>
    <div class="ttl">${title}</div><div class="sub">${sub}</div>${svg}
    <div class="legend"><span><i class="sw acc"></i>合规关键节点</span><span><i class="sw"></i>普通能力</span><span>↓ 数据流向</span></div>
  </body></html>`;
};

const case1 = arch('签署全链路 · 统一合规底座', '某数字签署平台 · 合规化改造 — 分层架构', [
  { name: '应用层', nodes: [{ t: '统一签署门户', s: 'Portal·多端入口' }, { t: 'H5 移动签署', s: '扫码即签' }, { t: 'APP 原生集成', s: 'SDK 接入' }] },
  { name: '业务层', nodes: [{ t: '统一状态机', s: '合规拦截内置', acc: true }, { t: '身份核验', s: '实名+意愿' }, { t: '签署引擎', s: '多版本适配' }] },
  { name: '数据层', nodes: [{ t: '证书管理', s: '全生命周期' }, { t: '密钥管理', s: '不落地', acc: true }, { t: '审计留痕', s: '全程可追溯' }] },
  { name: '集成层', nodes: [{ t: '移动 CA', s: '扫码标准' }, { t: '密钥服务 KMS', s: '合规对接' }, { t: '监管上报', s: '整改核查' }] },
]);
writeFileSync('scripts/figs/case1-arch.html', case1);
console.log('wrote case1-arch (A-style SVG)');
