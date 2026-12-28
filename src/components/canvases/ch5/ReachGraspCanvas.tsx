import React from 'react';
import { Hand, ShieldCheck, AlertTriangle } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type ReachControlMode = 'normal' | 'stroke_comp' | 'sensory_grip';

interface ReachGraspCanvasProps {
  reachMode: ReachControlMode;
  trunkRestraintOn: boolean;
  onChangeReachMode: (m: ReachControlMode) => void;
  onToggleTrunkRestraint: () => void;
  languageMode: LanguageMode;
}

export const ReachGraspCanvas: React.FC<ReachGraspCanvasProps> = ({
  reachMode,
  trunkRestraintOn,
  onChangeReachMode,
  onToggleTrunkRestraint,
  languageMode,
}) => {
  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            REACH, GRASP &amp; MANIPULATE · ANPT 6-INCH CUP POUR TASK
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {reachMode === 'normal'
              ? languageMode === 'en'
                ? 'Normal Transport–Preshaping Temporal Coupling'
                : '① 正常伸手抓杯：運輸速度曲線 × 預塑形時序耦合'
              : reachMode === 'stroke_comp'
                ? languageMode === 'en'
                  ? 'Post-Stroke Decoupling & Trunk Alignment Compensation'
                  : '② 中風偏差：運輸平順度破碎、預塑形延遲與軀幹前傾代償'
                : languageMode === 'en'
                  ? 'Predictive Grip-Load Force Coupling (Johansson)'
                  : '③ 預測性握力與舉力耦合：體感覺受損為何捏爆紙杯或打滑？'}
          </h3>
        </div>
        <span className="rounded-full bg-[#1a2332] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
          {reachMode === 'normal'
            ? 'COUPLED 60–75%'
            : reachMode === 'stroke_comp'
              ? trunkRestraintOn
                ? 'TRUNK RESTRAINED'
                : 'COMPENSATED'
              : 'GRIP–LOAD FORCE'}
        </span>
      </div>

      {/* Mode Switch + Trunk Restraint Toggle */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
        <div className="grid grid-cols-1 gap-1.5 sm:col-span-8 sm:grid-cols-3">
          {(['normal', 'stroke_comp', 'sensory_grip'] as ReachControlMode[]).map((rid) => {
            const active = reachMode === rid;
            return (
              <button
                key={rid}
                type="button"
                onClick={() => onChangeReachMode(rid)}
                className={`rounded-xl border px-2 py-2 text-left text-[11px] transition ${
                  active
                    ? 'border-[#1a2332] bg-[#1a2332] text-white shadow-sm'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                }`}
              >
                <div className="font-bold">
                  {rid === 'normal'
                    ? '正常運輸/預塑形'
                    : rid === 'stroke_comp'
                      ? '中風軀幹代償'
                      : '感覺握力/舉力'}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={reachMode !== 'stroke_comp'}
          onClick={onToggleTrunkRestraint}
          className={`flex items-center justify-center gap-1 rounded-xl border px-2.5 py-2 text-[11px] font-bold transition sm:col-span-4 ${
            reachMode !== 'stroke_comp'
              ? 'cursor-not-allowed border-[#dcd4c3] bg-[#f7f4ec] text-[#94a3b8]'
              : trunkRestraintOn
                ? 'border-[#0d9488] bg-[#0d9488] text-white'
                : 'border-[#d97706] bg-[#d97706]/15 text-[#92400e] hover:bg-[#d97706]/25'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{trunkRestraintOn ? '✓ 已限制軀幹前傾' : '切換限制軀幹代償'}</span>
        </button>
      </div>

      {/* Kinematics SVG + Upper Extremity Tools */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-6">
          {reachMode === 'sensory_grip' ? (
            <svg viewBox="0 0 330 175" className="w-full" aria-label="Grip Load Force Coupling">
              <rect x="4" y="4" width="322" height="167" rx="10" fill="#f7f4ec" stroke="#e6dfce" />
              <text x="165" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1a2332">
                Johansson 預測性「握力 (Grip) vs. 垂直舉力 (Load)」平行同步曲線
              </text>
              <line x1="36" y1="142" x2="302" y2="142" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="36" y1="36" x2="36" y2="142" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Normal smooth Grip ramp */}
              <path
                d="M40,140 C80,140 105,66 155,66 L292,66"
                fill="none"
                stroke="#0d9488"
                strokeWidth="3"
              />
              {/* Parallel Load force baseline */}
              <path
                d="M40,140 C82,140 108,82 158,82 L292,82"
                fill="none"
                stroke="#4f46e5"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
              {/* Sensory loss jagged high overshoot */}
              <path
                d="M40,140 L78,136 L118,42 L165,48 L210,40 L292,46"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.5"
                strokeDasharray="4 3"
              />
              <text x="205" y="59" textAnchor="middle" fontSize="7.6" fontWeight="bold" fill="#0f766e">
                正常 Grip：與 Load 平行同步
              </text>
              <text x="232" y="96" textAnchor="middle" fontSize="7.6" fontWeight="bold" fill="#4f46e5">
                垂直舉力 Load（負重基準）
              </text>
              <text x="205" y="34" textAnchor="middle" fontSize="7.6" fontWeight="bold" fill="#dc2626">
                感覺缺損 Grip：過衝捏爆紙杯！
              </text>
              <text x="165" y="160" textAnchor="middle" fontSize="7.6" fill="#4e5b6e">
                指尖感覺受損 → 無法預測摩擦力，易過度捏扁或放杯頓撞！
              </text>
            </svg>
          ) : (
            <svg viewBox="0 0 330 175" className="w-full" aria-label="Transport Velocity and Aperture Curve">
              <rect x="4" y="4" width="322" height="167" rx="10" fill="#f7f4ec" stroke="#e6dfce" />
              <text x="165" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1a2332">
                {reachMode === 'normal'
                  ? 'Transport 鐘形單峰速度 ＋ Preshaping (60–75% 虎口最大張開)'
                  : trunkRestraintOn
                    ? '限制軀幹後：逼出遠端肘伸與漸進單峰平順度恢復'
                    : '中風偏差：多峰抖動速度曲線 (Smoothness↓) ＋ 虎口遲開'}
              </text>

              <line x1="34" y1="140" x2="300" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="34" y1="36" x2="34" y2="140" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Velocity bell vs jagged */}
              <path
                d={
                  reachMode === 'normal'
                    ? 'M40,138 Q165,24 290,138'
                    : trunkRestraintOn
                      ? 'M40,138 Q130,68 185,62 Q240,86 290,138'
                      : 'M40,138 L78,94 L108,118 L148,74 L182,110 L226,86 L260,118 L290,138'
                }
                fill="none"
                stroke="#0d9488"
                strokeWidth="3"
              />

              {/* Grip aperture peak at ~70% */}
              <path
                d={
                  reachMode === 'normal'
                    ? 'M40,138 C120,136 175,68 215,68 C242,68 265,98 290,122'
                    : 'M40,138 C150,138 205,112 242,102 C264,96 278,112 290,126'
                }
                fill="none"
                stroke="#4f46e5"
                strokeWidth="2.5"
                strokeDasharray="5 3"
              />

              <circle cx={reachMode === 'normal' ? 215 : 242} cy={reachMode === 'normal' ? 68 : 102} r="4.5" fill="#4f46e5" />
              <text
                x={reachMode === 'normal' ? 215 : 242}
                y={reachMode === 'normal' ? 57 : 91}
                textAnchor="middle"
                fontSize="7.8"
                fontWeight="bold"
                fill="#3730a3"
              >
                {reachMode === 'normal' ? '虎口最大張開 (~70%)' : '預塑形延遲/不足'}
              </text>
              <text x="165" y="159" textAnchor="middle" fontSize="8" fill="#4e5b6e">
                綠實線＝Transport 速度（平順度）｜紫虛線＝手部虎口預塑形（時序與時機）
              </text>
            </svg>
          )}
        </div>

        {/* Mechanism + ANPT Cup Task + BBT/FMA-UE */}
        <div className="flex flex-col justify-between gap-2 md:col-span-6">
          <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-2.5 text-xs leading-relaxed text-[#134e4a]">
            <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
              <Hand className="h-3.5 w-3.5" />
              <span>ANPT 標準取杯倒物任務觀察（超臂長 6 吋取杯）</span>
            </div>
            <p className="font-semibold">
              {reachMode === 'normal'
                ? '視覺鎖定目標 → 近端肩肘運輸呈平順單峰鐘形速度，同時虎口依杯寬在 60–75% 處預塑形達最大張開，末端減速倒入無灑漏。'
                : reachMode === 'stroke_comp'
                  ? trunkRestraintOn
                    ? '加上輕度軀幹約束後，雖然動作較慢，但大腦必須徵召肩前屈與肘伸解耦，避免習得性軀幹代償固化！'
                    : '因肩肘協同綁定與伸肘不足，患者改以軀幹大量前傾（Alignment 代償）硬摸到杯子，且手部速度出現多波峰抖動（Smoothness↓）。'
                  : '除了近端伸手，倒杯與放回桌面考驗指尖體感覺回饋與離心張開釋放——無感覺回饋時不是抓太重捏扁就是放杯太猛撞響。'}
            </p>
          </div>

          <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-2.5 text-[11px] space-y-1 text-[#334155]">
            <div className="font-mono text-[10px] font-bold text-[#1a2332]">
              上肢抓握評估三角互補（不重疊！）
            </div>
            <div>
              <strong className="text-[#0f766e]">• ANPT MAT 取杯：</strong>抓出「排列／平順度／時序與時機」質性問題。
            </div>
            <div>
              <strong className="text-[#b45309]">• BBT（UGY 核心）：</strong>60 秒搬運塊數，量化操作效率寫 SMART Goal。
            </div>
            <div className="flex items-start gap-1">
              <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-[#4f46e5]" />
              <span>
                <strong className="text-[#3730a3]">FMA-UE（PGY 進階）：</strong>定位協同與遠端抓握選擇性障礙。
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
