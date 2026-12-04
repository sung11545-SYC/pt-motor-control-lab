import React, { useEffect, useState } from 'react';
import type { LanguageMode } from '../../types/lab';

interface DualTaskCanvasProps {
  actionId: string;
  languageMode: LanguageMode;
}

export const DualTaskCanvas: React.FC<DualTaskCanvasProps> = ({
  actionId,
  languageMode,
}) => {
  const mode =
    actionId === 'cognitive_dt' ||
    actionId === 'motor_dt' ||
    actionId === 'posture_second'
      ? actionId
      : 'single_task';

  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 100);
    return () => clearInterval(id);
  }, []);

  const config = {
    single_task: {
      motorPct: 38,
      cogPct: 0,
      dtcPct: 0,
      swayR: 10,
      gaitMs: '1.15 m/s',
      priority: 'SAFE BASELINE',
      color: '#0D9488',
    },
    cognitive_dt: {
      motorPct: 48,
      cogPct: 44,
      dtcPct: 38,
      swayR: 28,
      gaitMs: '0.71 m/s',
      priority: 'CAPACITY SQUEEZE (POSTURE-FIRST)',
      color: '#4F46E5',
    },
    motor_dt: {
      motorPct: 46,
      cogPct: 36,
      dtcPct: 28,
      swayR: 23,
      gaitMs: '0.83 m/s',
      priority: 'MOTOR-MOTOR INTERFERENCE',
      color: '#D97706',
    },
    posture_second: {
      motorPct: 48,
      cogPct: 68,
      dtcPct: 49,
      swayR: 46,
      gaitMs: '0.58 m/s · SWWT!',
      priority: '⚠️ POSTURE-SECOND OVERLOAD',
      color: '#DC2626',
    },
  }[mode];

  const totalLoad = config.motorPct + config.cogPct;
  const overload = totalLoad > 100;
  const angle = tick * 0.34;
  const copX = 110 + Math.sin(angle) * config.swayR * 0.9;
  const copY = 110 + Math.cos(angle * 1.3) * config.swayR * 0.85;
  const swayTilt = Math.sin(angle) * (config.swayR * 0.14);

  return (
    <div className="blueprint-card flex h-full flex-col justify-between rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-3">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            ATTENTIONAL CAPACITY & DUAL-TASK INTERFERENCE
          </span>
          <div className="mt-1 flex items-center gap-2">
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-xs font-bold text-white"
              style={{ backgroundColor: config.color }}
            >
              {config.priority}
            </span>
          </div>
        </div>
        <div className="flex gap-2 font-mono text-xs">
          <div className="rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] px-2.5 py-1">
            <span className="text-[#7b8696]">DTC </span>
            <span className="font-bold" style={{ color: config.color }}>
              +{config.dtcPct}%
            </span>
          </div>
          <div className="rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] px-2.5 py-1">
            <span className="text-[#7b8696]">GAIT </span>
            <span className="font-bold text-[#1a2332]">{config.gaitMs}</span>
          </div>
        </div>
      </div>

      <div className="my-2 grid flex-1 grid-cols-1 items-center gap-4 md:grid-cols-12">
        {/* Left: Subject + Attentional Tank */}
        <div className="space-y-3 md:col-span-7">
          <svg viewBox="0 0 360 230" className="mx-auto w-full max-w-[380px]">
            <line x1="35" y1="212" x2="185" y2="212" stroke="#1A2332" strokeWidth="2.5" />

            {/* Subject */}
            <g transform={`rotate(${swayTilt}, 110, 212)`}>
              <line x1="110" y1="212" x2="110" y2="140" stroke="#1A2332" strokeWidth="9" strokeLinecap="round" />
              <line x1="110" y1="140" x2="110" y2="75" stroke="#293548" strokeWidth="11" strokeLinecap="round" />
              <circle cx="110" cy="54" r="15" fill="#FDFBF7" stroke="#1A2332" strokeWidth="3" />

              {/* Cup for Motor Dual-Task */}
              {mode === 'motor_dt' && (
                <g>
                  <line x1="110" y1="86" x2="152" y2="108" stroke="#1A2332" strokeWidth="6" strokeLinecap="round" />
                  <rect x="148" y="96" width="16" height="18" rx="2" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                  <line x1="150" y1="103" x2="162" y2="103" stroke="#0284C7" strokeWidth="2" />
                </g>
              )}
            </g>

            {/* Speech Bubble for Cognitive Load */}
            {(mode === 'cognitive_dt' || mode === 'posture_second') && (
              <g>
                <rect
                  x="134"
                  y="14"
                  width="94"
                  height="32"
                  rx="8"
                  fill={mode === 'posture_second' ? '#FEE2E2' : '#EEF2FF'}
                  stroke={mode === 'posture_second' ? '#DC2626' : '#4F46E5'}
                  strokeWidth="1.5"
                />
                <text
                  x="144"
                  y="33"
                  fontSize="10"
                  fontFamily="JetBrains Mono"
                  fontWeight="700"
                  fill={mode === 'posture_second' ? '#B91C1C' : '#3730A3'}
                >
                  "100 - 7 = 93..."
                </text>
              </g>
            )}

            {/* Central Attentional Resource Tank */}
            <g transform="translate(245, 22)">
              <text x="0" y="0" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#1A2332">
                ATTENTION TANK
              </text>
              <rect
                x="6"
                y="12"
                width="74"
                height="160"
                rx="8"
                fill="#FDFBF7"
                stroke={overload ? '#DC2626' : '#1A2332'}
                strokeWidth="2.5"
              />
              {/* 100% Cap line */}
              <line x1="2" y1="22" x2="84" y2="22" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.2" />
              <text x="86" y="25" fontSize="8" fontFamily="JetBrains Mono" fill="#DC2626" fontWeight="700">
                100%
              </text>

              {/* Postural Demand fill (bottom) */}
              <rect
                x="10"
                y={168 - (config.motorPct / 100) * 145}
                width="66"
                height={(config.motorPct / 100) * 145}
                rx="4"
                fill="#0D9488"
              />
              <text
                x="16"
                y={168 - (config.motorPct / 100) * 70}
                fontSize="9"
                fontFamily="JetBrains Mono"
                fontWeight="700"
                fill="#FFFFFF"
              >
                POSTURE {config.motorPct}%
              </text>

              {/* Secondary Task fill (stacked above) */}
              {config.cogPct > 0 && (
                <>
                  <rect
                    x="10"
                    y={Math.max(12, 168 - ((config.motorPct + config.cogPct) / 100) * 145)}
                    width="66"
                    height={Math.min(
                      168 - (config.motorPct / 100) * 145 - 12,
                      (config.cogPct / 100) * 145
                    )}
                    rx="4"
                    fill={overload ? '#DC2626' : '#4F46E5'}
                  />
                  <text x="16" y="46" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#FFFFFF">
                    2ND {config.cogPct}%
                  </text>
                </>
              )}

              <text
                x="6"
                y="188"
                fontSize="10"
                fontFamily="JetBrains Mono"
                fontWeight="700"
                fill={overload ? '#DC2626' : '#0D9488'}
              >
                {overload ? `OVERLOAD ${totalLoad}%!` : `LOAD ${totalLoad}%`}
              </text>
            </g>
          </svg>
        </div>

        {/* Right: Single vs Dual-Task CoP Overlay */}
        <div className="flex flex-col items-center rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 md:col-span-5">
          <div className="mb-1 font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            SINGLE vs DUAL-TASK CoP SWAY
          </div>
          <svg viewBox="0 0 220 220" className="w-full max-w-[205px]">
            <circle cx="110" cy="110" r="88" fill="#FDFBF7" stroke="#DCD4C3" strokeWidth="1.5" />
            <circle cx="110" cy="110" r="56" fill="none" stroke="#DC2626" strokeDasharray="4 4" strokeWidth="1.2" />
            <text x="72" y="48" fontSize="8" fontFamily="JetBrains Mono" fill="#DC2626" fontWeight="700">
              LOS BOUNDARY
            </text>

            {/* Single-Task Reference Circle */}
            <circle
              cx="110"
              cy="110"
              r="12"
              fill="rgba(13,148,136,0.15)"
              stroke="#0D9488"
              strokeDasharray="3 2"
              strokeWidth="2"
            />

            {/* Active Dual-Task Sway Ellipse */}
            <ellipse
              cx="110"
              cy="110"
              rx={config.swayR}
              ry={config.swayR * 0.92}
              fill={`${config.color}22`}
              stroke={config.color}
              strokeWidth="2.2"
            />
            <circle cx={copX} cy={copY} r="5" fill={config.color} stroke="#FDFBF7" strokeWidth="1.5" />
          </svg>
          <div className="mt-1 flex items-center gap-3 font-mono text-[10px]">
            <span className="text-[#0d9488]">--- Single-Task</span>
            <span style={{ color: config.color }}>● Active ({languageMode === 'en' ? 'Current' : '目前狀態'})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
