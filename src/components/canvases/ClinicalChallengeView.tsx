import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Award,
  ClipboardCheck,
  GraduationCap,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  NotebookPen,
} from 'lucide-react';
import { PathologyCanvas, type DiagnosticTestId } from './PathologyCanvas';
import { CollapsibleSection } from '../CollapsibleSection';
import type {
  ChallengeAnswerRecord,
  ChallengeCase,
  ChapterId,
  LabProgressState,
  LanguageMode,
  LessonDefinition,
  ReasoningQuestion,
} from '../../types/lab';
import { tText } from '../../utils/i18n';

interface ClinicalChallengeViewProps {
  chapterId: ChapterId;
  lessons: LessonDefinition[];
  challenges: ChallengeCase[];
  progress: LabProgressState;
  languageMode: LanguageMode;
  chapterNote: string;
  onUpdateChallenge: (
    caseId: string,
    record: ChallengeAnswerRecord,
    weakTag?: string
  ) => void;
  onMarkChallengeLessonDone: () => void;
  onChangeChapterNote: (note: string) => void;
  onOpenPreClassSheet: () => void;
}

export const ClinicalChallengeView: React.FC<ClinicalChallengeViewProps> = ({
  chapterId,
  lessons,
  challenges,
  progress,
  languageMode,
  chapterNote,
  onUpdateChallenge,
  onMarkChallengeLessonDone,
  onChangeChapterNote,
  onOpenPreClassSheet,
}) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [activeTest, setActiveTest] = useState<DiagnosticTestId>('baseline');
  const [expandedPgyCases, setExpandedPgyCases] = useState<Record<string, boolean>>({});
  const [mobileCaseOpen, setMobileCaseOpen] = useState(false);

  useEffect(() => {
    setExpandedPgyCases({});
  }, [progress.learnerRole]);

  useEffect(() => {
    setActiveCaseIdx(0);
    setActiveTest('baseline');
  }, [chapterId]);

  const isPgyTrack = progress.learnerRole === 'PGY';

  const currentCase = challenges[activeCaseIdx] ?? challenges[0];
  const currentRecord: ChallengeAnswerRecord = progress.challengeAnswers[
    currentCase.id
  ] ?? {
    caseId: currentCase.id,
    step1Selected: null,
    step1Correct: false,
    step2Selected: null,
    step2Correct: false,
    step3Selected: null,
    step3Correct: false,
    pgySelected: null,
    pgyCorrect: false,
  };

  const completedCaseCount = challenges.filter((c) => {
    const rec = progress.challengeAnswers[c.id];
    if (!rec) return false;
    const baseOk = rec.step1Correct && rec.step2Correct && rec.step3Correct;
    return isPgyTrack ? baseOk && rec.pgyCorrect : baseOk;
  }).length;

  const totalReasoningScore = challenges.reduce((acc, c) => {
    const rec = progress.challengeAnswers[c.id];
    if (!rec) return acc;
    return (
      acc +
      (rec.step1Correct ? 1 : 0) +
      (rec.step2Correct ? 1 : 0) +
      (rec.step3Correct ? 1 : 0) +
      (isPgyTrack && rec.pgyCorrect ? 1 : 0)
    );
  }, 0);

  const maxReasoningScore = challenges.length * (isPgyTrack ? 4 : 3);

  const handleSelectReasoning = (
    slot: 'step1' | 'step2' | 'step3' | 'pgy',
    q: ReasoningQuestion,
    optIdx: number
  ) => {
    const isOk = optIdx === q.correctIndex;
    const nextRecord: ChallengeAnswerRecord = { ...currentRecord };
    if (slot === 'step1') {
      nextRecord.step1Selected = optIdx;
      nextRecord.step1Correct = isOk;
    } else if (slot === 'step2') {
      nextRecord.step2Selected = optIdx;
      nextRecord.step2Correct = isOk;
    } else if (slot === 'step3') {
      nextRecord.step3Selected = optIdx;
      nextRecord.step3Correct = isOk;
    } else {
      nextRecord.pgySelected = optIdx;
      nextRecord.pgyCorrect = isOk;
    }

    onUpdateChallenge(
      currentCase.id,
      nextRecord,
      isOk ? undefined : tText(q.conceptTag, 'zh')
    );

    const allMastered = challenges.every((c) => {
      const rec = c.id === currentCase.id ? nextRecord : progress.challengeAnswers[c.id];
      return rec && rec.step1Correct && rec.step2Correct && rec.step3Correct;
    });
    if (allMastered) {
      onMarkChallengeLessonDone();
    }
  };

  const renderReasoningStep = (
    stepNum: string,
    slot: 'step1' | 'step2' | 'step3' | 'pgy',
    q: ReasoningQuestion,
    selected: number | null,
    isCorrect: boolean,
    accentHex: string
  ) => {
    const hasAnswered = selected !== null;
    const isPgy = slot === 'pgy';
    return (
      <div
        className={`space-y-2 rounded-xl border p-3 ${
          isPgy
            ? 'border-[#4f46e5]/40 bg-[#eef2ff]/60'
            : hasAnswered && isCorrect && !progress.instructorMode
              ? 'border-[#0d9488]/50 bg-[#0d9488]/5'
              : 'border-[#dcd4c3] bg-[#fdfbf7]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="rounded px-2 py-0.5 font-mono text-[10px] font-bold text-white"
            style={{ backgroundColor: accentHex }}
          >
            {stepNum}
          </span>
          {hasAnswered && isCorrect && !progress.instructorMode && (
            <span className="font-mono text-[10px] font-bold text-[#0d9488]">
              ✓ ALIGNED
            </span>
          )}
        </div>
        <p className="text-xs font-bold leading-snug text-[#1a2332]">
          {tText(q.prompt, languageMode)}
        </p>
        <div className="space-y-1.5">
          {q.options.map((opt, idx) => {
            const chosen = selected === idx;
            const showRight =
              !progress.instructorMode && hasAnswered && idx === q.correctIndex;
            const showWrong =
              !progress.instructorMode && chosen && idx !== q.correctIndex;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectReasoning(slot, q, idx)}
                className={`flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] leading-relaxed transition ${
                  showRight
                    ? 'border-[#0d9488] bg-[#0d9488]/15 font-semibold text-[#134e4a]'
                    : showWrong
                      ? 'border-[#dc2626] bg-[#dc2626]/12 text-[#7f1d1d]'
                      : chosen
                        ? 'border-[#1a2332] bg-[#1a2332]/10 font-semibold'
                        : 'border-[#dcd4c3] bg-[#f7f4ec] hover:bg-[#efeae0]'
                }`}
              >
                <span className="font-mono text-[10px] font-bold">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span>{tText(opt, languageMode)}</span>
              </button>
            );
          })}
        </div>
        {hasAnswered && !progress.instructorMode && (
          <div
            className={`flex items-start gap-1.5 rounded-lg p-2 text-[11px] leading-relaxed ${
              isCorrect
                ? 'bg-[#0d9488]/10 text-[#134e4a]'
                : 'bg-[#dc2626]/10 text-[#7f1d1d]'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0d9488]" />
            ) : (
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#dc2626]" />
            )}
            <span>{tText(q.rationale, languageMode)}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Case Switcher */}
      <div className="blueprint-card flex flex-wrap items-center justify-between gap-2 rounded-2xl p-3">
        <div className="flex flex-wrap gap-1.5">
          {challenges.map((c, idx) => {
            const rec = progress.challengeAnswers[c.id];
            const solved =
              rec?.step1Correct && rec?.step2Correct && rec?.step3Correct;
            const active = idx === activeCaseIdx;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setActiveTest(c.recommendedTests?.[0] ?? 'baseline');
                }}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'border-[#1a2332] bg-[#1a2332] text-[#fdfbf7]'
                    : solved
                      ? 'border-[#0d9488] bg-[#0d9488]/12 text-[#134e4a]'
                      : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#4e5b6e]'
                }`}
              >
                <span>CASE {c.caseNumber}</span>
                {solved && <CheckCircle2 className="h-3.5 w-3.5 text-[#0d9488]" />}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 font-mono text-xs font-bold">
          <span className="flex items-center gap-1 text-[#1a2332]">
            <Award className="h-4 w-4 text-[#d97706]" />
            {isPgyTrack ? 'PGY FULL SCORE:' : 'ALIGNMENT SCORE:'}{' '}
            <span className="text-[#0d9488]">
              {totalReasoningScore}/{maxReasoningScore}
            </span>
          </span>
        </div>
      </div>

      {/* Main Split: Sticky Left Diagnostic/Objective | Scrollable Right 3-Step Reasoning */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:sticky lg:top-[76px] lg:col-span-6 lg:self-start lg:max-h-[calc(100vh-92px)] lg:overflow-y-auto lg:pr-1">
          {currentCase.pathologyId ? (
            <PathologyCanvas
              selectedPathology={currentCase.pathologyId}
              onSelectPathology={() => {}}
              activeTest={activeTest}
              onSelectTest={setActiveTest}
              ptInterventionOn={false}
              onTogglePtIntervention={() => {}}
              languageMode={languageMode}
              compactMode
            />
          ) : (
            currentCase.threeLevelSummary && (
              <div className="blueprint-card space-y-2.5 rounded-2xl p-4">
                <div className="border-b border-[#ece5d5] pb-2 font-mono text-[10px] font-bold tracking-wider text-[#0d9488]">
                  3-LEVEL EXAMINATION PROFILE (三層級評估與優勢資源摘要)
                </div>
                <div className="rounded-xl border border-[#0d9488]/30 bg-[#0d9488]/8 p-2.5 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#0f766e]">
                    1. FUNCTIONAL LEVEL (協助量)
                  </div>
                  <div className="mt-0.5 text-[#1a2332]">
                    {tText(currentCase.threeLevelSummary.functional, languageMode)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#d97706]/35 bg-[#d97706]/8 p-2.5 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#b45309]">
                    2. STRATEGY LEVEL (質性動作模式)
                  </div>
                  <div className="mt-0.5 text-[#1a2332]">
                    {tText(currentCase.threeLevelSummary.strategy, languageMode)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#dc2626]/30 bg-[#dc2626]/6 p-2.5 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#b91c1c]">
                    3. IMPAIRMENT LEVEL (系統損傷與潛在風險)
                  </div>
                  <div className="mt-0.5 text-[#1a2332]">
                    {tText(currentCase.threeLevelSummary.impairment, languageMode)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#4f46e5]/35 bg-[#eef2ff] p-2.5 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#3730a3]">
                    ⭐ INTACT RESOURCES (治療可借力之優勢系統)
                  </div>
                  <div className="mt-0.5 font-semibold text-[#312e81]">
                    {tText(currentCase.threeLevelSummary.resources, languageMode)}
                  </div>
                </div>
              </div>
            )
          )}

          {/* Objective Findings Table from the 11 Selected Tools */}
          <div className="blueprint-card rounded-2xl p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-wider text-[#0d9488]">
                OBJECTIVE ASSESSMENT FINDINGS (客觀評估 O)
              </span>
              <span className="font-mono text-[10px] text-[#7b8696]">
                Case {currentCase.caseNumber}
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#1a2332]">
              {tText(currentCase.patientLabel, languageMode)}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4e5b6e]">
              {tText(currentCase.vignette, languageMode)}
            </p>
            <div className="mt-3 space-y-1.5">
              {currentCase.objectiveFindings.map((f, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-0.5 rounded-xl border border-[#e6dfce] bg-[#f7f4ec] px-3 py-2 text-xs sm:flex-row sm:items-baseline sm:gap-2"
                >
                  <span className="shrink-0 font-mono text-[11px] font-bold text-[#1a2332]">
                    [{f.toolCode}]
                  </span>
                  <span className="text-[#334155]">{tText(f.result, languageMode)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: 3-Step Problem -> Goal -> Plan + PGY Extension */}
        <div className="blueprint-card space-y-3 rounded-2xl p-4 lg:col-span-6">
          {/* Mobile-only sticky quick-reference bar for Case O findings */}
          <div className="sticky top-[53px] z-20 -mx-1 rounded-xl border border-[#0d9488]/40 bg-[#f7f4ec]/95 shadow-xs backdrop-blur-sm md:hidden">
            <button
              type="button"
              aria-expanded={mobileCaseOpen}
              onClick={() => setMobileCaseOpen((v) => !v)}
              className="flex min-h-[42px] w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-bold text-[#0f766e]"
            >
              <span className="truncate">
                📋 查看個案 {currentCase.caseNumber} 客觀評估 (O) 摘要
              </span>
              {mobileCaseOpen ? (
                <ChevronDown className="h-4 w-4 shrink-0" />
              ) : (
                <ChevronRight className="h-4 w-4 shrink-0" />
              )}
            </button>
            {mobileCaseOpen && (
              <div className="max-h-[42vh] space-y-1.5 overflow-y-auto border-t border-[#e6dfce] px-3 py-2.5 text-xs">
                <div className="font-bold text-[#1a2332]">
                  {tText(currentCase.patientLabel, languageMode)}
                </div>
                <p className="text-[11px] leading-relaxed text-[#4e5b6e]">
                  {tText(currentCase.vignette, languageMode)}
                </p>
                <div className="space-y-1 pt-1">
                  {currentCase.objectiveFindings.map((f, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-[#e6dfce] bg-[#fdfbf7] px-2 py-1.5 text-[11px]"
                    >
                      <span className="mr-1 font-mono font-bold text-[#1a2332]">
                        [{f.toolCode}]
                      </span>
                      <span className="text-[#334155]">
                        {tText(f.result, languageMode)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-[#ece5d5] pb-2.5">
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#0d9488]">
              CLINICAL REASONING ALIGNMENT CHAIN
            </span>
            <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
              依上述客觀評估 (O) 完成「問題分析 (A) → 治療目標 (G) → 處方計畫 (P)」前後呼應拼裝
            </h3>
          </div>

          {renderReasoningStep(
            'STEP 1 · 問題分析 (A) PROBLEM ANALYSIS',
            'step1',
            currentCase.step1Problem,
            currentRecord.step1Selected,
            currentRecord.step1Correct,
            '#1A2332'
          )}
          {renderReasoningStep(
            'STEP 2 · 治療目標 (G) SMART GOAL (呼應 STEP 1)',
            'step2',
            currentCase.step2Goal,
            currentRecord.step2Selected,
            currentRecord.step2Correct,
            '#D97706'
          )}
          {renderReasoningStep(
            'STEP 3 · 處方計畫 (P) PLAN ALIGNMENT (呼應 STEP 1 & 2)',
            'step3',
            currentCase.step3Plan,
            currentRecord.step3Selected,
            currentRecord.step3Correct,
            '#0D9488'
          )}

          <div className="pt-1">
            {!isPgyTrack && !expandedPgyCases[currentCase.id] ? (
              <button
                type="button"
                onClick={() =>
                  setExpandedPgyCases((p) => ({ ...p, [currentCase.id]: true }))
                }
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-dashed border-[#4f46e5]/45 bg-[#eef2ff]/65 px-3 py-2.5 text-left text-xs font-bold text-[#3730a3] transition hover:bg-[#eef2ff]"
              >
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4" />
                  <span>⭐ PGY 進階延伸題（UGY 可點擊展開選修挑戰）</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            ) : (
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-1.5 text-xs font-bold text-[#3730a3]">
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4" />
                    <span>
                      {isPgyTrack
                        ? 'PGY 進階思考延伸（PGY 必做）'
                        : 'PGY 進階思考延伸（UGY 選修）'}
                    </span>
                  </span>
                  {!isPgyTrack && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPgyCases((p) => ({
                          ...p,
                          [currentCase.id]: false,
                        }))
                      }
                      className="inline-flex items-center gap-0.5 text-[11px] font-semibold hover:underline"
                    >
                      <ChevronDown className="h-3.5 w-3.5" /> 收合
                    </button>
                  )}
                </div>
                {renderReasoningStep(
                  isPgyTrack ? 'PGY EXTENSION · 必做' : 'PGY EXTENSION',
                  'pgy',
                  currentCase.pgyExtension,
                  currentRecord.pgySelected,
                  currentRecord.pgyCorrect,
                  '#4F46E5'
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-Width Chapter Wrap-up & Quick Note Card */}
      <div className="blueprint-card space-y-3 rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
          <div className="flex items-center gap-2">
            <NotebookPen className="h-5 w-5 text-[#0d9488]" />
            <div>
              <h3 className="text-sm font-extrabold text-[#1a2332]">
                CH {chapterId} 結算與疑問暫存（全站只需於統一提問單送出 1 份）
              </h3>
              <p className="text-xs text-[#6c7787]">
                先記下本章 1 個疑惑（選填），等讀完預計章節後再開啟全站統一課前提問單一併繳交！
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#0d9488]/12 px-3 py-1 font-mono text-xs font-bold text-[#0d9488]">
            {completedCaseCount}/{challenges.length} CASES MASTERED
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <label className="mb-1 block text-xs font-bold text-[#1a2332]">
              隨手記下 CH {chapterId} 的 1 個疑惑（選填 · 將自動暫存並帶進統一課前提問單）
            </label>
            <input
              type="text"
              placeholder="例如：還是不太確定這個機制在病歷的問題分析 (A) 裡該怎麼寫才精確..."
              value={chapterNote}
              onChange={(e) => onChangeChapterNote(e.target.value)}
              className="w-full rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 text-base text-[#1a2332] outline-none focus:border-[#0d9488] md:text-xs"
            />
          </div>

          <div className="md:col-span-4">
            <button
              type="button"
              onClick={onOpenPreClassSheet}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0d9488] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0f766e]"
            >
              <ClipboardCheck className="h-4 w-4 shrink-0" />
              <span>開啟全站課前提問單 &amp; 通關卡</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#4e5b6e]">
          <span>
            💡 剛報到還沒寫過幾份病歷也沒關係！統一提問單的 Q2 可自由切換「選填合成案例概念」。
          </span>
          <span>
            系統紀錄盲區：
            <strong className="ml-1 text-[#b45309]">
              {progress.weakConcepts.length > 0
                ? progress.weakConcepts.slice(0, 3).join('、')
                : '尚無錯題紀錄'}
            </strong>
          </span>
        </div>
      </div>

      {/* Academic Transparency & Challenge Unit References (Collapsed by default on all devices) */}
      {(() => {
        const challengeLesson = lessons[lessons.length - 1];
        if (!challengeLesson) return null;
        return (
          <CollapsibleSection
            title="實證架構與虛擬個案說明（含文獻出處）"
            badge={
              <span className="inline-flex flex-wrap items-center gap-1">
                <span className="rounded bg-[#0d9488]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0f766e]">
                  實證架構
                </span>
                <span className="rounded bg-[#d97706]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#b45309]">
                  教學虛擬個案 ({challengeLesson.references.length} 篇參考文獻)
                </span>
              </span>
            }
            className="blueprint-card"
            bodyClassName="space-y-2 text-[#4e5b6e]"
          >
            <p className="leading-relaxed text-[#334155]">
              {tText(challengeLesson.simulationNote, languageMode)}
            </p>
            <div className="grid grid-cols-1 gap-2 pt-1 md:grid-cols-2">
              {challengeLesson.references.map((ref, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#e6dfce] bg-[#fdfbf7] p-2.5 text-[11px]"
                >
                  <div className="font-mono text-[10px] font-bold text-[#1a2332]">
                    {ref.citation}
                  </div>
                  <div className="mt-0.5 text-[#4e5b6e]">
                    {tText(ref.note, languageMode)}
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>
        );
      })()}
    </div>
  );
};
