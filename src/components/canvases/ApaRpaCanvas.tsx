import React, { useEffect, useState } from 'react';
import type { LanguageMode } from '../../types/lab';

interface ApaRpaCanvasProps {
  actionId: string;
  triggerCounter: number;
  languageMode: LanguageMode;
}

export const ApaRpaCanvas: React.FC<ApaRpaCanvasProps> = ({
  actionId,
  triggerCounter,
  languageMode,
}) => {
  const scenario =
    actionId === 'rpa_push'
      ? 'rpa'
      : actionId === 'apa_delayed'
        ? 'delayed'
        : 'apa';

  const [cursorPct, setCursorPct] = useState(100);

  useEffect(() => {
    setCursorPct(0);
    let raf = 0;
    const start = performance.now();
    const duration = 2000;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setCursorPct(p * 100);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scenario, triggerCounter]);

  // Arm lift or trunk lurch visual angle
  const progressAfterZero = Math.max(0, (cursorPct - 38) / 62);
  const armRaiseAngle = scenario === 'rpa' ? 12 : Math.sin(Math.min(1, progressAfterZero * 1.3) * (Math.PI / 2)) * 88;
  const trunkLurch =
    scenario === 'delayed'
      ? Math.sin(progressAfterZero * Math.PI) * 14
      : scenario === 'rpa'
        ? Math.sin(progressAfterZero * Math.PI) * 11
        : Math.sin(progressAfterZero * Math.PI) * 2;

  // Timeline x-mapping: -150ms -> x=30, 0ms -> x=165, +200ms -> x=345
  const msToX = (ms: number) => 165 + ms * 0.9;

  return (
    <div className="blueprint-card flex h-full flex-col justify-between rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-3">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            FEEDFORWARD (APA) vs FEEDBACK (RPA) OSCILLOSCOPE
          </span>
          <div className="mt-1 flex items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold text-white ${
                scenario === 'apa'
                  ? 'bg-[#0d9488]'
                  : scenario === 'rpa'
                    ? 'bg-[#4f46e5]'
                    : 'bg-[#dc2626]'
              }`}
            >
              {scenario === 'apa'
                ? languageMode === 'en'
                  ? 'NORMAL APA: -80 ms PRE-ACTIVATION'
                  : '正常 APA：動作前 -80 ms 提前穩定'
                : scenario === 'rpa'
                  ? languageMode === 'en'
                    ? 'NORMAL RPA: +95 ms FEEDBACK'
                    : '正常 RPA：干擾後 +95 ms 反應補救'
                  : languageMode === 'en'
                    ? 'DELAYED APA (+55 ms): TRUNK LURCH'
                    : '病態 APA 延遲 (+55 ms)：軀幹明顯前扯'}
            </span>
          </div>
        </div>
        <div className="font-mono text-xs text-[#4e5b6e]">
          Trunk Sway: <strong className={trunkLurch > 6 ? 'text-[#dc2626]' : 'text-[#0d9488]'}>{trunkLurch.toFixed(1)}°</strong>
        </div>
      </div>

      <div className="my-2 grid flex-1 grid-cols-1 items-center gap-3 md:grid-cols-12">
        {/* Figure Animation */}
        <div className="md:col-span-5">
          <svg viewBox="0 0 260 290" className="mx-auto w-full max-w-[260px]">
            <line x1="30" y1="265" x2="230" y2="265" stroke="#1A2332" strokeWidth="2.5" />
            <g transform={`rotate(${trunkLurch}, 125, 265)`}>
              {/* Legs + Trunk */}
              <line x1="125" y1="265" x2="125" y2="170" stroke="#1A2332" strokeWidth="9" strokeLinecap="round" />
              <line x1="125" y1="170" x2="125" y2="95" stroke="#293548" strokeWidth="11" strokeLinecap="round" />
              <circle cx="125" cy="72" r="14" fill="#FDFBF7" stroke="#1A2332" strokeWidth="3" />
              {/* Arm rotating up at shoulder (125, 102) */}
              <line
                x1="125"
                y1="102"
                x2={125 + Math.sin((armRaiseAngle * Math.PI) / 180) * 68}
                y2={102 + Math.cos((armRaiseAngle * Math.PI) / 180) * 68}
                stroke="#D97706"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>
            {scenario === 'rpa' && progressAfterZero < 0.5 && (
              <g>
                <line x1="45" y1="120" x2="98" y2="120" stroke="#4F46E5" strokeWidth="3" />
                <polygon points="98,114 110,120 98,126" fill="#4F46E5" />
                <text x="24" y="108" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#4F46E5">
                  PUSH (t=0)
                </text>
              </g>
            )}
            <rect x="113" y="257" width="34" height="8" rx="3" fill="#1A2332" />
          </svg>
        </div>

        {/* Millisecond EMG Oscilloscope */}
        <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 md:col-span-7">
          <svg viewBox="0 0 380 245" className="w-full">
            {/* Pre-movement APA Window Shading */}
            <rect x={msToX(-120)} y="18" width={msToX(0) - msToX(-120)} height="190" fill="rgba(13,148,136,0.08)" />
            <text x={msToX(-115)} y="32" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#0D9488">
              APA WINDOW (-100 to 0 ms)
            </text>

            {/* Vertical t=0 line */}
            <line x1={msToX(0)} y1="15" x2={msToX(0)} y2="215" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
            <text x={msToX(0) - 24} y="232" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#DC2626">
              t = 0 ms ({scenario === 'rpa' ? 'PUSH' : 'ARM ONSET'})
            </text>

            {/* Channel 1: Focal Arm / Perturbation */}
            <text x="12" y="56" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#1A2332">
              {scenario === 'rpa' ? 'EXTERNAL PUSH' : 'ANT. DELTOID'}
            </text>
            <path
              d={`M 25 82 L ${msToX(0)} 82 L ${msToX(8)} 48 L ${msToX(30)} 82 L ${msToX(55)} 54 L ${msToX(80)} 82 L 355 82`}
              fill="none"
              stroke="#1A2332"
              strokeWidth="2"
            />

            {/* Channel 2: Postural Stabilizer (TrA / Hamstrings) */}
            <text x="12" y="118" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#D97706">
              POSTURAL HAMSTRINGS / TrA
            </text>
            {scenario === 'apa' && (
              <path
                d={`M 25 144 L ${msToX(-80)} 144 L ${msToX(-65)} 104 L ${msToX(-45)} 144 L ${msToX(-25)} 114 L ${msToX(10)} 144 L 355 144`}
                fill="none"
                stroke="#0D9488"
                strokeWidth="2.5"
              />
            )}
            {scenario === 'rpa' && (
              <path
                d={`M 25 144 L ${msToX(95)} 144 L ${msToX(110)} 100 L ${msToX(130)} 144 L ${msToX(150)} 110 L ${msToX(175)} 144 L 355 144`}
                fill="none"
                stroke="#4F46E5"
                strokeWidth="2.5"
              />
            )}
            {scenario === 'delayed' && (
              <path
                d={`M 25 144 L ${msToX(55)} 144 L ${msToX(70)} 108 L ${msToX(90)} 144 L ${msToX(115)} 118 L ${msToX(140)} 144 L 355 144`}
                fill="none"
                stroke="#DC2626"
                strokeWidth="2.5"
              />
            )}

            {/* Channel 3: Gastrocnemius */}
            <text x="12" y="176" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#4E5B6E">
              GASTROCNEMIUS
            </text>
            {scenario === 'apa' && (
              <path
                d={`M 25 200 L ${msToX(-65)} 200 L ${msToX(-48)} 168 L ${msToX(-28)} 200 L 355 200`}
                fill="none"
                stroke="#0D9488"
                strokeWidth="2.2"
              />
            )}
            {scenario === 'rpa' && (
              <path
                d={`M 25 200 L ${msToX(88)} 200 L ${msToX(105)} 166 L ${msToX(128)} 200 L 355 200`}
                fill="none"
                stroke="#4F46E5"
                strokeWidth="2.2"
              />
            )}
            {scenario === 'delayed' && (
              <path
                d={`M 25 200 L ${msToX(72)} 200 L ${msToX(90)} 172 L ${msToX(115)} 200 L 355 200`}
                fill="none"
                stroke="#DC2626"
                strokeWidth="2.2"
              />
            )}

            {/* Animated Sweep Cursor */}
            <line
              x1={25 + (cursorPct / 100) * 330}
              y1="15"
              x2={25 + (cursorPct / 100) * 330}
              y2="215"
              stroke="#D97706"
              strokeWidth="1.5"
              opacity="0.7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
