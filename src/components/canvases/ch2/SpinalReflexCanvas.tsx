import React from 'react';
import { Activity, AlertTriangle, CheckCircle2, Zap } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type SpinalPathwayMode = 'ia_stretch' | 'ib_gto' | 'alpha_gamma' | 'umn_loss';
export type StretchSpeedMode = 'slow' | 'fast';

interface SpinalReflexCanvasProps {
  pathwayMode: SpinalPathwayMode;
  stretchSpeed: StretchSpeedMode;
  onChangePathway: (m: SpinalPathwayMode) => void;
  onChangeSpeed: (s: StretchSpeedMode) => void;
  languageMode: LanguageMode;
}

const PATHWAY_INFO: Record<
  SpinalPathwayMode,
  {
    titleZh: string;
    titleEn: string;
    badge: string;
    receptorZh: string;
    interneuronZh: string;
    soapLinkZh: string;
  }
> = {
  ia_stretch: {
    titleZh: '① Ia 肌梭牽張反射 ＋ 交互抑制（正常）',
    titleEn: '① Ia Muscle Spindle Stretch Reflex + Reciprocal Inhibition',
    badge: 'Ia MONOSYNAPTIC',
    receptorZh: '肌梭 Ia 感測「肌肉長度與伸展速度」→ 直接興奮同源 α 運動神經元，同時經抑制性中間神經元關閉拮抗肌！',
    interneuronZh: '交互抑制（Reciprocal Inhibition）正常運作：主動收縮脛前肌時，小腿後側腓腸肌自動放鬆。',
    soapLinkZh: '正常 DTR 2+；主動背屈時不被小腿張力拉扯阻擋。',
  },
  ib_gto: {
    titleZh: '② Ib 高基氏腱器 GTO 自體抑制（主動張力調節）',
    titleEn: '② Ib Golgi Tendon Organ (GTO) Autogenic Inhibition',
    badge: 'Ib AUTOGENIC',
    receptorZh: '肌腱上的 GTO Ib 主要對「主動肌肉收縮產生的張力」高度敏感（對一般被動牽拉較不敏感）→ 經抑制性中間神經元平順調節肌力輸出並防止過載。',
    interneuronZh: '在 UMN 痙攣患者中，短潛伏期 Ib 自體抑制反而是減弱的（Delwaide & Oliver, 1988）；至於痙攣突然放鬆的「摺疊刀現象（Clasp-knife release）」，現代研究（Rymer et al., 1979）已證實主要由大伸展長度下的深層 Group II、III、IV 感覺傳入（FRAs）引發多突觸抑制所致。',
    soapLinkZh: '計畫應用：持續慢速被動牽拉後的阻力微退，主要來自軟組織「黏彈性應力鬆弛」與肌梭適應（而非單靠 Ib 關閉反射）；主動控制與承重調節才能真正善用 Ib 張力回饋。',
  },
  alpha_gamma: {
    titleZh: '③ α–γ 共活化（維持縮短時肌梭靈敏度）',
    titleEn: '③ Alpha–Gamma Co-activation',
    badge: 'α–γ LOOP',
    receptorZh: '當 α 神經元讓梭外肌纖維收縮變短時，γ 運動神經元同步拉緊肌梭兩端（梭內肌纖維），避免肌梭鬆弛失去感測能力！',
    interneuronZh: '現代人類微神經電圖研究（Burke、Wilson、Nielsen、Trompetto）已推翻「中樞 γ 亢進導致人類痙攣」的舊說——中風與 SCI 痙攣主因是脊髓 Ia 突觸前抑制下降、交互抑制失衡與 α 運動神經元本身過度興奮（如持續內向電流 PICs）！',
    soapLinkZh: '臨床觀念修正：理解 α–γ 共活化有助於掌握主動動作時肌梭如何維持靈敏度，但病歷與機轉推論不應再將人類痙攣歸因於「γ 亢進」。',
  },
  umn_loss: {
    titleZh: '④ 上運動神經元（UMN）下行抑制喪失',
    titleEn: '④ Loss of Descending UMN Inhibition (Hyperreflexia)',
    badge: 'UMN DISINHIBITED',
    receptorZh: '皮質網狀徑／下行抑制路徑受損 → 脊髓中間神經元對 Ia 過度放行，且「交互抑制失衡」導致拮抗肌跟著共收縮！',
    interneuronZh: '表現為速度相依牽張反射亢進：快拉瞬間出現痙攣卡頓（MAS↑）與 DTR 3+ / 4+ 陣攣。',
    soapLinkZh: '病歷連結：寫出「主動背屈無力且受拮抗肌腓腸肌 MAS 2／DTR 3+ 交互抑制失衡限制」，而不只寫腳踝沒力！',
  },
};

