'use client';

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CornerUpLeft, MousePointer2 } from 'lucide-react';
import { site } from '@/data/site';
import { getRoomPanel, type RoomPanelId } from '@/data/room';
import { themeColors, themeVars, type SceneTheme } from '@/data/sceneTheme';
import { IsoScene, type SceneMode } from '@/components/sections/IsoScene';
import { IsoCard } from '@/components/sections/IsoCard';
import { BlessRain } from '@/components/sections/BlessRain';

interface HoverInfo {
  label: string;
  x: number;
  y: number;
}

const THEME_OPTIONS: { key: SceneTheme; label: string; glyph: string }[] = [
  { key: 'day', label: '白天', glyph: '☀' },
  { key: 'dusk', label: '黄昏', glyph: '◐' },
  { key: 'night', label: '夜晚', glyph: '☾' },
];

/**
 * 2.5D 作品集工作台。
 * 场景 → 场景内浮起的纸卡 → 场景内的按钮，三层共用同一套视觉语言。
 * 白天 / 黄昏 / 夜晚三套主题由 --iso-* / --ui-* 变量驱动。
 * 与 /normal 普通模式是两套彼此独立的界面，样式不共用。
 */
export function RoomExperience() {
  const [mode, setMode] = useState<SceneMode>('island');
  const [theme, setTheme] = useState<SceneTheme>('day');
  const [hover, setHover] = useState<HoverInfo | null>(null);
  const [activePanel, setActivePanel] = useState<RoomPanelId | null>(null);
  const [entering, setEntering] = useState(false);
  /** 每次回到小岛 +1，用来重放落福 */
  const [rainKey, setRainKey] = useState(0);
  /** 窄屏（<=820px）：场景镜头推近主体，避免宽画幅在竖屏里被缩成一条 */
  const [compact, setCompact] = useState(false);

  const vars = useMemo(() => themeVars(themeColors[theme]) as CSSProperties, [theme]);

  const onHoverChange = useCallback((info: HoverInfo | null) => setHover(info), []);

  const enterRoom = useCallback(() => {
    setHover(null);
    setMode((m) => (m === 'island' ? 'room' : m));
  }, []);

  const onClick = useCallback((id: RoomPanelId) => {
    setHover(null);
    setActivePanel(id);
  }, []);

  const closePanel = useCallback(() => setActivePanel(null), []);

  /** 退出房间：回到小岛外观，并重放一次落福 */
  const exitRoom = useCallback(() => {
    setActivePanel(null);
    setHover(null);
    setMode('island');
    setRainKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const sync = () => setCompact(window.innerWidth <= 820);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  useEffect(() => {
    setEntering(true);
    const t = window.setTimeout(() => setEntering(false), 520);
    return () => window.clearTimeout(t);
  }, [mode]);

  useEffect(() => {
    document.body.style.overflow = activePanel ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activePanel]);

  const panel = activePanel ? getRoomPanel(activePanel) : undefined;

  return (
    <main
      className="room-shell relative flex min-h-[100dvh] w-full items-center justify-center px-4 py-6 sm:px-8 sm:py-10"
      data-scene-theme={theme}
    >
      <h1 className="sr-only">{site.logo} · {site.title} · 2.5D 作品集工作台</h1>

      <div
        className={`iso-stage iso-frame relative w-full overflow-hidden rounded-[22px] border border-white/40 shadow-[0_40px_90px_-46px_rgba(16,26,46,0.65)] ${
          mode === 'island'
            ? 'h-[min(68vh,560px)] max-w-[1120px] sm:h-[min(76vh,730px)]'
            : 'h-[min(72vh,600px)] max-w-[min(100%,1240px)] sm:h-[min(84vh,780px)]'
        }`}
        data-scene-theme={theme}
        data-scene-mode={mode}
        style={vars}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: entering ? 0.72 : 1, scale: entering ? 0.992 : 1 }}
          transition={{ duration: 0.42, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <IsoScene
            mode={mode}
            theme={theme}
            compact={compact}
            onEnter={enterRoom}
            onHoverChange={onHoverChange}
            onClick={onClick}
          />
        </motion.div>

        {/* 落福：小尺寸福袋与爱心交错缓落，回到外观时重放一阵 */}
        <BlessRain playKey={rainKey} active={mode === 'island'} />

        {/* 右上角：光线切换；小岛态另给正文入口 */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-end gap-2 p-4 sm:p-6">
          <div className="pointer-events-auto flex items-center gap-2">
            <div className="iso-theme-switch" role="group" aria-label="切换场景光线">
              {THEME_OPTIONS.map((o) => (
                <button
                  key={o.key}
                  type="button"
                  aria-pressed={theme === o.key}
                  aria-label={o.label}
                  title={o.label}
                  onClick={() => setTheme(o.key)}
                >
                  {o.glyph}
                </button>
              ))}
            </div>

            {mode === 'island' ? (
              <Link href="/normal" prefetch={false} className="iso-chip">
                切换普通模式
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </Link>
            ) : (
              <AnimatePresence>
                {!activePanel && (
                  <motion.div
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.26, ease: 'easeOut' }}
                  >
                    <button type="button" onClick={exitRoom} className="iso-chip">
                      <CornerUpLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      退出房间
                    </button>
                    <Link href="/normal" prefetch={false} className="iso-chip iso-chip-ghost">
                      切换普通模式
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* 跟随鼠标的标签 */}
        {hover && !activePanel && (
          <div className="iso-tip" style={{ left: hover.x + 16, top: hover.y + 16 }}>
            <MousePointer2 className="iso-tip-icon" strokeWidth={2} aria-hidden="true" />
            {hover.label}
          </div>
        )}

        {/* 岛上的居中祝福牌：只在小岛态出现，与进屋提示分离 */}
        <AnimatePresence>
          {mode === 'island' && (
            <motion.div
              className="iso-blessing"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <span className="iso-blessing-dot" aria-hidden="true" />
              <span className="iso-blessing-main">{site.greeting}</span>
              <span className="iso-blessing-sub">{site.greetingSub}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 房间内提示：只在小岛态之外出现 */}
        {mode === 'room' && !activePanel && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-start p-4 sm:p-6">
            <div className="iso-hint">
              <span className="iso-hint-dot" />
              点击房间里的物件，查看对应的内容
            </div>
          </div>
        )}

        <AnimatePresence>
          {panel && <IsoCard key={panel.id} panel={panel} onClose={closePanel} />}
        </AnimatePresence>
      </div>
    </main>
  );
}
