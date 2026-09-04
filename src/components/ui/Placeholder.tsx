import { isPlaceholder, phText } from '@/data/site';

/**
 * 占位内容的统一渲染
 *
 * 设计意图：占位必须「看得见」——用虚线框 + 灰字标出，
 * 这样用户一眼能扫出还有哪些真实信息没填，而不是被一个
 * 编造出来的假邮箱蒙混过去。
 */

type Props = {
  /** 待渲染的值。若是占位值则渲染占位样式，否则原样渲染 children/值 */
  value: string;
  /** 非占位时的渲染内容；不传则直接渲染 value 文本 */
  children?: React.ReactNode;
  /** 占位框的额外类名 */
  className?: string;
};

export function Placeholder({ value, children, className = '' }: Props) {
  if (!isPlaceholder(value)) {
    return <>{children ?? value}</>;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border border-dashed border-line
                  bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-medium
                  uppercase tracking-capsx text-meta ${className}`}
      title="该内容尚未提供，填入 src/data/ 后自动替换"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3 w-3"
        aria-hidden="true"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
      </svg>
      {phText(value)}
    </span>
  );
}
