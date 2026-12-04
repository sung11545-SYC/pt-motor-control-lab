import React from 'react';
import { FileCheck2, Brain, Flame } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type BlueprintView = 'five_elements' | 'implicit_explicit' | 'higt_dose';

interface PrescriptionBlueprintCanvasProps {
  activeView: BlueprintView;
  selectedElementIdx: number;
  onChangeView: (v: BlueprintView) => void;
  onSelectElement: (idx: number) => void;
  languageMode: LanguageMode;
}

const PLAN_FIVE_ELEMENTS = [
  {
    title: '① 任務特異與環境 (Task & Env)',
    detail: '明確寫出練什麼任務（起坐、20m 步行轉彎、6 吋取杯），以及 Closed（治療室無干擾）→ Open（走廊轉頭/跨障）。',
    example: '例：由安靜治療床邊 48cm 高椅起坐，過渡至標準 43cm 椅＋走廊障礙步行。',
  },
  {
    title: '② 劑量與強度 (Dose & Intensity / FITT)',
    detail: '寫出重複次數（Reps / 步數）、組數休息比與 Borg RPE / %HRR 安全區間，取代模糊「15 min as tolerated」。',
    example: '例：10 次×3 組（組間休 60s）；步態維持 RPE 14–15，SpO2 < 90% 或頭暈立即停損。',
  },
  {
    title: '③ 練習結構 (Practice Structure)',
    detail: '依學習階段寫明 Blocked vs. Random、Constant vs. Variable、Distributed vs. Massed、Simplified Whole。',
    example: '例：亞急性連結期採 Random＋Variable 變異練習（交替不同步距目標與 180° 轉彎）。',
  },
  {
    title: '④ 回饋遞減與注意力焦點 (Cue & Focus)',
    detail: '寫出口令採 External Focus 或 Analogy 類比，並說明回饋頻率如何由高頻轉為 Faded / Bandwidth。',
    example: '例：外在口令「把腳跟踩進地上標線」，口頭 KP 由 50% 遞減至誤差 >20% 才提醒。',
  },
  {
    title: '⑤ 進階／退階門檻 (Progression / Regression)',
    detail: '銜接 Ch 5 ANPT 退進階規則，訂出「連續達標幾天／幾次就進階、何時啟動退階」之客觀切換條件！',
    example: '例：連續 2 回不扶手完成 43cm 椅起坐無失衡，則進階至加端水杯或雙重任務步行。',
  },
];

