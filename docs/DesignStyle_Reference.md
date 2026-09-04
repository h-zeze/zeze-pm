# 产品经理介绍网站 · 设计样式参考（取自 Stitch "Portfolio Home (Minimalist)"）

> 来源项目：`projects/10671436047948642949`（PRD原型设计器 / TEXT_TO_UI_PRO）
> 参考页面：`Portfolio Home (Minimalist)`（DESKTOP，2560×4602）+ 同名设计系统 designMd
> 提炼时间：2026-08-12
> 字体合规性：Space Grotesk + Plus Jakarta Sans 均在 frontend-design skill 白名单 ✅；主色 #1677FF 与用户既往确认一致 ✅

---

## 一、设计定位（Design Philosophy）

Stitch 给这套系统命名为 **"B-Side Logic Portfolio"**，定位与"产品经理个人介绍网站"高度契合：

- **人格**：Expert / Logic-Driven / Restrained（专业、逻辑驱动、克制）
- **受众**：招聘经理、领域专家、业务方——他们看重"理解复杂度的能力"而非花哨
- **风格**：Modern Corporate Minimalism（现代企业极简）——**刻意避开传统 Admin Dashboard 观感**，走 "Thought Leadership（思想领导力）" 路线
- **三大支柱**：
  1. **结论优先（Conclusion-First）**——视觉权重给关键 claim 与逻辑标题，而非装饰
  2. **精密间距（Precision Spacing）**——严格 4pt 栅格，传递组织严谨性
  3. **线性图标（Linear Iconography）**——纯 SVG 线性图标（2px stroke），**严禁 emoji**

**对 PM 介绍网站的适配要点**：
- 你的价值不在"功能多"，而在"处理过什么复杂系统 / 合规 / 架构思考"——用结论优先的卡片把每个项目的核心结论前置
- 避开通用的"大数字 hero + 三栏卡片"AI 味模板，改用**非对称 + 逻辑块（Logic Block）**结构

---

## 二、配色 Token

| 角色 | 值 | 用途 |
|------|-----|------|
| **Primary** | `#1677FF` | CTA 按钮、激活态、关键导航指示条 |
| **Primary 容器** | `#006ef2` / `#d9e2ff` | 主色浅底、hover 态 |
| 页面背景 | `#faf9f8`（bg-primary） | 主背景——暖调中性，非纯白 |
| 次级背景 | `#f4f2f0`（bg-secondary） | 卡片 / sticky 头部 / 占位块底 |
| 表面 | `#fbf8fc` | 内容表面 |
| 主文字 | `#1b1b1e`（on-surface，近黑） | 标题、正文 |
| 次级文字 | `#414755`（on-surface-variant） | 描述、元数据 |
| 弱化文字 | `#6f6b66` | 标签、大写小字、大序号 |
| 发丝边框 | `#e5e3e1`（border-subtle） | 1px 卡片边界、分隔线 |
| 占位虚线 | `#d1cfcd` | 待补图占位框 |
| 错误/警示 | `#ba1a1a` | 仅状态指示，不作装饰 |

