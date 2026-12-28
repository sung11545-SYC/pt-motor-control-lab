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
  const lbl = (zh: string, en: string, bi?: string) =>
    languageMode === 'en' ? en : languageMode === 'bilingual' ? (bi ?? `${zh} ${en}`) : zh;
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
        <div className="grid grid-cols-2 gap-1.5 md:col-span-9">
          {(Object.keys(PATHWAY_INFO) as SpinalPathwayMode[]).map((mode) => {
            const active = pathwayMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onChangePathway(mode)}
                className={`rounded-xl border px-2.5 py-2 text-left text-[11px] leading-snug transition ${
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

        <div className="flex flex-col justify-between rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-2.5 md:col-span-3">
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

      {/* SVG Spinal Cross-Section + Textbook Circuitry */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2 lg:col-span-7">
          <svg
            viewBox="0 0 540 365"
            className="w-full"
            aria-label="Spinal Reflex Circuit Diagram"
          >
            <defs>
              <marker
                id="arr-teal"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0d9488" />
              </marker>
              <marker
                id="arr-amber"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706" />
              </marker>
              <marker
                id="arr-red"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626" />
              </marker>
              <marker
                id="arr-indigo"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#4f46e5" />
              </marker>
              <marker
                id="arr-purple"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#7c3aed" />
              </marker>
              <marker
                id="arr-slate"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#94a3b8" />
              </marker>
            </defs>

            {/* Outer background frame */}
            <rect x="4" y="4" width="532" height="357" rx="12" fill="#f7f4ec" stroke="#e6dfce" />

            {/* Top-left dynamic mechanical/clinical cue pill */}
            <rect
              x="14"
              y="12"
              width="218"
              height="34"
              rx="7"
              fill={
                isHyper
                  ? '#fef2f2'
                  : pathwayMode === 'ib_gto'
                    ? '#eef2ff'
                    : pathwayMode === 'alpha_gamma'
                      ? '#f5f3ff'
                      : '#f0fdfa'
              }
              stroke={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#6366f1'
                    : pathwayMode === 'alpha_gamma'
                      ? '#7c3aed'
                      : '#0d9488'
              }
              strokeWidth="1.2"
            />
            <text
              x="123"
              y="26"
              textAnchor="middle"
              fontSize="8.2"
              fontWeight="bold"
              fill={
                isHyper
                  ? '#b91c1c'
                  : pathwayMode === 'ib_gto'
                    ? '#3730a3'
                    : pathwayMode === 'alpha_gamma'
                      ? '#5b21b6'
                      : '#0f766e'
              }
            >
              {pathwayMode === 'ia_stretch' &&
                (stretchSpeed === 'fast'
                  ? '牽拉條件：快速被動伸展 → 動態 Ia ↑'
                  : '牽拉條件：慢速被動伸展 → 平緩 Ia')}
              {pathwayMode === 'ib_gto' && '張力來源：主動肌收縮 → MTJ 串聯負荷 ↑'}
              {pathwayMode === 'alpha_gamma' && 'α–γ 共活化：縮短時同步拉緊肌梭兩端'}
              {pathwayMode === 'umn_loss' &&
                (stretchSpeed === 'fast'
                  ? '快速牽拉：失抑制 → 牽張反射爆發!'
                  : '慢速牽拉：阻力較低但基礎張力仍偏高')}
            </text>
            <text x="123" y="39" textAnchor="middle" fontSize="7.2" fill="#4e5b6e">
              {pathwayMode === 'ia_stretch' && '肌梭與梭外肌「並聯」偵測長度與速度'}
              {pathwayMode === 'ib_gto' && 'GTO 與肌纖維「串聯」保護並平順調節張力'}
              {pathwayMode === 'alpha_gamma' && '註：人類痙攣主因非 γ 亢進 (Burke/Trompetto)'}
              {pathwayMode === 'umn_loss' && '腦幹網狀脊髓徑失衡 → PICs↑ & Ia 放行'}
            </text>

            {/* Top Supraspinal Tracts (Mode-aware) */}
            {pathwayMode === 'alpha_gamma' ? (
              <g>
                <rect x="278" y="12" width="218" height="34" rx="7" fill="#5b21b6" />
                <text x="387" y="26" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">
                  皮質 / 腦幹下行「α–γ 共活化指令」
                </text>
                <text x="387" y="39" textAnchor="middle" fontSize="7.2" fill="#ddd6fe">
                  同步驅動 α₁ (梭外肌) 與 γ (梭內肌極端)
                </text>
              </g>
            ) : (
              <g>
                {/* Dorsal RST (Inhibitory) */}
                <rect
                  x="246"
                  y="12"
                  width="136"
                  height="34"
                  rx="6"
                  fill={pathwayMode === 'umn_loss' ? '#dc2626' : '#1a2332'}
                />
                <text x="314" y="26" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#ffffff">
                  {pathwayMode === 'umn_loss' ? '✗ 背側網狀脊髓徑' : '✓ 背側網狀脊髓徑'}
                </text>
                <text
                  x="314"
                  y="39"
                  textAnchor="middle"
                  fontSize="6.9"
                  fill={pathwayMode === 'umn_loss' ? '#fecaca' : '#99f6e4'}
                >
                  {pathwayMode === 'umn_loss'
                    ? lbl('抑制路徑中斷（失抑制）', 'Dorsal RST Lesioned', 'Dorsal RST 抑制中斷')
                    : lbl('下行抑制完整', 'Dorsal RST (Intact)', 'Dorsal RST (抑制整合)')}
                </text>

                {/* Medial RST / VST (Excitatory) */}
                <rect
                  x="390"
                  y="12"
                  width="136"
                  height="34"
                  rx="6"
                  fill={pathwayMode === 'umn_loss' ? '#c2410c' : '#334155'}
                />
                <text x="458" y="26" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#ffffff">
                  {pathwayMode === 'umn_loss' ? '↑ 內側網狀 / 前庭脊髓徑' : '內側網狀 / 前庭脊髓徑'}
                </text>
                <text
                  x="458"
                  y="39"
                  textAnchor="middle"
                  fontSize="6.9"
                  fill={pathwayMode === 'umn_loss' ? '#fed7aa' : '#cbd5e1'}
                >
                  {pathwayMode === 'umn_loss'
                    ? lbl('興奮性失去制衡亢進', 'Medial RST/VST Unopposed', 'Medial RST/VST 失衡亢進')
                    : lbl('興奮性平衡調控', 'Medial RST/VST (Balanced)', 'Medial RST/VST (平衡調控)')}
                </text>
              </g>
            )}

            {/* Spinal Cord Orientation Labels (placed clear of descending tracts in all modes) */}
            <text
              x={pathwayMode === 'alpha_gamma' ? 470 : 380}
              y="74"
              textAnchor="middle"
              fontSize="7.8"
              fontWeight="bold"
              fill="#64748b"
            >
              {lbl('背側', 'Dorsal', '背側 Dorsal')}
            </text>
            <text x="408" y="274" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#64748b">
              {lbl('腹側（脊髓橫切面）', 'Ventral (Spinal Cord)', '腹側 Ventral（脊髓橫切面）')}
            </text>

            {/* Nerve Root Anatomical Sheaths (subtle pale ribbons behind axons) */}
            {/* Dorsal Root sheath */}
            <path
              d="M206,115 C235,108 265,108 300,111 C324,113 340,114 358,118"
              fill="none"
              stroke="#e9e2d2"
              strokeWidth="15"
              strokeLinecap="round"
            />
            {/* Ventral Root sheath */}
            <path
              d="M342,216 C305,222 260,214 206,196"
              fill="none"
              stroke="#e9e2d2"
              strokeWidth="14"
              strokeLinecap="round"
            />

            {/* Spinal Cord White Matter Contour (with posterior median sulcus & anterior median fissure) */}
            <path
              d="M408,92 C400,82 346,84 324,116 C304,146 306,204 330,236 C350,260 390,262 403,254 L408,236 L413,254 C426,262 466,260 486,236 C510,204 512,146 492,116 C470,84 416,82 408,92 Z"
              fill="#fdfbf7"
              stroke="#1a2332"
              strokeWidth="2"
            />

            {/* Symmetric Butterfly / H-Shaped Gray Matter */}
            <path
              d="M408,162 C394,162 384,154 374,132 C368,118 362,106 354,108 C346,110 348,124 358,142 C366,156 364,174 352,188 C336,206 336,228 352,236 C368,244 382,232 388,210 C392,196 398,190 408,190 C418,190 424,196 428,210 C434,232 448,244 464,236 C480,228 480,206 464,188 C452,174 450,156 458,142 C468,124 470,110 462,108 C454,106 448,118 442,132 C432,154 422,162 408,162 Z"
              fill="#e6dfce"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            {/* Central Canal */}
            <circle cx="408" cy="176" r="2.8" fill="#fdfbf7" stroke="#94a3b8" strokeWidth="1" />

            {/* Right-side (contralateral) quiet anatomical horn labels */}
            <text x="454" y="130" textAnchor="middle" fontSize="7.4" fontWeight="bold" fill="#64748b">
              {lbl('後角', 'DH', '後角')}
            </text>
            <text x="454" y="220" textAnchor="middle" fontSize="7.4" fontWeight="bold" fill="#64748b">
              {lbl('前角', 'VH', '前角')}
            </text>

            {/* DRG Ovoid (Dorsal Root Ganglion) */}
            <ellipse cx="266" cy="109" rx="22" ry="12" fill="#fdfbf7" stroke="#64748b" strokeWidth="1.4" />
            <text x="266" y="92" textAnchor="middle" fontSize="7.3" fontWeight="bold" fill="#4e5b6e">
              {lbl('背根 / DRG', 'Dorsal Root / DRG', '背根 / DRG')}
            </text>
            <text x="276" y="242" textAnchor="middle" fontSize="7.3" fontWeight="bold" fill="#4e5b6e">
              {lbl('腹根', 'Ventral Root', '腹根 Ventral Root')}
            </text>

            {/* ==================== LEFT: AGONIST MUSCLE + MTJ/GTO + SPINDLE ==================== */}
            {/* Bone anchor left */}
            <rect x="14" y="88" width="9" height="48" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            {/* Striated Tendon */}
            <rect x="23" y="99" width="38" height="26" rx="2" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.1" />
            <line x1="25" y1="105" x2="60" y2="105" stroke="#cbd5e1" strokeWidth="0.9" />
            <line x1="25" y1="112" x2="60" y2="112" stroke="#cbd5e1" strokeWidth="0.9" />
            <line x1="25" y1="119" x2="60" y2="119" stroke="#cbd5e1" strokeWidth="0.9" />

            {/* Agonist Fusiform Muscle Belly */}
            <path
              d="M60,99 C88,74 166,74 198,101 L202,112 L198,123 C166,150 88,150 60,125 Z"
              fill={isHyper ? '#fef2f2' : pathwayMode === 'alpha_gamma' ? '#f5f3ff' : '#fffdf9'}
              stroke={isHyper ? '#dc2626' : pathwayMode === 'alpha_gamma' ? '#7c3aed' : '#0d9488'}
              strokeWidth="1.8"
            />
            {/* Extrafusal fiber striations */}
            <path d="M74,94 Q130,83 186,96" fill="none" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M74,130 Q130,141 186,128" fill="none" stroke="#cbd5e1" strokeWidth="1" />

            {/* GTO (Ib) — IN SERIES at Musculotendinous Junction (MTJ) */}
            <rect
              x="47"
              y="101"
              width="25"
              height="22"
              rx="6"
              fill={pathwayMode === 'ib_gto' ? '#4f46e5' : '#e2e8f0'}
              fillOpacity={pathwayMode === 'ib_gto' ? '0.2' : '0.6'}
              stroke={pathwayMode === 'ib_gto' ? '#4f46e5' : '#94a3b8'}
              strokeWidth={pathwayMode === 'ib_gto' ? '2' : '1.1'}
            />
            {/* Braided tendon strands inside GTO */}
            <path
              d="M50,107 Q59,115 69,107 M50,117 Q59,109 69,117"
              fill="none"
              stroke={pathwayMode === 'ib_gto' ? '#4f46e5' : '#64748b'}
              strokeWidth={pathwayMode === 'ib_gto' ? '1.6' : '1'}
            />
            <text
              x="53"
              y="64"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="bold"
              fill={pathwayMode === 'ib_gto' ? '#4f46e5' : '#64748b'}
            >
              {lbl('GTO Ib（串聯）', 'GTO Ib (Series)', 'GTO Ib (串聯)')}
            </text>
            <line
              x1="56"
              y1="68"
              x2="58"
              y2="100"
              stroke={pathwayMode === 'ib_gto' ? '#4f46e5' : '#94a3b8'}
              strokeWidth="0.9"
              strokeDasharray="2 2"
            />

            {/* Muscle Spindle (Ia) — IN PARALLEL inside muscle belly */}
            <ellipse
              cx="134"
              cy="112"
              rx="42"
              ry="13"
              fill={
                isHyper
                  ? '#fee2e2'
                  : pathwayMode === 'alpha_gamma'
                    ? '#ede9fe'
                    : pathwayMode === 'ib_gto'
                      ? '#f8fafc'
                      : '#ccfbf1'
              }
              fillOpacity={pathwayMode === 'ib_gto' ? '0.5' : '0.8'}
              stroke={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'alpha_gamma'
                    ? '#7c3aed'
                    : pathwayMode === 'ib_gto'
                      ? '#94a3b8'
                      : '#0d9488'
              }
              strokeWidth={pathwayMode === 'ib_gto' ? '1' : '1.5'}
            />
            {/* Intrafusal polar contractile ends */}
            <rect
              x="96"
              y="108"
              width="20"
              height="8"
              rx="3"
              fill={pathwayMode === 'alpha_gamma' ? '#7c3aed' : '#94a3b8'}
              fillOpacity={pathwayMode === 'alpha_gamma' ? '0.85' : '0.35'}
            />
            <rect
              x="152"
              y="108"
              width="20"
              height="8"
              rx="3"
              fill={pathwayMode === 'alpha_gamma' ? '#7c3aed' : '#94a3b8'}
              fillOpacity={pathwayMode === 'alpha_gamma' ? '0.85' : '0.35'}
            />
            {/* Central annulospiral Ia sensory coil */}
            <path
              d="M117,112 L121,105 L125,119 L129,105 L133,119 L137,105 L141,119 L145,105 L149,119 L152,112"
              fill="none"
              stroke={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#94a3b8'
                    : '#0d9488'
              }
              strokeWidth={isHyper ? '1.8' : '1.4'}
              strokeLinejoin="round"
            />
            <text
              x="136"
              y="64"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="bold"
              fill={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#64748b'
                    : '#0f766e'
              }
            >
              {lbl('肌梭 Ia（並聯）', 'Spindle Ia (Parallel)', '肌梭 Ia (並聯)')}
            </text>
            <line
              x1="135"
              y1="68"
              x2="134"
              y2="98"
              stroke={pathwayMode === 'ib_gto' ? '#94a3b8' : '#0d9488'}
              strokeWidth="0.9"
              strokeDasharray="2 2"
            />

            <text x="118" y="164" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#1a2332">
              {pathwayMode === 'alpha_gamma'
                ? lbl('作用肌（梭外肌 + 梭內肌）', 'Agonist (Extra + Intrafusal)', '作用肌 Agonist（梭外肌+梭內肌）')
                : lbl('作用肌（梭外肌）', 'Agonist (Extrafusal)', '作用肌 Agonist（梭外肌）')}
            </text>

            {/* ==================== LEFT: IPSILATERAL ANTAGONIST MUSCLE ==================== */}
            <rect x="14" y="206" width="9" height="40" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            <rect x="23" y="216" width="38" height="20" rx="2" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
            <path
              d="M60,215 C90,194 166,194 198,216 L202,226 L198,236 C166,258 90,258 60,237 Z"
              fill={
                isHyper
                  ? '#fef2f2'
                  : pathwayMode === 'ib_gto'
                    ? '#fffbeb'
                    : '#fdfbf7'
              }
              stroke={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#d97706'
                    : '#94a3b8'
              }
              strokeWidth="1.7"
            />
            <text x="130" y="222" textAnchor="middle" fontSize="8.2" fontWeight="bold" fill="#1a2332">
              {lbl('拮抗肌', 'Antagonist', '拮抗肌 Antagonist')}
            </text>
            <text
              x="130"
              y="236"
              textAnchor="middle"
              fontSize="7.4"
              fontWeight="bold"
              fill={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#b45309'
                    : pathwayMode === 'umn_loss'
                      ? '#d97706'
                      : '#0f766e'
              }
            >
              {pathwayMode === 'ia_stretch' && '交互放鬆 (−)'}
              {pathwayMode === 'ib_gto' && '反射性促進 (+)'}
              {pathwayMode === 'alpha_gamma' && '受抑 / 協同調節'}
              {pathwayMode === 'umn_loss' && (stretchSpeed === 'fast' ? '共收縮僵硬!' : '抑制減弱')}
            </text>
            <text x="128" y="269" textAnchor="middle" fontSize="7.3" fontWeight="bold" fill="#64748b">
              {lbl('同側（與作用肌同節段）', 'Ipsilateral (Same Segment)', '同側 Ipsilateral（與作用肌同節段）')}
            </text>

            {/* ==================== DESCENDING TRACT PATHWAYS ==================== */}
            {pathwayMode === 'alpha_gamma' ? (
              <g>
                {/* Descending alpha-gamma co-activation command */}
                <path
                  d="M386,46 L386,158 C386,176 376,184 366,192"
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2.2"
                  markerEnd="url(#arr-amber)"
                />
                <path
                  d="M386,158 C372,174 352,188 345,207"
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth="2.2"
                  markerEnd="url(#arr-purple)"
                />
                <circle cx="386" cy="158" r="2.8" fill="#5b21b6" />
              </g>
            ) : pathwayMode === 'umn_loss' ? (
              <g>
                {/* Dorsal RST lesioned dashed red */}
                <path
                  d="M326,46 L326,122 L352,126"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="2.1"
                  strokeDasharray="4 3"
                />
                {/* Lesion X mark */}
                <circle cx="326" cy="96" r="7" fill="#dc2626" />
                <text x="326" y="99" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff">
                  ×
                </text>
                {/* Lost modulation to Ia IN */}
                <path
                  d="M326,122 L379,161"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                {/* Unopposed Medial RST / VST excitatory drive */}
                <path
                  d="M428,46 C428,116 408,162 374,196"
                  fill="none"
                  stroke="#c2410c"
                  strokeWidth="2.8"
                  markerEnd="url(#arr-red)"
                />
                <path
                  d="M398,176 C394,198 384,216 373,227"
                  fill="none"
                  stroke="#c2410c"
                  strokeWidth="2.2"
                  markerEnd="url(#arr-red)"
                />
                <text
                  x="421"
                  y="157"
                  fontSize="7.1"
                  fontWeight="bold"
                  fill="#c2410c"
                  paintOrder="stroke"
                  stroke="#fdfbf7"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                >
                  PICs↑
                </text>
              </g>
            ) : (
              <g>
                {/* Intact Dorsal RST modulating Ia presynaptic terminal & Ia IN */}
                <path
                  d="M336,46 L336,124 L354,126"
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="2"
                />
                <line x1="354" y1="121" x2="354" y2="131" stroke="#0d9488" strokeWidth="2.2" />
                <path
                  d="M336,124 L381,160"
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
                {/* Balanced Medial RST / VST baseline line */}
                <path
                  d="M426,46 C426,120 408,160 374,195"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                  opacity="0.7"
                />
              </g>
            )}

            {/* ==================== SENSORY AFFERENTS (Ia & Ib through DRG) ==================== */}
            {/* Ia Afferent: Spindle -> DRG -> Dorsal Horn */}
            <path
              d="M174,108 C206,102 232,102 260,104 C294,104 334,106 360,122"
              fill="none"
              stroke={
                pathwayMode === 'ib_gto'
                  ? '#cbd5e1'
                  : isHyper
                    ? '#dc2626'
                    : '#0d9488'
              }
              strokeWidth={isHyper ? '3.3' : pathwayMode === 'ib_gto' ? '1.2' : '2.2'}
            />
            {/* Ia pseudounipolar cell body inside DRG */}
            <circle
              cx="263"
              cy="105"
              r={pathwayMode === 'ib_gto' ? '2.5' : '3.8'}
              fill={
                pathwayMode === 'ib_gto'
                  ? '#cbd5e1'
                  : isHyper
                    ? '#dc2626'
                    : '#0d9488'
              }
            />

            {/* Ib Afferent: GTO at MTJ -> sweeps below belly -> DRG -> Dorsal Horn */}
            <path
              d="M66,123 C112,150 186,138 232,120 C246,115 258,114 268,114 C300,114 338,118 364,132"
              fill="none"
              stroke={pathwayMode === 'ib_gto' ? '#4f46e5' : '#cbd5e1'}
              strokeWidth={pathwayMode === 'ib_gto' ? '2.5' : '1.1'}
              strokeDasharray={pathwayMode === 'ib_gto' ? undefined : '3 2'}
            />
            {/* Ib pseudounipolar cell body inside DRG */}
            <circle
              cx="269"
              cy="114"
              r={pathwayMode === 'ib_gto' ? '3.8' : '2.4'}
              fill={pathwayMode === 'ib_gto' ? '#4f46e5' : '#cbd5e1'}
            />

            {/* ==================== INTRASPINAL SYNAPTIC CIRCUITS ==================== */}
            {/* Mode ① & ④: Ia monosynaptic excitatory -> α₁ + disynaptic Ia IN -> α₂ */}
            {(pathwayMode === 'ia_stretch' || pathwayMode === 'umn_loss' || pathwayMode === 'alpha_gamma') && (
              <g>
                {/* Monosynaptic Ia -> α₁ (excitatory +) */}
                <path
                  d="M360,122 C368,144 368,172 365,191"
                  fill="none"
                  stroke={isHyper ? '#dc2626' : '#0d9488'}
                  strokeWidth={isHyper ? '3.2' : '2.2'}
                  markerEnd={isHyper ? 'url(#arr-red)' : 'url(#arr-teal)'}
                />
                {/* Excitatory (+) tag near α₁ synapse */}
                <circle
                  cx="374"
                  cy="185"
                  r="5"
                  fill={isHyper ? '#dc2626' : '#0d9488'}
                />
                <text x="374" y="188" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#ffffff">
                  +
                </text>

                {/* Collateral Ia -> Ia Inhibitory Interneuron (Ia IN) */}
                <path
                  d="M364,132 L383,160"
                  fill="none"
                  stroke={isHyper ? '#dc2626' : '#0d9488'}
                  strokeWidth={isHyper ? '2.2' : '1.8'}
                  opacity={pathwayMode === 'alpha_gamma' ? '0.45' : '1'}
                />

                {/* Ia IN -> α₂ (flat inhibitory bar ┴; dashed/failing in UMN loss) */}
                <path
                  d="M386,172 C386,196 380,214 373,225"
                  fill="none"
                  stroke={pathwayMode === 'umn_loss' ? '#dc2626' : '#1e293b'}
                  strokeWidth="1.9"
                  strokeDasharray={pathwayMode === 'umn_loss' ? '3 3' : undefined}
                  opacity={pathwayMode === 'alpha_gamma' ? '0.45' : '1'}
                />
                {pathwayMode === 'umn_loss' ? (
                  <text
                    x="396"
                    y="201"
                    fontSize="7.3"
                    fontWeight="bold"
                    fill="#dc2626"
                    paintOrder="stroke"
                    stroke="#fdfbf7"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  >
                    失衡!
                  </text>
                ) : (
                  <line
                    x1="368"
                    y1="221"
                    x2="378"
                    y2="229"
                    stroke="#1e293b"
                    strokeWidth="2.4"
                    opacity={pathwayMode === 'alpha_gamma' ? '0.45' : '1'}
                  />
                )}

                {/* Ia IN cell body */}
                <circle
                  cx="386"
                  cy="166"
                  r="6.5"
                  fill={pathwayMode === 'umn_loss' ? '#dc2626' : '#1e293b'}
                  opacity={pathwayMode === 'alpha_gamma' ? '0.5' : '1'}
                />
                <text x="386" y="169" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#ffffff">
                  {pathwayMode === 'umn_loss' ? '!' : '−'}
                </text>
                <text
                  x="398"
                  y="169"
                  fontSize="7"
                  fontWeight="bold"
                  fill="#334155"
                  paintOrder="stroke"
                  stroke="#e6dfce"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                >
                  Ia IN
                </text>
              </g>
            )}

            {/* Mode ②: Ib Autogenic Inhibition (Ib IN ┴ α₁) + Reciprocal Excitation (ExIN + α₂) */}
            {pathwayMode === 'ib_gto' && (
              <g>
                {/* Ib -> Ib Inhibitory Interneuron */}
                <path d="M364,132 L383,160" fill="none" stroke="#4f46e5" strokeWidth="2.2" />
                {/* Ib IN -> α₁ (flat inhibitory bar ┴) */}
                <path d="M380,171 L368,192" fill="none" stroke="#1e293b" strokeWidth="2.2" />
                <line x1="363" y1="189" x2="373" y2="195" stroke="#1e293b" strokeWidth="2.6" />
                {/* Ib IN cell body */}
                <circle cx="386" cy="166" r="6.8" fill="#1e293b" />
                <text x="386" y="169" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">
                  −
                </text>
                <text
                  x="398"
                  y="169"
                  fontSize="7"
                  fontWeight="bold"
                  fill="#312e81"
                  paintOrder="stroke"
                  stroke="#e6dfce"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                >
                  Ib IN
                </text>

                {/* Ib -> Excitatory Interneuron -> α₂ */}
                <path d="M368,136 C394,148 408,168 403,191" fill="none" stroke="#4f46e5" strokeWidth="1.9" />
                <path
                  d="M398,201 L373,225"
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2.1"
                  markerEnd="url(#arr-amber)"
                />
                <circle cx="402" cy="196" r="6.2" fill="#fdfbf7" stroke="#d97706" strokeWidth="1.8" />
                <text x="402" y="199" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#b45309">
                  +
                </text>
              </g>
            )}

            {/* ==================== MOTOR NEURONS & EFFERENT AXONS (VENTRAL ROOT) ==================== */}
            {/* α₁ Axon -> Agonist extrafusal fibers */}
            <path
              d="M356,200 C306,204 252,188 190,136"
              fill="none"
              stroke={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#94a3b8'
                    : '#d97706'
              }
              strokeWidth={isHyper ? '3.3' : pathwayMode === 'ib_gto' ? '1.6' : '2.3'}
              strokeDasharray={pathwayMode === 'ib_gto' ? '3 3' : undefined}
              markerEnd={
                isHyper
                  ? 'url(#arr-red)'
                  : pathwayMode === 'ib_gto'
                    ? 'url(#arr-slate)'
                    : 'url(#arr-amber)'
              }
            />

            {/* α₂ Axon -> Ipsilateral Antagonist muscle */}
            <path
              d="M356,231 C308,232 254,228 203,226"
              fill="none"
              stroke={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#d97706'
                    : '#64748b'
              }
              strokeWidth={isHyper ? '2.8' : pathwayMode === 'ib_gto' ? '2.3' : '1.6'}
              strokeDasharray={pathwayMode === 'ia_stretch' ? '3 3' : undefined}
              markerEnd={
                isHyper
                  ? 'url(#arr-red)'
                  : pathwayMode === 'ib_gto'
                    ? 'url(#arr-amber)'
                    : 'url(#arr-slate)'
              }
            />

            {/* γ Axon (highlighted in alpha_gamma) -> Spindle intrafusal polar ends */}
            {pathwayMode === 'alpha_gamma' && (
              <g>
                <path
                  d="M337,214 C284,218 238,196 171,117"
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth="2.1"
                  strokeDasharray="4 2"
                  markerEnd="url(#arr-purple)"
                />
                <text
                  x="212"
                  y="179"
                  fontSize="7.2"
                  fontWeight="bold"
                  fill="#6d28d9"
                  paintOrder="stroke"
                  stroke="#f7f4ec"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                >
                  γ → 拉緊極端
                </text>
              </g>
            )}

            {/* α₁ Cell Body (Agonist) */}
            <circle
              cx="364"
              cy="200"
              r="8.2"
              fill={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#64748b'
                    : '#d97706'
              }
              stroke="#fdfbf7"
              strokeWidth="1.2"
            />
            <text x="364" y="203" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#ffffff">
              α₁
            </text>

            {/* γ Cell Body (shown prominently in alpha_gamma) */}
            {pathwayMode === 'alpha_gamma' && (
              <g>
                <circle cx="344" cy="214" r="6.8" fill="#7c3aed" stroke="#fdfbf7" strokeWidth="1.1" />
                <text x="344" y="217" textAnchor="middle" fontSize="7.4" fontWeight="bold" fill="#ffffff">
                  γ
                </text>
              </g>
            )}

            {/* α₂ Cell Body (Ipsilateral Antagonist) */}
            <circle
              cx="364"
              cy="231"
              r="8.2"
              fill={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#d97706'
                    : '#475569'
              }
              stroke="#fdfbf7"
              strokeWidth="1.2"
            />
            <text x="364" y="234" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#ffffff">
              α₂
            </text>

            {/* ==================== SYMBOL LEGEND STRIP ==================== */}
            <rect x="14" y="286" width="512" height="22" rx="6" fill="#ede7d9" fillOpacity="0.72" />
            <g fontSize="7.1" fontWeight="bold" fill="#4e5b6e">
              <polygon points="24,293 31,297 24,301" fill="#0d9488" />
              <text x="35" y="300">+ 興奮性突觸</text>

              <circle cx="94" cy="297" r="4" fill="#1e293b" />
              <text x="94" y="299.5" textAnchor="middle" fontSize="6.5" fill="#ffffff">
                −
              </text>
              <text x="102" y="300">抑制性中間神經元 (┴)</text>

              <text x="190" y="300">DRG 背根神經節</text>
              <text x="256" y="300">MTJ 肌腱交界</text>

              <text x="518" y="300" textAnchor="end" fontSize="6.5" fill="#64748b">
                Ref: Kandel Ch.35 · Purves Ch.16 · Li &amp; Francisco 2015
              </text>
            </g>

            {/* ==================== BOTTOM TELEMETRY BAR ==================== */}
            <rect x="14" y="314" width="512" height="38" rx="8" fill="#ede7d9" />
            <text x="26" y="330" fontSize="8.8" fontWeight="bold" fill="#1a2332">
              預期 DTR：{expectedDtr}
            </text>
            <text x="26" y="344" fontSize="8" fontWeight="bold" fill="#4e5b6e">
              被動牽拉：{passiveResistance}
            </text>
            <text
              x="514"
              y="337"
              textAnchor="end"
              fontSize="8.8"
              fontWeight="bold"
              fill={
                isHyper
                  ? '#dc2626'
                  : pathwayMode === 'ib_gto'
                    ? '#4338ca'
                    : pathwayMode === 'alpha_gamma'
                      ? '#6d28d9'
                      : '#0f766e'
              }
            >
              {pathwayMode === 'ib_gto'
                ? `Ib 張力回饋：${stretchSpeed === 'fast' ? 68 : 45}%`
                : pathwayMode === 'alpha_gamma'
                  ? '肌梭靈敏度：維持 92%'
                  : `Ia 強度：${iaIntensity}%`}
            </text>
          </svg>
        </div>

        {/* Mechanism + Clinical Charting Link */}
        <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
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
