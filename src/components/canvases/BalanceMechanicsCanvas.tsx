import React, { useMemo } from 'react';
import type { LanguageMode } from '../../types/lab';

interface BalanceMechanicsCanvasProps {
  actionId: string;
  leanDeg: number;
  onChangeLeanDeg: (deg: number) => void;
  languageMode: LanguageMode;
}

export const BalanceMechanicsCanvas: React.FC<BalanceMechanicsCanvasProps> = ({
  actionId,
  leanDeg,
  onChangeLeanDeg,
  languageMode,
}) => {
  const isTandem = actionId === 'tandem_stance';
  const hasCane = actionId === 'cane_assist';

  // Effective limits of stability (degrees): asymmetric A-P LOS (~+8° ant / -4.5° post = 12.5° total)
  // Tandem stance narrows M-L BoS/LOS while preserving A-P stance length
  const apAntLimitDeg = hasCane ? 12.0 : 8.0;
  const apPostLimitDeg = 4.5;
  const mlLimitCm = isTandem ? 3.5 : hasCane ? 17 : 12;

  const isExceeding = leanDeg > apAntLimitDeg || leanDeg < -apPostLimitDeg;
  const activeLimitDeg = leanDeg >= 0 ? apAntLimitDeg : apPostLimitDeg;
  // CoP must remain inside drawn foot/cane BoS (heel: ankleX-18, toes: ankleX+42, cane: ankleX+86)
  // while moving ahead of CoM to generate restoring torque
  const maxAntCopOffset = hasCane ? 84 : 40;
  const maxPostCopOffset = 18;
  const desiredCopX =
    leanDeg >= 0
      ? 220 + (leanDeg / apAntLimitDeg) * maxAntCopOffset
      : 220 + (leanDeg / apPostLimitDeg) * maxPostCopOffset;
  const copX = Math.max(220 - maxPostCopOffset, Math.min(220 + maxAntCopOffset, desiredCopX));
  const topDownComY = 110 - leanDeg * 3.8;
  const topDownCopY = Math.max(
    110 - (hasCane ? 68 : 42),
    Math.min(110 + 26, 110 - leanDeg * 5.2)
  );

  const ankleTorqueNm = Math.round(leanDeg * 6.4);
  const stabilityMarginPct = Math.max(
    0,
    Math.round(((activeLimitDeg - Math.abs(leanDeg)) / activeLimitDeg) * 100)
  );

  // Body tilt kinematics (inverted pendulum around ankle at (220, 290))
  const rad = (leanDeg * Math.PI) / 180;
  const ankleX = 220;
  const ankleY = 290;
  const headX = ankleX + Math.sin(rad) * 185;
  const headY = ankleY - Math.cos(rad) * 185;
  const comPosX = ankleX + Math.sin(rad) * 105;
  const comPosY = ankleY - Math.cos(rad) * 105;
  const hipX = ankleX + Math.sin(rad) * 95;
  const hipY = ankleY - Math.cos(rad) * 95;
  const shoulderX = ankleX + Math.sin(rad) * 155;
  const shoulderY = ankleY - Math.cos(rad) * 155;

  const statusColor = isExceeding ? '#DC2626' : Math.abs(leanDeg) > activeLimitDeg * 0.72 ? '#D97706' : '#0D9488';

  const bosWidthPx = isTandem ? 24 : hasCane ? 116 : 74;

  const summaryBadge = useMemo(() => {
    if (isExceeding) return languageMode === 'en' ? 'LOS BREACHED — STEP REQUIRED' : '超出穩定極限 (LOS) — 必須跨步！';
    if (Math.abs(leanDeg) > 1) return languageMode === 'en' ? 'CoP LEADS CoM TO RESTORE' : 'CoP 超前 CoM 產生恢復力矩';
    return languageMode === 'en' ? 'QUIET EQUILIBRIUM' : '靜態平衡中心';
  }, [isExceeding, leanDeg, languageMode]);

  return (
    <div className="blueprint-card flex h-full flex-col justify-between rounded-2xl p-4">
      {/* Top Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-3">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            INVERTED PENDULUM BIOMECHANICS
          </span>
          <div className="mt-0.5 flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-bold text-white"
              style={{ backgroundColor: statusColor }}
            >
              {summaryBadge}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] px-2.5 py-1">
            <span className="text-[#7b8696]">LEAN </span>
            <span className="font-bold text-[#1a2332]">{leanDeg > 0 ? `+${leanDeg}` : leanDeg}°</span>
          </div>
          <div className="rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] px-2.5 py-1">
            <span className="text-[#7b8696]">MARGIN </span>
            <span className="font-bold" style={{ color: statusColor }}>
              {stabilityMarginPct}%
            </span>
          </div>
        </div>
      </div>

      {/* Main Dual Visualization: Side Inverted Pendulum + Top-Down BoS/LOS */}
      <div className="my-2 grid flex-1 grid-cols-1 items-center gap-3 md:grid-cols-12">
        {/* Sagittal View */}
        <div className="md:col-span-7">
          <svg viewBox="0 0 440 340" className="mx-auto w-full max-w-[460px]">
            {/* Asymmetric A-P LOS Cone */}
            <polygon
              points={`${ankleX},${ankleY} ${ankleX - Math.sin((apPostLimitDeg * Math.PI) / 180) * 210},${ankleY - 200} ${ankleX + Math.sin((apAntLimitDeg * Math.PI) / 180) * 210},${ankleY - 200}`}
              fill={isExceeding ? 'rgba(220,38,38,0.08)' : 'rgba(13,148,136,0.08)'}
              stroke={isExceeding ? '#DC2626' : '#0D9488'}
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <text x="132" y="75" fontSize="10" fontFamily="JetBrains Mono" fill="#0D9488" fontWeight="700">
              LOS CONE (+{apAntLimitDeg}° / −{apPostLimitDeg}°)
            </text>

            {/* Vertical Reference Line */}
            <line x1={ankleX} y1="60" x2={ankleX} y2={ankleY} stroke="#CBD5E1" strokeDasharray="3 3" strokeWidth="1" />

            {/* Ground & BoS Floor Bar */}
            <line x1="40" y1="296" x2="400" y2="296" stroke="#1A2332" strokeWidth="2" />
            <rect
              x={isTandem ? ankleX - 28 : ankleX - 24}
              y="292"
              width={hasCane ? 115 : isTandem ? 88 : 68}
              height="6"
              rx="2"
              fill={hasCane ? '#0D9488' : '#1A2332'}
              opacity="0.22"
            />
            <text x={ankleX - 24} y="316" fontSize="10" fontFamily="JetBrains Mono" fill="#4E5B6E">
              {hasCane ? 'EXTENDED BoS (FOOT + CANE)' : isTandem ? 'TANDEM BoS (M-L NARROWED ±3.5cm)' : 'FOOT BoS'}
            </text>

            {/* Optional Cane */}
            {hasCane && (
              <g>
                <line
                  x1={shoulderX + 18}
                  y1={shoulderY + 26}
                  x2={ankleX + 86}
                  y2="294"
                  stroke="#0D9488"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx={ankleX + 86} cy="294" r="4" fill="#0D9488" />
              </g>
            )}

            {/* Human Pendulum Silhouette */}
            <g>
              {/* Foot */}
              <path
                d={`M ${ankleX - 18} 294 L ${ankleX + 42} 294 L ${ankleX + 34} 285 L ${ankleX - 12} 285 Z`}
                fill="#1A2332"
              />
              {/* Leg + Trunk Segment */}
              <line
                x1={ankleX}
                y1={ankleY}
                x2={hipX}
                y2={hipY}
                stroke="#1A2332"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <line
                x1={hipX}
                y1={hipY}
                x2={shoulderX}
                y2={shoulderY}
                stroke="#293548"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Arm */}
              <line
                x1={shoulderX}
                y1={shoulderY + 6}
                x2={shoulderX + 16}
                y2={hipY + 8}
                stroke="#4E5B6E"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Head */}
              <circle cx={headX} cy={headY} r="16" fill="#FDFBF7" stroke="#1A2332" strokeWidth="3" />
            </g>

            {/* CoM Marker & Vertical Gravity Line */}
            <line
              x1={comPosX}
              y1={comPosY}
              x2={comPosX}
              y2="294"
              stroke="#D97706"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <circle cx={comPosX} cy={comPosY} r="8" fill="#D97706" stroke="#FDFBF7" strokeWidth="2" />
            <text x={comPosX + 12} y={comPosY + 4} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700" fill="#B45309">
              CoM
            </text>

            {/* CoP Marker & Restoring Force Arrow */}
            <circle cx={copX} cy="294" r="6" fill={statusColor} stroke="#FDFBF7" strokeWidth="2" />
            <line
              x1={copX}
              y1="294"
              x2={copX - leanDeg * 1.4}
              y2="255"
              stroke={statusColor}
              strokeWidth="2.5"
              markerEnd="url(#arrowTeal)"
            />
            <text x={copX - 12} y="330" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700" fill={statusColor}>
              CoP
            </text>

            <defs>
              <marker id="arrowTeal" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill={statusColor} />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Top-Down BoS & CoM/CoP Map */}
        <div className="flex flex-col items-center rounded-xl border border-[#e6dfce] bg-[#f7f4ec] p-3 md:col-span-5">
          <div className="mb-1 w-full text-center font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            TOP-DOWN BoS / CoM-CoP MAP
          </div>
          <svg viewBox="0 0 220 220" className="w-full max-w-[210px]">
            <circle cx="110" cy="110" r="95" fill="none" stroke="#E6DFCE" strokeWidth="1" />
            <line x1="110" y1="15" x2="110" y2="205" stroke="#E6DFCE" strokeWidth="1" />
            <line x1="15" y1="110" x2="205" y2="110" stroke="#E6DFCE" strokeWidth="1" />

            {/* BoS Footprint */}
            <ellipse
              cx="110"
              cy="110"
              rx={bosWidthPx / 2}
              ry={isTandem ? 76 : 56}
              fill="rgba(13,148,136,0.08)"
              stroke="#0D9488"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            {isTandem ? (
              <>
                <rect x="98" y="45" width="24" height="58" rx="10" fill="#1A2332" opacity="0.16" stroke="#1A2332" />
                <rect x="98" y="114" width="24" height="58" rx="10" fill="#1A2332" opacity="0.16" stroke="#1A2332" />
              </>
            ) : (
              <>
                <rect x="74" y="75" width="24" height="68" rx="10" fill="#1A2332" opacity="0.16" stroke="#1A2332" />
                <rect x="122" y="75" width="24" height="68" rx="10" fill="#1A2332" opacity="0.16" stroke="#1A2332" />
              </>
            )}

            {hasCane && (
              <g>
                <circle cx="176" cy="86" r="10" fill="rgba(13,148,136,0.22)" stroke="#0D9488" strokeWidth="2" />
                <text x="164" y="108" fontSize="9" fontFamily="JetBrains Mono" fill="#0D9488" fontWeight="700">
                  CANE
                </text>
              </g>
            )}

            {/* Anterior = UP on top-down map */}
            <text x="86" y="24" fontSize="9" fontFamily="JetBrains Mono" fill="#7B8696">
              ANTERIOR
            </text>

            {/* CoP & CoM dots (mapped vertically for AP lean) */}
            <circle
              cx="110"
              cy={topDownCopY}
              r="6"
              fill={statusColor}
              stroke="#FDFBF7"
              strokeWidth="2"
            />
            <circle
              cx="110"
              cy={topDownComY}
              r="7"
              fill="#D97706"
              stroke="#FDFBF7"
              strokeWidth="2"
            />
          </svg>
          <div className="mt-1 flex items-center gap-3 font-mono text-[10px]">
            <span className="flex items-center gap-1 text-[#b45309]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d97706]" /> CoM
            </span>
            <span className="flex items-center gap-1" style={{ color: statusColor }}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: statusColor }} /> CoP
            </span>
            <span className="text-[#4e5b6e]">M-L ±{mlLimitCm}cm</span>
          </div>
        </div>
      </div>

      {/* Interactive Lean Slider */}
      <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] px-3.5 py-2.5">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="font-bold text-[#1a2332]">
            拖曳測試身體前後傾斜角度（Simulate Body Lean）
          </span>
          <span className="font-mono text-[11px] font-bold text-[#4e5b6e]">
            Ankle Torque: {ankleTorqueNm} N·m
          </span>
        </div>
        <div className="my-1.5 flex items-center gap-2">
          <button
            type="button"
            aria-label="減少傾角 0.5 度"
            onClick={() =>
              onChangeLeanDeg(Math.max(-8, Math.round((leanDeg - 0.5) * 10) / 10))
            }
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
          >
            −
          </button>
          <input
            type="range"
            min={-8}
            max={14}
            step={0.5}
            value={leanDeg}
            onChange={(e) => onChangeLeanDeg(parseFloat(e.target.value))}
            className="w-full accent-[#0d9488]"
          />
          <button
            type="button"
            aria-label="增加傾角 0.5 度"
            onClick={() =>
              onChangeLeanDeg(Math.min(14, Math.round((leanDeg + 0.5) * 10) / 10))
            }
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
          >
            +
          </button>
        </div>
        <div className="flex justify-between font-mono text-[10px] text-[#7b8696]">
          <span>-8° 後傾 (Posterior)</span>
          <span>0° 直立</span>
          <span>+14° 前傾 (Anterior)</span>
        </div>
      </div>
    </div>
  );
};