**规则**：
- 主色每屏 ≤ 3 次（仅 CTA / 激活态 / 关键指示），其余靠中性灰阶
- 不用纯黑(#000)配纯白(#fff)；背景用暖中性 `#faf9f8` 而非临床白
- 深度靠**色阶分层 + 1px 边框**，不用重投影

---

## 三、字体 Token

| 角色 | 字体 | 用途 |
|------|------|------|
| Display / 标题 / 标签 / 数字 | **Space Grotesk** | 大字号标题、标签、序号、统计数字 |
| Body / 导航 | **Plus Jakarta Sans** | 正文、导航、描述 |

**字号层级**（来自 designMd typography）：

| 层级 | 字体 | 字号 | 字重 | 行高 | 字距 |
|------|------|------|------|------|------|
| display-lg | Space Grotesk | 48px | 700 | 56px | -0.02em |
| headline-md | Space Grotesk | 24px | 600 | 32px | — |
| claim-lg（结论级，核心） | Plus Jakarta Sans | 20px | 600 | 30px | — |
| body-md | Plus Jakarta Sans | 16px | 400 | 26px | — |
| label-sm（大写标签） | Space Grotesk | 13px | 500 | 16px | +0.05em |
| nav-link | Plus Jakarta Sans | 15px | 500 | 20px | — |

**关键**：定义 `claim-lg` 这一"结论级"排版——半粗、略大，让读者先看到最重要洞察。

---

## 四、间距 / 圆角 Token

- **栅格**：4pt 基础单位（spacing.unit: 4px）
- **容器最大宽**：1280px（container-max）
- **区块间距**：section-gap **120px**（桌面）/ 移动端收紧
- **页边距**：桌面 40px / 移动 20px
- **圆角**：base 4px（卡片/输入）；按钮 8px（rounded-lg，更亲和）；占位虚线框 4px；激活指示条用锐利竖线/下划线

---

## 五、核心组件规范

### 1. 按钮
- **Primary**：`#1677FF` 底 + 白字，高度 ≥ 44px，圆角 8px
- **Secondary**：透明底 + `#1b1b1e` 1px 边框，无投影
- Hover：仅细微反馈（primary 微暗 / secondary 边框转主色），不靠颜色跳变

### 2. 案例研究卡片（Case Study Card）
垂直堆叠：**领域标签（全大写 label-sm）→ 标题 → 摘要 → 结论预览（01/02/03 要点列表）**。整卡可点击。

### 3. 逻辑块（Logic Block，详情页核心组件）
- **Header**：大号数字序号（如 `01`），颜色 `#6f6b66`
- **Claim**：半粗高对比文本（用 claim-lg）
- **Figure Placeholder**：`#f4f2f0` 底 + 虚线边框 + 居中线性 SVG 图标 + 描述（代表待补架构图/截图的位置）

### 4. 粘性导航（Case Detail）
- **桌面**：左侧 1/4 宽 sticky 导航 + 右侧 3/4 内容区（非对称布局）
- **移动**：底部 dock 式分段控件（01/02/03…）快速横跳

### 5. 头部（Global Header）
- 高密度 backdrop-blur（20px）+ 半透明底，滚动时保持上下文

### 6. 图标
- 统一 **2px stroke** 线性 SVG（Lucide / Phosphor 体系），**禁用 emoji**

---

## 六、页面结构映射（PM 介绍网站）

| 区块 | 采用 Stitch 模式 | 内容 |
|------|------------------|------|
| 全局头部 | 毛玻璃 sticky | Logo / 导航（首页·关于·案例·联系）/ CTA |
| Hero | 结论优先，非对称 | 一句话定位（claim-lg 级）+ 3 个核心能力标签 + 主 CTA |
| 关于 | Logic Block 序列 | 用 01/02/03 逻辑块讲"我处理过什么复杂系统" |
| 案例列表 | Case Study Card 网格 | 每个项目：领域标签 + 标题 + 摘要 + 结论预览 |
| 案例详情 | 左 1/4 sticky 导航 + 右 3/4 逻辑块 | 问题/做法/结果 拆成一句话小卡片流（用户偏好极简卡片流，非大数字 hero） |
| 联系 | 极简 | 邮箱 + 线性图标社交入口 |

---

## 七、可直接复用的 CSS 变量骨架

```css
:root{
  --primary:#1677ff;
  --primary-container:#006ef2;
  --bg-primary:#faf9f8;
  --bg-secondary:#f4f2f0;
  --surface:#fbf8fc;
  --on-surface:#1b1b1e;
  --on-surface-variant:#414755;
  --on-surface-muted:#6f6b66;
  --border-subtle:#e5e3e1;
  --placeholder-dash:#d1cfcd;
  --radius-base:4px;
  --radius-btn:8px;
  --space-unit:4px;
  --section-gap:120px;
  --container-max:1280px;
  --font-display:'Space Grotesk',sans-serif;
  --font-body:'Plus Jakarta Sans',sans-serif;
}
```

---

## 八、对"反 AI 味"的满足度自检

| 检查项 | 状态 |
|--------|------|
| 禁用字体（Inter/Roboto/system-ui） | ✅ 用 Space Grotesk + Plus Jakarta Sans |
| emoji 图标 | ✅ 全线性 SVG，禁 emoji |
| 居中 hero + 三栏等宽 | ❌ 用非对称 + 结论优先逻辑块 |
| 纯黑配纯白 | ✅ 暖中性 #faf9f8 + 近黑 #1b1b1e |
| 主色滥用 | ✅ 每屏 ≤3 次 |
| 可访问性（44px 触控 / focus 态） | ✅ 按钮 ≥44px，激活态竖线指示 |

---

> **下一步建议（待用户确认）**：
> A. 据此做 2-3 个可对比 HTML 原型样稿（截图给用户挑方向）
> B. 直接落到现有 `tools/pm-portfolio` 工程（Next.js 16 + Tailwind + Framer Motion）
> C. 仅保留本规范文档，暂不生成页面
