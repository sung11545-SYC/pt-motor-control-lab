import React, { useState } from 'react';
import {
  Compass,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Stethoscope,
  Zap,
  CheckCircle2,
  Sliders,
  ClipboardList,
  Award,
  Box,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { ChapterId, LearnerRole, LessonId } from '../types/lab';

export interface HomeChapterCardItem {
  chapterId: ChapterId;
  code: string;
  title: string;
  subtitle: string;
  tags: string[];
  accentColor: string;
}

const HOME_CHAPTERS: HomeChapterCardItem[] = [
  {
    chapterId: 1,
    code: 'CH 1',
    title: '動作控制核心理論與任務架構',
    subtitle: 'Constraints · Gentile 16 格 · 因果病歷框架',
    tags: ['制約沙盒', 'Gentile 矩陣', '5 大理論', 'due to / related to'],
    accentColor: '#0d9488',
  },
  {
    chapterId: 2,
    code: 'CH 2',
    title: '脊髓迴路與肌肉張力調控',
    subtitle: 'Ia/Ib/α-γ · 快拉 MAS vs. 慢拉 PROM · 紅旗排查',
    tags: ['Spasticity vs Rigidity', '攣縮鑑別', '正負徵象', '張力紅旗'],
    accentColor: '#4f46e5',
  },
  {
    chapterId: 3,
    code: 'CH 3',
    title: '中樞動作網路與病灶模擬',
    subtitle: '皮質分區 · 基底核繞道 · 小腦比較器',
    tags: ['M1/SMA/PMC/PPC', 'PD 外在線索', 'FTN/HTS/RAM', '中樞鑑別'],
    accentColor: '#d97706',
  },
  {
    chapterId: 4,
    code: 'CH 4',
    title: '姿勢控制與平衡策略',
    subtitle: 'CoM/CoP · 策略時序 · mCTSIB · 11 項平衡工具',
    tags: ['Ankle/Hip/Stepping', 'APA/RPA', 'Dual-Task', 'Pusher SVV'],
    accentColor: '#0f766e',
  },
  {
    chapterId: 5,
    code: 'CH 5',
    title: '移動與伸手抓握控制 × ANPT MAT',
    subtitle: 'STS 動量與躺到坐 · 步態 CPG · 取杯 × BBT/FMA-UE',
    tags: ['STS 任務退階', 'CPG Ia/Ib 門控', '8 建構 4 分期', 'PT-3D-MAT 接軌'],
    accentColor: '#0d9488',
  },
  {
    chapterId: 6,
    code: 'CH 6',
    title: '動作學習與治療處方設計',
    subtitle: '保留曲線 · 練習結構 · 回饋/外在焦點 · 五要素 Plan',
    tags: ['Acquisition≠Retention', 'Blocked/Random', 'OPTIMAL 焦點', 'HIGT & 內隱學習'],
    accentColor: '#4f46e5',
  },
];

type PathwayKey = 'kpt_linear' | 'pgy_deep' | 'preclass_fast';

const PATHWAYS: Record<
  PathwayKey,
  {
    label: string;
    shortTitle: string;
    recommendedChapters: ChapterId[];
    description: string;
    nextActionText: string;
  }
> = {
  kpt_linear: {
    label: '🎓 KPT 大四實習生（循序建構路徑）',
    shortTitle: '建議從 CH 1 → CH 6 依序破關，打造完整臨床推理基礎',
    recommendedChapters: [1, 2, 3, 4, 5, 6],
    description:
      '先建立個體×任務×環境與三層級框架（CH 1），再補齊脊髓張力與中樞病灶（CH 2–3），接續平衡 11 項工具（CH 4）、移動抓握與 ANPT 八建構（CH 5），最後在 CH 6 把所有評估轉為結構化五要素處方計畫 (P)！',
    nextActionText: '適合初入臨床實習、欲系統化矯正病歷流水帳的 UGY 實習生。',
  },
  pgy_deep: {
    label: '🩺 PGY 新進治療師（進階鑑別與處方路徑）',
    shortTitle: '重點強化 CH 2・CH 3・CH 4・CH 5・CH 6 的鑑別與劑量決策',
    recommendedChapters: [2, 3, 4, 5, 6],
    description:
      '切換右上角為「PGY 治療師」後，每個單元自動展開深度 PGY 視角：包含快慢拉區分神經與非神經緊繃（CH 2）、基底核外在繞道（CH 3）、Mini-BESTest/Pusher（CH 4）、FMA-UE 分層與 ANPT 2026（CH 5），以及 HIGT 60–80% HRR 與內隱學習處方（CH 6）。',
    nextActionText: '推薦切為 PGY 身分並直接挑戰各章 Unit 05 裡的 ⭐ PGY 進階題。',
  },
  preclass_fast: {
    label: '⚡ 60 分鐘實體課前速成（課前必備路徑）',
    shortTitle: '聚焦 CH 1（病歷因果）・CH 4/5（任務分析）・CH 6（Plan 五要素）',
    recommendedChapters: [1, 4, 5, 6],
    description:
      '若距離「Clinical Reasoning 進階病歷書寫」實體課時間緊迫，優先完成 CH 1 因果框架、CH 4 姿勢控制與平衡（或 CH 5 移動與伸手抓握）及 CH 6 五要素 Plan，並完成一章的 Case Challenge ＋ 去識別化課前提問單！',
    nextActionText: '記得複製結構化提問紀錄或下載 PNG 通關卡帶到實體課現場。',
  },
};

interface HomeLandingViewProps {
  activeChapter: ChapterId;
  activeLessonId: LessonId;
  completedLessonsByChapter: Record<ChapterId, LessonId[]>;
  chapterTotals: Record<ChapterId, number>;
  solvedQuizCount: number;
  learnerRole: LearnerRole;
  tourCompleted: boolean;
  savedNoteCount: number;
  cloudSyncCode: string;
  onSelectChapter: (ch: ChapterId) => void;
  onChangeRole: (role: LearnerRole) => void;
  onOpenTour: () => void;
  onOpenPreClassSheet: () => void;
  onOpenProgressSync: () => void;
}

export const HomeLandingView: React.FC<HomeLandingViewProps> = ({
  activeChapter,
  activeLessonId,
  completedLessonsByChapter,
  chapterTotals,
  solvedQuizCount,
  learnerRole,
  tourCompleted,
  savedNoteCount,
  cloudSyncCode,
  onSelectChapter,
  onChangeRole,
  onOpenTour,
  onOpenPreClassSheet,
  onOpenProgressSync,
}) => {
  const [selectedPathway, setSelectedPathway] = useState<PathwayKey>(
    learnerRole === 'PGY' ? 'pgy_deep' : 'kpt_linear'
  );

  const chapterIds: ChapterId[] = [1, 2, 3, 4, 5, 6];
  const totalAll = chapterIds.reduce((sum, id) => sum + (chapterTotals[id] ?? 0), 0);
  const totalDone = chapterIds.reduce(
    (sum, id) => sum + (completedLessonsByChapter[id]?.length ?? 0),
    0
  );
  const overallPct = totalAll > 0 ? Math.round((totalDone / totalAll) * 100) : 0;

  const activePath = PATHWAYS[selectedPathway];

  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-5">
      {/* 1. Hero Banner */}
      <section className="blueprint-card relative overflow-hidden rounded-2xl p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d9488]/12 px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-[#0f766e]">
              CSMUH PT CLINICAL EDUCATION · INTERACTIVE MOTOR CONTROL LAB
            </span>
            <h1 className="text-xl font-extrabold tracking-tight text-[#1a2332] sm:text-2xl lg:text-3xl">
              PT Motor Control Lab — 物理治療動作控制互動實驗室
            </h1>
            <p className="max-w-3xl text-xs leading-relaxed text-[#4e5b6e] sm:text-sm">
              專為大四物理治療實習生與新進 PGY 治療師設計的 6 大章節互動自學平台，並作為 60 分鐘「Clinical Reasoning 進階病歷書寫」實體課之課前預習——從動作控制機轉銜接「<strong className="text-[#1a2332]">客觀評估 (O) → 問題分析 (A) → 治療目標 (G) → 處方計畫 (P)</strong>」的完整臨床推理。
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  onSelectChapter(totalDone > 0 || solvedQuizCount > 0 ? activeChapter : 1)
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0d9488] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0f766e] active:scale-[0.99] sm:text-sm"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {totalDone > 0 || solvedQuizCount > 0
                    ? `繼續學習 CH ${activeChapter} · 單元 ${activeLessonId} →`
                    : '開始學習 CH 1 動作控制基礎 →'}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenTour}
                className="relative inline-flex items-center gap-1.5 rounded-xl border border-[#1a2332]/30 bg-[#fdfbf7] px-4 py-2.5 text-xs font-bold text-[#1a2332] shadow-xs transition hover:border-[#0d9488] hover:bg-[#f7f4ec] sm:text-sm"
              >
                <Compass className="h-4 w-4 text-[#0d9488]" />
                <span>🧭 導覽學習（30 秒快速上手）</span>
                {!tourCompleted && (
                  <span className="rounded-full bg-[#d97706] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                    新手推薦
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenPreClassSheet}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#0d9488]/45 bg-[#0d9488]/10 px-4 py-2.5 text-xs font-bold text-[#0f766e] shadow-xs transition hover:bg-[#0d9488]/18 sm:text-sm"
              >
                <ClipboardList className="h-4 w-4" />
                <span>📝 課前提問單 &amp; 總通關卡</span>
                {savedNoteCount > 0 && (
                  <span className="rounded-full bg-[#0d9488] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                    暫存 {savedNoteCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Right Overall Progress Box */}
          <div className="rounded-2xl border border-[#dcd4c3] bg-[#fdfbf7] p-4 space-y-3 lg:col-span-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-wider text-[#4e5b6e]">
                OVERALL PROGRESS · 全系列進度
              </span>
              <span className="rounded bg-[#0d9488]/12 px-2 py-0.5 font-mono text-xs font-extrabold text-[#0f766e]">
                {overallPct}%
              </span>
            </div>
            <div className="text-lg font-extrabold text-[#1a2332]">
              已完成 <span className="font-mono text-[#0d9488]">{totalDone}</span> / {totalAll} 單元
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#e6dfce]">
              <div
                className="h-full rounded-full bg-[#0d9488] transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[#e6dfce] pt-2.5 text-[11px]">
              <span className="text-[#4e5b6e]">目前學習身分：</span>
              <div className="flex items-center gap-1">
                {(['KPT', 'PGY'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => onChangeRole(r)}
                    className={`rounded-md px-2 py-1 text-[10px] font-bold transition ${
                      learnerRole === r
                        ? r === 'PGY'
                          ? 'bg-[#4f46e5] text-white'
                          : 'bg-[#0d9488] text-white'
                        : 'border border-[#dcd4c3] bg-[#f7f4ec] text-[#4e5b6e]'
                    }`}
                  >
                    {r === 'KPT' ? 'UGY 實習生' : 'PGY 治療師'}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e6dfce] pt-2.5 text-[11px]">
              <span className={cloudSyncCode ? 'font-semibold text-[#0f766e]' : 'text-[#4e5b6e]'}>
                {cloudSyncCode
                  ? `☁️ 已雲端同步：${cloudSyncCode}`
                  : '💾 已自動儲存於本機'}
              </span>
              <button
                type="button"
                onClick={onOpenProgressSync}
                className="rounded-lg border border-[#0d9488]/40 bg-[#0d9488]/10 px-2.5 py-1 text-[10px] font-bold text-[#0f766e] transition hover:bg-[#0d9488]/20"
              >
                ☁️ 跨裝置同步
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Guided Learning Pathways */}
      <section className="blueprint-card rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] font-bold tracking-widest text-[#4f46e5]">
              GUIDED LEARNING PATHWAYS · 導覽學習路徑推薦
            </span>
            <h2 className="text-sm font-extrabold text-[#1a2332] sm:text-base">
              不確定該先看哪一章？點選你的學習情境取得推薦順序
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setSelectedPathway('kpt_linear')}
            className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-bold transition ${
              selectedPathway === 'kpt_linear'
                ? 'border-[#0d9488] bg-[#0d9488]/10 text-[#0f766e] ring-1 ring-[#0d9488]'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#f7f4ec]'
            }`}
          >
            <GraduationCap className="h-4 w-4 shrink-0" />
            <span>KPT 大四實習生（循序建構）</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedPathway('pgy_deep')}
            className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-bold transition ${
              selectedPathway === 'pgy_deep'
                ? 'border-[#4f46e5] bg-[#4f46e5]/10 text-[#3730a3] ring-1 ring-[#4f46e5]'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#f7f4ec]'
            }`}
          >
            <Stethoscope className="h-4 w-4 shrink-0" />
            <span>PGY 治療師（進階鑑別與處方）</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedPathway('preclass_fast')}
            className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-bold transition ${
              selectedPathway === 'preclass_fast'
                ? 'border-[#d97706] bg-[#d97706]/10 text-[#b45309] ring-1 ring-[#d97706]'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#f7f4ec]'
            }`}
          >
            <Zap className="h-4 w-4 shrink-0" />
            <span>60 分鐘實體課前速成路線</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3.5 text-xs">
          <div className="space-y-1 max-w-4xl">
            <div className="font-bold text-[#1a2332]">{activePath.shortTitle}</div>
            <p className="leading-relaxed text-[#4e5b6e]">{activePath.description}</p>
            <p className="text-[11px] font-semibold text-[#0f766e]">
              💡 {activePath.nextActionText}
            </p>
          </div>
          {selectedPathway === 'pgy_deep' && learnerRole !== 'PGY' && (
            <button
              type="button"
              onClick={() => onChangeRole('PGY')}
              className="shrink-0 rounded-xl bg-[#4f46e5] px-3 py-2 text-xs font-bold text-white hover:bg-[#4338ca]"
            >
              一鍵切至 PGY 治療師模式
            </button>
          )}
        </div>
      </section>

      {/* 3. 6-Chapter Interactive Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] font-bold tracking-widest text-[#0d9488]">
              6-CHAPTER CURRICULUM · 點擊任一章節進入實驗室
            </span>
            <h2 className="text-base font-extrabold text-[#1a2332] sm:text-lg">
              全系列六大動作控制模組
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {HOME_CHAPTERS.map((ch) => {
            const doneCount = completedLessonsByChapter[ch.chapterId]?.length ?? 0;
            const totalCount = chapterTotals[ch.chapterId] ?? 5;
            const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
            const isRecommended = activePath.recommendedChapters.includes(ch.chapterId);
            const isComplete = doneCount >= totalCount && totalCount > 0;

            return (
              <button
                key={ch.chapterId}
                type="button"
                onClick={() => onSelectChapter(ch.chapterId)}
                className={`blueprint-card group flex flex-col justify-between rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#0d9488] hover:shadow-md ${
                  isRecommended ? 'ring-1 ring-[#0d9488]/30' : ''
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-lg px-2.5 py-0.5 font-mono text-xs font-extrabold text-white"
                      style={{ backgroundColor: ch.accentColor }}
                    >
                      {ch.code}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isRecommended && (
                        <span className="rounded bg-[#4f46e5]/12 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#3730a3]">
                          ★ 路徑推薦
                        </span>
                      )}
                      {isComplete && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-[#0d9488]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#0f766e]">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>已完課</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-[#1a2332] group-hover:text-[#0f766e] sm:text-base">
                      {ch.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] font-semibold text-[#4e5b6e]">
                      {ch.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {ch.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#dcd4c3] bg-[#fdfbf7] px-2 py-0.5 text-[10px] font-medium text-[#334155]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-[#e6dfce] pt-3">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                    <span className="text-[#4e5b6e]">
                      進度：{doneCount} / {totalCount} 單元
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#0f766e] group-hover:translate-x-0.5 transition">
                      <span>進入實驗室</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e6dfce]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: ch.accentColor }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Three-Step Study Flow & PT-3D-MAT Bridge */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <section className="blueprint-card rounded-2xl p-4 sm:p-5 space-y-3 lg:col-span-7">
          <span className="font-mono text-[10px] font-bold tracking-widest text-[#d97706]">
            STUDY WORKFLOW · 建議三步驟學習流程
          </span>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#0f766e]">
                <Sliders className="h-4 w-4" />
                <span>① 操作畫布與驗證</span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#4e5b6e]">
                玩轉參數滑桿與開關，在 QUIZ 通過實驗驗證與 SOAP 除錯題，破除「只背結果」習慣。
              </p>
            </div>
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#4f46e5]">
                <ClipboardList className="h-4 w-4" />
                <span>② 完成病歷四欄推理</span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#4e5b6e]">
                進入每章最後的 Case Challenge，用去識別化病例演練「客觀評估 (O) → 問題分析 (A) → 治療目標 (G) → 處方計畫 (P)」前後呼應。
              </p>
            </div>
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#b45309]">
                <Award className="h-4 w-4" />
                <span>③ 填寫全站 1 份課前提問單</span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#4e5b6e]">
                全系列 6 章統一繳交 1 份提問單（沒寫過病歷也可切換選填合成案例），並下載 PNG 總通關卡進實體課！
              </p>
              <button
                type="button"
                onClick={onOpenPreClassSheet}
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#0f766e] hover:underline"
              >
                <span>開啟統一課前提問單</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </section>

        {/* PT-3D-MAT Extension Reserve Card */}
        <section className="blueprint-card flex flex-col justify-between rounded-2xl border-2 border-[#0d9488]/40 bg-[#0d9488]/5 p-4 sm:p-5 space-y-3 lg:col-span-5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold tracking-wider text-[#0f766e]">
                <Box className="h-3.5 w-3.5" />
                <span>ELECTIVE LAB · 進階選修實作（實體課介紹）</span>
              </span>
              {SITE_CONFIG.pt3dMatUrl ? (
                <span className="rounded bg-[#0d9488] px-2 py-0.5 font-mono text-[9px] font-bold text-white">
                  已開放連結
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded bg-[#e6dfce] px-2 py-0.5 font-mono text-[9px] font-bold text-[#4e5b6e]">
                  <Clock className="h-3 w-3" />
                  <span>部署後開放</span>
                </span>
              )}
            </div>
            <h3 className="text-sm font-extrabold text-[#1a2332] sm:text-base">
              PT-3D-MAT：ANPT 動作觀察與 AI 批判選修平台
            </h3>
            <p className="text-xs leading-relaxed text-[#334155]">
              實體課以本站 6 大章節為主線，並於課堂介紹 <strong>PT-3D-MAT</strong>。想進一步練習影片動作拆解與 AI 盲點批判的同學，可自由選修自主練習（支援內建示範動作或合規去識別化短片）並繳交選修作業。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {SITE_CONFIG.pt3dMatUrl ? (
              <a
                href={SITE_CONFIG.pt3dMatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0d9488] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0f766e]"
              >
                <span>前往 PT-3D-MAT 選修平台</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onSelectChapter(5)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1a2332] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#2a384f]"
              >
                <span>先修 Ch 5：ANPT 2026 與動作控制</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