export const SpinalReflexCanvas: React.FC<SpinalReflexCanvasProps> = ({
  pathwayMode,
  stretchSpeed,
  onChangePathway,
  onChangeSpeed,
  languageMode,
}) => {
  const info = PATHWAY_INFO[pathwayMode];
  const isHyper = pathwayMode === 'umn_loss' && stretchSpeed === 'fast';
  const expectedDtr =
    pathwayMode === 'umn_loss'
      ? '3+ ~ 4+（敲擊肌腱屬瞬間快拉）'
      : '2+（正常生理反射）';
  const passiveResistance =
    pathwayMode === 'umn_loss'
      ? stretchSpeed === 'fast'
        ? '速度相依明顯卡頓（MAS↑）'
        : '慢拉阻力較緩和'
      : '平滑無異常卡頓';
  const iaIntensity =
    pathwayMode === 'umn_loss'
      ? stretchSpeed === 'fast'
        ? 96
        : 58
      : pathwayMode === 'ib_gto'
        ? 45
        : stretchSpeed === 'fast'
          ? 64
          : 28;

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            SPINAL REFLEX CIRCUITRY · Ia · Ib · α–γ · UMN INHIBITION
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en' ? info.titleEn : info.titleZh}
          </h3>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
            isHyper ? 'bg-[#dc2626] text-white' : 'bg-[#0d9488] text-white'
          }`}
        >
          {isHyper ? 'HYPERREFLEXIA + CO-CONTRACTION' : info.badge}
        </span>
      </div>

      {/* Controls: Pathway + Stretch Speed */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
        <div className="grid grid-cols-2 gap-1.5 md:col-span-8">
          {(Object.keys(PATHWAY_INFO) as SpinalPathwayMode[]).map((mode) => {
            const active = pathwayMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onChangePathway(mode)}
                className={`rounded-xl border px-2.5 py-2 text-left text-[11px] transition ${
                  active
                    ? mode === 'umn_loss'
                      ? 'border-[#dc2626] bg-[#dc2626] text-white shadow-sm'
                      : 'border-[#1a2332] bg-[#1a2332] text-white shadow-sm'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                }`}
              >
                <div className="font-bold">
                  {languageMode === 'en' ? PATHWAY_INFO[mode].titleEn : PATHWAY_INFO[mode].titleZh}
                </div>
                <div
                  className={`font-mono text-[9px] ${
                    active ? 'text-white/80' : 'text-[#7b8696]'
                  }`}
                >
                  {PATHWAY_INFO[mode].badge}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-2.5 md:col-span-4">
          <span className="font-mono text-[10px] font-bold text-[#4e5b6e]">
            牽拉測試速度（Stretch Velocity）
          </span>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeSpeed('slow')}
              className={`rounded-lg border px-2 py-1.5 text-xs font-bold transition ${
                stretchSpeed === 'slow'
                  ? 'border-[#0d9488] bg-[#0d9488] text-white'
                  : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#efeae0]'
              }`}
            >
              慢速 Slow
            </button>
            <button
              type="button"
              onClick={() => onChangeSpeed('fast')}
              className={`rounded-lg border px-2 py-1.5 text-xs font-bold transition ${
                stretchSpeed === 'fast'
                  ? 'border-[#d97706] bg-[#d97706] text-white'
                  : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#efeae0]'
              }`}
            >
              快速 Fast
            </button>
          </div>
          {isHyper && (
            <div className="mt-1.5 flex items-center gap-1 rounded bg-[#0d9488]/15 px-2 py-0.5 text-[10px] font-bold text-[#0f766e]">
              <CheckCircle2 className="h-3 w-3 shrink-0" /> 已調出第 1 題目標狀態！
            </div>
          )}
        </div>
      </div>

      {/* SVG Spinal Cross-Section + Circuitry */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-6">
          <svg viewBox="0 0 360 225" className="w-full" aria-label="Spinal Reflex Circuit Diagram">
            <rect x="6" y="6" width="348" height="213" rx="12" fill="#f7f4ec" stroke="#e6dfce" />

            {/* Descending UMN tract box */}
            <rect
              x="110"
              y="14"
              width="140"
              height="28"
              rx="6"
              fill={pathwayMode === 'umn_loss' ? '#dc2626' : '#1a2332'}
            />
            <text x="180" y="32" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#ffffff">
              {pathwayMode === 'umn_loss'
                ? '✗ UMN 下行抑制中斷 (Lesion)'
                : '✓ UMN 下行抑制整合 (Intact)'}
            </text>

            {/* Spinal cord cross section oval + butterfly */}
            <ellipse cx="180" cy="108" rx="68" ry="44" fill="#fdfbf7" stroke="#1a2332" strokeWidth="2" />
            <path
              d="M150,86 Q165,98 180,98 Q195,98 210,86 Q204,108 210,130 Q195,118 180,118 Q165,118 150,130 Q156,108 150,86 Z"
              fill="#e6dfce"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <text x="180" y="61" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#7b8696">
              SPINAL CORD 脊髓節段
            </text>

            {/* Descending inhibitory line */}
            <line
              x1="180"
              y1="42"
              x2="180"
              y2="94"
              stroke={pathwayMode === 'umn_loss' ? '#dc2626' : '#0d9488'}
              strokeWidth="2.5"
              strokeDasharray={pathwayMode === 'umn_loss' ? '4 4' : undefined}
            />

            {/* Dorsal sensory input (Ia / Ib) */}
            <path
              d="M72,118 C92,82 122,74 156,94"
              fill="none"
              stroke={pathwayMode === 'ib_gto' ? '#4f46e5' : '#0d9488'}
              strokeWidth={isHyper ? '4' : '2.5'}
            />
            <circle cx="156" cy="94" r="3.5" fill={pathwayMode === 'ib_gto' ? '#4f46e5' : '#0d9488'} />

            {/* Ventral alpha motor output */}
            <path
              d="M156,120 C126,136 96,138 72,144"
              fill="none"
              stroke={isHyper ? '#dc2626' : '#d97706'}
              strokeWidth={isHyper ? '4' : '2.5'}
            />
            <polygon points="72,144 81,139 80,148" fill={isHyper ? '#dc2626' : '#d97706'} />

            {/* Gamma loop if alpha_gamma */}
            {pathwayMode === 'alpha_gamma' && (
              <path
                d="M164,124 C135,148 98,154 72,158"
                fill="none"
                stroke="#4f46e5"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
            )}

            {/* Left muscle box (Agonist: Gastroc) */}
            <rect x="16" y="106" width="58" height="60" rx="8" fill="#fdfbf7" stroke="#0d9488" strokeWidth="1.8" />
            <text x="45" y="122" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1a2332">
              肌梭 Ia
            </text>
            <text x="45" y="135" textAnchor="middle" fontSize="8" fill="#4e5b6e">
              GTO Ib
            </text>
            <text x="45" y="154" textAnchor="middle" fontSize="8" fontWeight="bold" fill={isHyper ? '#dc2626' : '#0f766e'}>
              {isHyper ? '強烈反射!' : 'Agonist'}
            </text>

            {/* Right reciprocal inhibition + antagonist muscle */}
            <line
              x1="158"
              y1="96"
              x2="206"
              y2="112"
              stroke={pathwayMode === 'umn_loss' ? '#dc2626' : '#4f46e5'}
              strokeWidth="2"
              strokeDasharray={pathwayMode === 'umn_loss' ? '3 3' : undefined}
            />
            <circle
              cx="188"
              cy="106"
              r="5"
              fill={pathwayMode === 'umn_loss' ? '#dc2626' : '#4f46e5'}
            />
            <text x="188" y="109" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#ffffff">
              {pathwayMode === 'umn_loss' ? '!' : '−'}
            </text>

            <path
              d="M206,116 C236,128 264,132 286,136"
              fill="none"
              stroke={pathwayMode === 'umn_loss' ? '#dc2626' : '#64748b'}
              strokeWidth="2.5"
            />
            <rect
              x="286"
              y="106"
              width="58"
              height="60"
              rx="8"
              fill={pathwayMode === 'umn_loss' ? '#fef2f2' : '#fdfbf7'}
              stroke={pathwayMode === 'umn_loss' ? '#dc2626' : '#94a3b8'}
              strokeWidth="1.8"
            />
            <text x="315" y="124" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1a2332">
              拮抗肌
            </text>
            <text x="315" y="139" textAnchor="middle" fontSize="7.5" fill={pathwayMode === 'umn_loss' ? '#dc2626' : '#4e5b6e'}>
              {pathwayMode === 'umn_loss' ? '交互抑制失衡' : '交互放鬆 (−)'}
            </text>
            <text x="315" y="153" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill={pathwayMode === 'umn_loss' ? '#dc2626' : '#0f766e'}>
              {pathwayMode === 'umn_loss' ? '共收縮僵硬' : '正常抑制'}
            </text>

            {/* Bottom bar */}
            <rect x="16" y="176" width="328" height="36" rx="8" fill="#ede7d9" />
            <text x="26" y="191" fontSize="8.5" fontWeight="bold" fill="#1a2332">
              預期 DTR：{expectedDtr}
            </text>
            <text x="26" y="205" fontSize="8" fontWeight="bold" fill="#4e5b6e">
              被動牽拉：{passiveResistance}
            </text>
            <text x="334" y="198" textAnchor="end" fontSize="8.5" fontWeight="bold" fill={isHyper ? '#dc2626' : '#0f766e'}>
              Ia 強度：{iaIntensity}%
            </text>
          </svg>
        </div>

        {/* Mechanism + Clinical Charting Link */}
        <div className="flex flex-col justify-between gap-2.5 md:col-span-6">
          <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-3 text-xs leading-relaxed text-[#134e4a]">
            <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
              <Zap className="h-3.5 w-3.5" />
              <span>感覺受器與迴路機轉</span>
            </div>
            <p className="font-semibold">{info.receptorZh}</p>
          </div>

          <div
            className={`rounded-xl border p-3 text-xs leading-relaxed ${
              pathwayMode === 'umn_loss'
                ? 'border-[#dc2626]/40 bg-[#dc2626]/8 text-[#7f1d1d]'
                : 'border-[#4f46e5]/40 bg-[#eef2ff] text-[#312e81]'
            }`}
          >
            <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold">
              {pathwayMode === 'umn_loss' ? (
                <AlertTriangle className="h-3.5 w-3.5" />
              ) : (
                <Activity className="h-3.5 w-3.5" />
              )}
              <span>臨床運動表現關鍵</span>
            </div>
            <p>{info.interneuronZh}</p>
          </div>

          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs leading-relaxed text-[#334155]">
            <div className="font-mono text-[10px] font-bold text-[#d97706]">
              客觀評估 (O) → 問題分析 (A) 病歷轉譯提示
            </div>
            <p className="mt-1 font-semibold">{info.soapLinkZh}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
