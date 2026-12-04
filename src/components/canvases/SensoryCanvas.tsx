import React, { useEffect, useState } from 'react';
import type { LanguageMode } from '../../types/lab';

interface SensoryCanvasProps {
  actionId: string;
  languageMode: LanguageMode;
}

type CondId = 'cond1' | 'cond2' | 'cond3' | 'cond4';

const CONDITION_MAP: Record<
  CondId,
  {
    labelZh: string;
    labelEn: string;
    foam: boolean;
    eyesClosed: boolean;
    somato: number;
    vestibular: number;
    visual: number;
    swayRadius: number;
  }
> = {
  cond1: {
    labelZh: '條件 1：平地 ＋ 張眼',
    labelEn: 'Cond 1: Firm · Eyes Open',
    foam: false,
    eyesClosed: false,
    somato: 70,
    vestibular: 20,
    visual: 10,
    swayRadius: 9,
  },
  cond2: {
    labelZh: '條件 2：平地 ＋ 閉眼',
    labelEn: 'Cond 2: Firm · Eyes Closed',
    foam: false,
    eyesClosed: true,
    somato: 78,
    vestibular: 22,
    visual: 0,
    swayRadius: 15,
  },
  cond3: {
    labelZh: '條件 3：軟墊 ＋ 張眼',
    labelEn: 'Cond 3: Foam · Eyes Open',
    foam: true,
    eyesClosed: false,
    somato: 20,
    vestibular: 35,
    visual: 45,
    swayRadius: 24,
  },
  cond4: {
    labelZh: '條件 4：軟墊 ＋ 閉眼（隔離前庭）',
    labelEn: 'Cond 4: Foam · Eyes Closed (Vestibular)',
    foam: true,
    eyesClosed: true,
    somato: 20,
    vestibular: 80,
    visual: 0,
    swayRadius: 36,
  },
};

