import React, { useEffect, useState } from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { PATHOLOGY_ORDER, PATHOLOGY_PRESETS } from '../../data/pathologies';
import type { LanguageMode, PathologyId } from '../../types/lab';
import { tText } from '../../utils/i18n';

export type DiagnosticTestId =
  | 'baseline'
  | 'mctsib4'
  | 'pull'
  | 'dualtask'
  | 'passive_correct';

interface PathologyCanvasProps {
  selectedPathology: PathologyId;
  onSelectPathology: (id: PathologyId) => void;
  activeTest: DiagnosticTestId;
  onSelectTest: (test: DiagnosticTestId) => void;
  ptInterventionOn: boolean;
  onTogglePtIntervention: () => void;
  languageMode: LanguageMode;
  compactMode?: boolean;
}

export const PathologyCanvas: React.FC<PathologyCanvasProps> = ({
  selectedPathology,
  onSelectPathology,
  activeTest,
  onSelectTest,
  ptInterventionOn,
  onTogglePtIntervention,
  languageMode,
  compactMode = false,
}) => {
  const preset = PATHOLOGY_PRESETS[selectedPathology];
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 100);
    return () => clearInterval(id);
  }, []);

  // Compute dynamic visual response
  const isPusher = selectedPathology === 'pusher';
  const isAtaxia = selectedPathology === 'ataxia';
  const isPD = selectedPathology === 'parkinson';

  // Pusher coronal tilt: baseline 18°, passive_correct pushes harder (24°!), PT intervention visual cue brings to 3°
  const pusherTilt = ptInterventionOn
    ? 3
    : activeTest === 'passive_correct'
      ? 24
      : activeTest === 'mctsib4'
        ? 22
        : preset.spvTiltDeg;

  const effectiveGain = ptInterventionOn
    ? Math.max(1.1, preset.oscillationGain * 0.52)
    : activeTest === 'mctsib4' && selectedPathology === 'vestibular'
      ? 3.8
      : activeTest === 'mctsib4' && selectedPathology === 'neuropathy'
        ? 3.1
        : activeTest === 'dualtask' && isPD
          ? 2.8
          : preset.oscillationGain;

  const swayRadius = Math.min(54, Math.round(effectiveGain * 14));
  const phase = tick * 0.35;
  const swayX = Math.sin(phase) * swayRadius + Math.cos(phase * 1.9) * (isAtaxia ? 11 : 3);
  const swayY = Math.cos(phase * 1.1) * swayRadius + Math.sin(phase * 2.3) * (isAtaxia ? 10 : 2);

  const testButtons: Array<{ id: DiagnosticTestId; label: string }> = [
    { id: 'baseline', label: 'Baseline 站立' },
    { id: 'mctsib4', label: 'mCTSIB 條件 4' },
    { id: 'pull', label: 'Pull Test' },
    { id: 'dualtask', label: 'Dual-Task' },
    { id: 'passive_correct', label: '被動拉正測試' },
  ];

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Pathology Preset Selector Pills (hidden in compact challenge mode so student focuses on case) */}
      {!compactMode && (
        <div className="flex flex-wrap gap-1.5 border-b border-[#ece5d5] pb-3">
          {PATHOLOGY_ORDER.map((pid) => {
            const item = PATHOLOGY_PRESETS[pid];
            const active = pid === selectedPathology;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => onSelectPathology(pid)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'border-[#1a2332] bg-[#1a2332] text-[#fdfbf7] shadow-sm'
                    : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#4e5b6e] hover:border-[#1a2332]/40'
                }`}
              >
                {languageMode === 'en' ? item.name.en : item.name.zh}
              </button>
            );
          })}
        </div>
      )}

      {/* Diagnostic Test Toolbar + PT Intervention Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {testButtons.map((tb) => (
            <button
              key={tb.id}
              type="button"
              onClick={() => onSelectTest(tb.id)}
              className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold transition ${
                activeTest === tb.id
                  ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
                  : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#4e5b6e] hover:bg-[#efeae0]'
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>

        {!compactMode && (
          <button
            type="button"
            onClick={onTogglePtIntervention}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              ptInterventionOn
                ? 'border-[#0d9488] bg-[#0d9488] text-white shadow-sm'
                : 'border-[#0d9488] bg-[#0d9488]/10 text-[#0f766e] hover:bg-[#0d9488]/20'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{ptInterventionOn ? 'PT 介入已啟動 ON' : '套用 PT 介入策略'}</span>
          </button>
        )}
      </div>

      {/* Main Visualization Area */}
      <div className="grid flex-1 grid-cols-1 items-center gap-3 md:grid-cols-12">
        {/* Left Visual: Coronal Pusher OR Sagittal/Ataxia Figure */}
        <div className="rounded-xl border border-[#e6dfce] bg-[#f7f4ec] p-2.5 md:col-span-6">
          {isPusher ? (
            <svg viewBox="0 0 300 245" className="mx-auto w-full max-w-[300px]">
              <text x="8" y="24" fontSize="7.5" fontFamily="JetBrains Mono" fontWeight="700" fill="#4E5B6E">
                POSTERIOR
              </text>
              <text x="8" y="34" fontSize="7.5" fontFamily="JetBrains Mono" fontWeight="700" fill="#4E5B6E">
                CORONAL VIEW
              </text>
              {/* Doorframe / Mirror SVV Vertical Cue when PT Intervention is ON */}
              {ptInterventionOn && (
                <g>
                  <text x="150" y="9" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700" fill="#0D9488">
                    VISUAL VERTICAL CUE (SVV = 0°)
                  </text>
                  <rect x="68" y="14" width="164" height="203" fill="none" stroke="#0D9488" strokeWidth="3" strokeDasharray="6 3" />
                </g>
              )}

              {/* True Gravitational Vertical (0°) */}
              <text x="150" y="26" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700" fill="#0D9488">
                TRUE 0° (SVV)
              </text>
              <line x1="150" y1="30" x2="150" y2="218" stroke="#0D9488" strokeWidth="1.8" strokeDasharray="4 3" />

              {/* Distorted Subjective Postural Vertical (SPV) */}
              <line
                x1="150"
                y1="215"
                x2={150 + Math.sin((18 * Math.PI) / 180) * 185}
                y2={215 - Math.cos((18 * Math.PI) / 180) * 185}
                stroke="#D97706"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text x="238" y="54" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700" fill="#B45309">
                SPV (+18°)
              </text>

              {/* Floor / Bench */}
              <line x1="35" y1="218" x2="265" y2="218" stroke="#1A2332" strokeWidth="2.5" />

              {/* Patient Coronal Trunk leaning toward Left (Paretic side) */}
              <g transform={`rotate(${-pusherTilt}, 150, 215)`}>
                {/* Pelvis & Legs */}
                <line x1="130" y1="215" x2="136" y2="145" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
                <line x1="170" y1="215" x2="164" y2="145" stroke="#1A2332" strokeWidth="9" strokeLinecap="round" />
                <rect x="130" y="138" width="40" height="10" rx="4" fill="#1A2332" />
                {/* Spine */}
                <line x1="150" y1="138" x2="150" y2="75" stroke="#293548" strokeWidth="12" strokeLinecap="round" />
                {/* Sound Right Arm actively pushing toward Paretic Left! */}
                <line x1="164" y1="84" x2="198" y2="152" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
                {/* Head */}
                <circle cx="150" cy="54" r="14" fill="#FDFBF7" stroke="#1A2332" strokeWidth="3" />
              </g>

              {/* Active Pushing Vector */}
              {!ptInterventionOn && (
                <g>
                  <line x1="215" y1="125" x2="145" y2="125" stroke="#DC2626" strokeWidth="3" />
                  <polygon points="145,119 132,125 145,131" fill="#DC2626" />
                  <text x="166" y="114" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#DC2626">
                    {activeTest === 'passive_correct' ? 'RESISTANCE ↑↑' : 'ACTIVE PUSH'}
                  </text>
                </g>
              )}

              {/* Bilateral Load Readout */}
              <text x="48" y="236" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#DC2626">
                PARETIC L: {ptInterventionOn ? '52%' : '82%'}
              </text>
              <text x="180" y="236" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#1A2332">
                SOUND R: {ptInterventionOn ? '48%' : '18%'}
              </text>
            </svg>
          ) : (
            <svg viewBox="0 0 300 245" className="mx-auto w-full max-w-[300px]">
              {/* Floor or Foam */}
              {activeTest === 'mctsib4' ? (
                <rect x="65" y="202" width="170" height="16" rx="4" fill="#F59E0B" opacity="0.35" stroke="#D97706" />
              ) : (
                <line x1="40" y1="215" x2="260" y2="215" stroke="#1A2332" strokeWidth="2.5" />
              )}

              {/* Floor Tape Visual Cue for PD when PT Intervention ON */}
              {isPD && ptInterventionOn && (
                <g>
                  <rect x="75" y="213" width="24" height="5" fill="#0D9488" />
                  <rect x="125" y="213" width="24" height="5" fill="#0D9488" />
                  <rect x="175" y="213" width="24" height="5" fill="#0D9488" />
                  <text x="68" y="235" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#0D9488">
                    EXTERNAL VISUAL CUE LINES
                  </text>
                </g>
              )}

              {/* Swaying Sagittal Silhouette */}
              <g
                transform={`rotate(${
                  isPD && !ptInterventionOn ? 11 + swayX * 0.14 : swayX * 0.25
                }, 150, 212)`}
              >
                <line x1="150" y1="212" x2="150" y2="140" stroke="#1A2332" strokeWidth="9" strokeLinecap="round" />
                <line
                  x1="150"
                  y1="140"
                  x2={isPD && !ptInterventionOn ? 164 : 150}
                  y2="78"
                  stroke="#293548"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <circle
                  cx={isPD && !ptInterventionOn ? 168 : 150}
                  cy="56"
                  r="14"
                  fill="#FDFBF7"
                  stroke="#1A2332"
                  strokeWidth="3"
                />
                {activeTest === 'mctsib4' && (
                  <rect
                    x={(isPD && !ptInterventionOn ? 168 : 150) - 14}
                    y="51"
                    width="28"
                    height="7"
                    rx="2"
                    fill="#4F46E5"
                  />
                )}
              </g>

              {/* Pull Test Retropulsion visual */}
              {activeTest === 'pull' && (
                <g>
                  <line x1="136" y1="100" x2="92" y2="100" stroke="#DC2626" strokeWidth="2.5" />
                  <polygon points="92,95 82,100 92,105" fill="#DC2626" />
                  <text x="72" y="88" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#DC2626">
                    PULL TEST ←
                  </text>
                </g>
              )}

              <text x="14" y="22" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#1A2332">
                {isAtaxia
                  ? `HYPERMETRIC GAIN: ${effectiveGain.toFixed(1)}x`
                  : `${preset.viewPlane.toUpperCase()} VIEW · ${activeTest.toUpperCase()}`}
              </text>
              {!isPD && (
                <text x="48" y="236" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="#4E5B6E">
                  LOAD L:{ptInterventionOn && selectedPathology === 'stroke' ? 54 : preset.weightDistribution.left}% / R:
                  {ptInterventionOn && selectedPathology === 'stroke' ? 46 : preset.weightDistribution.right}%
                </text>
              )}
            </svg>
          )}
        </div>

        {/* Right Visual: Stabilogram + Ataxia Overshoot Waveform */}
        <div className="flex flex-col items-center rounded-xl border border-[#e6dfce] bg-[#f7f4ec] p-3 md:col-span-6">
          <div className="mb-1 flex w-full items-center justify-between font-mono text-[10px] font-bold text-[#7b8696]">
            <span>{isAtaxia ? 'CoP OVERSHOOT TRACE' : '2D CoP STABILOGRAM'}</span>
            <span className={swayRadius > 32 ? 'text-[#dc2626]' : 'text-[#0d9488]'}>
              GAIN {effectiveGain.toFixed(1)}x
            </span>
          </div>

          <svg viewBox="0 0 220 185" className="w-full max-w-[230px]">
            <circle cx="110" cy="92" r="76" fill="#FDFBF7" stroke="#DCD4C3" strokeWidth="1.5" />
            <circle cx="110" cy="92" r="46" fill="none" stroke="#E6DFCE" strokeDasharray="3 3" />
            <line x1="110" y1="16" x2="110" y2="168" stroke="#E6DFCE" />
            <line x1="34" y1="92" x2="186" y2="92" stroke="#E6DFCE" />

            {/* Hypermetric Jagged Starburst Path for Ataxia */}
            {isAtaxia && (
              <path
                d={
                  ptInterventionOn
                    ? 'M 110 92 L 128 76 L 94 108 L 125 106 L 96 78 L 110 92'
                    : 'M 110 92 L 158 46 L 64 134 L 154 138 L 68 50 L 145 84 L 74 106 L 110 92'
                }
                fill="none"
                stroke={ptInterventionOn ? '#0D9488' : '#DC2626'}
                strokeWidth="1.8"
                strokeDasharray={ptInterventionOn ? '3 2' : undefined}
                opacity="0.75"
              />
            )}

            <ellipse
              cx="110"
              cy="92"
              rx={swayRadius}
              ry={swayRadius * 0.9}
              fill={swayRadius > 30 ? 'rgba(220,38,38,0.13)' : 'rgba(13,148,136,0.14)'}
              stroke={swayRadius > 30 ? '#DC2626' : '#0D9488'}
              strokeWidth="2"
            />
            <circle
              cx={110 + swayX * 0.85}
              cy={92 + swayY * 0.85}
              r="5"
              fill={swayRadius > 30 ? '#DC2626' : '#0D9488'}
              stroke="#FDFBF7"
              strokeWidth="1.5"
            />
          </svg>

          <div className="mt-1 w-full rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] p-2 text-[11px] leading-relaxed text-[#1a2332]">
            {ptInterventionOn
              ? tText(preset.ptIntervention.effectSummary, languageMode)
              : tText(preset.whatHappensOnTest[activeTest], languageMode)}
          </div>
        </div>
      </div>

      {/* Bottom Intervention Warning / Summary Strip */}
      {!compactMode && ptInterventionOn && (
        <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/10 px-3.5 py-2.5 text-xs text-[#134e4a]">
          <div className="font-bold">✓ PT 介入原理：{tText(preset.ptIntervention.title, languageMode)}</div>
          <p className="mt-0.5 text-[11px]">{tText(preset.ptIntervention.strategy, languageMode)}</p>
          {preset.ptIntervention.avoidWarning && (
            <div className="mt-1 flex items-center gap-1 font-bold text-[#b91c1c]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>{tText(preset.ptIntervention.avoidWarning, languageMode)}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