export const PrescriptionBlueprintCanvas: React.FC<PrescriptionBlueprintCanvasProps> = ({
  activeView,
  selectedElementIdx,
  onChangeView,
  onSelectElement,
  languageMode,
}) => {
  const activeElem = PLAN_FIVE_ELEMENTS[selectedElementIdx] ?? PLAN_FIVE_ELEMENTS[0];

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[#0d9488]">
            CH 6 · UNIT 04 · SOAP PLAN BLUEPRINT × IMPLICIT &amp; HIGT
          </span>
          <h2 className="text-base font-extrabold text-[#1a2332]">
            結構化處方計畫 (P) 五要素 × 內隱學習 &amp; HIGT 劑量
            {languageMode === 'bilingual' && (
              <span className="ml-2 text-xs font-medium text-[#4e5b6e]">
                5-Element SOAP Plan · Explicit vs. Implicit · HIGT
              </span>
            )}
          </h2>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => onChangeView('five_elements')}
          className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            activeView === 'five_elements'
              ? 'border-[#1a2332] bg-[#1a2332] text-white'
              : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155]'
          }`}
        >
          <FileCheck2 className="h-3.5 w-3.5" />
          <span>① 處方計畫 (P) 五要素藍圖</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeView('implicit_explicit')}
          className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            activeView === 'implicit_explicit'
              ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
              : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155]'
          }`}
        >
          <Brain className="h-3.5 w-3.5" />
          <span>② 認知/PD/失語：內隱 vs. 外顯學習</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeView('higt_dose')}
          className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            activeView === 'higt_dose'
              ? 'border-[#d97706] bg-[#d97706] text-white'
              : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155]'
          }`}
        >
          <Flame className="h-3.5 w-3.5" />
          <span>③ PGY 高強度步態劑量 (HIGT CPG)</span>
        </button>
      </div>

      {activeView === 'five_elements' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {PLAN_FIVE_ELEMENTS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onSelectElement(idx)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                  selectedElementIdx === idx
                    ? 'border-[#0d9488] bg-[#0d9488] text-white'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-3 text-xs space-y-1.5 text-[#134e4a]">
            <div className="font-bold text-sm">{activeElem.title}</div>
            <p>{activeElem.detail}</p>
            <div className="rounded-lg bg-[#fdfbf7] p-2 font-semibold text-[#1a2332]">
              {activeElem.example}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-[11px]">
            <div className="rounded-xl border border-[#dc2626]/35 bg-[#dc2626]/6 p-2.5 text-[#7f1d1d]">
              <strong>❌ NG 實習生處方（流水帳）：</strong>
              <p className="mt-1 font-mono">
                1. STS training 10 min. 2. Ambulation training 15 min, as tolerated.
              </p>
            </div>
            <div className="rounded-xl border border-[#0d9488]/40 bg-[#fdfbf7] p-2.5 text-[#134e4a]">
              <strong>✅ 結構化處方計畫 (P)（五要素齊備）：</strong>
              <p className="mt-1">
                高椅退階 48cm 簡化整體起坐 10 次×3 組；外在焦點「把地板踩實」，KP 由 50% Faded；達連續 2 回不扶手即進階降至 43cm 椅高！
              </p>
            </div>
          </div>
        </div>
      )}

      {activeView === 'implicit_explicit' && (
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 text-xs">
          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 space-y-1.5">
            <div className="font-mono text-[10px] font-bold text-[#4e5b6e]">
              外顯學習 (EXPLICIT LEARNING)
            </div>
            <p className="font-bold text-[#1a2332]">依賴工作記憶、語言步驟規則拆解</p>
            <p className="text-[11px] text-[#4e5b6e]">
              適合：認知清晰、需建立安全概念初期。缺點：一旦遇到失智、中風後工作記憶損傷、失語症或高壓力雙重任務，背誦的步驟會立刻崩潰！
            </p>
          </div>
          <div className="rounded-xl border border-[#4f46e5]/45 bg-[#4f46e5]/8 p-3 space-y-1.5">
            <div className="font-mono text-[10px] font-bold text-[#3730a3]">
              內隱／少錯與類比學習 (IMPLICIT · ERRORLESS · ANALOGY)
            </div>
            <p className="font-bold text-[#1a2332]">繞過工作記憶，直接用環境線索與單一形象類比成形</p>
            <p className="text-[11px] text-[#312e81]">
              實證應用（Orrell 2006 / Ch 3 PD 繞道）：對認知缺損、失語或 PD 個案，避免 5–6 個內在關節步驟，改採「任務退階降低失誤（Errorless）＋單一形象類比（如像踩過小水窪）＋地上視覺標線」，於雙重任務或壓力下仍能穩住表現！
            </p>
          </div>
        </div>
      )}

      {activeView === 'higt_dose' && (
        <div className="space-y-2.5 text-xs">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="rounded-xl border border-[#d97706]/40 bg-[#d97706]/8 p-3">
              <div className="font-mono text-[10px] font-bold text-[#b45309]">目標生理強度</div>
              <div className="mt-1 text-sm font-extrabold text-[#1a2332]">60–80% HRR</div>
              <p className="mt-0.5 text-[11px] text-[#4e5b6e]">
                或 70–85% HRmax、Borg RPE 14–17（慢性期 &gt;6 個月 CPG；亞急性須醫療篩檢）。
              </p>
            </div>
            <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-3">
              <div className="font-mono text-[10px] font-bold text-[#0f766e]">高重複跨步劑量</div>
              <div className="mt-1 text-sm font-extrabold text-[#1a2332]">最大化步數 + 變異</div>
              <p className="mt-0.5 text-[11px] text-[#4e5b6e]">
                Hornby (2020 JNPT CPG) 建議優先任務特異的真實跨步與障礙／速度變化，而非長期坐姿肌力取代走路。
              </p>
            </div>
            <div className="rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/8 p-3">
              <div className="font-mono text-[10px] font-bold text-[#b91c1c]">安全停損與禁忌</div>
              <div className="mt-1 text-sm font-extrabold text-[#1a2332]">症狀誘發先過關</div>
              <p className="mt-0.5 text-[11px] text-[#4e5b6e]">
                急性／未控制心律不整禁忌！執行中監測 HR、BP、SpO2 ≥ 90% 與頭暈胸痛即降階停損。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
