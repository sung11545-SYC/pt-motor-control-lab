import React from 'react';
import { Volume2, MessageSquareQuote, AlertCircle } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type FeedbackCanvasView = 'guidance_meter' | 'cue_translator';

interface FeedbackFocusCanvasProps {
  activeView: FeedbackCanvasView;
  feedbackFreqPct: number;
  focusMode: 'internal' | 'external';
  selectedTaskIdx: number;
  onChangeView: (v: FeedbackCanvasView) => void;
  onChangeFeedbackFreq: (pct: number) => void;
  onChangeFocusMode: (m: 'internal' | 'external') => void;
  onSelectTaskIdx: (idx: number) => void;
  languageMode: LanguageMode;
}

const CUE_TASKS = [
  {
    name: '坐到站 (STS)',
    internal: '❌ 內在焦點：「用力收縮你的股四頭肌和臀肌，再把膝蓋打直站起來！」',
    external: '✅ 外在焦點：「朝前方目標點傾身，再用雙腳把地板穩穩往下踩直站起來！」',
    why: '關注「前方目標點與把地板往下踩」，避免監控肌肉關節導致的動作僵硬（Constrained Action）。',
  },
  {
    name: '步行擺盪與步距',
    internal: '❌ 內在焦點：「右腳髖屈肌收縮抬高，脛前肌勾起來，膝蓋微彎往前甩！」',
    external: '✅ 外在焦點：「想像輕鬆跨過面前這條橘色膠帶，輕輕踩中前方的圓點！」',
    why: '外在目標點自動整理整個下肢協同與 CPG 時序，步長更自然且不佔工作記憶。',
  },
  {
    name: 'ANPT 取杯倒水',
    internal: '❌ 內在焦點：「不要聳斜方肌，把三角肌往前帶，再打開你的肱三頭肌伸手肘！」',
    external: '✅ 外在焦點：「背輕貼椅背，只用手去握住桌前那個水杯並把水穩穩倒進旁邊杯子！」',
    why: '限制身體不往前靠之餘，把注意焦點放在「杯子」本身，大幅提升伸手平順度（Smoothness）。',
  },
];

