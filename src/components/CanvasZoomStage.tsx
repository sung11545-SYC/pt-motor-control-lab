import React, { useEffect, useState } from 'react';
import { Maximize2, Minimize2, Minus, Plus, RotateCcw } from 'lucide-react';

interface CanvasZoomStageProps {
  title: string;
  children: React.ReactNode;
  onZoomChange?: (isZoomed: boolean) => void;
}

export const CanvasZoomStage: React.FC<CanvasZoomStageProps> = ({
  title,
  children,
  onZoomChange,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    onZoomChange?.(isZoomed);
    return () => {
      if (isZoomed) onZoomChange?.(false);
    };
  }, [isZoomed, onZoomChange]);

  useEffect(() => {
    if (!isZoomed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsZoomed(false);
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isZoomed]);

  const handleClose = () => {
    setIsZoomed(false);
    setZoom(1);
  };

  const handleZoomOut = () => setZoom((z) => Math.max(1, Math.round((z - 0.25) * 100) / 100));
  const handleZoomIn = () => setZoom((z) => Math.min(2, Math.round((z + 0.25) * 100) / 100));

  return (
    <div
      className={
        isZoomed
          ? 'no-print fixed inset-0 z-[60] flex flex-col bg-[#f7f4ec]'
          : 'flex flex-col gap-1.5'
      }
    >
      {/* Top Toolbar: Normal compact strip vs. Fullscreen sticky header */}
      {isZoomed ? (
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 shadow-xs md:px-5">
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[10px] font-bold tracking-wider text-[#0d9488]">
              FULLSCREEN ZOOM · 互動畫布放大檢視（可滑動與操作）
            </div>
            <div className="truncate text-xs font-extrabold text-[#1a2332] md:text-sm">
              {title}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <div className="flex items-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-0.5">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= 1}
                aria-label="縮小畫布"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#1a2332] hover:bg-[#efeae0] disabled:opacity-35"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[44px] text-center font-mono text-[11px] font-bold text-[#1a2332]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= 2}
                aria-label="放大畫布"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#1a2332] hover:bg-[#efeae0] disabled:opacity-35"
              >
                <Plus className="h-4 w-4" />
              </button>
              {zoom > 1 && (
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="重設比例"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[#4e5b6e] hover:bg-[#efeae0]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#1a2332] px-3 text-xs font-bold text-[#fdfbf7] shadow-sm transition hover:bg-[#2a384f]"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              <span>關閉放大</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => {
              setIsZoomed(true);
              setZoom(1.25);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd4c3] bg-[#fdfbf7]/95 px-2.5 py-1 text-[11px] font-bold text-[#1a2332] shadow-xs transition hover:border-[#0d9488] hover:text-[#0f766e]"
            title="將互動圖表放大至全螢幕檢視與操作"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#0d9488]" />
            <span>放大檢視圖表</span>
          </button>
        </div>
      )}

      {/* Single rendered children tree to avoid duplicate SVG defs IDs */}
      <div
        className={
          isZoomed
            ? 'thin-scroll flex-1 overflow-auto p-3 md:p-6 safe-bottom'
            : ''
        }
      >
        <div
          className={isZoomed ? 'mx-auto' : ''}
          style={
            isZoomed
              ? {
                  width: zoom > 1 ? `${zoom * 100}%` : '100%',
                  minWidth: zoom > 1 ? `${Math.round(zoom * 640)}px` : undefined,
                  maxWidth: zoom === 1 ? '1280px' : undefined,
                }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
};
