// 校验：每个箭头终点(x,y2) 必须精确落在某节点顶缘中心(cx, node.y)
import { readFileSync } from 'fs';
const html = readFileSync('scripts/figs/arch-fix2-sample.html', 'utf8');
const ns = [...html.matchAll(/<rect class="node" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)"/g)]
  .map((m) => ({ x: +m[1], y: +m[2], w: +m[3], cx: Math.round(+m[1] + +m[3] / 2) }));
const paths = [...html.matchAll(/d="M([\d.]+),([\d.]+) V([\d.]+)(?: H([\d.]+) V([\d.]+))?"/g)]
  .map((m) => ({ x1: +m[1], y1: +m[2], x2: m[4] !== undefined ? +m[4] : +m[1], y2: m[5] !== undefined ? +m[5] : +m[3] }));

let ok = true; const issues = [];
paths.forEach((p, i) => {
  // 终点 (x2,y2) 应命中某节点顶缘：cx==x2 且 node.y==y2
  const hit = ns.find((n) => Math.abs(n.cx - p.x2) < 1.5 && Math.abs(n.y - p.y2) < 1.5);
  if (!hit) { ok = false; issues.push(`箭头#${i} 终点(${p.x2},${p.y2}) 未落在任何节点顶缘中心 [可选cx:${[...new Set(ns.map(n=>n.cx))].join(',')}]`); }
  // 起点 (x1,y1) 应命中某节点底缘
  const hitS = ns.find((n) => Math.abs(n.cx - p.x1) < 1.5 && Math.abs(n.y + 46 - p.y1) < 1.5);
  if (!hitS) { ok = false; issues.push(`箭头#${i} 起点(${p.x1},${p.y1}) 未落在任何节点底缘`); }
});
console.log('节点:', ns.length, '| 箭头:', paths.length);
console.log('箭头端点校验:', ok ? 'PASS ✅ 每个箭头都精确坐在节点边缘中心' : 'FAIL ❌');
if (!ok) console.log(issues.join('\n'));
