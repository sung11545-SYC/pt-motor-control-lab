import React, { useState } from 'react';
import {
  X,
  Compass,
  UserCheck,
  Map,
  Sliders,
  ClipboardCheck,
  Box,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import type { ChapterId, LearnerRole } from '../types/lab';

interface GuidedTourModalProps {
  isOpen: boolean;
  learnerRole: LearnerRole;
  onClose: () => void;
  onCompleteTour: () => void;
  onStartChapter: (ch: ChapterId) => void;
  onSwitchRole: (role: LearnerRole) => void;
}

const TOUR_STEPS = [
  {
    id: 1,
    badge: 'STEP 1 / 5 · 雙軌身分設定',
    title: '選擇你的學習身分：UGY 實習生 vs. PGY 治療師',
    icon: UserCheck,
    color: '#0d9488',
    summary:
      '全站支援雙軌自學。切換為 PGY 治療師後，系統會自動展開進階機轉洞見、進階量表（如 Mini-BESTest、FMA-UE、HIGT）與病歷挑戰題！',
    bullets: [
      'UGY 實習生：專注核心動作控制機制、床邊量表判讀與「客觀評估 (O) → 問題分析 (A) → 治療目標 (G) → 處方計畫 (P)」連貫寫作。',
      'PGY 治療師：額外納入多重鑑別、MDC/MCID 目標設計、HIGT 強度與內隱/外顯策略分析。',
      '上方工具列可隨時切換「雙語 / 繁中 / EN」，配合臨床或課堂閱讀習慣。',
    ],
  },
  {
    id: 2,
    badge: 'STEP 2 / 5 · 六大章節地圖',
    title: '由機轉到治療處方：CH 1 → CH 6 系統化學習路徑',
    icon: Map,
    color: '#4f46e5',
    summary:
      '六個章節不是零散講義，而是一條完整的「物理治療臨床推理鏈」——每個章節互相銜接，建議依序或依輪訓需求修習。',
    bullets: [
      'CH 1–3（基礎推理）：制約理論與任務矩陣 → 脊髓迴路與快慢拉張力 → 皮質/基底核/小腦病灶鑑別。',
      'CH 4–5（臨床任務）：姿勢平衡 11 項工具模板 → 坐到站/步態 CPG/伸手抓握 × ANPT MAT (2026) 八建構。',
      'CH 6（治療處方）：把所有評估轉為結構化「處方計畫 (P) 五要素」（含練習結構、回饋遞減、外在焦點與 HIGT）。',
    ],
  },
  {
    id: 3,
    badge: 'STEP 3 / 5 · 互動實驗室四分頁',
    title: '左側玩互動實驗室 × 右側四分頁驗證觀念',
    icon: Sliders,
    color: '#d97706',
    summary:
      '進入任一單元後，左側是即時參數與 SVG 互動畫布，右側有四個功能分頁陪你一步步推導並即時驗證！',
    bullets: [
      'OVERVIEW（核心重點）：濃縮 3 個關鍵機轉、臨床病歷連結（Pearl）與對應的標準評估工具卡。',
      'TRY IT（預設情境）：一鍵套用標準臨床對照組／病態組，直接連動左側動畫與圖表。',
      'SIGNALS（即時遙測）＆ QUIZ（測驗驗證）：調整參數達成目標條件即可通過實驗驗證，並挑戰 SOAP 病歷除錯（Audit）。',
    ],
  },
  {
    id: 4,
    badge: 'STEP 4 / 5 · 實戰病例與全站提問單',
    title: 'Case Challenge 臨床推理 ＋ 全站統一 1 份課前提問單',
    icon: ClipboardCheck,
    color: '#0f766e',
    summary:
      '每章最後都有去識別化病例演練，可順手記下 1 個疑惑；全系列 6 章只需填寫「1 份全站課前提問單」並下載總通關卡即可！',
    bullets: [
      '個資保護規範：請務必只填匿名代號，嚴禁輸入真實中文姓名、學號或病人個資。',
      '貼心分流：還沒寫過幾份病歷的剛報到實習生，Q2 可直接切換改選「合成案例概念」提問！',
    ],
  },
  {
    id: 5,
    badge: 'STEP 5 / 5 · 進階選修延伸',
    title: '從機制理論走向動作觀察：PT-3D-MAT 進階選修平台',
    icon: Box,
    color: '#1a2332',
    summary:
      '實體課程以本站 6 大章節為主線，並會於課堂介紹 PT-3D-MAT。完成 Ch 5 的 ANPT (2026) 四分期 × 八大建構後，想深入練習的同學可自由選修並繳交作業。',
    bullets: [
      '在本站扎實建立「客觀評估 (O) → 問題分析 (A) → 治療目標 (G) → 處方計畫 (P)」臨床推理，再依興趣至 PT-3D-MAT 練習動作拆解與 AI 盲點批判。',
      'PT-3D-MAT 支援內建示範動作與本機去識別化影片分析（影片不上傳雲端）；上線後將於首頁與 Ch 5 啟用一鍵前往按鈕。',
    ],
  },
];

export const GuidedTourModal: React.FC<GuidedTourModalProps> = ({
  isOpen,
  learnerRole,
  onClose,
  onCompleteTour,
  onStartChapter,
  onSwitchRole,
}) => {
  const [stepIdx, setStepIdx] = useState(0);

  if (!isOpen) return null;

  const current = TOUR_STEPS[stepIdx] ?? TOUR_STEPS[0];
  const IconComp = current.icon;
  const isFirst = stepIdx === 0;
  const isLast = stepIdx === TOUR_STEPS.length - 1;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-[#1a2332]/60 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guided-tour-title"
    >
      <div className="blueprint-card flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl sm:max-h-[90vh] sm:rounded-2xl">
        {/* Sticky Header */}
        <div className="flex shrink-0 items-start justify-between gap-2 border-b border-[#dcd4c3] bg-[#fdfbf7] px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0d9488]/15 text-[#0f766e]">
              <Compass className="h-4 w-4" />
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold tracking-wider text-[#0f766e]">
                {current.badge}
              </span>
              <h2 id="guided-tour-title" className="text-sm sm:text-base font-extrabold text-[#1a2332]">
                {current.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉導覽學習"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#4e5b6e] hover:bg-[#efeae0]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="thin-scroll flex-1 overflow-y-auto px-4 py-3 sm:px-6 sm:py-4">

        {/* Stepper Dots */}
        <div className="mt-3 flex items-center justify-center gap-2">
          {TOUR_STEPS.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              aria-label={`跳至第 ${idx + 1} 步`}
              className={`h-2 rounded-full transition-all ${
                idx === stepIdx
                  ? 'w-7 bg-[#0d9488]'
                  : idx < stepIdx
                    ? 'w-2.5 bg-[#0d9488]/45'
                    : 'w-2.5 bg-[#dcd4c3]'
              }`}
            />
          ))}
        </div>

        {/* Main Card Body */}
        <div className="mt-3.5 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-4 space-y-3">
          <div className="flex items-start gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
              style={{ backgroundColor: current.color }}
            >
              <IconComp className="h-5 w-5" />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed font-semibold text-[#1a2332]">
              {current.summary}
            </p>
          </div>

          <ul className="space-y-2 rounded-xl border border-[#e6dfce] bg-[#f7f4ec] p-3 text-xs leading-relaxed text-[#334155]">
            {current.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0d9488]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Inline quick role switch on Step 1 */}
          {isFirst && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#4f46e5]/30 bg-[#4f46e5]/6 p-2.5 text-xs">
              <span className="font-bold text-[#312e81]">現在就能先切換體驗你的身分：</span>
              <div className="flex items-center gap-1.5">
                {(['KPT', 'PGY'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => onSwitchRole(r)}
                    className={`rounded-lg px-3 py-1 font-bold transition ${
                      learnerRole === r
                        ? r === 'PGY'
                          ? 'bg-[#4f46e5] text-white'
                          : 'bg-[#0d9488] text-white'
                        : 'border border-[#dcd4c3] bg-[#fdfbf7] text-[#334155]'
                    }`}
                  >
                    {r === 'KPT' ? 'UGY 實習生 (KPT)' : 'PGY 治療師 (PGY)'}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        </div>

        {/* Sticky Footer Actions */}
        <div className="safe-bottom flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#dcd4c3] bg-[#fdfbf7] px-4 py-3 sm:px-6">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] px-3 py-2 text-xs font-bold text-[#334155] transition hover:bg-[#efeae0] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>上一步</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {isLast ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onCompleteTour();
                    onClose();
                  }}
                  className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 text-xs font-bold text-[#334155] hover:bg-[#f7f4ec]"
                >
                  完成導覽留在首頁
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onCompleteTour();
                    onClose();
                    onStartChapter(1);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#0d9488] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0f766e]"
                >
                  <span>完成導覽並進入 CH 1</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))}
                className="inline-flex items-center gap-1 rounded-xl bg-[#1a2332] px-4 py-2 text-xs font-bold text-white hover:bg-[#2a384f]"
              >
                <span>下一步</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
