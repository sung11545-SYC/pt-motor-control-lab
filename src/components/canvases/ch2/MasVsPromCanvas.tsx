import React from 'react';
import { CheckCircle2, Ruler, ArrowRight } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type TonePhenotype = 'pure_spasticity' | 'pure_contracture' | 'mixed';
export type StretchTestSpeed = 'fast_mas' | 'slow_prom';

interface MasVsPromCanvasProps {
  phenotype: TonePhenotype;
  testSpeed: StretchTestSpeed;
  onChangePhenotype: (p: TonePhenotype) => void;
  onChangeTestSpeed: (s: StretchTestSpeed) => void;
  languageMode: LanguageMode;
}

const PHENOTYPE_DATA: Record<
  TonePhenotype,
  {
    nameZh: string;
    nameEn: string;
    badge: string;
    fastCatchDeg: number;
    slowEndDeg: number;
    masScore: string;
    promLabel: string;
    problemZh: string;
    planZh: string;
  }
> = {
  pure_spasticity: {
    nameZh: '① 純神經性高張（無軟組織攣縮）',
    nameEn: '① Pure Neural Spasticity (No Contracture)',
    badge: 'PRIMARY ONLY',
    fastCatchDeg: -10,
    slowEndDeg: 10,
    masScore: 'MAS 2（1 秒標準牽拉多數 ROM 阻抗明顯、仍可推動；快拉卡頓角 -10°）',
    promLabel: 'PROM DF +10°（慢拉可達正常！）',
    problemZh:
      'Problem：① 功能受限：擺盪期垂足／行走易絆倒 due to 踝動態控制不足；② 損傷分析：踝動態背屈控制不足 due to 速度相依神經高張（MAS 2, DTR 3+）與背屈肌力不足，尚無次發軟組織短縮（慢拉 PROM +10°）。',
    planZh:
      'Plan：以承重抑制張力、誘發主動背屈與步態訓練為主（不須以強迫大角度牽拉為主軸）。',
  },
  pure_contracture: {
    nameZh: '② 純次發性攣縮（無明顯神經高張）',
    nameEn: '② Pure Secondary Contracture',
    badge: 'SECONDARY ONLY',
    fastCatchDeg: -10,
    slowEndDeg: -10,
    masScore: 'MAS 0（無速度相依卡頓）',
    promLabel: 'PROM DF -10°（快慢都在 -10° 硬卡死！）',
    problemZh:
      'Problem：① 功能受限：站立足跟無法平貼地面 due to 右踝背屈角度受限（ROM limitation）；② 損傷關聯：右踝背屈角度受限（body function） related to 次發性腓腸肌／跟腱短縮緊繃（PROM DF -10°, body structure），非速度相依神經高張所致。',
    planZh:
      'Plan：擺位／副木或系列石膏（Serial casting）搭配主動承重與任務導向伸展（依 Harvey 2017 Cochrane 實證，單純短時被動拉筋對長期 ROM 改善有限，須整合功能承重或跨專業處置）！',
  },
  mixed: {
    nameZh: '③ 混合型：神經高張 ＋ 次發攣縮',
    nameEn: '③ Mixed: Neural Spasticity + Secondary Contracture',
    badge: 'DUAL MECHANISM',
    fastCatchDeg: -15,
    slowEndDeg: -5,
    masScore: 'MAS 2（1 秒標準牽拉明顯阻抗仍可推動；快拉先於 -15° 出現動態卡頓）',
    promLabel: 'PROM DF -5°（慢拉到底仍差 5° 才到 0°！）',
    problemZh:
      'Problem：① 功能受限：站起與步態承重不對稱且右腳跟懸空 due to 動態姿勢控制不足（multisystem）與右踝背屈角度受限；② 姿勢控制分析：動態姿勢控制不足 due to 右下肢無力與原發性腓腸肌神經高張（MAS 2, DTR 3+）；③ 損傷關聯：右踝背屈角度受限（ROM limitation） related to 次發性腓腸肌短縮緊繃（PROM DF -5°）。',
    planZh:
      'Plan（雙軌並進）：慢速持續擺位／副木或必要時搭配系列石膏／BoNT-A 處理次發緊繃（PROM -5°→0°），並以承重起坐與主動步態訓練控制神經高張！',
  },
};

