import React from 'react';
import { ArrowUpRight, CheckCircle2, Settings2, BedDouble } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type StsStrategyMode = 'momentum' | 'zero_momentum' | 'stroke_fail' | 'bed_mobility';

interface StsMobilityCanvasProps {
  strategyMode: StsStrategyMode;
  seatRaised: boolean;
  feetTucked: boolean;
  onChangeMode: (m: StsStrategyMode) => void;
  onToggleSeatRaised: () => void;
  onToggleFeetTucked: () => void;
  languageMode: LanguageMode;
}

const MODE_INFO: Record<
  StsStrategyMode,
  {
    nameZh: string;
    nameEn: string;
    badge: string;
    leanDeg: number;
    mechanicsZh: string;
    matConstructsZh: string;
  }
> = {
  momentum: {
    nameZh: '① 正常：動量轉換策略 (Momentum-Transfer)',
    nameEn: '① Normal: Momentum-Transfer Strategy',
    badge: 'STANDARD 38°',
    leanDeg: 38,
    mechanicsZh:
      '準備期雙腳略微後收對齊，起始期軀幹前傾產生水平動量（約 38°），在離座瞬間（Seat-off）平滑轉換為垂直伸直動量，極省力流暢！',
    matConstructsZh:
      '準備期排列正中｜起始期前傾幅度足（38°）｜執行期膝髖對稱平順伸直｜終止期穩定直立。',
  },
  zero_momentum: {
    nameZh: '② 穩健代償：零動量穩定策略 (Zero-Momentum)',
    nameEn: '② Elderly/Fearful: Zero-Momentum Stabilization',
    badge: 'SLOW STABLE',
    leanDeg: 46,
    mechanicsZh:
      '高齡或懼跌者為求極度安全，先深傾軀幹把 CoM 完全帶進雙足 BoS 上方停穩後才慢速伸直（犧牲動量速度換取穩定度）。',
    matConstructsZh:
      '速度較慢（Speed↓）｜起始期前傾幅度更大（Amplitude↑）以確保每刻都落在穩定極限內。',
  },
  stroke_fail: {
    nameZh: '③ 中風偏差：離座失敗與往後坐回（Seat-off Failure）',
    nameEn: '③ Stroke Impairment: Failed Seat-off (24° Lean + Stiff Ankle)',
    badge: 'SEAT-OFF FAIL',
    leanDeg: 24,
    mechanicsZh:
      '起始期軀幹前傾不足（僅 ~24° 合併向健側偏斜）且患側踝背屈緊繃使脛骨前移受阻 → CoM 停在臀後、離座失敗後坐！',
    matConstructsZh:
      '幅度不足（Trunk Lean 24° vs 38°）｜垂直度／排列向健側側傾｜時序與時機延遲。',
  },
  bed_mobility: {
    nameZh: '④ 2026 擴充：翻身坐起（Supine-to-Sit）床邊移動',
    nameEn: '④ Universal MAT: Supine-to-Sit Bed Mobility',
    badge: 'BED MOBILITY',
    leanDeg: 32,
    mechanicsZh:
      '急性病房必評任務：從仰臥（準備期）經側躺屈膝放下小腿產生平衡槓桿，再利用手肘支撐推起轉為短坐姿（若缺乏節段旋轉易呈現往後失衡）。',
    matConstructsZh:
      '對應 Tyrell et al. (2026 JNPT) 通用分析表：觀察時序與時機（分節段旋轉）、排列、垂直度與穩定度。',
  },
};

