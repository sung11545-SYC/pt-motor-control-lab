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
    spasticityAngle: number;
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
    spasticityAngle: 20,
    masScore:
      'MTS V3：R1 = -10°（X = 2 卡頓後放鬆）；R2−R1 = 20°（臨床 1 秒 MAS ≈ 2）',
    promLabel:
      'MTS V1 / PROM：R2 = DF +10°（膝伸直 0°，已達步態最低需求；正常 0–20°）',
    problemZh:
      'Problem：① 功能受限：擺盪期垂足／行走易絆倒 due to 踝動態控制不足；② 損傷分析：踝動態背屈控制不足 due to 速度相依神經高張（MTS R1 -10° / R2 +10°, R2−R1 = 20°; DTR 3+）與背屈肌力不足，尚無次發軟組織短縮（慢拉 R2 PROM +10°）。',
    planZh:
      'Plan：以分級承重控制、誘發主動背屈與任務導向步態訓練為主（注意軸向承重本身可能誘發蹠屈反射，須監測腳跟貼地品質）；不須以強迫大角度被動牽拉為主軸。',
  },
  pure_contracture: {
    nameZh: '② 純次發性攣縮（無明顯神經高張）',
    nameEn: '② Pure Secondary Contracture',
    badge: 'SECONDARY ONLY',
    fastCatchDeg: -10,
    slowEndDeg: -10,
    spasticityAngle: 0,
    masScore:
      'MTS V3：X = 0（無速度相依卡頓／陣攣），R1 = -10°；R2−R1 = 0° ⚠️ 單用 MAS 易因結構僵硬偽陽性高估（Patrick & Ada, 2006）',
    promLabel:
      'MTS V1 / PROM：R2 = DF -10°（膝伸直 0°，快慢皆止於同一堅實終末感覺）',
    problemZh:
      'Problem：① 功能受限：站立足跟無法平貼地面 due to 右踝背屈角度受限（ROM limitation）；② 損傷關聯：右踝背屈角度受限（body function） related to 次發性腓腸肌／跟腱短縮緊繃（膝伸直 0° 下 R1 = R2 = -10°, R2−R1 = 0°, body structure），非速度相依神經高張所致。',
    planZh:
      'Plan：依 Harvey (2017) Cochrane 綜論，常規短時被動拉筋與副木對神經攣縮之長期 ROM 改善非常有限（僅 1–2°）；應以主動功能與承重任務為主，必要時評估 AFO 生物力學支持或短期系列石膏等跨專業處置（被動擺位／副木僅作輔助保護）。',
  },
  mixed: {
    nameZh: '③ 混合型：神經高張 ＋ 次發攣縮',
    nameEn: '③ Mixed: Neural Spasticity + Secondary Contracture',
    badge: 'DUAL MECHANISM',
    fastCatchDeg: -15,
    slowEndDeg: -5,
    spasticityAngle: 10,
    masScore:
      'MTS V3：R1 = -15°（X = 2 早期動態卡頓）；R2−R1 = 10°（臨床 1 秒 MAS ≈ 2）',
    promLabel:
      'MTS V1 / PROM：R2 = DF -5°（膝伸直 0°，慢拉到底仍差 5° 才到 0°！）',
    problemZh:
      'Problem：① 功能受限：站起與步態承重不對稱且右腳跟懸空 due to 動態姿勢控制不足（multisystem）與右踝背屈角度受限；② 姿勢控制分析：動態姿勢控制不足 due to 右下肢無力與原發性腓腸肌神經高張（MTS R1 -15° / R2 -5°, R2−R1 = 10°; DTR 3+）；③ 損傷關聯：右踝背屈角度受限（ROM limitation） related to 次發性腓腸肌短縮緊繃（膝伸直 0° PROM DF -5°）。',
    planZh:
      'Plan（雙軌並進）：以主動承重起坐、背屈誘發與任務導向步態訓練控制動態高張；針對次發結構緊繃（PROM -5°），常規拉筋／副木僅作擺位輔助，若明顯阻礙功能則評估 AFO 支持、BoNT-A 或短期系列石膏等跨專業處置。',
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
            BEDSIDE DIFFERENTIATION · MODIFIED TARDIEU (V3 R1 vs. V1 R2) · MAS CAVEAT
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
              className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold leading-snug transition ${
                testSpeed === 'fast_mas'
                  ? 'border-[#dc2626] bg-[#dc2626] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155] hover:bg-[#efeae0]'
              }`}
            >
              ⚡ V3 極快拉 (測 R1 · X)
            </button>
            <button
              type="button"
              onClick={() => onChangeTestSpeed('slow_prom')}
              className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold leading-snug transition ${
                testSpeed === 'slow_prom'
                  ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155] hover:bg-[#efeae0]'
              }`}
            >
              🐢 V1 極慢拉 (測 R2 / PROM)
            </button>
          </div>

          <svg viewBox="0 0 280 205" className="my-1 w-full max-w-[275px]" aria-label="Ankle Goniometer">
            <rect x="6" y="6" width="268" height="193" rx="10" fill="#f7f4ec" stroke="#e6dfce" />

            {/* Top dynamic angle title */}
            <text x="140" y="25" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1a2332">
              {testSpeed === 'fast_mas' ? '⚡ V3 快拉動態卡頓角 (R1)：' : '🐢 V1 慢拉極限角 (R2 / PROM)：'}
              {currentDeg > 0 ? `+${currentDeg}°` : `${currentDeg}°`}
            </text>

            {/* Target 0° neutral and +10° gait demand reference */}
            <line x1="94" y1="118" x2="210" y2="118" stroke="#94a3b8" strokeDasharray="4 3" />
            <text x="215" y="121" fontSize="7.6" fontWeight="bold" fill="#64748b">
              0° 中立
            </text>
            <line x1="94" y1="118" x2="206" y2="98" stroke="#0d9488" strokeDasharray="3 3" strokeOpacity="0.6" />
            <text x="211" y="99" fontSize="7.3" fontWeight="bold" fill="#0f766e">
              +10° 步態需求
            </text>

            {/* Ghost paired angle line when R2 - R1 > 0 to visualize spasticity angle gap */}
            {data.spasticityAngle > 0 && (
              <g
                transform={`rotate(${-(testSpeed === 'fast_mas' ? data.slowEndDeg : data.fastCatchDeg)} 94 118)`}
                opacity="0.38"
              >
                <line
                  x1="94"
                  y1="118"
                  x2="180"
                  y2="118"
                  stroke={testSpeed === 'fast_mas' ? '#4f46e5' : '#dc2626'}
                  strokeWidth="4"
                  strokeDasharray="4 3"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Lower Leg (Tibia) */}
            <line x1="94" y1="42" x2="94" y2="118" stroke="#1a2332" strokeWidth="10" strokeLinecap="round" />

            {/* Active Rotated Foot */}
            <g transform={`rotate(${svgRotDeg} 94 118)`}>
              <line
                x1="94"
                y1="118"
                x2="180"
                y2="118"
                stroke={currentDeg < 0 ? '#dc2626' : '#0d9488'}
                strokeWidth="9"
                strokeLinecap="round"
              />
              <circle cx="180" cy="118" r="5" fill={currentDeg < 0 ? '#dc2626' : '#0d9488'} />
            </g>

            {/* Ankle joint pivot */}
            <circle cx="94" cy="118" r="6" fill="#d97706" />

            {/* Bottom reference & spasticity angle bar */}
            <rect x="14" y="168" width="252" height="23" rx="6" fill="#ede7d9" />
            <text x="22" y="182.5" fontSize="7.3" fontWeight="bold" fill="#4e5b6e">
              膝伸直 0° 測試 · 正常 PROM 0–20°
            </text>
            <text
              x="258"
              y="182.5"
              textAnchor="end"
              fontSize="7.8"
              fontWeight="bold"
              fill={data.spasticityAngle > 0 ? '#b91c1c' : '#3730a3'}
            >
              痙攣角 R2−R1 = {data.spasticityAngle}°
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
          <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            <div className="rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/8 p-2.5">
              <div className="font-mono text-[10px] font-bold text-[#b91c1c]">
                ⚡ V3 極快拉 (MTS R1·X) ＆ MAS 對照
              </div>
              <div className="mt-1 font-bold leading-relaxed text-[#7f1d1d]">{data.masScore}</div>
            </div>
            <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-2.5">
              <div className="font-mono text-[10px] font-bold text-[#3730a3]">
                🐢 V1 極慢拉 (MTS R2 / PROM)
              </div>
              <div className="mt-1 font-bold leading-relaxed text-[#312e81]">{data.promLabel}</div>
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
