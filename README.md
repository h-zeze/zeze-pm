# PM Portfolio — 高级 B 端产品经理作品集

面向高级 B 端产品经理岗位的 Portfolio 网站。突出产品规划、业务抽象、
复杂系统设计、跨团队推动与落地能力——不是 UI 设计师作品集。

## 运行

```bash
# Git Bash（本工作区约定：必须用便携版 node20，勿用系统 node16）
export PATH="E:/00GDCA-WORK/00.work_ze/07.codex/PM-ZEZE/node20/node-v20.18.1-win-x64:$PATH"
cd E:/00GDCA-WORK/00.work_ze/07.codex/tools/pm-portfolio

npm install
npm run dev      # http://localhost:5190
npm run build    # 生产构建
```

> ⚠️ 直接双击 `node.exe` 只会打开 Node REPL，不是项目启动器。必须在
> Git Bash / PowerShell 里执行上面的命令。

## 技术栈

| 层 | 选型 |
|---|---|
| 框架 | Next.js 16 App Router（React 18） |
| 语言 | TypeScript strict |
| 样式 | Tailwind CSS 3 + 自定义 design token |
| 动效 | framer-motion（仅 transform / opacity） |
| 图标 | lucide-react（SVG 线性，禁用 emoji） |
| 字体 | Space Grotesk + Plus Jakarta Sans，**自托管**于 `public/fonts/` |

## 视觉方向

**B+ · 工程精密 · 暖化版**

- 骨架来自 Linear：紧字距 `-0.035em` 标题、发丝边框、mono 技术标签、accent 克制
- 暖度来自 Stripe：多层阴影结构，但色相改为中性偏暖 `rgba(60,52,44,..)`
  （用 Stripe 原本的蓝调会让整体发冷，与暖化目标冲突）
- accent 唯一彩色 `#1677FF`，首屏可见使用 ≤6 处

样稿对比见 `prototypes/`，token 定义见 `tailwind.config.ts`。

## 内容占位机制

`src/data/site.ts` 是唯一数据源。凡真实信息未提供的字段一律用 `ph('提示文字')`
标记，页面渲染成**可见的虚线占位框**，而不是编造一个看似真实的值。

> 这是 frontend-design skill 的 anti-slop P0 硬性要求：禁止编造姓名、邮箱、
> 客户名、业务指标。宁可留空。

**当前待填**（4 处）：

| 字段 | 位置 | 填法 |
|---|---|---|
| 姓名 | `site.name` | 直接改成字符串 |
| 邮箱 | `site.contact.email` | 直接改成字符串 |
| LinkedIn | `site.contact.linkedin` | 完整 URL |
| 简历 PDF | `site.contact.resume` | 文件放 `public/resume.pdf`，此处改为 `'/resume.pdf'` |

填完占位框自动消失，无需改任何组件。

## 目录

```
pm-portfolio/
├── src/
│   ├── app/           # App Router 页面 + globals.css
│   ├── components/
│   │   ├── layout/    # Header / Footer
│   │   └── ui/        # 通用组件（Placeholder 等）
│   ├── data/          # 内容数据源（site.ts / cases.ts ...）
│   └── lib/           # 工具函数
├── public/fonts/      # 自托管字体，无外部 CDN
├── prototypes/        # 视觉样稿 + 验证脚本（不进交付）
└── docs/              # 项目文档
```

## 验证

```bash
# dev server 需先在 5190 运行
cd prototypes && node verify.mjs
```

检查项：运行时错误、字体命中、横向溢出、越界元素、禁用字体、emoji 图标、
触摸目标 ≥44px、焦点环可见性，并输出 1440 / 768 / 375 三档截图到 `prototypes/shots/`。

## 进度

- [x] 批次 0 — 脚手架、design token、自托管字体、导航/页脚
- [ ] 批次 1 — Hero（含手搓后台面板）+ 数据带 + 核心能力 5 卡
- [ ] 批次 2 — 精选案例 3 卡 + 案例详情动态路由
- [ ] 批次 3 — 关于我 / 方法论 / 能力 / 联系方式
- [ ] 批次 4 — 滚动动画、数字增长、响应式与 a11y 收尾