export const StsMobilityCanvas: React.FC<StsMobilityCanvasProps> = ({
  strategyMode,
  seatRaised,
  feetTucked,
  onChangeMode,
  onToggleSeatRaised,
  onToggleFeetTucked,
  languageMode,
}) => {
  const info = MODE_INFO[strategyMode];
  const regressionSuccess = strategyMode === 'stroke_fail' && seatRaised && feetTucked;
  const effectiveLean =
    strategyMode === 'stroke_fail'
      ? 24 + (seatRaised ? 5 : 0) + (feetTucked ? 6 : 0)
      : info.leanDeg;
  const comInsideBos =
    strategyMode === 'momentum' ||
    strategyMode === 'zero_momentum' ||
    regressionSuccess;

  // Compute SVG stick figure posture & whole-body CoM vs. Foot BoS geometry
  const isStroke = strategyMode === 'stroke_fail';
  const seatTopY = seatRaised ? 128 : 146;
  const footX = isStroke ? (feetTucked ? 148 : 182) : feetTucked ? 142 : 148;
  const kneeX = isStroke ? (feetTucked ? 152 : 162) : 154;
  const kneeY = seatTopY - 2;
  const hipX = 104;
  const hipY = seatTopY - 6;
  const trunkRad = (effectiveLean * Math.PI) / 180;
  const shoulderX = hipX + Math.sin(trunkRad) * 60;
  const shoulderY = hipY - Math.cos(trunkRad) * 60;
  const comX = Math.round(hipX + 4 + Math.sin(trunkRad) * 50 + (seatRaised ? 7 : 0));

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            MOBILITY I · SIT-TO-STAND BIOMECHANICS &amp; BED MOBILITY (ANPT 2026)
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en' ? info.nameEn : info.nameZh}
          </h3>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
            regressionSuccess
              ? 'bg-[#0d9488] text-white'
              : strategyMode === 'stroke_fail'
                ? 'bg-[#dc2626] text-white'
                : 'bg-[#1a2332] text-white'
          }`}
        >
          {regressionSuccess ? 'REGRESSION SUCCESS · SEAT-OFF OK' : info.badge}
        </span>
      </div>

      {/* 4 Strategy Buttons */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {(['momentum', 'zero_momentum', 'stroke_fail', 'bed_mobility'] as StsStrategyMode[]).map(
          (mid) => {
            const active = strategyMode === mid;
            return (
              <button
                key={mid}
                type="button"
                onClick={() => onChangeMode(mid)}
                className={`rounded-xl border px-2 py-2 text-left text-[11px] transition ${
                  active
                    ? mid === 'stroke_fail'
                      ? 'border-[#dc2626] bg-[#dc2626] text-white shadow-sm'
                      : 'border-[#1a2332] bg-[#1a2332] text-white shadow-sm'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                }`}
              >
                <div className="font-bold">
                  {mid === 'momentum'
                    ? '動量轉換(正常)'
                    : mid === 'zero_momentum'
                      ? '零動量(高齡)'
                      : mid === 'stroke_fail'
                        ? '中風離座失敗'
                        : '躺到坐(床邊)'}
                </div>
                <div
                  className={`truncate font-mono text-[9px] ${
                    active ? 'text-white/80' : 'text-[#7b8696]'
                  }`}
                >
                  {MODE_INFO[mid].badge}
                </div>
              </button>
            );
          }
        )}
      </div>

      {/* SVG Simulation + Task/Env Regression Toggles */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-6">
          {strategyMode === 'bed_mobility' ? (
            <div className="flex w-full flex-col gap-2 p-2 text-xs">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#0f766e]">
                <BedDouble className="h-4 w-4" />
                <span>SUPINE-TO-SIT 4-PHASE SEQUENCE（躺到坐標準流程）</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-2">
                  <div className="font-mono text-[9px] font-bold text-[#7b8696]">1. 準備期</div>
                  <div className="font-bold text-[#1a2332]">仰臥屈膝對齊</div>
                  <div className="text-[10px] text-[#4e5b6e]">觀察雙肘/手是否習慣握拳屈曲排列</div>
                </div>
                <div className="rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-2">
                  <div className="font-mono text-[9px] font-bold text-[#7b8696]">2. 起始期</div>
                  <div className="font-bold text-[#1a2332]">節段滾轉至側躺</div>
                  <div className="text-[10px] text-[#4e5b6e]">若缺乏軸向旋轉易成圓木式卡頓</div>
                </div>
                <div className="rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-2">
                  <div className="font-mono text-[9px] font-bold text-[#7b8696]">3. 執行期</div>
                  <div className="font-bold text-[#1a2332]">下腿離床槓桿＋肘推撐</div>
                  <div className="text-[10px] text-[#4e5b6e]">注意平順度與向兩側傾倒風險</div>
                </div>
                <div className="rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-2">
                  <div className="font-mono text-[9px] font-bold text-[#7b8696]">4. 終止期</div>
                  <div className="font-bold text-[#1a2332]">床緣短坐垂直穩定</div>
                  <div className="text-[10px] text-[#4e5b6e]">檢視往後傾倒（Verticality）與雙足踩地</div>
                </div>
              </div>
            </div>
          ) : (
            <svg viewBox="0 0 310 195" className="w-full max-w-[305px]" aria-label="STS Biomechanics Diagram">
              <rect x="6" y="6" width="298" height="183" rx="10" fill="#f7f4ec" stroke="#e6dfce" />

              {/* Floor */}
              <line x1="20" y1="172" x2="290" y2="172" stroke="#1a2332" strokeWidth="2" />

              {/* Chair */}
              <rect
                x="62"
                y={seatTopY}
                width="58"
                height={172 - seatTopY}
                rx="3"
                fill="#d6cfc0"
                stroke="#94a3b8"
              />
              <line x1="62" y1="90" x2="62" y2={seatTopY} stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />

              {/* Foot BoS Highlight Zone & Foot */}
              <rect
                x={footX - 12}
                y="167"
                width="48"
                height="6"
                rx="2"
                fill={comInsideBos ? '#0d9488' : '#dc2626'}
                fillOpacity="0.35"
              />
              <line x1={footX - 6} y1="170" x2={footX + 26} y2="170" stroke="#1a2332" strokeWidth="5" strokeLinecap="round" />
              <text x={footX + 12} y="183" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#0f766e">
                足部 BoS 目標區
              </text>

              {/* Stick Figure Legs + Trunk */}
              <line x1={footX} y1="170" x2={kneeX} y2={kneeY} stroke="#1a2332" strokeWidth="6" strokeLinecap="round" />
              <line x1={kneeX} y1={kneeY} x2={hipX} y2={hipY} stroke="#1a2332" strokeWidth="6" strokeLinecap="round" />
              <line
                x1={hipX}
                y1={hipY}
                x2={shoulderX}
                y2={shoulderY}
                stroke={comInsideBos ? '#0d9488' : '#dc2626'}
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle cx={shoulderX + 4} cy={shoulderY - 14} r="10" fill="#fdfbf7" stroke="#1a2332" strokeWidth="2.2" />

              {/* Vertical Plum Line at Hip + CoM Projection Line */}
              <line x1={hipX} y1={hipY - 75} x2={hipX} y2={hipY} stroke="#94a3b8" strokeDasharray="3 3" />
              <line
                x1={comX}
                y1={hipY - 30}
                x2={comX}
                y2="170"
                stroke={comInsideBos ? '#0d9488' : '#dc2626'}
                strokeWidth="1.8"
                strokeDasharray="4 2"
              />
              <circle cx={comX} cy={hipY - 30} r="5" fill={comInsideBos ? '#0d9488' : '#dc2626'} />

              <text x="160" y="23" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1a2332">
                前傾角 {effectiveLean}° · {comInsideBos ? '✓ 重心落入足部 BoS（成功離座）' : '✗ 重心落後（離座失敗）'}
              </text>
            </svg>
          )}
        </div>

        {/* Regression Switches & Mechanism Readout */}
        <div className="flex flex-col justify-between gap-2 md:col-span-6">
          {/* Task & Env Regression Switches */}
          <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-2.5 text-xs">
            <div className="mb-1.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#3730a3]">
              <Settings2 className="h-3.5 w-3.5" />
              <span>任務與環境退階調整（Task &amp; Env Regressions）</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onToggleSeatRaised}
                className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
                  seatRaised
                    ? 'border-[#0d9488] bg-[#0d9488] text-white'
                    : 'border-[#c7d2fe] bg-[#fdfbf7] text-[#312e81]'
                }`}
              >
                {seatRaised ? '✓ 椅面已調高 (環境退階)' : '調高椅面 (環境退階)'}
              </button>
              <button
                type="button"
                onClick={onToggleFeetTucked}
                className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
                  feetTucked
                    ? 'border-[#0d9488] bg-[#0d9488] text-white'
                    : 'border-[#c7d2fe] bg-[#fdfbf7] text-[#312e81]'
                }`}
              >
                {feetTucked ? '✓ 雙腳後收 (縮短力矩)' : '雙腳往後收 (調整排列)'}
              </button>
            </div>
            {regressionSuccess && (
              <div className="mt-1.5 flex items-center gap-1 rounded bg-[#0d9488]/15 px-2 py-1 text-[10px] font-bold text-[#0f766e]">
                <CheckCircle2 className="h-3 w-3 shrink-0" />
                <span>已用「環境調高椅面＋足位後收」成功幫助離座！可前往 QUIZ 驗證！</span>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 text-xs leading-relaxed text-[#334155]">
            <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
              <ArrowUpRight className="h-3.5 w-3.5" />
              <span>MOTOR CONTROL 生物力學與神經機制</span>
            </div>
            <p className="font-semibold">{info.mechanicsZh}</p>
          </div>

          <div className="rounded-xl border border-[#d97706]/40 bg-[#d97706]/8 p-2.5 text-[11px] leading-relaxed text-[#78350f]">
            <div className="font-mono text-[9.5px] font-bold text-[#b45309]">
              ANPT MAT (2026) 對照詞彙（同步 3D-MAT 系統）
            </div>
            <p className="mt-0.5 font-semibold">{info.matConstructsZh}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
