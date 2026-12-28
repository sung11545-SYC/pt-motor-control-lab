import React from 'react';
import { Footprints, Sparkles, CheckCircle2, Zap } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type BgLoopState = 'normal' | 'pd_hypo' | 'hyperkinetic';

interface BasalGangliaCanvasProps {
  bgState: BgLoopState;
  externalCueOn: boolean;
  onChangeBgState: (s: BgLoopState) => void;
  onToggleExternalCue: () => void;
  languageMode: LanguageMode;
}

const BG_PROFILES: Record<
  BgLoopState,
  {
    nameZh: string;
    nameEn: string;
    badge: string;
    directGain: string;
    indirectBrake: string;
    thalamusOutput: string;
    stridePct: number;
    clinicalNote: string;
  }
> = {
  normal: {
    nameZh: '① 正常油門/煞車平衡（多巴胺充足）',
    nameEn: '① Balanced Direct (Go) / Indirect (No-Go)',
    badge: 'BALANCED',
    directGain: 'Direct 通路順暢放大目標動作',
    indirectBrake: 'Indirect 通路適度抑制雜訊',
    thalamusOutput: '視丘 → SMA 穩定暢通',
    stridePct: 90,
    clinicalNote: '自發性啟動步態（Internal cueing）與節律跨步流暢無遲疑。',
  },
  pd_hypo: {
    nameZh: '② 巴金森低動力狀態（多巴胺不足 · 步態凍結 FOG）',
    nameEn: '② PD Hypokinetic State (Low Dopamine · Freezing)',
    badge: 'HYPOKINETIC / FOG',
    directGain: 'Direct 油門嚴重不足（D1 失驅動）',
    indirectBrake: 'Indirect 煞車過度緊咬（D2 失抑制）',
    thalamusOutput: 'GPi 過度壓死視丘 → SMA 斷線',
    stridePct: 28,
    clinicalNote:
      '內在起始訊號過不去！表現為起動困難、小碎步（Shuffling）與過門檻時步態凍結（Freezing of Gait）。',
  },
  hyperkinetic: {
    nameZh: '③ 間接煞車失靈（舞蹈症 / 左旋多巴異動症）',
    nameEn: '③ Indirect Pathway Failure (Hyperkinetic / Dyskinesia)',
    badge: 'HYPERKINETIC',
    directGain: 'Direct 油門相對過強（PD 藥效高峰多巴胺過度刺激時更顯）',
    indirectBrake: 'Indirect 煞車受損或過度抑制（亨丁頓舞蹈症 D2 退化／多巴胺過量）',
    thalamusOutput: '視丘無差別過度放電 → 多餘不自主動作',
    stridePct: 72,
    clinicalNote:
      '常見於亨丁頓舞蹈症早期（紋狀體間接路徑退化）或 PD 藥效高峰異動症（Peak-dose dyskinesia），呈現不規則扭動干擾穩定度。',
  },
};

