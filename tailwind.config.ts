import type { Config } from 'tailwindcss';

/**
 * Design tokens —— 方向 B+ · 工程精密 · 暖化版
 *
 * 来源：
 *   骨架  → references/od-design-systems/brands/linear-app（精密语言：紧字距、发丝边框、克制 accent）
 *   暖度  → references/od-design-systems/brands/stripe（多层阴影结构，色相改为中性偏暖）
 *   accent → 用户指定科技蓝 #1677FF
 *
 * 铁律（frontend-design skill）：
 *   - 禁用字体 Inter / Roboto / Helvetica —— 这里用 Space Grotesk + Plus Jakarta Sans
 *   - accent 首屏可见使用 ≤3 次（导航 CTA / Hero 强调词 / 主按钮）
 *   - 不用纯黑 #000 配纯白 #fff —— 文字用 #1c1b1a
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 面 —— 微暖白阶
        bg: '#ffffff',
        surface: '#faf9f8',
        'surface-2': '#f4f2f0',

        // 字 —— 近黑微暖，非纯黑
        fg: '#1c1b1a',
        'fg-2': '#42403d',
        muted: '#6f6b66',
        meta: '#9c9791',

        // 边 —— 发丝边框（Linear 的结构语言）
        line: 'rgba(28,27,26,0.10)',
        'line-soft': 'rgba(28,27,26,0.06)',

        // accent —— 唯一彩色
        accent: {
          DEFAULT: '#1677FF',
          hover: '#0f5ed6',
          soft: 'rgba(22,119,255,0.09)',
        },
        success: '#12a150',
      },

      fontFamily: {
        display: ['var(--font-display)', 'Segoe UI', 'sans-serif'],
        body: ['var(--font-body)', 'Microsoft YaHei', 'Segoe UI', 'sans-serif'],
        mono: ['var(--font-display)', 'ui-monospace', 'Consolas', 'monospace'],
      },

      letterSpacing: {
        // Linear 招牌：display 尺寸的紧字距压缩
        display: '-0.035em',
        tightish: '-0.02em',
        // ALL CAPS 必须带正字距（skill §2.1 强制）
        caps: '0.13em',
        capsx: '0.1em',
      },

      borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '14px',
      },

      boxShadow: {
        // 多层结构借 Stripe，色相改为中性偏暖 rgba(60,52,44,..)
        // —— 用 Stripe 原本的蓝调 rgba(50,50,93,..) 会让整体发冷，与暖化目标冲突
        e1: '0 1px 2px rgba(60,52,44,0.05), 0 2px 6px -2px rgba(60,52,44,0.05)',
        e2: '0 2px 6px -1px rgba(60,52,44,0.07), 0 10px 24px -8px rgba(60,52,44,0.12)',
        e3: '0 4px 10px -2px rgba(60,52,44,0.08), 0 18px 42px -12px rgba(60,52,44,0.16)',
      },

      maxWidth: {
        shell: '1180px',
      },

      keyframes: {
        // 进场只用 transform + opacity（GPU 合成，skill §2.5）
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
      animation: {
        'fade-up': 'fade-up 320ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
