import React from 'react';
import { TrendingUp, Sparkles, BrainCircuit } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type LearningStrategyMode =
  | 'crutch_blocked'
  | 'optimal_challenge'
  | 'stages_neuro';

interface LearningCurveCanvasProps {
  mode: LearningStrategyMode;
  feedbackFaded: boolean;
  randomPractice: boolean;
  onChangeMode: (m: LearningStrategyMode) => void;
  onToggleFeedbackFaded: () => void;
  onToggleRandomPractice: () => void;
  languageMode: LanguageMode;
}

const STAGES_3 = [
  {
    step: '1. 認知期 (Cognitive)',
    gentile: 'Gentile Stage 1｜摸索動作概念與環境區辨',
    focus: '需大量專注與嘗試錯誤，表現起伏大',
    tx: '處方：簡化環境（Closed）＋ 固定練習 ＋ 適度 KP 幫建立意象。',
    color: '#d97706',
  },
  {
    step: '2. 連結期 (Associative)',
    gentile: 'Gentile Stage 2｜精煉、穩定與調適遷移',
    focus: '動作變順、能量消耗降，開始能自我偵錯',
    tx: '處方：轉為變異／隨機練習 ＋ 漸減回饋（Faded）＋ 外在焦點。',
    color: '#0d9488',
  },
  {
    step: '3. 自動期 (Autonomous)',
    gentile: 'Skillful & Dual-Task Ready｜自動多工表現',
    focus: '幾乎不耗工作記憶，能邊走路邊算數或避開人群',
    tx: '處方：開放環境（Open）＋ 雙重任務干擾 ＋ 高強度耐力遷移。',
    color: '#4f46e5',
  },
];