export const BasalGangliaCanvas: React.FC<BasalGangliaCanvasProps> = ({
  bgState,
  externalCueOn,
  onChangeBgState,
  onToggleExternalCue,
  languageMode,
}) => {
  const prof = BG_PROFILES[bgState];
  const effectiveStride =
    bgState === 'pd_hypo' && externalCueOn ? 82 : prof.stridePct;
  const isTargetCombo = bgState === 'pd_hypo' && externalCueOn;

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            BASAL GANGLIA · DIRECT (GO) vs. INDIRECT (NO-GO) &amp; CUE BYPASS
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en' ? prof.nameEn : prof.nameZh}
          </h3>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
            isTargetCombo
              ? 'bg-[#0d9488] text-white'
              : bgState === 'pd_hypo'
                ? 'bg-[#dc2626] text-white'
                : bgState === 'hyperkinetic'
                  ? 'bg-[#d97706] text-white'
                  : 'bg-[#1a2332] text-white'
          }`}
        >
          {isTargetCombo ? 'BYPASS ACTIVE · STRIDE RESTORED' : prof.badge}
        </span>
      </div>

      {/* State Buttons + External Cue Bypass Switch */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
        <div className="grid grid-cols-1 gap-1.5 sm:col-span-8 sm:grid-cols-3">
          {(['normal', 'pd_hypo', 'hyperkinetic'] as BgLoopState[]).map((sid) => {
            const active = bgState === sid;
            return (
              <button
                key={sid}
                type="button"
                onClick={() => onChangeBgState(sid)}
                className={`rounded-xl border px-2 py-2 text-left text-[11px] transition ${
                  active
                    ? sid === 'pd_hypo'
                      ? 'border-[#dc2626] bg-[#dc2626] text-white shadow-sm'
                      : 'border-[#1a2332] bg-[#1a2332] text-white shadow-sm'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                }`}
              >
                <div className="font-bold">
                  {sid === 'normal'
                    ? '正常平衡'
                    : sid === 'pd_hypo'
                      ? 'PD 低動力/步態凍結'
                      : '煞車失靈/異動'}
                </div>
                <div
                  className={`truncate font-mono text-[9px] ${
                    active ? 'text-white/80' : 'text-[#7b8696]'
                  }`}
                >
                  {BG_PROFILES[sid].badge}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleExternalCue}
          className={`flex flex-col justify-center rounded-xl border px-3 py-2 text-left text-xs transition sm:col-span-4 ${
            externalCueOn
              ? 'border-[#0d9488] bg-[#0d9488] text-white shadow-sm'
              : 'border-[#4f46e5]/50 bg-[#eef2ff] text-[#312e81] hover:bg-[#e0e7ff]'
          }`}
        >
          <div className="flex items-center gap-1 font-mono text-[10px] font-bold">
            <Zap className="h-3.5 w-3.5" />
            <span>外在線索繞道開關</span>
          </div>
          <div className="font-extrabold">
            {externalCueOn ? '✓ 地上貼條＋節拍器 ON' : '點擊開啟視覺／節拍提示'}
          </div>
        </button>
      </div>

      {/* SVG Circuit + Stride Output Comparison */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-6">
          <svg viewBox="0 0 360 215" className="w-full" aria-label="Basal Ganglia Loop Diagram">
            <rect x="6" y="6" width="348" height="203" rx="12" fill="#f7f4ec" stroke="#e6dfce" />

            {/* Internal BG Loop */}
            <rect x="20" y="20" width="96" height="32" rx="7" fill="#1a2332" />
            <text x="68" y="40" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#ffffff">
              皮質 → 紋狀體
            </text>

            {/* Direct (Go) */}
            <rect
              x="146"
              y="16"
              width="92"
              height="26"
              rx="6"
              fill={bgState === 'pd_hypo' ? '#fee2e2' : '#0d9488'}
              stroke="#0d9488"
              strokeWidth="1.5"
            />
            <text
              x="192"
              y="32"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="bold"
              fill={bgState === 'pd_hypo' ? '#b91c1c' : '#ffffff'}
            >
              油門 Direct (Go)
            </text>

            {/* Indirect (No-Go) */}
            <rect
              x="146"
              y="52"
              width="92"
              height="26"
              rx="6"
              fill={bgState === 'pd_hypo' ? '#dc2626' : bgState === 'hyperkinetic' ? '#fef3c7' : '#fdfbf7'}
              stroke="#d97706"
              strokeWidth="1.5"
            />
            <text
              x="192"
              y="68"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="bold"
              fill={bgState === 'pd_hypo' ? '#ffffff' : '#92400e'}
            >
              煞車 Indirect
            </text>

            {/* Arrows to Thalamus */}
            <line x1="116" y1="36" x2="146" y2="29" stroke="#0d9488" strokeWidth="2" />
            <line x1="116" y1="36" x2="146" y2="65" stroke="#d97706" strokeWidth="2" />

            <rect
              x="258"
              y="26"
              width="82"
              height="44"
              rx="7"
              fill={
                bgState === 'pd_hypo'
                  ? '#fef2f2'
                  : bgState === 'hyperkinetic'
                    ? '#fef3c7'
                    : '#fdfbf7'
              }
              stroke={
                bgState === 'pd_hypo'
                  ? '#dc2626'
                  : bgState === 'hyperkinetic'
                    ? '#d97706'
                    : '#1a2332'
              }
              strokeWidth="1.8"
            />
            <text x="299" y="44" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1a2332">
              視丘 → SMA
            </text>
            <text
              x="299"
              y="58"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="bold"
              fill={
                bgState === 'pd_hypo'
                  ? '#dc2626'
                  : bgState === 'hyperkinetic'
                    ? '#b45309'
                    : '#0f766e'
              }
            >
              {bgState === 'pd_hypo'
                ? '內在驅動鎖死'
                : bgState === 'hyperkinetic'
                  ? '過度放電（異動）'
                  : '順利傳出'}
            </text>

            <line x1="238" y1="29" x2="258" y2="42" stroke="#64748b" strokeWidth="2" />
            <line x1="238" y1="65" x2="258" y2="54" stroke="#64748b" strokeWidth="2" />

            {/* External Cue Bypass Detour */}
            <rect
              x="20"
              y="108"
              width="320"
              height="44"
              rx="9"
              fill={externalCueOn ? '#0d9488' : '#e6dfce'}
              fillOpacity={externalCueOn ? '0.14' : '0.45'}
              stroke={externalCueOn ? '#0d9488' : '#94a3b8'}
              strokeWidth={externalCueOn ? '2.2' : '1.2'}
              strokeDasharray={externalCueOn ? undefined : '4 3'}
            />
            <text
              x="180"
              y="126"
              textAnchor="middle"
              fontSize="9"
              fontWeight="bold"
              fill={externalCueOn ? '#0f766e' : '#64748b'}
            >
              {externalCueOn
                ? '★ 外在提示繞道啟動：視覺地板貼條／節拍器 → PMC & 小腦 → M1！'
                : '外在線索繞道待機中（開啟後可繞過受損的 BG–SMA 迴路）'}
            </text>
            <text
              x="180"
              y="142"
              textAnchor="middle"
              fontSize="8"
              fill={externalCueOn ? '#134e4a' : '#7b8696'}
            >
              {externalCueOn
                ? 'Bypassing impaired internal BG cueing to unlock step amplitude!'
                : 'Visual/Auditory cueing bypasses basal ganglia internal initiation deficit'}
            </text>

            {/* Step Amplitude Bar at bottom */}
            <rect x="20" y="166" width="320" height="32" rx="8" fill="#ede7d9" />
            <text x="30" y="185" fontSize="8.5" fontWeight="bold" fill="#1a2332">
              跨步幅度 Stride:
            </text>
            <rect x="122" y="175" width="160" height="14" rx="5" fill="#d6cfc0" />
            <rect
              x="122"
              y="175"
              width={Math.round((effectiveStride / 100) * 160)}
              height="14"
              rx="5"
              fill={effectiveStride < 45 ? '#dc2626' : '#0d9488'}
            />
            <text x="330" y="185" textAnchor="end" fontSize="9" fontWeight="bold" fill="#1a2332">
              {effectiveStride}%
            </text>
          </svg>
        </div>

        {/* Mechanism + Clinical Charting */}
        <div className="flex flex-col justify-between gap-2 md:col-span-6">
          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs space-y-1">
            <div className="font-mono text-[10px] font-bold text-[#1a2332]">
              PATHWAY STATUS（油門與煞車讀數）
            </div>
            <div className="text-[#0f766e] font-semibold">• {prof.directGain}</div>
            <div className="text-[#b45309] font-semibold">• {prof.indirectBrake}</div>
            <div className="text-[#4e5b6e]">• {prof.thalamusOutput}</div>
          </div>

          <div
            className={`rounded-xl border p-3 text-xs leading-relaxed ${
              isTargetCombo
                ? 'border-[#0d9488] bg-[#0d9488]/10 text-[#134e4a]'
                : 'border-[#4f46e5]/35 bg-[#eef2ff] text-[#312e81]'
            }`}
          >
            <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold">
              <Footprints className="h-3.5 w-3.5" />
              <span>臨床步態與 Plan 啟示</span>
            </div>
            <p className="font-semibold">
              {isTargetCombo
                ? '✅ 步態凍結解除！地上橫向線條或節拍器走進 PMC 與小腦「外在感覺啟動路徑」，繞過受損的基底核內在啟動迴路，立即放大跨步幅度！'
                : prof.clinicalNote}
            </p>
          </div>

          {isTargetCombo && (
            <div className="flex items-center gap-1.5 rounded-xl border border-[#0d9488] bg-[#0d9488]/15 px-3 py-2 text-[11px] font-bold text-[#0f766e]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>已調出 PD 外在提示繞道狀態！可前往 QUIZ 驗證！</span>
            </div>
          )}

          {!isTargetCombo && (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-2.5 text-[11px] text-[#4e5b6e]">
              <Sparkles className="mr-1 inline h-3.5 w-3.5 text-[#d97706]" />
              <strong>病歷寫法提示：</strong>PD 病歷務必記錄 H&amp;Y 分期與 ON/OFF 期，並在 Plan 寫明使用的外在視覺／聽覺線索！
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
