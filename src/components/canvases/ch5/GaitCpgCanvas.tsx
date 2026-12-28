import React from 'react';
import { Footprints, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type GaitViewMode = 'cpg_gate' | 'adaptation_stairs';

interface GaitCpgCanvasProps {
  hipExtDeg: number;
  unloadingPct: number;
  gaitMode: GaitViewMode;
  onChangeHipExt: (d: number) => void;
  onChangeUnloading: (p: number) => void;
  onChangeGaitMode: (m: GaitViewMode) => void;
  languageMode: LanguageMode;
}

export const GaitCpgCanvas: React.FC<GaitCpgCanvasProps> = ({
  hipExtDeg,
  unloadingPct,
  gaitMode,
  onChangeHipExt,
  onChangeUnloading,
  onChangeGaitMode,
  languageMode,
}) => {
  const hipOk = hipExtDeg >= 10;
  const unloadOk = unloadingPct >= 75;
  const swingTriggered = hipOk && unloadOk;

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            LOCOMOTOR CONTROL · SPINAL CPG · Ia/Ib SWING GATING · ADAPTATION
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {gaitMode === 'cpg_gate'
              ? languageMode === 'en'
                ? 'Spinal CPG & Sensory Swing-Phase Gating'
                : '步態神經控制：脊髓 CPG 振盪器與擺盪期感覺門控'
              : languageMode === 'en'
                ? 'Walking (180° Turn) & 7-Inch Step Up/Down Adaptation'
                : '步態三大支柱 × 180° 轉彎 & 7 吋階梯（含症狀誘發）'}
          </h3>
        </div>

        <div className="flex rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => onChangeGaitMode('cpg_gate')}
            className={`rounded-md px-2.5 py-1 font-bold transition ${
              gaitMode === 'cpg_gate' ? 'bg-[#1a2332] text-white' : 'text-[#4e5b6e] hover:bg-[#efeae0]'
            }`}
          >
            CPG 擺盪門控
          </button>
          <button
            type="button"
            onClick={() => onChangeGaitMode('adaptation_stairs')}
            className={`rounded-md px-2.5 py-1 font-bold transition ${
              gaitMode === 'adaptation_stairs' ? 'bg-[#4f46e5] text-white' : 'text-[#4e5b6e] hover:bg-[#efeae0]'
            }`}
          >
            轉彎與階梯 (Adaptation)
          </button>
        </div>
      </div>

      {gaitMode === 'cpg_gate' ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Sliders + Circuit SVG */}
          <div className="space-y-2.5 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 md:col-span-6">
            <div>
              <div className="flex justify-between text-[11px] font-bold">
                <span className="text-[#1a2332]">1. 終末站立期髖伸展（Ia 牽張觸發 ≥ 10°）</span>
                <span className={hipOk ? 'text-[#0d9488]' : 'text-[#dc2626]'}>{hipExtDeg}°</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="減少髖伸展角度"
                  onClick={() => onChangeHipExt(Math.max(-5, hipExtDeg - 1))}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
                >
                  −
                </button>
                <input
                  type="range"
                  min={-5}
                  max={18}
                  step={1}
                  value={hipExtDeg}
                  onChange={(e) => onChangeHipExt(Number(e.target.value))}
                  className="w-full accent-[#0d9488]"
                />
                <button
                  type="button"
                  aria-label="增加髖伸展角度"
                  onClick={() => onChangeHipExt(Math.min(18, hipExtDeg + 1))}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold">
                <span className="text-[#1a2332]">2. 患側足卸載轉移比例（Ib GTO 釋放 ≥ 75%）</span>
                <span className={unloadOk ? 'text-[#0d9488]' : 'text-[#dc2626]'}>{unloadingPct}%</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="減少足卸載比例"
                  onClick={() => onChangeUnloading(Math.max(30, unloadingPct - 5))}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
                >
                  −
                </button>
                <input
                  type="range"
                  min={30}
                  max={95}
                  step={5}
                  value={unloadingPct}
                  onChange={(e) => onChangeUnloading(Number(e.target.value))}
                  className="w-full accent-[#4f46e5]"
                />
                <button
                  type="button"
                  aria-label="增加足卸載比例"
                  onClick={() => onChangeUnloading(Math.min(95, unloadingPct + 5))}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
                >
                  +
                </button>
              </div>
            </div>

            <svg viewBox="0 0 330 140" className="w-full" aria-label="Spinal CPG Swing Gate">
              <rect x="4" y="4" width="322" height="132" rx="10" fill="#f7f4ec" stroke="#e6dfce" />
              <rect x="16" y="16" width="128" height="32" rx="7" fill={hipOk ? '#0d9488' : '#dc2626'} />
              <text x="80" y="36" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">
                髖伸展 Ia: {hipExtDeg}° {hipOk ? '✓' : '(<10°)'}
              </text>

              <rect x="16" y="58" width="128" height="32" rx="7" fill={unloadOk ? '#0d9488' : '#d97706'} />
              <text x="80" y="78" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">
                足卸載 Ib: {unloadingPct}% {unloadOk ? '✓' : '(<75%)'}
              </text>

              <line x1="144" y1="32" x2="180" y2="54" stroke="#64748b" strokeWidth="2" />
              <line x1="144" y1="74" x2="180" y2="54" stroke="#64748b" strokeWidth="2" />

              <rect
                x="180"
                y="24"
                width="134"
                height="62"
                rx="9"
                fill={swingTriggered ? '#0d9488' : '#fef2f2'}
                stroke={swingTriggered ? '#0d9488' : '#dc2626'}
                strokeWidth="2"
              />
              <text
                x="247"
                y="50"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="bold"
                fill={swingTriggered ? '#ffffff' : '#b91c1c'}
              >
                {swingTriggered ? '✓ 脊髓 CPG 切換擺盪期!' : '✗ CPG 擺盪觸發卡住'}
              </text>
              <text
                x="247"
                y="68"
                textAnchor="middle"
                fontSize="8"
                fill={swingTriggered ? '#ccfbf1' : '#7f1d1d'}
              >
                {swingTriggered ? 'SWING PHASE TRIGGERED' : '強制劃圈 / 步幅短小'}
              </text>

              <text x="165" y="118" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#4e5b6e">
                Brainstem MLR 啟動節律 ＋ Ia/Ib 感覺門控決定「何時從站立切進擺盪」
              </text>
            </svg>
          </div>

          {/* Right Explanation */}
          <div className="flex flex-col justify-between gap-2 md:col-span-6">
            <div
              className={`rounded-xl border p-3 text-xs leading-relaxed ${
                swingTriggered
                  ? 'border-[#0d9488]/45 bg-[#0d9488]/8 text-[#134e4a]'
                  : 'border-[#dc2626]/45 bg-[#dc2626]/8 text-[#7f1d1d]'
              }`}
            >
              <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold">
                {swingTriggered ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0d9488]" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5 text-[#dc2626]" />
                )}
                <span>{swingTriggered ? '已達成雙條件門控（可前往 QUIZ 驗證！）' : '為何這名中風個案邁不開擺盪期？'}</span>
              </div>
              <p className="font-semibold">
                {swingTriggered
                  ? '✅ 當終末站立期達到足夠髖伸（拉長屈髖肌梭 Ia）且體重順利移往對側使患足卸載（解除伸肌 Ib 負重正回饋，停止撐地伸肌興奮與屈肌擺盪抑制），脊髓 CPG 便自動將輸出切換為屈髖與擺盪推進！'
                  : '許多學生只練習坐在椅子上踢腳或抬大腿，但病人站起來走路依然走不動——因為沒把重心卸載掉（Ib 一直叫伸肌撐地），加上髖屈肌緊繃導致 Trailing limb 髖伸不到 10°！'}
              </p>
            </div>

            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 text-xs space-y-1">
              <div className="font-mono text-[10px] font-bold text-[#1a2332]">
                三大步態控制支柱（Shumway-Cook）× ANPT 8 建構
              </div>
              <div>
                <strong className="text-[#0f766e]">1. 推進 (Progression)：</strong>
                產生水平動量前移（Trailing limb 幅度、步速 Speed、10mWT）。
              </div>
              <div>
                <strong className="text-[#4f46e5]">2. 穩定 (Stability)：</strong>
                單腳站立骨盆垂直度/排列（無 Trendelenburg 或膝過度伸直）。
              </div>
              <div>
                <strong className="text-[#b45309]">3. 調適 (Adaptation)：</strong>
                視覺前饋避障、180° 轉彎減速、上下 7 吋階梯。
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-3 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#0f766e]">
              <Footprints className="h-3.5 w-3.5" />
              <span>ANPT 核心任務：步行 ＋ 180° 轉彎（20 公尺測試）</span>
            </div>
            <p className="text-[#134e4a]">
              <strong>轉彎關鍵觀察（Execution Phase）：</strong>正常轉彎先由頭部與眼睛引導轉向（頭→軀幹→骨盆依序旋轉），步驟連續且減速最小。
            </p>
            <p className="text-[#334155]">
              中風與 PD 個案常於 180° 轉彎顯露：轉彎速度急降（Speed↓）、左右步伐不對稱（Amplitude）、甚至圓木式急轉導致穩定度失衡！
            </p>
          </div>

          <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-3 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#3730a3]">
              <Activity className="h-3.5 w-3.5" />
              <span>ANPT 核心任務：上下 7 吋階梯 ＋ 症狀誘發</span>
            </div>
            <p className="text-[#312e81]">
              <strong>上／下階梯力學差別：</strong>上階考驗向心推進與帶頭腳擺盪離地高度（Amplitude）；下階梯則極度考驗支撐腳股四頭肌與比目魚肌的<strong>離心減速控制（Smoothness &amp; Stability）</strong>！
            </p>
            <p className="text-[#7f1d1d] font-semibold">
              ⚠️ 務必同步追蹤「症狀誘發（Symptom Provocation）」：例如喘、疲勞 RPE、心率／血氧（SpO2）與恐懼感，決定該往心肺耐力（6MWT）或平衡信心介入！
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