export const LearningCurveCanvas: React.FC<LearningCurveCanvasProps> = ({
  mode,
  feedbackFaded,
  randomPractice,
  onChangeMode,
  onToggleFeedbackFaded,
  onToggleRandomPractice,
  languageMode,
}) => {
  const showStages = mode === 'stages_neuro';
  const crossoverUnlocked = randomPractice && feedbackFaded;

  const liveCurvePath = crossoverUnlocked
    ? 'M44,142 Q96,120 142,102 T206,82 L238,76 Q292,56 348,44'
    : randomPractice || feedbackFaded
      ? 'M44,142 Q96,105 142,84 T206,66 L238,88 Q292,94 348,88'
      : 'M44,142 Q90,74 142,54 T206,44 L238,108 Q292,126 348,132';

  const statusText = crossoverUnlocked
    ? '✓ 保留黃金交叉達標！練習期雖略慢（適當難度），但 24h 後保留與新環境遷移徹底反超！'
    : randomPractice || feedbackFaded
      ? '已加入單項挑戰——再同時開啟另一項開關，才能同時穩固「自我偵錯」與「跨情境遷移」!'
      : '小心「練習順手的錯覺」：100% 隨時提醒＋固定單一情境讓當下分數飆高，一撤掉提示便大幅退步！';

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[#0d9488]">
            CH 6 · UNIT 01 · ACQUISITION ≠ RETENTION / TRANSFER LAB
          </span>
          <h2 className="text-base font-extrabold text-[#1a2332]">
            表現 ≠ 真正學會：治療期 vs. 隔日保留與神經可塑性
            {languageMode === 'bilingual' && (
              <span className="ml-2 text-xs font-medium text-[#4e5b6e]">
                Performance vs. Retention &amp; Neuroplasticity
              </span>
            )}
          </h2>
        </div>

        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
            crossoverUnlocked
              ? 'bg-[#0d9488]/15 text-[#0f766e]'
              : 'bg-[#dc2626]/12 text-[#b91c1c]'
          }`}
        >
          {crossoverUnlocked
            ? 'RETENTION CROSSOVER UNLOCKED'
            : 'ACQUISITION ILLUSION RISK'}
        </span>
      </div>

      {/* Mode Switchers */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onChangeMode('crutch_blocked')}
          className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            mode === 'crutch_blocked'
              ? 'border-[#1a2332] bg-[#1a2332] text-white'
              : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#f7f4ec]'
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          <span>情境 ①：高提示假性進步曲線</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeMode('optimal_challenge')}
          className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            mode === 'optimal_challenge'
              ? 'border-[#0d9488] bg-[#0d9488] text-white'
              : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#f7f4ec]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>情境 ②：適當難度黃金交叉</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeMode('stages_neuro')}
          className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            mode === 'stages_neuro'
              ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
              : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#f7f4ec]'
          }`}
        >
          <BrainCircuit className="h-3.5 w-3.5" />
          <span>學習三階段 × 神經可塑性 4 原則</span>
        </button>
      </div>

      {showStages ? (
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
          {STAGES_3.map((st) => (
            <div
              key={st.step}
              className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs space-y-1.5"
            >
              <div className="font-mono text-[11px] font-extrabold" style={{ color: st.color }}>
                {st.step}
              </div>
              <div className="text-[11px] font-semibold text-[#1a2332]">{st.gentile}</div>
              <p className="text-[11px] text-[#4e5b6e]">{st.focus}</p>
              <div className="rounded-lg bg-[#f7f4ec] p-2 text-[11px] font-semibold text-[#1e293b]">
                {st.tx}
              </div>
            </div>
          ))}
          <div className="md:col-span-3 rounded-xl border border-[#4f46e5]/30 bg-[#4f46e5]/6 p-3 text-xs text-[#312e81]">
            <strong>PGY 神經可塑性核心（Kleim &amp; Jones 2008 × HIGT CPG）：</strong>
            ① <strong>特異性（Specificity）</strong>練站走才會站走；② <strong>足夠強度（Intensity）</strong>慢性期（&gt;6 個月）穩定中風／iSCI／TBI 達 60–80% HRR（Borg RPE 14–17；Hornby 2020 CPG），亞急性穩定者亦須在嚴格醫療篩檢下推進；③ <strong>高重複數（Repetition）</strong>；④ <strong>顯著性（Salience）</strong>用 PSFS 自選生活目標才會驅動真實遷移！
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Dual-Phase Curve SVG */}
          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-7">
            <svg viewBox="0 0 380 190" className="w-full" aria-label="Acquisition vs Retention Transfer Curve">
              <rect x="4" y="4" width="372" height="182" rx="10" fill="#f7f4ec" stroke="#e6dfce" />

              {/* Left & Right phase highlights */}
              <rect x="38" y="26" width="176" height="122" rx="4" fill="#ffffff" fillOpacity="0.55" />
              <rect x="226" y="26" width="132" height="122" rx="4" fill="#0d9488" fillOpacity="0.06" />

              <text x="126" y="20" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#334155">
                治療練習期 (Acquisition)
              </text>
              <text x="292" y="20" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f766e">
                24h 保留 &amp; 社區遷移
              </text>

              {/* Axes */}
              <line x1="38" y1="148" x2="358" y2="148" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="38" y1="28" x2="38" y2="148" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="220" y1="26" x2="220" y2="152" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />

              <text x="20" y="92" textAnchor="middle" fontSize="8" fill="#4e5b6e" transform="rotate(-90 20 92)">
                動作表現 / 成功率
              </text>

              {/* Crutch reference dashed curve */}
              <path
                d="M44,142 Q90,70 142,50 T206,40 L238,112 Q292,130 348,136"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2.2"
                strokeDasharray="5 4"
              />
              <text x="128" y="42" textAnchor="middle" fontSize="7.8" fill="#64748b">
                100% 隨時口頭＋單一情境（虛線）
              </text>

              {/* Live student strategy curve */}
              <path
                d={liveCurvePath}
                fill="none"
                stroke={crossoverUnlocked ? '#0d9488' : '#d97706'}
                strokeWidth="3.2"
              />
              <circle
                cx="348"
                cy={crossoverUnlocked ? 44 : randomPractice || feedbackFaded ? 88 : 132}
                r="4.5"
                fill={crossoverUnlocked ? '#0d9488' : '#dc2626'}
              />

              <text
                x="292"
                y={crossoverUnlocked ? 36 : 102}
                textAnchor="middle"
                fontSize="8"
                fontWeight="bold"
                fill={crossoverUnlocked ? '#0f766e' : '#b45309'}
              >
                {crossoverUnlocked
                  ? '✓ 真正學會：留存與遷移反超!'
                  : '無提示時表現驟降（拐杖效應）'}
              </text>

              <text x="195" y="172" textAnchor="middle" fontSize="8" fill="#4e5b6e">
                治療師評估標準不能只看「當下治療室做得順」，要驗 24 小時保留與跨環境遷移！
              </text>
            </svg>
          </div>

          {/* Interactive Strategy Toggles */}
          <div className="flex flex-col justify-between gap-2 md:col-span-5">
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 space-y-2">
              <div className="font-mono text-[10px] font-bold text-[#1a2332]">
                調整練習配方（開啟雙挑戰解鎖黃金交叉）
              </div>
              <button
                type="button"
                onClick={onToggleRandomPractice}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-bold transition ${
                  randomPractice
                    ? 'border-[#0d9488] bg-[#0d9488]/12 text-[#0f766e]'
                    : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
                }`}
              >
                <span>① 導入隨機／變異練習 (Contextual Interference)</span>
                <span className="font-mono text-[10px]">
                  {randomPractice ? 'ON · RANDOM' : 'OFF · BLOCKED'}
                </span>
              </button>
              <button
                type="button"
                onClick={onToggleFeedbackFaded}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-bold transition ${
                  feedbackFaded
                    ? 'border-[#4f46e5] bg-[#4f46e5]/12 text-[#3730a3]'
                    : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
                }`}
              >
                <span>② 遞減回饋＋外在焦點 (Faded + External)</span>
                <span className="font-mono text-[10px]">
                  {feedbackFaded ? 'ON · FADED' : 'OFF · 100% CUE'}
                </span>
              </button>
            </div>

            <div
              className={`rounded-xl border p-3 text-xs leading-relaxed ${
                crossoverUnlocked
                  ? 'border-[#0d9488]/40 bg-[#0d9488]/8 text-[#134e4a]'
                  : 'border-[#d97706]/40 bg-[#d97706]/10 text-[#78350f]'
              }`}
            >
              <div className="font-mono text-[10px] font-bold">LAB TELEMETRY</div>
              <p className="mt-1">{statusText}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
