import React, { useEffect, useState } from 'react';
import type { LanguageMode } from '../../types/lab';

interface StrategiesCanvasProps {
  actionId: string;
  triggerCounter: number;
  languageMode: LanguageMode;
}

type StrategyMode = 'ankle' | 'hip' | 'stepping';

export const StrategiesCanvas: React.FC<StrategiesCanvasProps> = ({
  actionId,
  triggerCounter,
  languageMode,
}) => {
  const mode: StrategyMode =
    actionId === 'hip_strategy'
      ? 'hip'
      : actionId === 'stepping_strategy'
        ? 'stepping'
        : 'ankle';

  const [phase, setPhase] = useState(0); // 0 -> 1 animation cycle

  useEffect(() => {
    setPhase(0);
    let raf = 0;
    const start = performance.now();
    const duration = 2200;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setPhase(t);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode, triggerCounter]);

  // Compute kinematic pose from phase (bell curve perturbation then recovery)
  const impulse = Math.sin(Math.min(1, phase * 1.15) * Math.PI);
  const stepProgress = mode === 'stepping' ? Math.min(1, Math.max(0, (phase - 0.2) * 1.6)) : 0;

  const ankleAngle = mode === 'ankle' ? impulse * 12 : mode === 'hip' ? -impulse * 10 : impulse * 16;
  const hipFlex = mode === 'hip' ? impulse * 44 : mode === 'ankle' ? impulse * 2 : impulse * 12;

  const ankleRad = (ankleAngle * Math.PI) / 180;
  const hipRad = ((ankleAngle + hipFlex) * Math.PI) / 180;

  const ankleX = 190;
  const ankleY = 278;
  const hipX = ankleX + Math.sin(ankleRad) * 95;
  const hipY = ankleY - Math.cos(ankleRad) * 95;
  const shoulderX = hipX + Math.sin(hipRad) * 75;
  const shoulderY = hipY - Math.cos(hipRad) * 75;
  const headX = shoulderX + Math.sin(hipRad * 0.7) * 26;
  const headY = shoulderY - Math.cos(hipRad * 0.7) * 26;

  // Stepping foot coordinates
  const stepFootX = ankleX + stepProgress * 78;
  const stepFootY = ankleY - Math.sin(stepProgress * Math.PI) * 24;

  const emgChannels =
    mode === 'ankle'
      ? [
          { name: 'Gastrocnemius (Distal)', ms: 90, active: true, color: '#0D9488' },
          { name: 'Hamstrings (Mid)', ms: 108, active: true, color: '#0D9488' },
          { name: 'Paraspinals (Proximal)', ms: 124, active: true, color: '#0D9488' },
          { name: 'Abdominals', ms: 0, active: false, color: '#CBD5E1' },
          { name: 'Quadriceps', ms: 0, active: false, color: '#CBD5E1' },
        ]
      : mode === 'hip'
        ? [
            { name: 'Abdominals (Proximal · Ant.)', ms: 85, active: true, color: '#D97706' },
            { name: 'Quadriceps (Mid · Ant.)', ms: 102, active: true, color: '#D97706' },
            { name: 'Tibialis Ant / Gastroc', ms: 0, active: false, color: '#CBD5E1' },
            { name: 'Paraspinals / Ham (Backward Sway)', ms: 0, active: false, color: '#CBD5E1' },
          ]
        : [
            { name: 'Hip Flexor (Iliopsoas)', ms: 140, active: true, color: '#DC2626' },
            { name: 'Rectus Femoris', ms: 155, active: true, color: '#DC2626' },
            { name: 'Tibialis Anterior (Swing)', ms: 165, active: true, color: '#DC2626' },
            { name: 'New Stance Gluteus Med', ms: 210, active: true, color: '#0D9488' },
          ];

  const badgeTitle =
    mode === 'ankle'
      ? languageMode === 'en'
        ? 'ANKLE STRATEGY · DISTAL → PROXIMAL'
        : '踝策略 (Ankle) · 遠端 → 近端徵召'
      : mode === 'hip'
        ? languageMode === 'en'
          ? 'HIP STRATEGY · PROXIMAL → DISTAL'
          : '髖策略 (Hip) · 近端 → 遠端剪切'
        : languageMode === 'en'
          ? 'STEPPING STRATEGY · NEW BoS CREATED'
          : '跨步策略 (Stepping) · 重建支撐底面';

  return (
    <div className="blueprint-card flex h-full flex-col justify-between rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-3">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            MOVEMENT SYNERGY & EMG RECRUITMENT
          </span>
          <div className="mt-1">
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold text-white ${
                mode === 'ankle'
                  ? 'bg-[#0d9488]'
                  : mode === 'hip'
                    ? 'bg-[#d97706]'
                    : 'bg-[#dc2626]'
              }`}
            >
              {badgeTitle}
            </span>
          </div>
        </div>
        <div className="font-mono text-xs text-[#4e5b6e]">
          Surface:{' '}
          <strong className="text-[#1a2332]">
            {mode === 'hip' ? 'NARROW BEAM' : 'FIRM FLOOR'}
          </strong>
        </div>
      </div>

      <div className="my-2 grid flex-1 grid-cols-1 items-center gap-4 md:grid-cols-12">
        {/* Skeleton SVG */}
        <div className="md:col-span-6">
          <svg viewBox="0 0 380 315" className="mx-auto w-full max-w-[380px]">
            {/* Support Surface */}
            {mode === 'hip' ? (
              <g>
                <rect x="165" y="280" width="54" height="14" rx="2" fill="#D97706" opacity="0.3" stroke="#D97706" />
                <text x="148" y="308" fontSize="10" fontFamily="JetBrains Mono" fill="#B45309" fontWeight="700">
                  NARROW BEAM (NO ANKLE TORQUE)
                </text>
              </g>
            ) : (
              <line x1="40" y1="282" x2="340" y2="282" stroke="#1A2332" strokeWidth="2.5" />
            )}

            {/* Perturbation Push Arrow */}
            {impulse > 0.15 && (
              <g opacity={impulse}>
                <line x1="65" y1="150" x2="145" y2="150" stroke="#DC2626" strokeWidth="3" />
                <polygon points="145,144 157,150 145,156" fill="#DC2626" />
                <text x="58" y="138" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#DC2626">
                  PERTURBATION
                </text>
              </g>
            )}

            {/* Stance Leg */}
            <line x1={ankleX} y1={ankleY} x2={hipX} y2={hipY} stroke="#1A2332" strokeWidth="9" strokeLinecap="round" />
            <rect x={ankleX - 12} y="274" width="38" height="8" rx="3" fill="#1A2332" />

            {/* Stepping Swing Leg */}
            {mode === 'stepping' && (
              <g>
                <line
                  x1={hipX}
                  y1={hipY}
                  x2={(hipX + stepFootX) / 2 + 18}
                  y2={(hipY + stepFootY) / 2 - 8}
                  stroke="#DC2626"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <line
                  x1={(hipX + stepFootX) / 2 + 18}
                  y1={(hipY + stepFootY) / 2 - 8}
                  x2={stepFootX}
                  y2={stepFootY}
                  stroke="#DC2626"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <rect x={stepFootX - 8} y={stepFootY - 4} width="32" height="7" rx="3" fill="#DC2626" />
                {stepProgress > 0.7 && (
                  <text x={stepFootX - 14} y="303" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#0D9488">
                    NEW BoS!
                  </text>
                )}
              </g>
            )}

            {/* Trunk & Head */}
            <line x1={hipX} y1={hipY} x2={shoulderX} y2={shoulderY} stroke="#293548" strokeWidth="11" strokeLinecap="round" />
            <circle cx={headX} cy={headY} r="15" fill="#FDFBF7" stroke="#1A2332" strokeWidth="3" />

            {/* Joint Axis Highlight */}
            {mode === 'ankle' && (
              <circle cx={ankleX} cy={ankleY} r="9" fill="none" stroke="#0D9488" strokeWidth="2.5" />
            )}
            {mode === 'hip' && (
              <circle cx={hipX} cy={hipY} r="10" fill="none" stroke="#D97706" strokeWidth="2.5" />
            )}
          </svg>
        </div>

        {/* EMG Firing Sequence Timeline */}
        <div className="space-y-2.5 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3.5 md:col-span-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#1a2332]">
              EMG ACTIVATION ORDER (ms)
            </span>
            <span className="font-mono text-[10px] text-[#7b8696]">0 ms = Perturbation</span>
          </div>

          <div className="space-y-2.5 pt-1">
            {emgChannels.map((ch) => {
              const widthPct = ch.active ? Math.min(95, (ch.ms / 240) * 100) : 0;
              return (
                <div key={ch.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#1a2332]">{ch.name}</span>
                    <span className="font-mono text-[11px] font-bold" style={{ color: ch.active ? ch.color : '#94A3B8' }}>
                      {ch.active ? `${ch.ms} ms` : 'INACTIVE'}
                    </span>
                  </div>
                  <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#e6dfce]">
                    {ch.active && (
                      <div
                        className="absolute top-0 bottom-0 rounded-full transition-all duration-500"
                        style={{
                          left: `${Math.max(4, widthPct - 18)}%`,
                          width: '26%',
                          backgroundColor: ch.color,
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 text-[11px] leading-relaxed text-[#4e5b6e]">
            {mode === 'ankle' && '遠端先出力（90 ms）→ 向上傳遞穩定全身，就像腳踝當支點的單節擺動。'}
            {mode === 'hip' && '前傾干擾下近端先出力（Abs 85 → Quad 102 ms）→ 骨盆後退與軀幹前屈反向折角，產生水平剪切力矩拉回 CoM（後傾髖策略才改由背部肌群啟動）。'}
            {mode === 'stepping' && '原本站立策略無法拉回 CoM，快速屈髖跨步重新擴大支撐底面。'}
          </div>
        </div>
      </div>
    </div>
  );
};