export const SensoryCanvas: React.FC<SensoryCanvasProps> = ({
  actionId,
  languageMode,
}) => {
  const condId: CondId =
    actionId === 'cond2' || actionId === 'cond3' || actionId === 'cond4'
      ? actionId
      : 'cond1';
  const cfg = CONDITION_MAP[condId];

  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 110);
    return () => clearInterval(id);
  }, []);

  // Generate smooth animated CoP path points
  const swayAngle = tick * 0.28;
  const copDotX = 110 + Math.sin(swayAngle) * cfg.swayRadius * 0.85 + Math.cos(swayAngle * 1.7) * cfg.swayRadius * 0.25;
  const copDotY = 110 + Math.cos(swayAngle * 0.9) * cfg.swayRadius * 0.75;
  const bodySwayDeg = Math.sin(swayAngle) * (cfg.swayRadius * 0.14);

  return (
    <div className="blueprint-card flex h-full flex-col justify-between rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-3">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            SENSORY REWEIGHTING & mCTSIB LAB
          </span>
          <div className="mt-1">
            <span className="rounded-full bg-[#1a2332] px-2.5 py-0.5 font-mono text-xs font-bold text-[#fdfbf7]">
              {languageMode === 'en' ? cfg.labelEn : cfg.labelZh}
            </span>
          </div>
        </div>
        <div className="flex gap-2 font-mono text-[11px]">
          <span
            className={`rounded-md px-2 py-0.5 font-bold ${
              cfg.foam ? 'bg-[#d97706]/15 text-[#b45309]' : 'bg-[#0d9488]/12 text-[#0d9488]'
            }`}
          >
            {cfg.foam ? 'FOAM SURFACE' : 'FIRM SURFACE'}
          </span>
          <span
            className={`rounded-md px-2 py-0.5 font-bold ${
              cfg.eyesClosed ? 'bg-[#4f46e5]/15 text-[#4338ca]' : 'bg-[#0d9488]/12 text-[#0d9488]'
            }`}
          >
            {cfg.eyesClosed ? 'EYES CLOSED' : 'EYES OPEN'}
          </span>
        </div>
      </div>

      <div className="my-2 grid flex-1 grid-cols-1 items-center gap-4 md:grid-cols-12">
        {/* Left: Standing Subject + Foam + 3 Sensory Gauges */}
        <div className="space-y-3 md:col-span-7">
          <svg viewBox="0 0 340 235" className="mx-auto w-full max-w-[360px]">
            {/* Foam or Firm Floor */}
            {cfg.foam ? (
              <g>
                <rect x="75" y="196" width="130" height="22" rx="6" fill="#F59E0B" opacity="0.28" stroke="#D97706" strokeWidth="2" />
                <text x="104" y="211" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#B45309">
                  COMPLIANT FOAM
                </text>
              </g>
            ) : (
              <line x1="65" y1="216" x2="225" y2="216" stroke="#1A2332" strokeWidth="3" />
            )}

            {/* Swaying Figure */}
            <g transform={`rotate(${bodySwayDeg}, 140, 198)`}>
              <line x1="140" y1="196" x2="140" y2="122" stroke="#1A2332" strokeWidth="9" strokeLinecap="round" />
              <line x1="140" y1="122" x2="140" y2="62" stroke="#293548" strokeWidth="11" strokeLinecap="round" />
              <circle cx="140" cy="40" r="15" fill="#FDFBF7" stroke="#1A2332" strokeWidth="3" />
              {/* Blindfold if Eyes Closed */}
              {cfg.eyesClosed && (
                <rect x="126" y="34" width="28" height="7" rx="2" fill="#4F46E5" />
              )}
              {/* Vestibular Inner Ear Icon */}
              <circle cx="132" cy="44" r="3" fill="#4F46E5" />
            </g>

            {/* Sensory Channel Status Callouts on Right Side of SVG */}
            <g transform="translate(215, 28)">
              <text x="0" y="10" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#7B8696">
                ACTIVE WEIGHTS
              </text>
              {/* Vision */}
              <text x="0" y="36" fontSize="10" fontFamily="JetBrains Mono" fill={cfg.eyesClosed ? '#94A3B8' : '#0D9488'} fontWeight="700">
                VISUAL: {cfg.visual}%
              </text>
              <rect x="0" y="42" width="110" height="8" rx="4" fill="#E6DFCE" />
              <rect x="0" y="42" width={(cfg.visual / 100) * 110} height="8" rx="4" fill="#0D9488" />

              {/* Vestibular */}
              <text x="0" y="76" fontSize="10" fontFamily="JetBrains Mono" fill="#4F46E5" fontWeight="700">
                VESTIBULAR: {cfg.vestibular}%
              </text>
              <rect x="0" y="82" width="110" height="8" rx="4" fill="#E6DFCE" />
              <rect x="0" y="82" width={(cfg.vestibular / 100) * 110} height="8" rx="4" fill="#4F46E5" />

              {/* Somatosensory */}
              <text x="0" y="116" fontSize="10" fontFamily="JetBrains Mono" fill={cfg.foam ? '#D97706' : '#1A2332'} fontWeight="700">
                SOMATO: {cfg.somato}% {cfg.foam ? '(DISTORTED)' : ''}
              </text>
              <rect x="0" y="122" width="110" height="8" rx="4" fill="#E6DFCE" />
              <rect
                x="0"
                y="122"
                width={(cfg.somato / 100) * 110}
                height="8"
                rx="4"
                fill={cfg.foam ? '#D97706' : '#1A2332'}
              />
            </g>
          </svg>
        </div>

        {/* Right: Live 2D Stabilogram */}
        <div className="flex flex-col items-center rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 md:col-span-5">
          <div className="mb-1 font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            LIVE CoP STABILOGRAM
          </div>
          <svg viewBox="0 0 220 220" className="w-full max-w-[205px]">
            <circle cx="110" cy="110" r="90" fill="#FDFBF7" stroke="#DCD4C3" strokeWidth="1.5" />
            <circle cx="110" cy="110" r="60" fill="none" stroke="#E6DFCE" strokeDasharray="3 3" />
            <circle cx="110" cy="110" r="30" fill="none" stroke="#E6DFCE" strokeDasharray="3 3" />
            <line x1="110" y1="20" x2="110" y2="200" stroke="#E6DFCE" />
            <line x1="20" y1="110" x2="200" y2="110" stroke="#E6DFCE" />

            {/* 95% Confidence Sway Area */}
            <ellipse
              cx="110"
              cy="110"
              rx={cfg.swayRadius}
              ry={cfg.swayRadius * 1.15}
              fill={condId === 'cond4' ? 'rgba(79,70,229,0.16)' : 'rgba(13,148,136,0.16)'}
              stroke={condId === 'cond4' ? '#4F46E5' : '#0D9488'}
              strokeWidth="2"
            />
            <circle cx={copDotX} cy={copDotY} r="5.5" fill="#DC2626" stroke="#FDFBF7" strokeWidth="1.5" />
          </svg>
          <div className="mt-1 font-mono text-[11px] font-bold text-[#1a2332]">
            Sway Radius: ±{(cfg.swayRadius * 0.14).toFixed(1)} cm
          </div>
        </div>
      </div>
    </div>
  );
};
