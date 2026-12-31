import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Play,
  Activity,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Eye,
  GraduationCap,
  Wrench,
  RotateCcw,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { ASSESSMENT_TOOLS } from '../data/assessments';
import { CollapsibleSection } from './CollapsibleSection';
import type {
  AuditQuizItem,
  InspectorTab,
  LabVerifyQuizItem,
  LanguageMode,
  LearnerRole,
  LessonDefinition,
  LessonId,
  MatchingQuizItem,
  McqQuizItem,
  SoapRowKey,
} from '../types/lab';
import { tSplit, tText } from '../utils/i18n';

interface RightInspectorProps {
  lesson: LessonDefinition;
  activeTab: InspectorTab;
  onChangeTab: (tab: InspectorTab) => void;
  mobileView?: 'learn' | 'lab' | 'quiz';
  onSwitchToLab?: () => void;
  onSwitchToQuiz?: () => void;
  activeActionId: string;
  onTriggerAction: (actionId: string) => void;
  signalsNode: React.ReactNode;
  languageMode: LanguageMode;
  learnerRole: LearnerRole;
  instructorMode: boolean;
  solvedQuizIds: string[];
  mcqSelections: Record<string, number>;
  isCompleted: boolean;
  labVerifyState: {
    unit1_cane_los: boolean;
    ch1_unit1_constraints: boolean;
    ch2_unit1_umn_hyperreflexia: boolean;
    ch2_unit3_mixed_mas_prom: boolean;
    ch3_unit1_ppc_apraxia: boolean;
    ch3_unit2_bg_cue_bypass: boolean;
    ch5_unit1_sts_regression: boolean;
    ch5_unit2_cpg_gating: boolean;
    ch6_unit1_retention_crossover: boolean;
    ch6_unit2_practice_match: boolean;
  };
  onMarkQuizSolved: (
    quizId: string,
    isCorrect: boolean,
    conceptTag: string,
    selectedIndex?: number
  ) => void;
  onMarkLessonComplete: (lessonId: LessonId) => void;
  onNextLesson?: () => void;
}