export const MasVsPromCanvas: React.FC<MasVsPromCanvasProps> = ({
  phenotype,
  testSpeed,
  onChangePhenotype,
  onChangeTestSpeed,
  languageMode,
}) => {
  const data = PHENOTYPE_DATA[phenotype];
  const currentDeg = testSpeed === 'fast_mas' ? data.fastCatchDeg : data.slowEndDeg;
  const isTargetCombo = phenotype === 'mixed' && testSpeed === 'slow_prom';

  // Angle mapping for SVG foot: 0° is horizontal right (pointing right, shin vertical). +DF tilts up (CCW in right-facing view -> negative SVG angle)
  // Wait: shin vertical from (120, 48) down to ankle (120, 138). Foot points right toward (205, 138).
  // Positive dorsiflexion lifts toes UP -> rotated -deg around ankle (120, 138). Negative DF (plantarflexion) drops toes DOWN -> rotated +abs(deg).
  const svgRotDeg = -currentDeg;

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            BEDSIDE DIFFERENTIATION · FAST STRETCH (MAS) vs. SLOW STRETCH (PROM)
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en' ? data.nameEn : data.nameZh}
          </h3>
        </div>
        <span className="rounded-full bg-[#1a2332] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
          {data.badge}
        </span>
      </div>

      {/* Top Controls */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {(Object.keys(PHENOTYPE_DATA) as TonePhenotype[]).map((pid) => {
          const item = PHENOTYPE_DATA[pid];
          const active = phenotype === pid;
          return (
            <button
              key={pid}
              type="button"
              onClick={() => onChangePhenotype(pid)}
              className={`rounded-xl border p-2.5 text-left text-[11px] transition ${
                active
                  ? 'border-[#0d9488] bg-[#0d9488] text-white shadow-sm'
                  : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
              }`}
            >
              <div className="font-bold">
                {languageMode === 'en' ? item.nameEn : item.nameZh}
              </div>
              <div
                className={`mt-0.5 font-mono text-[9px] ${
                  active ? 'text-teal-100' : 'text-[#7b8696]'
                }`}
              >
                {item.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Goniometer SVG + Fast vs Slow Speed Buttons */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-col items-center justify-between rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 md:col-span-5">
          <div className="grid w-full grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeTestSpeed('fast_mas')}
              className={`rounded-lg border px-2 py-1.5 text-xs font-bold transition ${
                testSpeed === 'fast_mas'
                  ? 'border-[#dc2626] bg-[#dc2626] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155] hover:bg-[#efeae0]'
              }`}
            >
              ⚡ 1 秒標準／快拉 (MAS · R1)
            </button>
            <button
              type="button"
              onClick={() => onChangeTestSpeed('slow_prom')}
              className={`rounded-lg border px-2 py-1.5 text-xs font-bold transition ${
                testSpeed === 'slow_prom'
                  ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155] hover:bg-[#efeae0]'
              }`}
            >
              🐢 慢速持續 (測 PROM)
            </button>
          </div>

          <svg viewBox="0 0 260 185" className="my-1 w-full max-w-[250px]" aria-label="Ankle Goniometer">
            <rect x="6" y="6" width="248" height="173" rx="10" fill="#f7f4ec" stroke="#e6dfce" />
            {/* Target 0 deg and +10 deg reference */}
            <line x1="100" y1="120" x2="215" y2="120" stroke="#94a3b8" strokeDasharray="4 3" />
            <text x="218" y="123" fontSize="8.5" fontWeight="bold" fill="#64748b">
              0°
            </text>
            <line x1="100" y1="120" x2="205" y2="101" stroke="#0d9488" strokeDasharray="3 3" strokeOpacity="0.55" />
            <text x="208" y="101" fontSize="8" fontWeight="bold" fill="#0f766e">
              +10° 正常
            </text>

            {/* Lower Leg (Tibia) */}
            <line x1="100" y1="36" x2="100" y2="120" stroke="#1a2332" strokeWidth="10" strokeLinecap="round" />

            {/* Rotated Foot */}
            <g transform={`rotate(${svgRotDeg} 100 120)`}>
              <line
                x1="100"
                y1="120"
                x2="188"
                y2="120"
                stroke={currentDeg < 0 ? '#dc2626' : '#0d9488'}
                strokeWidth="9"
                strokeLinecap="round"
              />
              <circle cx="188" cy="120" r="5" fill={currentDeg < 0 ? '#dc2626' : '#0d9488'} />
            </g>

            <circle cx="100" cy="120" r="6" fill="#d97706" />

            <text x="130" y="24" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1a2332">
              {testSpeed === 'fast_mas' ? '⚡ 快拉動態卡頓角 (R1 概念)：' : '🐢 慢拉極限角 (PROM / R2)：'}
              {currentDeg > 0 ? `+${currentDeg}°` : `${currentDeg}°`}
            </text>
          </svg>

          {isTargetCombo && (
            <div className="flex items-center gap-1 rounded-md bg-[#0d9488]/15 px-2 py-0.5 text-[10px] font-bold text-[#0f766e]">
              <CheckCircle2 className="h-3 w-3" /> 已調出第 1 題混合型慢拉角度，可前往 QUIZ 驗證！
            </div>
          )}
        </div>

        {/* Comparison Readout + Problem/Plan */}
        <div className="flex flex-col justify-between gap-2 md:col-span-7">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/8 p-2.5">
              <div className="font-mono text-[10px] font-bold text-[#b91c1c]">
                ⚡ 快拉 MAS 結果
              </div>
              <div className="mt-1 font-bold text-[#7f1d1d]">{data.masScore}</div>
            </div>
            <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-2.5">
              <div className="font-mono text-[10px] font-bold text-[#3730a3]">
                🐢 慢拉 PROM 結果
              </div>
              <div className="mt-1 font-bold text-[#312e81]">{data.promLabel}</div>
            </div>
          </div>

          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs leading-relaxed text-[#1a2332]">
            <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0d9488]">
              <Ruler className="h-3.5 w-3.5" />
              <span>CAUSAL PROBLEM STATEMENT</span>
            </div>
            <p className="font-semibold">{data.problemZh}</p>
          </div>

          <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-3 text-xs leading-relaxed text-[#134e4a]">
            <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
              <ArrowRight className="h-3.5 w-3.5" />
              <span>ALIGNED PT PLAN（精準對應處方）</span>
            </div>
            <p className="font-semibold">{data.planZh}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