export const FeedbackFocusCanvas: React.FC<FeedbackFocusCanvasProps> = ({
  activeView,
  feedbackFreqPct,
  focusMode,
  selectedTaskIdx,
  onChangeView,
  onChangeFeedbackFreq,
  onChangeFocusMode,
  onSelectTaskIdx,
  languageMode,
}) => {
  const selfErrorDetection = Math.min(96, Math.max(15, Math.round(105 - feedbackFreqPct * 0.85)));
  const dependencyRisk = Math.min(96, Math.round(feedbackFreqPct * 0.92));
  const currentTask = CUE_TASKS[selectedTaskIdx] ?? CUE_TASKS[0];

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[#0d9488]">
            CH 6 · UNIT 03 · GUIDANCE HYPOTHESIS × OPTIMAL THEORY
          </span>
          <h2 className="text-base font-extrabold text-[#1a2332]">
            回饋遞減（不當拐杖）× Wulf OPTIMAL 外在焦點口令
            {languageMode === 'bilingual' && (
              <span className="ml-2 text-xs font-medium text-[#4e5b6e]">
                Faded / Bandwidth Feedback &amp; External Focus
              </span>
            )}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangeView('guidance_meter')}
            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              activeView === 'guidance_meter'
                ? 'border-[#1a2332] bg-[#1a2332] text-white'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155]'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>① 回饋頻率與引導依賴儀</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeView('cue_translator')}
            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              activeView === 'cue_translator'
                ? 'border-[#0d9488] bg-[#0d9488] text-white'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155]'
            }`}
          >
            <MessageSquareQuote className="h-3.5 w-3.5" />
            <span>② 內在→外在口令轉換器</span>
          </button>
        </div>
      </div>

      {activeView === 'guidance_meter' ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* SVG Guidance Dependency Chart */}
          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-6">
            <svg viewBox="0 0 360 175" className="w-full" aria-label="Guidance Hypothesis Chart">
              <rect x="4" y="4" width="352" height="167" rx="10" fill="#f7f4ec" stroke="#e6dfce" />
              <text x="180" y="21" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1a2332">
                外在回饋頻率 vs. 自我偵錯與依賴風險
              </text>

              <line x1="42" y1="138" x2="322" y2="138" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="42" y1="34" x2="42" y2="138" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Error detection (decreases as feedback -> 100%) */}
              <path d="M46,44 L318,128" fill="none" stroke="#0d9488" strokeWidth="3" />
              <text x="115" y="46" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0f766e">
                大腦自我偵錯（綠）
              </text>

              {/* Guidance dependency (rises sharply toward 100%) */}
              <path
                d="M46,130 L318,42"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.8"
                strokeDasharray="4 3"
              />
              <text x="248" y="46" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#dc2626">
                治療師依賴風險（紅）
              </text>

              {/* Live marker X */}
              {(() => {
                const t = (feedbackFreqPct - 10) / 90;
                const mx = 46 + t * 272;
                const errY = 44 + t * 84;
                const depY = 130 - t * 88;
                return (
                  <g>
                    <line x1={mx} y1="34" x2={mx} y2="138" stroke="#4f46e5" strokeWidth="2" />
                    <circle cx={mx} cy={errY} r="4.5" fill="#0d9488" stroke="#ffffff" strokeWidth="1.5" />
                    <circle cx={mx} cy={depY} r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
                  </g>
                );
              })()}

              <text x="180" y="160" textAnchor="middle" fontSize="7.8" fill="#4e5b6e">
                100% 隨時提示雖能當下矯姿，卻會取代內在感覺比對造成依賴！
              </text>
            </svg>
          </div>

          {/* Controls & Scheduling Rules */}
          <div className="flex flex-col justify-between gap-2 md:col-span-6">
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 space-y-2 text-xs">
              <div className="flex items-center justify-between font-bold text-[#1a2332]">
                <span>外在回饋頻率 (Feedback Frequency)</span>
                <span className="font-mono text-[#4f46e5]">{feedbackFreqPct}%</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="降低回饋頻率"
                  onClick={() => onChangeFeedbackFreq(Math.max(10, feedbackFreqPct - 5))}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
                >
                  −
                </button>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={feedbackFreqPct}
                  onChange={(e) => onChangeFeedbackFreq(Number(e.target.value))}
                  className="w-full accent-[#0d9488]"
                  aria-label="External feedback frequency percentage"
                />
                <button
                  type="button"
                  aria-label="提高回饋頻率"
                  onClick={() => onChangeFeedbackFreq(Math.min(100, feedbackFreqPct + 5))}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
                >
                  +
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => onChangeFeedbackFreq(100)}
                  className="rounded-lg border border-[#dc2626]/40 bg-[#dc2626]/10 px-2 py-1 text-[11px] font-bold text-[#991b1b]"
                >
                  100% 連續提醒
                </button>
                <button
                  type="button"
                  onClick={() => onChangeFeedbackFreq(30)}
                  className="rounded-lg border border-[#0d9488]/40 bg-[#0d9488]/10 px-2 py-1 text-[11px] font-bold text-[#0f766e]"
                >
                  30% Faded 遞減
                </button>
                <button
                  type="button"
                  onClick={() => onChangeFeedbackFreq(20)}
                  className="rounded-lg border border-[#4f46e5]/40 bg-[#4f46e5]/10 px-2 py-1 text-[11px] font-bold text-[#3730a3]"
                >
                  20% Bandwidth 頻寬
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                <div className="rounded-lg bg-[#f7f4ec] p-2">
                  自我偵錯：<strong className="text-[#0f766e]">{selfErrorDetection}%</strong>
                </div>
                <div className="rounded-lg bg-[#f7f4ec] p-2">
                  拐杖依賴風險：<strong className="text-[#dc2626]">{dependencyRisk}%</strong>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#d97706]/40 bg-[#d97706]/8 p-2.5 text-[11px] leading-relaxed text-[#78350f]">
              <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>臨床例外原則（何時仍須給較高頻率 KP／觸覺？）</span>
              </div>
              當個案伴隨嚴重感覺喪失、Pusher 傾倒或高跌倒風險時，初期須給足即時安全引導與結果知識（KR），但 <strong>SOAP Plan 必須寫明何時遞減（Faded）或轉為自我控制（Self-Controlled）</strong>！
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Task Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {CUE_TASKS.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                onClick={() => onSelectTaskIdx(idx)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  selectedTaskIdx === idx
                    ? 'border-[#0d9488] bg-[#0d9488]/15 text-[#0f766e]'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155]'
                }`}
              >
                {t.name}
              </button>
            ))}
            <div className="ml-auto flex gap-1.5">
              <button
                type="button"
                onClick={() => onChangeFocusMode('internal')}
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                  focusMode === 'internal'
                    ? 'border-[#dc2626] bg-[#dc2626] text-white'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#4e5b6e]'
                }`}
              >
                內在焦點
              </button>
              <button
                type="button"
                onClick={() => onChangeFocusMode('external')}
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                  focusMode === 'external'
                    ? 'border-[#0d9488] bg-[#0d9488] text-white'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#4e5b6e]'
                }`}
              >
                外在焦點 (推薦)
              </button>
            </div>
          </div>

          {/* Cue Comparison Card */}
          <div
            className={`rounded-xl border p-3.5 text-xs space-y-2 ${
              focusMode === 'external'
                ? 'border-[#0d9488]/50 bg-[#0d9488]/8 text-[#134e4a]'
                : 'border-[#dc2626]/40 bg-[#dc2626]/8 text-[#7f1d1d]'
            }`}
          >
            <div className="font-mono text-[10px] font-bold">
              {focusMode === 'external'
                ? 'OPTIMAL THEORY · EXTERNAL FOCUS CUE'
                : 'CONSTRAINED ACTION · INTERNAL FOCUS CUE'}
            </div>
            <p className="text-sm font-extrabold">
              {focusMode === 'external' ? currentTask.external : currentTask.internal}
            </p>
            <p className="text-[11px] opacity-90">{currentTask.why}</p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-[11px]">
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5">
              <strong className="text-[#0f766e]">1. 外在焦點 (External Focus)</strong>
              <p className="mt-0.5 text-[#4e5b6e]">聚焦環境標記或動作結果，釋放自動化控制。</p>
            </div>
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5">
              <strong className="text-[#4f46e5]">2. 自主支持 (Autonomy)</strong>
              <p className="mt-0.5 text-[#4e5b6e]">讓個案自選 PSFS 目標或決定何時要提示（Self-Control）。</p>
            </div>
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5">
              <strong className="text-[#b45309]">3. 正向預期 (Enhanced Expectancies)</strong>
              <p className="mt-0.5 text-[#4e5b6e]">用退階設定合理成功基準，維持多巴胺獎勵與動機。</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