export const RightInspector: React.FC<RightInspectorProps> = ({
  lesson,
  activeTab,
  onChangeTab,
  mobileView,
  onSwitchToLab,
  onSwitchToQuiz,
  activeActionId,
  onTriggerAction,
  signalsNode,
  languageMode,
  learnerRole,
  instructorMode,
  solvedQuizIds,
  mcqSelections,
  isCompleted,
  labVerifyState,
  onMarkQuizSolved,
  onMarkLessonComplete,
  onNextLesson,
}) => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [labFeedback, setLabFeedback] = useState<Record<string, string>>({});

  // Matching quiz local state: { [quizId]: { selectedLeftId, matchedIds, errorPair, retried } }
  const [matchingState, setMatchingState] = useState<
    Record<
      string,
      {
        selectedLeftId: string | null;
        matchedIds: string[];
        errorPair: string | null;
        retried?: boolean;
      }
    >
  >({});

  // Audit quiz local state: { [quizId]: { pickedRow, pickedFix, checked, retried } }
  const [auditState, setAuditState] = useState<
    Record<
      string,
      {
        pickedRow: SoapRowKey | null;
        pickedFix: number | null;
        checked: boolean;
        retried?: boolean;
      }
    >
  >({});

  // Click-to-expand state for tool cards (all devices collapsed by default)
  const [expandedPgyInsight, setExpandedPgyInsight] = useState<Record<number, boolean>>({});
  const [expandedTools, setExpandedTools] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setExpandedPgyInsight({});
    setExpandedTools({});
  }, [learnerRole]);

  const activeAction =
    lesson.tryItActions.find((a) => a.id === activeActionId) ??
    lesson.tryItActions[0];

  const linkedTools = useMemo(
    () => (lesson.assessmentToolIds ?? []).map((id) => ASSESSMENT_TOOLS[id]).filter(Boolean),
    [lesson.assessmentToolIds]
  );

  const quizItems = lesson.quizItems ?? [];

  const checkAllLessonSolved = (extraQuizId?: string) => {
    const allDone =
      quizItems.length > 0 &&
      quizItems.every(
        (q) => q.id === extraQuizId || solvedQuizIds.includes(q.id)
      );
    if (allDone) {
      onMarkLessonComplete(lesson.id);
    }
  };

  const tabs: Array<{ id: InspectorTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'OVERVIEW', icon: <BookOpen className="h-3.5 w-3.5" /> },
    { id: 'try', label: 'TRY IT', icon: <Play className="h-3.5 w-3.5" /> },
    { id: 'signals', label: 'SIGNALS', icon: <Activity className="h-3.5 w-3.5" /> },
    { id: 'quiz', label: 'QUIZ', icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
  ];

  const titleObj = tSplit(lesson.title, languageMode);

  const renderMcq = (q: McqQuizItem, idx: number) => {
    const selected = mcqSelections[q.id];
    const hasAnswered = selected !== undefined;
    const isRevealed = !instructorMode || revealedIds[q.id];
    const isCorrect = selected === q.correctIndex;

    return (
      <div key={q.id} className="space-y-2.5 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-bold text-[#0d9488]">
            CHECKPOINT {idx + 1} · MCQ
          </span>
          <span className="font-mono text-[10px] text-[#7b8696]">
            {tText(q.conceptTag, languageMode)}
          </span>
        </div>

        <p className="text-xs font-bold leading-relaxed text-[#1a2332]">
          {tText(q.prompt, languageMode)}
        </p>

        <div className="space-y-1.5">
          {q.options.map((opt, optIdx) => {
            const chosen = selected === optIdx;
            const showRight = isRevealed && hasAnswered && optIdx === q.correctIndex;
            const showWrong = isRevealed && chosen && optIdx !== q.correctIndex;

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => {
                  const ok = optIdx === q.correctIndex;
                  onMarkQuizSolved(q.id, ok, tText(q.conceptTag, 'zh'), optIdx);
                  if (ok) checkAllLessonSolved(q.id);
                }}
                className={`flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                  showRight
                    ? 'border-[#0d9488] bg-[#0d9488]/15 font-semibold text-[#134e4a]'
                    : showWrong
                      ? 'border-[#dc2626] bg-[#dc2626]/12 text-[#7f1d1d]'
                      : chosen
                        ? 'border-[#1a2332] bg-[#1a2332]/8 font-semibold text-[#1a2332]'
                        : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#efeae0]'
                }`}
              >
                <span className="mt-0.5 font-mono text-[10px] font-bold">
                  {String.fromCharCode(65 + optIdx)}.
                </span>
                <span>{tText(opt, languageMode)}</span>
              </button>
            );
          })}
        </div>

        {instructorMode && !revealedIds[q.id] && (
          <button
            type="button"
            onClick={() => setRevealedIds((p) => ({ ...p, [q.id]: true }))}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#d97706] py-1.5 text-xs font-bold text-white hover:bg-[#b45309]"
          >
            <Eye className="h-3.5 w-3.5" /> 顯示正解與臨床解析
          </button>
        )}

        {hasAnswered && isRevealed && (
          <div
            className={`rounded-lg border p-2.5 text-xs leading-relaxed ${
              isCorrect
                ? 'border-[#0d9488]/40 bg-[#0d9488]/10 text-[#134e4a]'
                : 'border-[#dc2626]/40 bg-[#dc2626]/10 text-[#7f1d1d]'
            }`}
          >
            <div className="mb-1 flex items-center gap-1 font-bold">
              {isCorrect ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0d9488]" />
              ) : (
                <AlertCircle className="h-3.5 w-3.5 text-[#dc2626]" />
              )}
              <span>{isCorrect ? '判讀正確！' : '再調整思考看看！'}</span>
            </div>
            {tText(q.rationale, languageMode)}
          </div>
        )}
      </div>
    );
  };

  const renderLabVerify = (q: LabVerifyQuizItem, idx: number) => {
    const passed = solvedQuizIds.includes(q.id);
    const liveOk = labVerifyState[q.checkKey];
    const fb = labFeedback[q.id];

    return (
      <div key={q.id} className="space-y-2.5 rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/6 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-bold text-[#0d9488]">
            CHECKPOINT {idx + 1} · INTERACTIVE LAB
          </span>
          {passed && (
            <span className="rounded bg-[#0d9488] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
              VERIFIED
            </span>
          )}
        </div>
        <p className="text-xs font-bold leading-relaxed text-[#1a2332]">
          {tText(q.prompt, languageMode)}
        </p>
        <div className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2.5 py-2 text-[11px] text-[#4e5b6e]">
          {tText(q.targetHint, languageMode)}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`font-mono text-[11px] font-bold ${
              liveOk ? 'text-[#0d9488]' : 'text-[#b45309]'
            }`}
          >
            {liveOk ? '● 實驗畫布條件已符合！' : '○ 尚未達成指定條件'}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {!liveOk && !passed && onSwitchToLab && (
              <button
                type="button"
                onClick={onSwitchToLab}
                className="rounded-lg border border-[#0d9488]/40 bg-[#fdfbf7] px-2.5 py-1.5 text-xs font-bold text-[#0f766e] md:hidden"
              >
                ← 去調整實驗
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (liveOk) {
                  onMarkQuizSolved(q.id, true, tText(q.conceptTag, 'zh'));
                  checkAllLessonSolved(q.id);
                  setLabFeedback((p) => ({ ...p, [q.id]: 'ok' }));
                } else {
                  onMarkQuizSolved(q.id, false, tText(q.conceptTag, 'zh'));
                  setLabFeedback((p) => ({ ...p, [q.id]: 'fail' }));
                }
              }}
              className="rounded-lg bg-[#1a2332] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#2a384f]"
            >
              驗證目前實驗狀態
            </button>
          </div>
        </div>
        {(passed || fb === 'ok') && (
          <div className="rounded-lg border border-[#0d9488]/40 bg-[#0d9488]/12 p-2.5 text-xs leading-relaxed text-[#134e4a]">
            {tText(q.rationale, languageMode)}
          </div>
        )}
        {fb === 'fail' && !passed && (
          <div className="rounded-lg border border-[#dc2626]/40 bg-[#dc2626]/10 p-2 text-xs text-[#7f1d1d]">
            {q.checkKey === 'ch1_unit1_constraints'
              ? '提示：請在「動手實驗」制約沙盒選擇「中風右側偏癱 (Action↓) ＋ 端水杯行走 (Manipulation) ＋ 人潮走廊 (Open)」後再點驗證。'
              : q.checkKey === 'ch2_unit1_umn_hyperreflexia'
                ? '提示：請在「動手實驗」脊髓迴路選取「④ 上運動神經元（UMN）下行抑制喪失」並將速度切換為「快速 Fast」後再點驗證。'
                : q.checkKey === 'ch2_unit3_mixed_mas_prom'
                  ? '提示：請在「動手實驗」測角台選取「③ 混合型：神經高張 ＋ 次發攣縮」並點選「🐢 V1 極慢拉 (測 R2 / PROM)」後再點驗證。'
                  : q.checkKey === 'ch3_unit1_ppc_apraxia'
                    ? '提示：請在「動手實驗」大腦互動圖點選「PPC 後頂葉皮質」後再點驗證。'
                    : q.checkKey === 'ch3_unit2_bg_cue_bypass'
                      ? '提示：請在「動手實驗」基底核模擬器選取「PD 低動力/步態凍結」並開啟「外在線索繞道開關」後再點驗證。'
                      : q.checkKey === 'ch5_unit1_sts_regression'
                        ? '提示：請在「動手實驗」起坐生物力學實驗室選取「中風離座卡關」並同時開啟「調高椅面 (任務退階)」與「雙腳往後收 10 cm」後再點驗證。'
                        : q.checkKey === 'ch5_unit2_cpg_gating'
                          ? '提示：請在「動手實驗」步態 CPG 實驗室將「髖伸展角度」拉至 ≥ +10° 並將「同側負重卸載」拉至 ≥ 75% 後再點驗證。'
                          : q.checkKey === 'ch6_unit1_retention_crossover'
                            ? '提示：請在「動手實驗」動作學習曲線實驗室同時開啟「① 導入隨機／變異練習」與「② 遞減回饋＋外在焦點」兩項開關後再點驗證。'
                            : q.checkKey === 'ch6_unit2_practice_match'
                              ? '提示：請在「動手實驗」練習結構配置器點選「個案情境 B｜亞急性中風（目標社區）」，並配置「Random 隨機」＋「Variable 變異椅高/路面」＋「簡化整體」後再點驗證。'
                              : '提示：請先到「動手實驗 / TRY IT」按「加上單拐擴大 BoS」，並將下方角度滑桿拉至 +9.0°～+11.5° 再點驗證。'}
          </div>
        )}
      </div>
    );
  };

  const renderMatching = (q: MatchingQuizItem, idx: number) => {
    const st = matchingState[q.id] ?? {
      selectedLeftId: null,
      matchedIds: [],
      errorPair: null,
      retried: false,
    };
    const alreadySolved = solvedQuizIds.includes(q.id);
    const effectiveMatchedIds =
      alreadySolved && !st.retried ? q.pairs.map((p) => p.id) : st.matchedIds;
    const isSolved =
      (alreadySolved && !st.retried) || st.matchedIds.length === q.pairs.length;
    // Fixed deterministic shuffled display order for right side
    const rightOrdered = (
      q.pairs.length === 4
        ? [q.pairs[2], q.pairs[0], q.pairs[3], q.pairs[1]]
        : [q.pairs[1], q.pairs[2], q.pairs[0]]
    ).filter(Boolean);

    return (
      <div key={q.id} className="space-y-2.5 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] font-bold text-[#0d9488]">
              CHECKPOINT {idx + 1} · PAIR MATCHING
            </span>
            {isSolved && (
              <span className="rounded bg-[#0d9488] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                ✓ 已完成
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() =>
              setMatchingState((p) => ({
                ...p,
                [q.id]: {
                  selectedLeftId: null,
                  matchedIds: [],
                  errorPair: null,
                  retried: true,
                },
              }))
            }
            className="flex items-center gap-1 text-[10px] font-bold text-[#7b8696] hover:text-[#1a2332]"
          >
            <RotateCcw className="h-3 w-3" /> 重配
          </button>
        </div>

        <p className="text-xs font-bold leading-relaxed text-[#1a2332]">
          {tText(q.prompt, languageMode)}
        </p>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] font-bold text-[#4f46e5] sm:hidden">
              ① 先點選上方題目
            </div>
            {q.pairs.map((pair) => {
              const matched = effectiveMatchedIds.includes(pair.id);
              const selected = st.selectedLeftId === pair.id;
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={matched}
                  onClick={() =>
                    setMatchingState((p) => ({
                      ...p,
                      [q.id]: { ...st, selectedLeftId: pair.id, errorPair: null },
                    }))
                  }
                  className={`w-full rounded-lg border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                    matched
                      ? 'border-[#0d9488] bg-[#0d9488]/15 text-[#134e4a]'
                      : selected
                        ? 'border-[#4f46e5] bg-[#4f46e5]/12 text-[#312e81] ring-1 ring-[#4f46e5]'
                        : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                  }`}
                >
                  {matched ? '✓ ' : ''}
                  {tText(pair.left, languageMode)}
                </button>
              );
            })}
          </div>

          <div className="space-y-1.5">
            <div className="font-mono text-[10px] font-bold text-[#0f766e] sm:hidden">
              ② 再點選下方對應答案
            </div>
            {rightOrdered.map((pair) => {
              const matched = effectiveMatchedIds.includes(pair.id);
              const isErr = st.errorPair === pair.id;
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={matched || !st.selectedLeftId}
                  onClick={() => {
                    if (!st.selectedLeftId) return;
                    if (st.selectedLeftId === pair.id) {
                      const nextMatched = [...st.matchedIds, pair.id];
                      const doneNow = nextMatched.length === q.pairs.length;
                      setMatchingState((p) => ({
                        ...p,
                        [q.id]: {
                          selectedLeftId: null,
                          matchedIds: nextMatched,
                          errorPair: null,
                          retried: false,
                        },
                      }));
                      if (doneNow) {
                        onMarkQuizSolved(q.id, true, tText(q.conceptTag, 'zh'));
                        checkAllLessonSolved(q.id);
                      }
                    } else {
                      onMarkQuizSolved(q.id, false, tText(q.conceptTag, 'zh'));
                      setMatchingState((p) => ({
                        ...p,
                        [q.id]: { ...st, errorPair: pair.id },
                      }));
                    }
                  }}
                  className={`w-full rounded-lg border px-2.5 py-2 text-left text-[11px] transition ${
                    matched
                      ? 'border-[#0d9488] bg-[#0d9488]/15 font-semibold text-[#134e4a]'
                      : isErr
                        ? 'border-[#dc2626] bg-[#dc2626]/12 text-[#7f1d1d]'
                        : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#efeae0] disabled:opacity-65'
                  }`}
                >
                  {matched ? '✓ ' : ''}
                  {tText(pair.right, languageMode)}
                </button>
              );
            })}
          </div>
        </div>

        {isSolved && (
          <div className="rounded-lg border border-[#0d9488]/40 bg-[#0d9488]/12 p-2.5 text-xs leading-relaxed text-[#134e4a]">
            <strong>✓ 全部配對完成！</strong>
            {tText(q.rationale, languageMode)}
          </div>
        )}
      </div>
    );
  };

  const renderAudit = (q: AuditQuizItem, idx: number) => {
    const rawSt = auditState[q.id] ?? {
      pickedRow: null,
      pickedFix: null,
      checked: false,
      retried: false,
    };
    const alreadySolved = solvedQuizIds.includes(q.id);
    const st =
      alreadySolved && !rawSt.retried && !rawSt.checked
        ? {
            pickedRow: q.brokenRow,
            pickedFix: q.correctFixIndex,
            checked: true,
            retried: false,
          }
        : rawSt;
    const isRevealed = !instructorMode || revealedIds[q.id];
    const rowOk = st.pickedRow === q.brokenRow;
    const fixOk = st.pickedFix === q.correctFixIndex;
    const allOk = rowOk && fixOk;
    const rowKeys: SoapRowKey[] = ['O', 'Problem', 'Goal', 'Plan'];
    const rowLabelMap: Record<SoapRowKey, string> = {
      O: '客觀評估 (O)',
      Problem: '問題分析 (A)',
      Goal: '治療目標 (G)',
      Plan: '處方計畫 (P)',
    };

    return (
      <div key={q.id} className="space-y-2.5 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] font-bold text-[#dc2626]">
              CHECKPOINT {idx + 1} · SOAP AUDIT
            </span>
            {alreadySolved && !rawSt.retried && (
              <span className="rounded bg-[#0d9488] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                ✓ 已完成
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-[#7b8696]">
              {tText(q.conceptTag, languageMode)}
            </span>
            {alreadySolved && !rawSt.retried && (
              <button
                type="button"
                onClick={() =>
                  setAuditState((p) => ({
                    ...p,
                    [q.id]: {
                      pickedRow: null,
                      pickedFix: null,
                      checked: false,
                      retried: true,
                    },
                  }))
                }
                className="flex items-center gap-0.5 text-[10px] font-bold text-[#7b8696] hover:text-[#1a2332]"
              >
                <RotateCcw className="h-3 w-3" /> 重作
              </button>
            )}
          </div>
        </div>
        <div className="text-xs font-extrabold text-[#1a2332]">
          {tText(q.caseTitle, languageMode)}
        </div>
        <p className="text-[11px] font-semibold text-[#4e5b6e]">
          ① 先點選下面「前後不呼應／斷鏈」的那一行病歷：
        </p>

        <div className="space-y-1.5">
          {rowKeys.map((rk) => {
            const chosen = st.pickedRow === rk;
            const showRight = isRevealed && st.checked && rk === q.brokenRow;
            const showWrong = isRevealed && st.checked && chosen && rk !== q.brokenRow;
            return (
              <button
                key={rk}
                type="button"
                onClick={() =>
                  setAuditState((p) => ({
                    ...p,
                    [q.id]: { ...st, pickedRow: rk, checked: false },
                  }))
                }
                className={`flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] transition ${
                  showRight
                    ? 'border-[#0d9488] bg-[#0d9488]/15 text-[#134e4a]'
                    : showWrong
                      ? 'border-[#dc2626] bg-[#dc2626]/12 text-[#7f1d1d]'
                      : chosen
                        ? 'border-[#dc2626] bg-[#dc2626]/10 font-semibold text-[#7f1d1d]'
                        : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#efeae0]'
                }`}
              >
                <span className="shrink-0 rounded bg-[#1a2332] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                  {rowLabelMap[rk]}
                </span>
                <span>{tText(q.noteRows[rk], languageMode)}</span>
              </button>
            );
          })}
        </div>

        <p className="pt-1 text-[11px] font-semibold text-[#4e5b6e]">
          ② 再選出能讓整份病歷「前後呼應」的修正寫法：
        </p>
        <div className="space-y-1.5">
          {q.fixOptions.map((opt, optIdx) => {
            const chosen = st.pickedFix === optIdx;
            const showRight =
              isRevealed && st.checked && optIdx === q.correctFixIndex;
            const showWrong =
              isRevealed && st.checked && chosen && optIdx !== q.correctFixIndex;
            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => {
                  const nextState = {
                    ...st,
                    pickedFix: optIdx,
                    checked: true,
                    retried: false,
                  };
                  setAuditState((p) => ({ ...p, [q.id]: nextState }));
                  const okNow =
                    nextState.pickedRow === q.brokenRow &&
                    optIdx === q.correctFixIndex;
                  onMarkQuizSolved(q.id, okNow, tText(q.conceptTag, 'zh'));
                  if (okNow) checkAllLessonSolved(q.id);
                }}
                className={`flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] transition ${
                  showRight
                    ? 'border-[#0d9488] bg-[#0d9488]/15 font-semibold text-[#134e4a]'
                    : showWrong
                      ? 'border-[#dc2626] bg-[#dc2626]/12 text-[#7f1d1d]'
                      : chosen
                        ? 'border-[#1a2332] bg-[#1a2332]/10 font-semibold'
                        : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#334155] hover:bg-[#efeae0]'
                }`}
              >
                <span className="font-mono text-[10px] font-bold">
                  {String.fromCharCode(65 + optIdx)}.
                </span>
                <span>{tText(opt, languageMode)}</span>
              </button>
            );
          })}
        </div>

        {instructorMode && !revealedIds[q.id] && (
          <button
            type="button"
            onClick={() => setRevealedIds((p) => ({ ...p, [q.id]: true }))}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#d97706] py-1.5 text-xs font-bold text-white hover:bg-[#b45309]"
          >
            <Eye className="h-3.5 w-3.5" /> 顯示正解與除錯解析
          </button>
        )}

        {st.checked && isRevealed && (
          <div
            className={`rounded-lg border p-2.5 text-xs leading-relaxed ${
              allOk
                ? 'border-[#0d9488]/40 bg-[#0d9488]/10 text-[#134e4a]'
                : 'border-[#dc2626]/40 bg-[#dc2626]/10 text-[#7f1d1d]'
            }`}
          >
            <div className="mb-1 font-bold">
              {allOk
                ? '✓ 精準抓出斷鏈並完成修正！'
                : `提示：斷鏈處在 [${q.brokenRow}] 欄，請確認兩題皆選對。`}
            </div>
            {tText(q.rationale, languageMode)}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="blueprint-card flex flex-col overflow-hidden rounded-2xl">
      {/* Top 4 Tabs (Tablet & Desktop ≥ md — preserved unchanged) */}
      <div className="hidden grid-cols-4 border-b border-[#dcd4c3] bg-[#f4efe4] md:grid">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`relative flex items-center justify-center gap-1.5 py-2.5 font-mono text-[11px] font-bold tracking-wider transition-colors ${
                active
                  ? 'bg-[#fdfbf7] text-[#1a2332]'
                  : 'text-[#6c7787] hover:text-[#1a2332]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.id === 'quiz' && isCompleted && (
                <span className="h-2 w-2 rounded-full bg-[#0d9488]" />
              )}
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0d9488]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Mobile 2-Pill Sub-Switcher inside Learn Tab (< md) */}
      {mobileView === 'learn' && (
        <div className="grid grid-cols-2 border-b border-[#dcd4c3] bg-[#f4efe4] md:hidden">
          <button
            type="button"
            onClick={() => onChangeTab('overview')}
            className={`relative flex min-h-[42px] items-center justify-center gap-1.5 text-xs font-bold transition-colors ${
              activeTab !== 'signals'
                ? 'bg-[#fdfbf7] text-[#1a2332]'
                : 'text-[#6c7787]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>核心重點</span>
            {activeTab !== 'signals' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0d9488]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('signals')}
            className={`relative flex min-h-[42px] items-center justify-center gap-1.5 text-xs font-bold transition-colors ${
              activeTab === 'signals'
                ? 'bg-[#fdfbf7] text-[#1a2332]'
                : 'text-[#6c7787]'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>遙測與評估工具</span>
            {activeTab === 'signals' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0d9488]" />
            )}
          </button>
        </div>
      )}

      {/* Module Header */}
      <div className="border-b border-[#ece5d5] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold tracking-wider text-[#0d9488]">
            MODULE {lesson.code}
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0d9488]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0d9488]">
              <CheckCircle2 className="h-3 w-3" /> UNLOCKED
            </span>
          ) : (
            <span className="rounded-full bg-[#e6dfce] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4e5b6e]">
              COMPLETE QUIZ TO UNLOCK
            </span>
          )}
        </div>
        <h2 className="mt-1 text-base font-bold leading-snug text-[#1a2332]">
          {titleObj.primary}
        </h2>
        {titleObj.secondary && (
          <p className="text-xs font-medium text-[#6c7787]">{titleObj.secondary}</p>
        )}
      </div>

      {/* Tab Body */}
      <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-4">
        {activeTab === 'overview' && (
          <div className="space-y-4 text-sm leading-relaxed text-[#334155]">
            <p>{tText(lesson.overview.summary, languageMode)}</p>

            <div className="space-y-2">
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#7b8696]">
                KEY MECHANISMS
              </div>
              <ul className="space-y-2">
                {lesson.overview.keyPoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex gap-2 rounded-xl border border-[#e6dfce] bg-[#f7f4ec] p-2.5 text-xs leading-relaxed text-[#1a2332]"
                  >
                    <span className="mt-0.5 font-mono text-[11px] font-bold text-[#0d9488]">
                      0{idx + 1}
                    </span>
                    <span>{tText(pt, languageMode)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#d97706]/35 bg-[#d97706]/8 p-3 text-xs leading-relaxed text-[#78350f]">
              <div className="mb-1 flex items-center gap-1.5 font-bold text-[#b45309]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>CLINICAL PEARL (KPT CORE)</span>
              </div>
              {tText(lesson.overview.clinicalPearl, languageMode)}
            </div>

            {lesson.overview.pgyInsight && (() => {
              const isPgyTrack = learnerRole === 'PGY';
              const isOpen = isPgyTrack || Boolean(expandedPgyInsight[lesson.id]);
              return (
                <div
                  className={`rounded-xl border text-xs leading-relaxed transition-all ${
                    isPgyTrack
                      ? 'border-[#4f46e5] bg-[#4f46e5]/10 text-[#312e81] ring-1 ring-[#4f46e5]/25'
                      : 'border-[#4f46e5]/30 bg-[#eef2ff]/70 text-[#3730a3]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!isPgyTrack) {
                        setExpandedPgyInsight((p) => ({
                          ...p,
                          [lesson.id]: !p[lesson.id],
                        }));
                      }
                    }}
                    className={`flex w-full items-center justify-between gap-2 p-3 text-left font-bold ${
                      isPgyTrack ? 'cursor-default' : 'cursor-pointer hover:bg-[#4f46e5]/8'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {isPgyTrack
                          ? 'PGY 進階臨床推理'
                          : 'PGY 進階臨床推理（UGY 點擊展開選修）'}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1">
                      <span className="rounded bg-[#4f46e5] px-1.5 py-0.5 font-mono text-[9px] text-white">
                        {isPgyTrack ? 'PGY 必讀' : 'PGY 進階'}
                      </span>
                      {!isPgyTrack &&
                        (isOpen ? (
                          <ChevronDown className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5" />
                        ))}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#4f46e5]/20 px-3 pt-2 pb-3">
                      {tText(lesson.overview.pgyInsight, languageMode)}
                    </div>
                  )}
                </div>
              );
            })()}

            {(lesson.references ?? []).length > 0 && (
              <CollapsibleSection
                title={`本單元實證文獻出處 (${lesson.references.length} 篇)`}
                icon={<BookOpen className="h-3.5 w-3.5 text-[#0d9488]" />}
                bodyClassName="space-y-1.5"
              >
                <ul className="space-y-1.5">
                  {lesson.references.map((ref, rIdx) => (
                    <li
                      key={rIdx}
                      className="rounded-lg border border-[#e6dfce] bg-[#fdfbf7] p-2 text-[11px] leading-relaxed"
                    >
                      <div className="font-mono text-[10px] font-bold text-[#1a2332]">
                        {ref.citation}
                      </div>
                      <div className="mt-0.5 text-[#4e5b6e]">
                        {tText(ref.note, languageMode)}
                      </div>
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>
            )}

            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.innerWidth < 768 && onSwitchToLab) {
                  onSwitchToLab();
                } else {
                  onChangeTab('try');
                }
              }}
              className="min-h-[42px] w-full rounded-xl bg-[#1a2332] py-2.5 text-xs font-bold tracking-wide text-[#fdfbf7] transition hover:bg-[#2a384f]"
            >
              前往動手實驗 →
            </button>
          </div>
        )}

        {activeTab === 'try' && (
          <div className="space-y-3">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#7b8696]">
                TRY IT — CLICK TO TRIGGER SIMULATION
              </div>
              <p className="mt-0.5 text-xs text-[#6c7787]">
                點擊下方臨床情境按鈕，觀察左側模型與力學／神經訊號即時反應。
              </p>
            </div>

            <div className="space-y-2">
              {lesson.tryItActions.map((act) => {
                const isSelected = activeAction?.id === act.id;
                const actLabel = tSplit(act.label, languageMode);
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => onTriggerAction(act.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-all ${
                      isSelected
                        ? 'border-[#0d9488] bg-[#0d9488]/10 ring-1 ring-[#0d9488]/30'
                        : 'border-[#dcd4c3] bg-[#fdfbf7] hover:border-[#0d9488]/50 hover:bg-[#f4efe4]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#1a2332]">{actLabel.primary}</div>
                      {actLabel.secondary && (
                        <div className="text-[11px] text-[#6c7787]">{actLabel.secondary}</div>
                      )}
                    </div>
                    {act.badge && (
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                          isSelected
                            ? 'bg-[#0d9488] text-white'
                            : 'bg-[#e6dfce] text-[#4e5b6e]'
                        }`}
                      >
                        {act.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {activeAction && (
              <div className="rounded-xl border border-[#dcd4c3] bg-[#f4efe4] p-3 text-xs leading-relaxed text-[#1a2332]">
                <div className="mb-1 font-mono text-[10px] font-bold tracking-wider text-[#0d9488]">
                  WHAT JUST HAPPENED
                </div>
                {tText(activeAction.description, languageMode)}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.innerWidth < 768 && onSwitchToQuiz) {
                  onSwitchToQuiz();
                } else {
                  onChangeTab('quiz');
                }
              }}
              className="min-h-[42px] w-full rounded-xl border border-[#1a2332] bg-transparent py-2 text-xs font-bold text-[#1a2332] transition hover:bg-[#1a2332] hover:text-[#fdfbf7]"
            >
              完成操作，前往 QUIZ 過關檢核 →
            </button>
          </div>
        )}

        {activeTab === 'signals' && (
          <div className="space-y-3">
            {signalsNode}

            {linkedTools.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
                  <Wrench className="h-3 w-3" />
                  <span>LINKED CLINICAL ASSESSMENT TOOLS（點擊展開詳細切點）</span>
                </div>
                {linkedTools.map((tool) => {
                  const isPgyOnly = tool.tier === 'PGY';
                  const isPgyTrack = learnerRole === 'PGY';
                  const isExpanded = Boolean(expandedTools[tool.id]);

                  return (
                    <div
                      key={tool.id}
                      className={`overflow-hidden rounded-xl border text-[11px] transition ${
                        isPgyOnly
                          ? isPgyTrack
                            ? 'border-[#4f46e5]/50 bg-[#eef2ff]/60'
                            : 'border-dashed border-[#4f46e5]/40 bg-[#eef2ff]/45'
                          : 'border-[#dcd4c3] bg-[#fdfbf7]'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedTools((p) => ({ ...p, [tool.id]: !p[tool.id] }))
                        }
                        className="flex min-h-[44px] w-full items-center justify-between gap-2 px-3 py-2 text-left transition hover:bg-[#efeae0]/40"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono font-bold text-[#1a2332]">
                              {tool.code}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                                tool.tier === 'PGY'
                                  ? 'bg-[#4f46e5]/15 text-[#3730a3]'
                                  : tool.tier === 'KPT'
                                    ? 'bg-[#0d9488]/15 text-[#0f766e]'
                                    : 'bg-[#d97706]/15 text-[#92400e]'
                              }`}
                            >
                              {tool.tier === 'BOTH'
                                ? 'UGY / PGY'
                                : tool.tier === 'KPT'
                                  ? 'UGY 核心'
                                  : 'PGY 進階'}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-[11px] font-semibold text-[#334155]">
                            {tText(tool.name, languageMode)}
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] font-bold text-[#4e5b6e]">
                          <span>{isExpanded ? '收合' : '展開'}</span>
                          {isExpanded ? (
                            <ChevronDown className="h-3.5 w-3.5 text-[#0d9488]" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 text-[#7b8696]" />
                          )}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="space-y-1.5 border-t border-[#e6dfce] px-3 py-2.5">
                          <div className="text-[#4e5b6e]">
                            <strong className="text-[#1a2332]">切點：</strong>
                            {tText(tool.cutoffs, languageMode)}
                          </div>
                          <div className="rounded bg-[#f4efe4] px-2 py-1.5 text-[11px] leading-relaxed text-[#1a2332]">
                            {tText(tool.reasoningTip, languageMode)}
                          </div>
                          <div className="rounded border border-[#e6dfce] bg-[#f7f4ec] p-2 text-[11px] leading-relaxed text-[#4e5b6e]">
                            <strong className="text-[#0f766e]">族群差異：</strong>
                            {tText(tool.populationNote, languageMode)}
                          </div>
                          <div className="font-mono text-[10px] text-[#7b8696]">
                            Ref: {tool.citation}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="space-y-4">
            {instructorMode && (
              <div className="rounded-xl border border-[#d97706]/40 bg-[#d97706]/10 px-3 py-2 text-xs font-medium text-[#92400e]">
                教師投影模式開啟中：已遮蔽標準答案對錯提示，請先讓學員討論後再點擊「顯示解析」。
              </div>
            )}

            {quizItems.map((item, idx) => {
              if (item.type === 'mcq') return renderMcq(item, idx);
              if (item.type === 'lab_verify') return renderLabVerify(item, idx);
              if (item.type === 'matching') return renderMatching(item, idx);
              return renderAudit(item, idx);
            })}

            {isCompleted && onNextLesson && (
              <button
                type="button"
                onClick={onNextLesson}
                className="w-full rounded-xl bg-[#0d9488] py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0f766e]"
              >
                本單元已解鎖！前往下一單元 →
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
