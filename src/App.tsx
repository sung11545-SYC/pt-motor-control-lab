import { useEffect, useRef, useState } from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  KeyRound,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Map,
  AlertTriangle,
} from 'lucide-react';
import { Header } from './components/Header';
import { HomeLandingView } from './components/HomeLandingView';
import { GuidedTourModal } from './components/GuidedTourModal';
import { PreClassQuestionModal } from './components/PreClassQuestionModal';
import { ProgressSyncModal } from './components/ProgressSyncModal';
import { SiteFooter } from './components/SiteFooter';
import { LessonStrip } from './components/LessonStrip';
import { RightInspector } from './components/RightInspector';
import { TeacherDigestModal } from './components/TeacherDigestModal';
import { CanvasZoomStage } from './components/CanvasZoomStage';
import { CollapsibleSection } from './components/CollapsibleSection';
import { BalanceMechanicsCanvas } from './components/canvases/BalanceMechanicsCanvas';
import { StrategiesCanvas } from './components/canvases/StrategiesCanvas';
import { ApaRpaCanvas } from './components/canvases/ApaRpaCanvas';
import { SensoryCanvas } from './components/canvases/SensoryCanvas';
import { DualTaskCanvas } from './components/canvases/DualTaskCanvas';
import {
  PathologyCanvas,
  type DiagnosticTestId,
} from './components/canvases/PathologyCanvas';
import { ClinicalChallengeView } from './components/canvases/ClinicalChallengeView';
import {
  ConstraintsSandboxCanvas,
  type EnvironmentConstraint,
  type IndividualConstraint,
  type TaskConstraint,
} from './components/canvases/ch1/ConstraintsSandboxCanvas';
import { GentileTaxonomyCanvas } from './components/canvases/ch1/GentileTaxonomyCanvas';
import { TheoriesDofCanvas } from './components/canvases/ch1/TheoriesDofCanvas';
import { MotorToSoapBridgeCanvas } from './components/canvases/ch1/MotorToSoapBridgeCanvas';
import {
  SpinalReflexCanvas,
  type SpinalPathwayMode,
  type StretchSpeedMode,
} from './components/canvases/ch2/SpinalReflexCanvas';
import {
  ToneSpectrumCanvas,
  type TonePresetId,
} from './components/canvases/ch2/ToneSpectrumCanvas';
import {
  MasVsPromCanvas,
  type StretchTestSpeed,
  type TonePhenotype,
} from './components/canvases/ch2/MasVsPromCanvas';
import {
  ToneManagementCanvas,
  type RedFlagTrigger,
  type ToneManageMode,
} from './components/canvases/ch2/ToneManagementCanvas';
import {
  CortexLesionCanvas,
  type CortexRegionId,
} from './components/canvases/ch3/CortexLesionCanvas';
import {
  BasalGangliaCanvas,
  type BgLoopState,
} from './components/canvases/ch3/BasalGangliaCanvas';
import {
  CerebellumComparatorCanvas,
  type CerebellarZoneId,
} from './components/canvases/ch3/CerebellumComparatorCanvas';
import {
  CentralDifferentialCanvas,
  type CentralLesionGroup,
} from './components/canvases/ch3/CentralDifferentialCanvas';
import {
  StsMobilityCanvas,
  type StsStrategyMode,
} from './components/canvases/ch5/StsMobilityCanvas';
import {
  GaitCpgCanvas,
  type GaitViewMode,
} from './components/canvases/ch5/GaitCpgCanvas';
import {
  ReachGraspCanvas,
  type ReachControlMode,
} from './components/canvases/ch5/ReachGraspCanvas';
import {
  MatBridgeCanvas,
  type MatBridgeView,
} from './components/canvases/ch5/MatBridgeCanvas';
import {
  LearningCurveCanvas,
  type LearningStrategyMode,
} from './components/canvases/ch6/LearningCurveCanvas';
import {
  PracticeStructureCanvas,
  type PatientStagePreset,
  type ScheduleType,
  type SpacingType,
  type TaskBreakType,
  type VariabilityType,
} from './components/canvases/ch6/PracticeStructureCanvas';
import {
  FeedbackFocusCanvas,
  type FeedbackCanvasView,
} from './components/canvases/ch6/FeedbackFocusCanvas';
import {
  PrescriptionBlueprintCanvas,
  type BlueprintView,
} from './components/canvases/ch6/PrescriptionBlueprintCanvas';
import { LESSONS as CH4_LESSONS } from './data/lessons';
import { CH1_LESSONS } from './data/ch1Lessons';
import { CH2_LESSONS } from './data/ch2Lessons';
import { CH3_LESSONS } from './data/ch3Lessons';
import { CH5_LESSONS } from './data/ch5Lessons';
import { CH6_LESSONS } from './data/ch6Lessons';
import { CLINICAL_CHALLENGES as CH4_CHALLENGES } from './data/challenges';
import { CH1_CHALLENGES } from './data/ch1Challenges';
import { CH2_CHALLENGES } from './data/ch2Challenges';
import { CH3_CHALLENGES } from './data/ch3Challenges';
import { CH5_CHALLENGES } from './data/ch5Challenges';
import { CH6_CHALLENGES } from './data/ch6Challenges';
import { PATHOLOGY_PRESETS } from './data/pathologies';
import { useLabProgress } from './hooks/useLabProgress';
import type { ChapterId, InspectorTab, LessonId, PathologyId } from './types/lab';
import { tText } from './utils/i18n';
import {
  isTeacherUnlocked,
  setTeacherUnlocked as persistTeacherUnlocked,
  verifyTeacherPasscode,
} from './utils/teacherAuth';
import { getEffectiveGasUrl } from './utils/gasClient';
import {
  buildProgressSummary,
  clearSyncCredentials,
  extractSyncableProgress,
  getSavedSyncCredentials,
  saveProgressToGas,
  saveSyncCredentials,
  sendProgressBeacon,
  type CloudSyncCredentials,
  type CloudSyncStatus,
} from './utils/progressSync';

const IN_LESSON_VIEW_KEY = 'pt-motor-control-lab-in-lesson-v1';

const CHAPTER_ROADMAP: Array<{
  ch: string;
  chapterId?: ChapterId;
  title: string;
  focus: string;
  status: 'active' | 'planned';
}> = [
  {
    ch: 'CH 1',
    chapterId: 1,
    title: '動作控制核心理論與任務導向臨床架構',
    focus: '個體×任務×環境制約沙盒、Gentile 16 格難度階梯、5 大理論與自由度、因果寫作 due to / related to',
    status: 'active',
  },
  {
    ch: 'CH 2',
    chapterId: 2,
    title: '脊髓迴路與肌肉張力調控',
    focus: 'Ia/Ib/α-γ 迴路、MAS/DTR/Rigidity (Lead-pipe & Cogwheel)、快拉 MAS vs. 慢拉 PROM 與紅旗排查',
    status: 'active',
  },
  {
    ch: 'CH 3',
    chapterId: 3,
    title: '中樞動作網路與病灶模擬',
    focus: '皮質分區病灶、基底核 Direct/Indirect 與外在提示繞道、小腦比較器與 FTN/HTS/RAM 協調測試',
    status: 'active',
  },
  {
    ch: 'CH 4',
    chapterId: 4,
    title: '姿勢控制與平衡策略',
    focus: '11 項平衡工具客觀評估 (O) → 問題分析 (A) → 治療目標 (G) → 處方計畫 (P)、Pusher 與小腦失調',
    status: 'active',
  },
  {
    ch: 'CH 5',
    chapterId: 5,
    title: '移動能力與伸手抓握控制 × ANPT MAT',
    focus: 'STS 動量與躺到坐、步態 CPG 雙門控、伸手預塑形/握力與 ANPT 2026 八建構',
    status: 'active',
  },
  {
    ch: 'CH 6',
    chapterId: 6,
    title: '動作學習與治療處方設計',
    focus: '保留/遷移曲線、Blocked/Random、回饋遞減/External Focus、五要素處方計畫 (P) × HIGT × 內隱學習',
    status: 'active',
  },
];

export function App() {
  const {
    state,
    setActiveChapter,
    setActiveLesson,
    setLanguageMode,
    setFontScale,
    setLearnerRole,
    toggleInstructorMode,
    setInstructorMode,
    markQuizSolved,
    markLessonComplete,
    updateChallengeAnswer,
    setSubmissionMeta,
    setChapterNote,
    importProgressState,
    resetProgress,
  } = useLabProgress();

  const [teacherUnlocked, setTeacherUnlocked] = useState<boolean>(() =>
    isTeacherUnlocked()
  );
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const logoTapTimestampsRef = useRef<number[]>([]);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('teacher') === '1' && !isTeacherUnlocked()) {
        setIsAuthModalOpen(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleLogoSecretClick = () => {
    const now = Date.now();
    const recent = logoTapTimestampsRef.current.filter((t) => now - t < 3000);
    recent.push(now);
    logoTapTimestampsRef.current = recent;
    if (recent.length >= 5) {
      logoTapTimestampsRef.current = [];
      if (!teacherUnlocked) {
        setAuthError('');
        setPasscodeInput('');
        setIsAuthModalOpen(true);
      }
    }
  };

  const handleVerifyTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await verifyTeacherPasscode(passcodeInput);
    if (ok) {
      setTeacherUnlocked(true);
      persistTeacherUnlocked(true);
      setIsAuthModalOpen(false);
      setPasscodeInput('');
      setAuthError('');
    } else {
      setAuthError('教師通關碼錯誤，請重新確認。');
    }
  };

  const handleLockTeacher = () => {
    setTeacherUnlocked(false);
    persistTeacherUnlocked(false);
    setInstructorMode(false);
    setIsDigestOpen(false);
  };

  const [activeTab, setActiveTab] = useState<InspectorTab>('try');
  const [ch1Actions, setCh1Actions] = useState<Record<number, string>>({
    1: 'normal_baseline',
    2: 'cell_1a',
    3: 'theory_systems',
    4: 'causal_cva',
  });
  const [ch2Actions, setCh2Actions] = useState<Record<number, string>>({
    1: 'ia_slow',
    2: 'tone_spasticity',
    3: 'pheno_pure_spast',
    4: 'manage_pos_neg',
  });
  const [ch3Actions, setCh3Actions] = useState<Record<number, string>>({
    1: 'cortex_m1',
    2: 'bg_normal',
    3: 'cere_normal',
    4: 'diff_cortex',
  });
  const [ch4Actions, setCh4Actions] = useState<Record<number, string>>({
    1: 'normal_stance',
    2: 'ankle_strategy',
    3: 'apa_normal',
    4: 'cond1',
    5: 'single_task',
    6: 'pusher_compare',
  });
  const [ch5Actions, setCh5Actions] = useState<Record<number, string>>({
    1: 'sts_momentum',
    2: 'cpg_blocked',
    3: 'reach_normal',
    4: 'mat_constructs',
  });
  const [ch6Actions, setCh6Actions] = useState<Record<number, string>>({
    1: 'ml_crutch',
    2: 'ps_acute',
    3: 'fb_100',
    4: 'bp_five',
  });
  const [triggerCounter, setTriggerCounter] = useState(0);
  const [leanDeg, setLeanDeg] = useState(4);
  const [ch1Constraints, setCh1Constraints] = useState<{
    individual: IndividualConstraint;
    task: TaskConstraint;
    environment: EnvironmentConstraint;
  }>({
    individual: 'normal',
    task: 'sts',
    environment: 'quiet',
  });
  const [gentileRow, setGentileRow] = useState(0);
  const [gentileCol, setGentileCol] = useState(0);
  const [showGentileLadder, setShowGentileLadder] = useState(false);

  // Ch 2 Interactive States
  const [ch2Pathway, setCh2Pathway] = useState<SpinalPathwayMode>('ia_stretch');
  const [ch2StretchSpeed, setCh2StretchSpeed] = useState<StretchSpeedMode>('slow');
  const [ch2ToneType, setCh2ToneType] = useState<TonePresetId>('spasticity');
  const [ch2Velocity, setCh2Velocity] = useState<number>(80);
  const [ch2Phenotype, setCh2Phenotype] = useState<TonePhenotype>('pure_spasticity');
  const [ch2TestSpeed, setCh2TestSpeed] = useState<StretchTestSpeed>('fast_mas');
  const [ch2ManageMode, setCh2ManageMode] = useState<ToneManageMode>('pos_neg');
  const [ch2FunctionalTone, setCh2FunctionalTone] = useState<boolean>(true);
  const [ch2RedFlag, setCh2RedFlag] = useState<RedFlagTrigger>('catheter');

  // Ch 3 Interactive States
  const [ch3Region, setCh3Region] = useState<CortexRegionId>('m1_cst');
  const [ch3BgState, setCh3BgState] = useState<BgLoopState>('normal');
  const [ch3CueOn, setCh3CueOn] = useState<boolean>(false);
  const [ch3CereZone, setCh3CereZone] = useState<CerebellarZoneId>('normal');
  const [ch3EyesClosed, setCh3EyesClosed] = useState<boolean>(false);
  const [ch3DiffLesion, setCh3DiffLesion] = useState<CentralLesionGroup>('cortex');

  // Ch 5 Interactive States
  const [ch5StsMode, setCh5StsMode] = useState<StsStrategyMode>('momentum');
  const [ch5SeatRaised, setCh5SeatRaised] = useState<boolean>(false);
  const [ch5FeetTucked, setCh5FeetTucked] = useState<boolean>(false);
  const [ch5HipExt, setCh5HipExt] = useState<number>(2);
  const [ch5Unloading, setCh5Unloading] = useState<number>(45);
  const [ch5GaitMode, setCh5GaitMode] = useState<GaitViewMode>('cpg_gate');
  const [ch5ReachMode, setCh5ReachMode] = useState<ReachControlMode>('normal');
  const [ch5TrunkRestraint, setCh5TrunkRestraint] = useState<boolean>(false);
  const [ch5MatView, setCh5MatView] = useState<MatBridgeView>('constructs');
  const [ch5MatConstruct, setCh5MatConstruct] = useState<number>(0);
  const [ch5VariationAxis, setCh5VariationAxis] = useState<'task' | 'env'>('task');

  // Ch 6 Interactive States
  const [ch6LearnMode, setCh6LearnMode] = useState<LearningStrategyMode>('crutch_blocked');
  const [ch6FeedbackFaded, setCh6FeedbackFaded] = useState<boolean>(false);
  const [ch6RandomPractice, setCh6RandomPractice] = useState<boolean>(false);
  const [ch6Preset, setCh6Preset] = useState<PatientStagePreset>('acute_cognitive');
  const [ch6Schedule, setCh6Schedule] = useState<ScheduleType>('blocked');
  const [ch6Variability, setCh6Variability] = useState<VariabilityType>('constant');
  const [ch6Spacing, setCh6Spacing] = useState<SpacingType>('distributed');
  const [ch6TaskBreak, setCh6TaskBreak] = useState<TaskBreakType>('whole_simple');
  const [ch6FbView, setCh6FbView] = useState<FeedbackCanvasView>('guidance_meter');
  const [ch6FbFreq, setCh6FbFreq] = useState<number>(100);
  const [ch6FocusMode, setCh6FocusMode] = useState<'internal' | 'external'>('external');
  const [ch6CueTaskIdx, setCh6CueTaskIdx] = useState<number>(0);
  const [ch6BpView, setCh6BpView] = useState<BlueprintView>('five_elements');
  const [ch6BpElemIdx, setCh6BpElemIdx] = useState<number>(0);

  const [selectedPathology, setSelectedPathology] =
    useState<PathologyId>('pusher');
  const [pathologyTest, setPathologyTest] =
    useState<DiagnosticTestId>('baseline');
  const [ptInterventionOn, setPtInterventionOn] = useState(false);

  const [isHomeView, setIsHomeView] = useState<boolean>(() => {
    try {
      return localStorage.getItem(IN_LESSON_VIEW_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [isPreClassOpen, setIsPreClassOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [syncCreds, setSyncCreds] = useState<CloudSyncCredentials | null>(() =>
    getSavedSyncCredentials()
  );
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>(() =>
    getSavedSyncCredentials() ? 'synced' : 'idle'
  );
  const [inAppDismissed, setInAppDismissed] = useState(false);
  const isInAppBrowser =
    typeof navigator !== 'undefined' &&
    /Line\/|FBAN|FBAV|Instagram/i.test(navigator.userAgent);
  const lastSyncedHashRef = useRef<string>(
    JSON.stringify(extractSyncableProgress(state))
  );
  const syncStateRef = useRef(state);
  syncStateRef.current = state;
  const syncCredsRef = useRef(syncCreds);
  syncCredsRef.current = syncCreds;
  const [tourCompleted, setTourCompleted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('pt-motor-control-lab-tour-v1') === '1';
    } catch {
      return false;
    }
  });
  const [isRoadmapOpen, setIsRoadmapOpen] = useState(false);
  const [isDigestOpen, setIsDigestOpen] = useState(false);
  const [mobileView, setMobileView] = useState<'learn' | 'lab' | 'quiz'>('learn');
  const [isUnitDrawerOpen, setIsUnitDrawerOpen] = useState(false);
  const [isCanvasZoomed, setIsCanvasZoomed] = useState(false);
  const stageRef = useRef<HTMLElement>(null);
  const inspectorRef = useRef<HTMLElement>(null);

  const activeChapter = state.activeChapter;
  const lessons =
    activeChapter === 1
      ? CH1_LESSONS
      : activeChapter === 2
        ? CH2_LESSONS
        : activeChapter === 3
          ? CH3_LESSONS
          : activeChapter === 5
            ? CH5_LESSONS
            : activeChapter === 6
              ? CH6_LESSONS
              : CH4_LESSONS;
  const activeLessonId = state.activeLessonByChapter[activeChapter] ?? 1;
  const completedLessons = state.completedLessonsByChapter[activeChapter] ?? [];
  const currentLesson = lessons.find((l) => l.id === activeLessonId) ?? lessons[0];

  const currentActionId =
    activeChapter === 1
      ? ch1Actions[currentLesson.id] ?? ''
      : activeChapter === 2
        ? ch2Actions[currentLesson.id] ?? ''
        : activeChapter === 3
          ? ch3Actions[currentLesson.id] ?? ''
          : activeChapter === 5
            ? ch5Actions[currentLesson.id] ?? ''
            : activeChapter === 6
              ? ch6Actions[currentLesson.id] ?? ''
              : ch4Actions[currentLesson.id] ?? '';

  const labVerifyState = {
    unit1_cane_los:
      currentActionId === 'cane_assist' && leanDeg >= 9 && leanDeg <= 11.5,
    ch1_unit1_constraints:
      ch1Constraints.individual === 'cva' &&
      ch1Constraints.task === 'carry_cup' &&
      ch1Constraints.environment === 'crowded',
    ch2_unit1_umn_hyperreflexia:
      ch2Pathway === 'umn_loss' && ch2StretchSpeed === 'fast',
    ch2_unit3_mixed_mas_prom:
      ch2Phenotype === 'mixed' && ch2TestSpeed === 'slow_prom',
    ch3_unit1_ppc_apraxia: ch3Region === 'ppc',
    ch3_unit2_bg_cue_bypass: ch3BgState === 'pd_hypo' && ch3CueOn,
    ch5_unit1_sts_regression:
      ch5StsMode === 'stroke_fail' && ch5SeatRaised && ch5FeetTucked,
    ch5_unit2_cpg_gating: ch5HipExt >= 10 && ch5Unloading >= 75,
    ch6_unit1_retention_crossover: ch6RandomPractice && ch6FeedbackFaded,
    ch6_unit2_practice_match:
      ch6Preset === 'subacute_community' &&
      ch6Schedule === 'random' &&
      ch6Variability === 'variable' &&
      ch6TaskBreak === 'whole_simple',
  };

  const hasReadyUnsolvedLab = (currentLesson.quizItems ?? []).some(
    (q) =>
      q.type === 'lab_verify' &&
      !state.solvedQuizIds.includes(q.id) &&
      labVerifyState[q.checkKey]
  );

  const handleSelectLesson = (id: LessonId) => {
    setActiveLesson(id);
    const challengeUnitId = activeChapter === 4 ? 7 : 5;
    if (id !== challengeUnitId) {
      setActiveTab('overview');
    }
    setMobileView('learn');
    setIsUnitDrawerOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEnterChapter = (ch: ChapterId) => {
    setActiveChapter(ch);
    setActiveTab('overview');
    setMobileView('learn');
    setIsHomeView(false);
    try {
      localStorage.setItem(IN_LESSON_VIEW_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setIsRoadmapOpen(false);
    setIsUnitDrawerOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleConfirmResetProgress = () => {
    const ok = window.confirm(
      '確定要重設這台裝置上的全部 6 章學習進度、測驗作答與課堂筆記嗎？\n\n（若已綁定雲端同步，可改從雲端載入還原；此動作無法直接復原。）'
    );
    if (!ok) return;
    resetProgress();
    setIsHomeView(true);
    try {
      localStorage.setItem(IN_LESSON_VIEW_KEY, '0');
    } catch {
      // ignore storage errors
    }
  };

  const handleCompleteTour = () => {
    setTourCompleted(true);
    try {
      localStorage.setItem('pt-motor-control-lab-tour-v1', '1');
    } catch {
      // ignore storage errors
    }
  };

  const chapterTotals: Record<ChapterId, number> = {
    1: CH1_LESSONS.length,
    2: CH2_LESSONS.length,
    3: CH3_LESSONS.length,
    4: CH4_LESSONS.length,
    5: CH5_LESSONS.length,
    6: CH6_LESSONS.length,
  };
  const totalLessonsAll =
    chapterTotals[1] +
    chapterTotals[2] +
    chapterTotals[3] +
    chapterTotals[4] +
    chapterTotals[5] +
    chapterTotals[6];
  const totalCompletedAll = ([1, 2, 3, 4, 5, 6] as ChapterId[]).reduce(
    (sum, id) => sum + (state.completedLessonsByChapter[id]?.length ?? 0),
    0
  );
  const savedNoteCount = Object.values(state.chapterNotes ?? {}).filter(
    (v) => typeof v === 'string' && v.trim().length > 0
  ).length;

  // Debounced background cloud auto-sync (3.5s) when student has bound code + PIN
  useEffect(() => {
    if (!syncCreds) return;
    const gasUrl = getEffectiveGasUrl();
    if (!gasUrl) return;
    const nextJson = JSON.stringify(extractSyncableProgress(state));
    if (nextJson === lastSyncedHashRef.current) return;

    setCloudSyncStatus('syncing');
    const timer = window.setTimeout(async () => {
      try {
        const summary = buildProgressSummary(state, chapterTotals);
        const res = await saveProgressToGas(
          gasUrl,
          syncCreds.code,
          syncCreds.pin,
          summary,
          nextJson
        );
        if (res.ok) {
          lastSyncedHashRef.current = nextJson;
          const nextCreds: CloudSyncCredentials = {
            ...syncCreds,
            lastSyncedAt:
              res.timestamp ||
              new Date().toLocaleTimeString('zh-TW', { hour12: false }),
          };
          saveSyncCredentials(nextCreds);
          setSyncCreds(nextCreds);
          setCloudSyncStatus('synced');
        } else {
          setCloudSyncStatus('error');
        }
      } catch {
        setCloudSyncStatus('error');
      }
    }, 3500);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, syncCreds]);

  // Flush unsynced progress via sendBeacon when tab is hidden / closed on mobile
  useEffect(() => {
    const handleVisChange = () => {
      if (document.visibilityState !== 'hidden') return;
      const creds = syncCredsRef.current;
      if (!creds) return;
      const gasUrl = getEffectiveGasUrl();
      if (!gasUrl) return;
      const currentState = syncStateRef.current;
      const nextJson = JSON.stringify(extractSyncableProgress(currentState));
      if (nextJson === lastSyncedHashRef.current) return;
      const totals: Record<ChapterId, number> = {
        1: CH1_LESSONS.length,
        2: CH2_LESSONS.length,
        3: CH3_LESSONS.length,
        4: CH4_LESSONS.length,
        5: CH5_LESSONS.length,
        6: CH6_LESSONS.length,
      };
      const summary = buildProgressSummary(currentState, totals);
      const sent = sendProgressBeacon(gasUrl, creds.code, creds.pin, summary, nextJson);
      if (sent) {
        lastSyncedHashRef.current = nextJson;
      }
    };
    document.addEventListener('visibilitychange', handleVisChange);
    return () => document.removeEventListener('visibilitychange', handleVisChange);
  }, []);

  const handleTriggerAction = (actionId: string) => {
    if (activeChapter === 1) {
      setCh1Actions((prev) => ({ ...prev, [currentLesson.id]: actionId }));
    } else if (activeChapter === 2) {
      setCh2Actions((prev) => ({ ...prev, [currentLesson.id]: actionId }));
    } else if (activeChapter === 3) {
      setCh3Actions((prev) => ({ ...prev, [currentLesson.id]: actionId }));
    } else if (activeChapter === 5) {
      setCh5Actions((prev) => ({ ...prev, [currentLesson.id]: actionId }));
    } else if (activeChapter === 6) {
      setCh6Actions((prev) => ({ ...prev, [currentLesson.id]: actionId }));
    } else {
      setCh4Actions((prev) => ({ ...prev, [currentLesson.id]: actionId }));
    }
    setTriggerCounter((c) => c + 1);

    if (activeChapter === 1 && currentLesson.id === 1) {
      if (actionId === 'normal_baseline') {
        setCh1Constraints({ individual: 'normal', task: 'sts', environment: 'quiet' });
      } else if (actionId === 'overload_cva') {
        setCh1Constraints({ individual: 'cva', task: 'carry_cup', environment: 'crowded' });
      } else if (actionId === 'neuropathy_uneven') {
        setCh1Constraints({ individual: 'neuropathy', task: 'gait', environment: 'uneven' });
      } else if (actionId === 'neglect_crowded') {
        setCh1Constraints({ individual: 'neglect', task: 'gait', environment: 'crowded' });
      }
    }

    if (activeChapter === 1 && currentLesson.id === 2) {
      if (actionId === 'cell_1a') {
        setGentileRow(0);
        setGentileCol(0);
        setShowGentileLadder(false);
      } else if (actionId === 'cell_2c') {
        setGentileRow(1);
        setGentileCol(2);
        setShowGentileLadder(false);
      } else if (actionId === 'cell_4d') {
        setGentileRow(3);
        setGentileCol(3);
        setShowGentileLadder(false);
      } else if (actionId === 'show_ladder') {
        setShowGentileLadder(true);
      }
    }

    if (activeChapter === 2 && currentLesson.id === 1) {
      if (actionId === 'ia_slow') {
        setCh2Pathway('ia_stretch');
        setCh2StretchSpeed('slow');
      } else if (actionId === 'ib_protect') {
        setCh2Pathway('ib_gto');
      } else if (actionId === 'alpha_gamma_loop') {
        setCh2Pathway('alpha_gamma');
      } else if (actionId === 'umn_fast_hyper') {
        setCh2Pathway('umn_loss');
        setCh2StretchSpeed('fast');
      }
    }

    if (activeChapter === 2 && currentLesson.id === 2) {
      if (actionId === 'tone_spasticity') {
        setCh2ToneType('spasticity');
        setCh2Velocity(85);
      } else if (actionId === 'tone_clonus') {
        setCh2ToneType('clonus');
        setCh2Velocity(90);
      } else if (actionId === 'tone_leadpipe') {
        setCh2ToneType('leadpipe');
      } else if (actionId === 'tone_cogwheel') {
        setCh2ToneType('cogwheel');
      }
    }

    if (activeChapter === 2 && currentLesson.id === 3) {
      if (actionId === 'pheno_pure_spast') {
        setCh2Phenotype('pure_spasticity');
        setCh2TestSpeed('fast_mas');
      } else if (actionId === 'pheno_contracture') {
        setCh2Phenotype('pure_contracture');
        setCh2TestSpeed('slow_prom');
      } else if (actionId === 'pheno_mixed_slow') {
        setCh2Phenotype('mixed');
        setCh2TestSpeed('slow_prom');
      }
    }

    if (activeChapter === 2 && currentLesson.id === 4) {
      if (actionId === 'manage_pos_neg') {
        setCh2ManageMode('pos_neg');
      } else if (actionId === 'manage_red_flags') {
        setCh2ManageMode('red_flags');
      } else if (actionId === 'manage_ladder') {
        setCh2ManageMode('ladder');
      }
    }

    if (activeChapter === 3 && currentLesson.id === 1) {
      if (actionId === 'cortex_m1') setCh3Region('m1_cst');
      else if (actionId === 'cortex_sma') setCh3Region('sma');
      else if (actionId === 'cortex_pmc') setCh3Region('pmc');
      else if (actionId === 'cortex_ppc') setCh3Region('ppc');
    }

    if (activeChapter === 3 && currentLesson.id === 2) {
      if (actionId === 'bg_normal') {
        setCh3BgState('normal');
        setCh3CueOn(false);
      } else if (actionId === 'bg_pd_fog') {
        setCh3BgState('pd_hypo');
        setCh3CueOn(false);
      } else if (actionId === 'bg_cue_bypass') {
        setCh3BgState('pd_hypo');
        setCh3CueOn(true);
      } else if (actionId === 'bg_hyper') {
        setCh3BgState('hyperkinetic');
      }
    }

    if (activeChapter === 3 && currentLesson.id === 3) {
      if (actionId === 'cere_normal') setCh3CereZone('normal');
      else if (actionId === 'cere_hemisphere') setCh3CereZone('hemisphere');
      else if (actionId === 'cere_vermis') setCh3CereZone('vermis');
      else if (actionId === 'cere_vor') setCh3CereZone('flocculonodular');
    }

    if (activeChapter === 3 && currentLesson.id === 4) {
      if (actionId === 'diff_cortex') setCh3DiffLesion('cortex');
      else if (actionId === 'diff_bg') setCh3DiffLesion('basal_ganglia');
      else if (actionId === 'diff_cerebellum') setCh3DiffLesion('cerebellum');
    }

    if (activeChapter === 5 && currentLesson.id === 1) {
      if (actionId === 'sts_momentum') {
        setCh5StsMode('momentum');
        setCh5SeatRaised(false);
        setCh5FeetTucked(false);
      } else if (actionId === 'sts_zero') {
        setCh5StsMode('zero_momentum');
      } else if (actionId === 'sts_stroke_fix') {
        setCh5StsMode('stroke_fail');
        setCh5SeatRaised(true);
        setCh5FeetTucked(true);
      } else if (actionId === 'sts_bed') {
        setCh5StsMode('bed_mobility');
      }
    }

    if (activeChapter === 5 && currentLesson.id === 2) {
      if (actionId === 'cpg_blocked') {
        setCh5GaitMode('cpg_gate');
        setCh5HipExt(2);
        setCh5Unloading(45);
      } else if (actionId === 'cpg_triggered') {
        setCh5GaitMode('cpg_gate');
        setCh5HipExt(14);
        setCh5Unloading(85);
      } else if (actionId === 'cpg_stairs') {
        setCh5GaitMode('adaptation_stairs');
      }
    }

    if (activeChapter === 5 && currentLesson.id === 3) {
      if (actionId === 'reach_normal') {
        setCh5ReachMode('normal');
        setCh5TrunkRestraint(false);
      } else if (actionId === 'reach_stroke') {
        setCh5ReachMode('stroke_comp');
      } else if (actionId === 'reach_sensory') {
        setCh5ReachMode('sensory_grip');
      }
    }

    if (activeChapter === 5 && currentLesson.id === 4) {
      if (actionId === 'mat_constructs') setCh5MatView('constructs');
      else if (actionId === 'mat_variations') setCh5MatView('variations');
      else if (actionId === 'mat_bridge_3d') setCh5MatView('bridge_3d');
    }

    if (activeChapter === 6 && currentLesson.id === 1) {
      if (actionId === 'ml_crutch') {
        setCh6LearnMode('crutch_blocked');
        setCh6RandomPractice(false);
        setCh6FeedbackFaded(false);
      } else if (actionId === 'ml_optimal') {
        setCh6LearnMode('optimal_challenge');
        setCh6RandomPractice(true);
        setCh6FeedbackFaded(true);
      } else if (actionId === 'ml_stages') {
        setCh6LearnMode('stages_neuro');
      }
    }

    if (activeChapter === 6 && currentLesson.id === 2) {
      if (actionId === 'ps_acute') {
        setCh6Preset('acute_cognitive');
        setCh6Schedule('blocked');
        setCh6Variability('constant');
        setCh6Spacing('distributed');
        setCh6TaskBreak('whole_simple');
      } else if (actionId === 'ps_subacute_match') {
        setCh6Preset('subacute_community');
        setCh6Schedule('random');
        setCh6Variability('variable');
        setCh6Spacing('massed');
        setCh6TaskBreak('whole_simple');
      }
    }

    if (activeChapter === 6 && currentLesson.id === 3) {
      if (actionId === 'fb_100') {
        setCh6FbView('guidance_meter');
        setCh6FbFreq(100);
      } else if (actionId === 'fb_faded') {
        setCh6FbView('guidance_meter');
        setCh6FbFreq(30);
      } else if (actionId === 'fb_cue') {
        setCh6FbView('cue_translator');
        setCh6FocusMode('external');
      }
    }

    if (activeChapter === 6 && currentLesson.id === 4) {
      if (actionId === 'bp_five') setCh6BpView('five_elements');
      else if (actionId === 'bp_implicit') setCh6BpView('implicit_explicit');
      else if (actionId === 'bp_higt') setCh6BpView('higt_dose');
    }

    if (activeChapter === 4 && currentLesson.id === 1) {
      if (actionId === 'normal_stance') setLeanDeg(2);
      if (actionId === 'tandem_stance') setLeanDeg(5);
      if (actionId === 'cane_assist') setLeanDeg(10);
      if (actionId === 'exceed_los') setLeanDeg(10.5);
    }

    if (activeChapter === 4 && currentLesson.id === 6) {
      if (actionId === 'pusher_compare') {
        setSelectedPathology('pusher');
        setPathologyTest('passive_correct');
        setPtInterventionOn(false);
      } else if (actionId === 'ataxia_compare') {
        setSelectedPathology('ataxia');
        setPathologyTest('baseline');
        setPtInterventionOn(false);
      } else if (actionId === 'pd_cueing') {
        setSelectedPathology('parkinson');
        setPathologyTest('pull');
        setPtInterventionOn(false);
      }
    }

    if (
      typeof window !== 'undefined' &&
      window.innerWidth >= 768 &&
      window.innerWidth < 1024
    ) {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderSignalsPanel = () => {
    if (activeChapter === 1) {
      switch (currentLesson.id) {
        case 1:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#0d9488]">CONSTRAINTS TELEMETRY</div>
              <div>• Individual: {ch1Constraints.individual.toUpperCase()}</div>
              <div>• Task: {ch1Constraints.task.toUpperCase()}</div>
              <div>• Environment: {ch1Constraints.environment.toUpperCase()}</div>
              <div className="text-[#4e5b6e]">→ Maps directly to BI/FIM + Strategy + Impair/Resources</div>
            </div>
          );
        case 2: {
          const code = `${gentileRow + 1}${String.fromCharCode(65 + gentileCol)}`;
          const complexity = gentileRow + gentileCol + 2;
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#1a2332]">GENTILE CELL TELEMETRY</div>
              <div>Active Cell: {code} (Complexity {complexity}/8)</div>
              <div>Context: {gentileRow <= 1 ? 'Stationary' : 'In Motion'} · {gentileRow % 2 === 0 ? 'Fixed' : 'Variable'}</div>
              <div>Action: {gentileCol <= 1 ? 'Body Stability' : 'Body Transport'} · {gentileCol % 2 === 0 ? 'No Object' : 'Manipulation'}</div>
            </div>
          );
        }
        case 3:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#4f46e5]">THEORIES &amp; DOF SUMMARY</div>
              <div>• Reflex → Hierarchical → GMP → Systems → Ecological</div>
              <div>• Bernstein DoF: Freezing → Releasing → Exploiting</div>
              <div>• Stabilize trunk first to safely release arm DoF</div>
            </div>
          );
        case 4:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#0d9488]">PROBLEMS LIST SYNTAX (HOAC II)</div>
              <div>① Functional (ability &amp; quality) DUE TO Postural Control (multisystem)</div>
              <div>② Postural Control (multisystem) DUE TO Single-system Impairments</div>
              <div>③ Body Function (e.g., ROM) RELATED TO Body Structure / Risk</div>
              <div>Exclude Pathology &amp; Denervation · List Potential Risks + Resources!</div>
            </div>
          );
        default:
          return null;
      }
    }

    if (activeChapter === 2) {
      switch (currentLesson.id) {
        case 1:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#0d9488]">SPINAL CIRCUIT TELEMETRY</div>
              <div>Pathway: {ch2Pathway.toUpperCase()}</div>
              <div>Stretch Velocity: {ch2StretchSpeed.toUpperCase()}</div>
              <div>
                Expected DTR:{' '}
                {ch2Pathway === 'umn_loss'
                  ? '3+ ~ 4+ (Hyperreflexic — tendon tap is always fast)'
                  : '2+ (Normal)'}
              </div>
              <div>
                Passive Stretch:{' '}
                {ch2Pathway === 'umn_loss'
                  ? ch2StretchSpeed === 'fast'
                    ? 'Marked velocity-dependent catch'
                    : 'Milder resistance on slow stretch'
                  : 'Normal smooth resistance'}
              </div>
            </div>
          );
        case 2:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#4f46e5]">TONE SPECTRUM SUMMARY</div>
              <div>Active Tone: {ch2ToneType.toUpperCase()}</div>
              <div>Stretch Speed: {ch2Velocity}%</div>
              <div>MAS: Speed-dependent · Rigidity: Velocity-independent</div>
            </div>
          );
        case 3:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#0d9488]">FAST MAS vs. SLOW PROM</div>
              <div>Phenotype: {ch2Phenotype.toUpperCase()}</div>
              <div>Test Mode: {ch2TestSpeed === 'fast_mas' ? '⚡ Fast MAS' : '🐢 Slow PROM'}</div>
              <div>Always pair MAS with slow PROM in O &amp; A!</div>
            </div>
          );
        case 4:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#dc2626]">TONE SAFETY &amp; RED FLAGS</div>
              <div>• Sudden spike? Check catheter, skin ulcer &amp; pain first</div>
              <div>• Preserve functional extensor tone when strength ≤ 2+/5</div>
              <div>• Treat negative signs (weakness &amp; selectivity) actively</div>
            </div>
          );
        default:
          return null;
      }
    }

    if (activeChapter === 3) {
      switch (currentLesson.id) {
        case 1:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#0d9488]">CORTICAL TELEMETRY</div>
              <div>Active Region: {ch3Region.toUpperCase()}</div>
              <div>Planning: SMA / PMC / PPC · Execution: M1 / CST</div>
            </div>
          );
        case 2:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#4f46e5]">BASAL GANGLIA TELEMETRY</div>
              <div>Loop State: {ch3BgState.toUpperCase()}</div>
              <div>External Cue Bypass: {ch3CueOn ? 'ON (PMC/Cerebellum)' : 'OFF'}</div>
              <div>Note H&amp;Y Stage + ON/OFF state in O &amp; A!</div>
            </div>
          );
        case 3:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#d97706]">CEREBELLUM &amp; COORDINATION</div>
              <div>Zone: {ch3CereZone.toUpperCase()} · {ch3EyesClosed ? 'Eyes Closed' : 'Eyes Open'}</div>
              <div>Document FTN / HTS / RAM / Rebound specifically!</div>
            </div>
          );
        case 4:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#1a2332]">CENTRAL NETWORK DIFFERENTIAL</div>
              <div>Focus: {ch3DiffLesion.toUpperCase()}</div>
              <div>Never write vague &ldquo;poor coordination&rdquo; in SOAP!</div>
            </div>
          );
        default:
          return null;
      }
    }

    if (activeChapter === 5) {
      switch (currentLesson.id) {
        case 1:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#0d9488]">STS &amp; BED MOBILITY TELEMETRY</div>
              <div>Mode: {ch5StsMode.toUpperCase()}</div>
              <div>
                Regressions: Seat Raised ({ch5SeatRaised ? 'ON' : 'OFF'}) · Feet Tucked (
                {ch5FeetTucked ? 'ON' : 'OFF'})
              </div>
              <div>4 Phases: Prep → Init → Exec → Term (Supine-to-Sit ready)</div>
            </div>
          );
        case 2:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#4f46e5]">SPINAL CPG &amp; GAIT PILLARS</div>
              <div>
                Trailing Hip Ext: {ch5HipExt}° (≥10°) · Unloading: {ch5Unloading}% (≥75%)
              </div>
              <div>
                Swing Gate:{' '}
                {ch5HipExt >= 10 && ch5Unloading >= 75 ? 'TRIGGERED (Ia+Ib)' : 'BLOCKED'}
              </div>
              <div>Monitor Symptom Provocation (RPE / HR / SpO2) on stairs!</div>
            </div>
          );
        case 3:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#d97706]">REACH-TO-GRASP &amp; UE TRIAD</div>
              <div>
                Control: {ch5ReachMode.toUpperCase()} · Trunk Restraint:{' '}
                {ch5TrunkRestraint ? 'ON' : 'OFF'}
              </div>
              <div>Triad: ANPT MAT (6&quot; cup) + BBT (KPT) + FMA-UE (PGY)</div>
            </div>
          );
        case 4:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#1a2332]">ANPT MAT (2026) &amp; 3D LAB BRIDGE</div>
              <div>
                View: {ch5MatView.toUpperCase()} · Axis: {ch5VariationAxis.toUpperCase()}
              </div>
              <div>Cue Order: Verbal → Tactile → Physical · Ready for PT-3D-MAT!</div>
            </div>
          );
        default:
          return null;
      }
    }

    if (activeChapter === 6) {
      switch (currentLesson.id) {
        case 1:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#0d9488]">RETENTION &amp; NEUROPLASTICITY</div>
              <div>
                Random: {ch6RandomPractice ? 'ON' : 'OFF'} · Faded Cue:{' '}
                {ch6FeedbackFaded ? 'ON' : 'OFF'}
              </div>
              <div>
                24h Crossover:{' '}
                {ch6RandomPractice && ch6FeedbackFaded ? 'UNLOCKED' : 'ILLUSION RISK'}
              </div>
              <div>Track real change with PSFS &amp; uncued Retention!</div>
            </div>
          );
        case 2:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#4f46e5]">PRACTICE STRUCTURE CONFIG</div>
              <div>Preset: {ch6Preset.toUpperCase()}</div>
              <div>
                {ch6Schedule.toUpperCase()} · {ch6Variability.toUpperCase()} ·{' '}
                {ch6Spacing.toUpperCase()}
              </div>
              <div>Task Coupling: {ch6TaskBreak.toUpperCase()}</div>
            </div>
          );
        case 3:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#d97706]">GUIDANCE &amp; OPTIMAL CUEING</div>
              <div>
                View: {ch6FbView.toUpperCase()} · Feedback Freq: {ch6FbFreq}%
              </div>
              <div>
                Focus Mode: {ch6FocusMode.toUpperCase()} (Task #{ch6CueTaskIdx + 1})
              </div>
              <div>Fade therapist guidance early to avoid crutch effect!</div>
            </div>
          );
        case 4:
          return (
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#1a2332]">SOAP PLAN BLUEPRINT &amp; HIGT</div>
              <div>
                View: {ch6BpView.toUpperCase()} · Element #{ch6BpElemIdx + 1}/5
              </div>
              <div>HIGT Target: 60–80% HRR / RPE 14–17 (chronic CPG; check stop flags!)</div>
            </div>
          );
        default:
          return null;
      }
    }

    switch (currentLesson.id) {
      case 1:
        return (
          <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#7b8696]">
              TORQUE EQUATION
            </div>
            <div className="mt-1 font-mono text-sm font-bold text-[#1a2332]">
              τ_restore ∝ (CoP − CoM) × F_vertical
            </div>
            <p className="mt-1 text-[11px] text-[#4e5b6e]">
              目前傾角 {leanDeg}°｜Normal A-P LOS +8° / −4.5°（總計 12.5°）· Cane 前傾擴張至 +12.0° · Tandem M-L ±3.5cm
            </p>
          </div>
        );
      case 2:
        return (
          <div className="space-y-2 text-xs">
            <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
              <div className="font-bold text-[#0d9488]">ANKLE (D → P): Gastroc 90 → Ham 108 → Para 124 ms</div>
              <div className="font-bold text-[#d97706]">HIP (P → D, Forward Sway): Abs 85 → Quad 102 ms</div>
              <div className="font-bold text-[#dc2626]">STEPPING: Iliopsoas 140 → Swing TA 165 ms</div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
            <div className="font-bold text-[#0d9488]">FEEDFORWARD APA: −100 to 0 ms (Pre-onset)</div>
            <div className="font-bold text-[#4f46e5]">FEEDBACK RPA: +85 to +120 ms (Post-push)</div>
            <div className="font-bold text-[#dc2626]">STROKE DELAYED APA: +55 ms (Trunk Lurch)</div>
          </div>
        );
      case 4:
        return (
          <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
            <div className="font-bold text-[#1a2332]">mCTSIB REWEIGHTING WEIGHTS</div>
            <div>Cond 1 (Firm·EO): Som 70% / Ves 20% / Vis 10%</div>
            <div>Cond 2 (Firm·EC): Som 78% / Ves 22% / Vis 0%</div>
            <div>Cond 3 (Foam·EO): Som 20% / Ves 35% / Vis 45%</div>
            <div className="font-bold text-[#4f46e5]">Cond 4 (Foam·EC): Som 20% / Ves 80% / Vis 0%</div>
          </div>
        );
      case 5:
        return (
          <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 font-mono text-[11px] space-y-1">
            <div className="font-bold text-[#4f46e5]">DUAL-TASK COST (DTC%)</div>
            <div>DTC% = |DT − ST| / ST × 100%</div>
            <div className="text-[#dc2626]">Fall-Risk Threshold: &gt; 10–20% (SWWT)</div>
          </div>
        );
      case 6: {
        const p = PATHOLOGY_PRESETS[selectedPathology];
        return (
          <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 space-y-1.5 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#0d9488]">
              {tText(p.name, state.languageMode)}
            </div>
            <div className="text-[11px] font-semibold text-[#1a2332]">
              病灶位置：{tText(p.lesionSite, state.languageMode)}
            </div>
            <ul className="list-disc space-y-1 pl-4 text-[11px] text-[#4e5b6e]">
              {p.clinicalHallmarks.map((h, i) => (
                <li key={i}>{tText(h, state.languageMode)}</li>
              ))}
            </ul>
          </div>
        );
      }
      default:
        return null;
    }
  };

  const isChallengeView =
    (activeChapter !== 4 && currentLesson.id === 5) ||
    (activeChapter === 4 && currentLesson.id === 7);

  return (
    <div className="blueprint-grid flex min-h-screen flex-col">
      <Header
        isHomeView={isHomeView}
        activeChapter={activeChapter}
        completedCount={completedLessons.length}
        totalLessons={lessons.length}
        totalCompletedAll={totalCompletedAll}
        totalLessonsAll={totalLessonsAll}
        activeLesson={activeLessonId}
        activeLessonIndex={lessons.findIndex((l) => l.id === currentLesson.id) + 1}
        languageMode={state.languageMode}
        fontScale={state.fontScale}
        learnerRole={state.learnerRole}
        instructorMode={teacherUnlocked && state.instructorMode}
        teacherUnlocked={teacherUnlocked}
        tourCompleted={tourCompleted}
        savedNoteCount={savedNoteCount}
        cloudSyncCode={syncCreds?.code ?? ''}
        cloudSyncStatus={cloudSyncStatus}
        onGoHome={() => {
          setIsHomeView(true);
          try {
            localStorage.setItem(IN_LESSON_VIEW_KEY, '0');
          } catch {
            // ignore storage errors
          }
          if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onOpenTour={() => setIsTourOpen(true)}
        onOpenPreClassSheet={() => setIsPreClassOpen(true)}
        onOpenProgressSync={() => setIsSyncModalOpen(true)}
        onOpenUnitDrawer={() => setIsUnitDrawerOpen(true)}
        onChangeLanguage={setLanguageMode}
        onChangeFontScale={setFontScale}
        onChangeRole={setLearnerRole}
        onToggleInstructor={toggleInstructorMode}
        onOpenRoadmap={() => setIsRoadmapOpen(true)}
        onOpenTeacherDigest={() => setIsDigestOpen(true)}
        onLogoSecretClick={handleLogoSecretClick}
        onLockTeacher={handleLockTeacher}
        onResetProgress={handleConfirmResetProgress}
      />

      <main className="no-print mx-auto w-full max-w-[1440px] flex-1 px-2.5 py-3 md:px-4 md:py-4 lg:px-6">
        {isInAppBrowser && !inAppDismissed && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#d97706]/45 bg-[#fffbeb] px-3 py-2 text-xs text-[#92400e]">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]" />
              <span>
                <strong>提醒：</strong>偵測到您正使用 <strong>LINE / 社群 App 內建瀏覽器</strong>，關閉視窗後本機進度可能被清空！建議點右上角「用 Chrome / Safari 開啟」，或先開啟「☁️ 跨裝置同步」。
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsSyncModalOpen(true)}
                className="rounded-lg bg-[#d97706] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#b45309]"
              >
                開啟雲端同步
              </button>
              <button
                type="button"
                onClick={() => setInAppDismissed(true)}
                aria-label="關閉提醒"
                className="rounded p-1 text-[#92400e] hover:bg-[#fef3c7]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
        {isHomeView ? (
          <HomeLandingView
            activeChapter={activeChapter}
            activeLessonId={activeLessonId}
            completedLessonsByChapter={state.completedLessonsByChapter}
            chapterTotals={chapterTotals}
            solvedQuizCount={state.solvedQuizIds.length}
            learnerRole={state.learnerRole}
            tourCompleted={tourCompleted}
            savedNoteCount={savedNoteCount}
            cloudSyncCode={syncCreds?.code ?? ''}
            onSelectChapter={handleEnterChapter}
            onChangeRole={setLearnerRole}
            onOpenTour={() => setIsTourOpen(true)}
            onOpenPreClassSheet={() => setIsPreClassOpen(true)}
            onOpenProgressSync={() => setIsSyncModalOpen(true)}
          />
        ) : isChallengeView ? (
          <ClinicalChallengeView
            chapterId={activeChapter}
            lessons={lessons}
            challenges={
              activeChapter === 1
                ? CH1_CHALLENGES
                : activeChapter === 2
                  ? CH2_CHALLENGES
                  : activeChapter === 3
                    ? CH3_CHALLENGES
                    : activeChapter === 5
                      ? CH5_CHALLENGES
                      : activeChapter === 6
                        ? CH6_CHALLENGES
                        : CH4_CHALLENGES
            }
            progress={state}
            languageMode={state.languageMode}
            chapterNote={state.chapterNotes?.[activeChapter] ?? ''}
            onUpdateChallenge={updateChallengeAnswer}
            onMarkChallengeLessonDone={() =>
              markLessonComplete(activeChapter === 4 ? 7 : 5)
            }
            onChangeChapterNote={(note) => setChapterNote(activeChapter, note)}
            onOpenPreClassSheet={() => setIsPreClassOpen(true)}
          />
        ) : (
          <>
            {/* Mobile 3-Tab App-Like Reader Bar (< md) */}
            <div
              role="tablist"
              aria-label="單元閱讀模式"
              className="sticky top-[53px] z-20 mb-3 grid grid-cols-3 gap-1 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec]/95 p-1 shadow-xs backdrop-blur-sm md:hidden"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mobileView === 'learn'}
                onClick={() => {
                  setMobileView('learn');
                  if (activeTab === 'try' || activeTab === 'quiz') {
                    setActiveTab('overview');
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex min-h-[40px] items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-xs font-bold transition ${
                  mobileView === 'learn'
                    ? 'bg-[#1a2332] text-[#fdfbf7] shadow-xs'
                    : 'text-[#4e5b6e] hover:bg-[#efeae0]'
                }`}
              >
                <span>📖 重點觀念</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileView === 'lab'}
                onClick={() => {
                  setMobileView('lab');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative flex min-h-[40px] items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-xs font-bold transition ${
                  mobileView === 'lab'
                    ? 'bg-[#0d9488] text-white shadow-xs'
                    : 'text-[#4e5b6e] hover:bg-[#efeae0]'
                }`}
              >
                <span>🔬 動手實驗</span>
                {hasReadyUnsolvedLab && mobileView !== 'lab' && (
                  <span className="h-2 w-2 rounded-full bg-[#0d9488]" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileView === 'quiz'}
                onClick={() => {
                  setMobileView('quiz');
                  setActiveTab('quiz');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative flex min-h-[40px] items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-xs font-bold transition ${
                  mobileView === 'quiz'
                    ? 'bg-[#4f46e5] text-white shadow-xs'
                    : 'text-[#4e5b6e] hover:bg-[#efeae0]'
                }`}
              >
                <span>✅ 隨堂測驗</span>
                {completedLessons.includes(currentLesson.id) ? (
                  <span className="h-2 w-2 rounded-full bg-[#0d9488]" aria-hidden="true" />
                ) : (
                  hasReadyUnsolvedLab && (
                    <span
                      className="h-2 w-2 animate-pulse rounded-full bg-[#d97706]"
                      aria-hidden="true"
                    />
                  )
                )}
              </button>
            </div>

            {/* Tablet Portrait Quick-Jump Bar (md to < lg — preserved unchanged) */}
            <div className="sticky top-[53px] z-20 mb-2.5 hidden items-center justify-between gap-1.5 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec]/95 p-1.5 shadow-xs backdrop-blur-sm md:flex lg:hidden">
              <button
                type="button"
                onClick={() =>
                  stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="flex-1 whitespace-nowrap rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2 py-1.5 text-[11px] font-bold text-[#1a2332] active:scale-[0.99]"
              >
                🔬 互動畫布
              </button>
              <button
                type="button"
                onClick={() =>
                  inspectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="flex-1 whitespace-nowrap rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2 py-1.5 text-[11px] font-bold text-[#1a2332] active:scale-[0.99]"
              >
                📖 內容 / 測驗
              </button>
              {hasReadyUnsolvedLab && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('quiz');
                    inspectorRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                  className="shrink-0 whitespace-nowrap rounded-lg bg-[#0d9488] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-sm"
                >
                  ✨ 達標去驗證 ↓
                </button>
              )}
            </div>

            <div className="grid min-h-[540px] grid-cols-1 gap-4 lg:grid-cols-12">
              <section
                ref={stageRef}
                className={`${
                  mobileView === 'lab' ? 'flex' : 'hidden md:flex'
                } ${
                  isCanvasZoomed ? 'z-[60]' : ''
                } scroll-mt-32 flex-col gap-2.5 lg:sticky lg:top-[76px] lg:col-span-8 lg:self-start`}
              >
              {/* Mobile-only Inline TRY IT Pills inside Lab Tab */}
              {currentLesson.tryItActions.length > 0 && (
                <div className="blueprint-card space-y-2 rounded-2xl p-3 md:hidden">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold tracking-wider text-[#0d9488]">
                      TRY IT · 快選臨床情境（點完直接看下方圖表）
                    </span>
                  </div>
                  <div className="thin-scroll flex items-center gap-1.5 overflow-x-auto pb-1">
                    {currentLesson.tryItActions.map((act) => {
                      const isSelected = currentActionId === act.id;
                      const label =
                        state.languageMode === 'en' ? act.label.en : act.label.zh;
                      return (
                        <button
                          key={act.id}
                          type="button"
                          onClick={() => handleTriggerAction(act.id)}
                          className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                            isSelected
                              ? 'border-[#0d9488] bg-[#0d9488] text-white shadow-xs'
                              : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  {(() => {
                    const activeAct =
                      currentLesson.tryItActions.find(
                        (a) => a.id === currentActionId
                      ) ?? currentLesson.tryItActions[0];
                    if (!activeAct) return null;
                    return (
                      <div className="rounded-lg border border-[#e6dfce] bg-[#f7f4ec] px-2.5 py-2 text-xs leading-relaxed text-[#334155]">
                        <span className="mr-1.5 font-mono text-[10px] font-bold text-[#0f766e]">
                          觀察重點：
                        </span>
                        {tText(activeAct.description, state.languageMode)}
                      </div>
                    );
                  })()}
                  {hasReadyUnsolvedLab && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileView('quiz');
                        setActiveTab('quiz');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0d9488] px-3 py-2 text-xs font-bold text-white shadow-sm"
                    >
                      <span>✨ 實驗條件已達標！前往隨堂測驗驗證 →</span>
                    </button>
                  )}
                </div>
              )}

              <CanvasZoomStage
                title={tText(currentLesson.title, state.languageMode)}
                onZoomChange={setIsCanvasZoomed}
              >
              {activeChapter === 1 ? (
                <>
                  {currentLesson.id === 1 && (
                    <ConstraintsSandboxCanvas
                      actionId={currentActionId}
                      individual={ch1Constraints.individual}
                      task={ch1Constraints.task}
                      environment={ch1Constraints.environment}
                      onChangeConstraints={(patch) =>
                        setCh1Constraints((prev) => ({ ...prev, ...patch }))
                      }
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 2 && (
                    <GentileTaxonomyCanvas
                      actionId={currentActionId}
                      selectedRow={gentileRow}
                      selectedCol={gentileCol}
                      onSelectCell={(r, c) => {
                        setGentileRow(r);
                        setGentileCol(c);
                      }}
                      showLadder={showGentileLadder}
                      onToggleLadder={() => setShowGentileLadder((v) => !v)}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 3 && (
                    <TheoriesDofCanvas
                      actionId={currentActionId}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 4 && (
                    <MotorToSoapBridgeCanvas
                      actionId={currentActionId}
                      languageMode={state.languageMode}
                    />
                  )}
                </>
              ) : activeChapter === 2 ? (
                <>
                  {currentLesson.id === 1 && (
                    <SpinalReflexCanvas
                      pathwayMode={ch2Pathway}
                      stretchSpeed={ch2StretchSpeed}
                      onChangePathway={setCh2Pathway}
                      onChangeSpeed={setCh2StretchSpeed}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 2 && (
                    <ToneSpectrumCanvas
                      toneType={ch2ToneType}
                      velocity={ch2Velocity}
                      onChangeToneType={setCh2ToneType}
                      onChangeVelocity={setCh2Velocity}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 3 && (
                    <MasVsPromCanvas
                      phenotype={ch2Phenotype}
                      testSpeed={ch2TestSpeed}
                      onChangePhenotype={setCh2Phenotype}
                      onChangeTestSpeed={setCh2TestSpeed}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 4 && (
                    <ToneManagementCanvas
                      mode={ch2ManageMode}
                      functionalToneOn={ch2FunctionalTone}
                      onToggleFunctionalTone={() => setCh2FunctionalTone((v) => !v)}
                      selectedRedFlag={ch2RedFlag}
                      onSelectRedFlag={setCh2RedFlag}
                      onChangeMode={setCh2ManageMode}
                      languageMode={state.languageMode}
                    />
                  )}
                </>
              ) : activeChapter === 3 ? (
                <>
                  {currentLesson.id === 1 && (
                    <CortexLesionCanvas
                      region={ch3Region}
                      onSelectRegion={setCh3Region}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 2 && (
                    <BasalGangliaCanvas
                      bgState={ch3BgState}
                      externalCueOn={ch3CueOn}
                      onChangeBgState={setCh3BgState}
                      onToggleExternalCue={() => setCh3CueOn((v) => !v)}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 3 && (
                    <CerebellumComparatorCanvas
                      zone={ch3CereZone}
                      eyesClosed={ch3EyesClosed}
                      onSelectZone={setCh3CereZone}
                      onToggleEyesClosed={() => setCh3EyesClosed((v) => !v)}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 4 && (
                    <CentralDifferentialCanvas
                      lesion={ch3DiffLesion}
                      onSelectLesion={setCh3DiffLesion}
                      languageMode={state.languageMode}
                    />
                  )}
                </>
              ) : activeChapter === 5 ? (
                <>
                  {currentLesson.id === 1 && (
                    <StsMobilityCanvas
                      strategyMode={ch5StsMode}
                      seatRaised={ch5SeatRaised}
                      feetTucked={ch5FeetTucked}
                      onChangeMode={setCh5StsMode}
                      onToggleSeatRaised={() => setCh5SeatRaised((v) => !v)}
                      onToggleFeetTucked={() => setCh5FeetTucked((v) => !v)}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 2 && (
                    <GaitCpgCanvas
                      hipExtDeg={ch5HipExt}
                      unloadingPct={ch5Unloading}
                      gaitMode={ch5GaitMode}
                      onChangeHipExt={setCh5HipExt}
                      onChangeUnloading={setCh5Unloading}
                      onChangeGaitMode={setCh5GaitMode}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 3 && (
                    <ReachGraspCanvas
                      reachMode={ch5ReachMode}
                      trunkRestraintOn={ch5TrunkRestraint}
                      onChangeReachMode={setCh5ReachMode}
                      onToggleTrunkRestraint={() => setCh5TrunkRestraint((v) => !v)}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 4 && (
                    <MatBridgeCanvas
                      activeView={ch5MatView}
                      selectedConstruct={ch5MatConstruct}
                      onSelectConstruct={setCh5MatConstruct}
                      variationAxis={ch5VariationAxis}
                      onChangeAxis={setCh5VariationAxis}
                      languageMode={state.languageMode}
                    />
                  )}
                </>
              ) : activeChapter === 6 ? (
                <>
                  {currentLesson.id === 1 && (
                    <LearningCurveCanvas
                      mode={ch6LearnMode}
                      feedbackFaded={ch6FeedbackFaded}
                      randomPractice={ch6RandomPractice}
                      onChangeMode={(nextMode) => {
                        setCh6LearnMode(nextMode);
                        if (nextMode === 'crutch_blocked') {
                          setCh6RandomPractice(false);
                          setCh6FeedbackFaded(false);
                        } else if (nextMode === 'optimal_challenge') {
                          setCh6RandomPractice(true);
                          setCh6FeedbackFaded(true);
                        }
                      }}
                      onToggleFeedbackFaded={() => setCh6FeedbackFaded((v) => !v)}
                      onToggleRandomPractice={() => setCh6RandomPractice((v) => !v)}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 2 && (
                    <PracticeStructureCanvas
                      preset={ch6Preset}
                      schedule={ch6Schedule}
                      variability={ch6Variability}
                      spacing={ch6Spacing}
                      taskBreak={ch6TaskBreak}
                      onChangePreset={setCh6Preset}
                      onChangeSchedule={setCh6Schedule}
                      onChangeVariability={setCh6Variability}
                      onChangeSpacing={setCh6Spacing}
                      onChangeTaskBreak={setCh6TaskBreak}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 3 && (
                    <FeedbackFocusCanvas
                      activeView={ch6FbView}
                      feedbackFreqPct={ch6FbFreq}
                      focusMode={ch6FocusMode}
                      selectedTaskIdx={ch6CueTaskIdx}
                      onChangeView={setCh6FbView}
                      onChangeFeedbackFreq={setCh6FbFreq}
                      onChangeFocusMode={setCh6FocusMode}
                      onSelectTaskIdx={setCh6CueTaskIdx}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 4 && (
                    <PrescriptionBlueprintCanvas
                      activeView={ch6BpView}
                      selectedElementIdx={ch6BpElemIdx}
                      onChangeView={setCh6BpView}
                      onSelectElement={setCh6BpElemIdx}
                      languageMode={state.languageMode}
                    />
                  )}
                </>
              ) : (
                <>
                  {currentLesson.id === 1 && (
                    <BalanceMechanicsCanvas
                      actionId={currentActionId}
                      leanDeg={leanDeg}
                      onChangeLeanDeg={setLeanDeg}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 2 && (
                    <StrategiesCanvas
                      actionId={currentActionId}
                      triggerCounter={triggerCounter}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 3 && (
                    <ApaRpaCanvas
                      actionId={currentActionId}
                      triggerCounter={triggerCounter}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 4 && (
                    <SensoryCanvas
                      actionId={currentActionId}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 5 && (
                    <DualTaskCanvas
                      actionId={currentActionId}
                      languageMode={state.languageMode}
                    />
                  )}
                  {currentLesson.id === 6 && (
                    <PathologyCanvas
                      selectedPathology={selectedPathology}
                      onSelectPathology={(pid) => {
                        setSelectedPathology(pid);
                        setPtInterventionOn(false);
                      }}
                      activeTest={pathologyTest}
                      onSelectTest={setPathologyTest}
                      ptInterventionOn={ptInterventionOn}
                      onTogglePtIntervention={() => setPtInterventionOn((v) => !v)}
                      languageMode={state.languageMode}
                    />
                  )}
                </>
              )}

              </CanvasZoomStage>

              {/* Evidence-Based vs. Illustrative Pedagogical Simulation Strip (Collapsed by default on all devices) */}
              <CollapsibleSection
                title="實證機轉與教學模擬說明"
                badge={
                  <span className="inline-flex flex-wrap items-center gap-1">
                    <span className="rounded bg-[#0d9488]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0f766e]">
                      實證機轉 Evidence-Based
                    </span>
                    <span className="rounded bg-[#d97706]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#b45309]">
                      教學模型 Illustrative
                    </span>
                  </span>
                }
                className="blueprint-card"
                bodyClassName="leading-relaxed text-[#334155]"
              >
                {tText(currentLesson.simulationNote, state.languageMode)}
              </CollapsibleSection>

              {/* Mobile-only CTA to jump from Lab to Quiz */}
              <button
                type="button"
                onClick={() => {
                  setMobileView('quiz');
                  setActiveTab('quiz');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[44px] w-full rounded-xl bg-[#1a2332] px-4 py-2.5 text-xs font-bold text-[#fdfbf7] shadow-xs transition hover:bg-[#2a384f] md:hidden"
              >
                完成操作，前往隨堂測驗 →
              </button>
            </section>

            <section
              ref={inspectorRef}
              className={`${
                mobileView !== 'lab' ? 'block' : 'hidden md:block'
              } scroll-mt-32 lg:col-span-4`}
            >
              <RightInspector
                lesson={currentLesson}
                activeTab={activeTab}
                onChangeTab={setActiveTab}
                mobileView={mobileView}
                onSwitchToLab={() => {
                  setMobileView('lab');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSwitchToQuiz={() => {
                  setMobileView('quiz');
                  setActiveTab('quiz');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                activeActionId={currentActionId}
                onTriggerAction={handleTriggerAction}
                signalsNode={renderSignalsPanel()}
                languageMode={state.languageMode}
                learnerRole={state.learnerRole}
                instructorMode={teacherUnlocked && state.instructorMode}
                solvedQuizIds={state.solvedQuizIds}
                mcqSelections={state.mcqSelections}
                isCompleted={completedLessons.includes(currentLesson.id)}
                labVerifyState={labVerifyState}
                onMarkQuizSolved={markQuizSolved}
                onMarkLessonComplete={markLessonComplete}
                onNextLesson={
                  currentLesson.id < lessons.length
                    ? () => handleSelectLesson((currentLesson.id + 1) as LessonId)
                    : undefined
                }
              />
            </section>
          </div>
          </>
        )}
      </main>

      {!isHomeView && (
        <>
          {/* Non-sticky mobile pagination bar (< md) to free up vertical viewport */}
          <div className="no-print safe-bottom mx-auto w-full max-w-[1440px] px-2.5 pt-1 md:hidden">
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#dcd4c3] bg-[#fdfbf7] p-2 shadow-xs">
              <button
                type="button"
                disabled={activeLessonId <= 1}
                onClick={() => handleSelectLesson((activeLessonId - 1) as LessonId)}
                className="flex min-h-[42px] flex-1 items-center justify-center gap-1 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] px-2.5 text-xs font-bold text-[#1a2332] disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>上一單元</span>
              </button>
              <button
                type="button"
                onClick={() => setIsUnitDrawerOpen(true)}
                className="flex min-h-[42px] shrink-0 items-center justify-center rounded-xl border border-[#0d9488]/35 bg-[#0d9488]/10 px-3 font-mono text-xs font-bold text-[#0f766e]"
              >
                {lessons.findIndex((l) => l.id === activeLessonId) + 1}/{lessons.length} 單元
              </button>
              <button
                type="button"
                disabled={activeLessonId >= lessons.length}
                onClick={() => handleSelectLesson((activeLessonId + 1) as LessonId)}
                className="flex min-h-[42px] flex-1 items-center justify-center gap-1 rounded-xl bg-[#1a2332] px-2.5 text-xs font-bold text-[#fdfbf7] disabled:opacity-35"
              >
                <span>下一單元</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Sticky bottom LessonStrip preserved on Tablet & Desktop (≥ md) */}
          <div className="no-print sticky bottom-0 z-20 hidden md:block">
            <LessonStrip
              lessons={lessons}
              activeLesson={activeLessonId}
              completedLessons={completedLessons}
              languageMode={state.languageMode}
              onSelectLesson={handleSelectLesson}
            />
          </div>
        </>
      )}

      <SiteFooter />

      {/* 6-Chapter Switcher & Roadmap Modal */}
      {isRoadmapOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1a2332]/55 p-4 backdrop-blur-xs">
          <div className="blueprint-card max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-5">
            <div className="flex items-center justify-between border-b border-[#dcd4c3] pb-3">
              <div>
                <span className="font-mono text-[10px] font-bold text-[#0d9488]">
                  6-CHAPTER MOTOR CONTROL CURRICULUM
                </span>
                <h2 className="text-base font-extrabold text-[#1a2332]">
                  PT Motor Control Lab 章節切換與全系列版圖
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsRoadmapOpen(false)}
                className="rounded-lg p-1 text-[#4e5b6e] hover:bg-[#efeae0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#4e5b6e]">
              點擊任一章節（<strong>CH 1</strong> 至 <strong>CH 6</strong>）即可立即切換進入該章互動實驗室，全系列六大動作控制自學單元皆已開放實作！
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CHAPTER_ROADMAP.map((item) => {
                const isReady = item.status === 'active' && item.chapterId !== undefined;
                const isCurrent = item.chapterId === activeChapter;
                return (
                  <button
                    key={item.ch}
                    type="button"
                    disabled={!isReady}
                    onClick={() => {
                      if (item.chapterId) {
                        handleEnterChapter(item.chapterId);
                      }
                    }}
                    className={`rounded-xl border p-3 text-left text-xs transition ${
                      isCurrent
                        ? 'border-[#0d9488] bg-[#0d9488]/12 ring-2 ring-[#0d9488]/30'
                        : isReady
                          ? 'border-[#1a2332]/40 bg-[#fdfbf7] hover:border-[#0d9488] hover:bg-[#0d9488]/6'
                          : 'cursor-not-allowed border-[#dcd4c3] bg-[#f7f4ec] opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-[#1a2332]">
                        {item.ch}
                      </span>
                      {isReady ? (
                        <span className="inline-flex items-center gap-1 rounded bg-[#0d9488] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                          <CheckCircle2 className="h-3 w-3" />{' '}
                          {isCurrent ? '目前章節' : '點擊切換進入'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded bg-[#e6dfce] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#4e5b6e]">
                          <Clock className="h-3 w-3" /> 待討論定案
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center justify-between font-bold text-[#1a2332]">
                      <span>{item.title}</span>
                      {isReady && !isCurrent && (
                        <ArrowRight className="h-3.5 w-3.5 text-[#0d9488]" />
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-[#4e5b6e]">{item.focus}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Client-Side Teacher Q&A Handout Generator */}
      <TeacherDigestModal
        isOpen={teacherUnlocked && isDigestOpen}
        onClose={() => setIsDigestOpen(false)}
        googleFormTemplate={state.googleFormPrefillTemplate}
        onSaveGoogleFormTemplate={(url) =>
          setSubmissionMeta({ googleFormPrefillTemplate: url })
        }
      />

      <GuidedTourModal
        isOpen={isTourOpen}
        learnerRole={state.learnerRole}
        onClose={() => setIsTourOpen(false)}
        onCompleteTour={handleCompleteTour}
        onStartChapter={handleEnterChapter}
        onSwitchRole={setLearnerRole}
      />

      <PreClassQuestionModal
        isOpen={isPreClassOpen}
        progress={state}
        chapterTotals={chapterTotals}
        teacherUnlocked={teacherUnlocked}
        onClose={() => setIsPreClassOpen(false)}
        onUpdateSubmissionMeta={setSubmissionMeta}
        onOpenGoogleFormGuide={() => {
          setIsPreClassOpen(false);
          setIsDigestOpen(true);
        }}
      />

      <ProgressSyncModal
        isOpen={isSyncModalOpen}
        progress={state}
        chapterTotals={chapterTotals}
        syncCreds={syncCreds}
        syncStatus={cloudSyncStatus}
        onClose={() => setIsSyncModalOpen(false)}
        onEnableSync={(creds, syncedHash) => {
          lastSyncedHashRef.current = syncedHash;
          saveSyncCredentials(creds);
          setSyncCreds(creds);
          setCloudSyncStatus('synced');
          setSubmissionMeta({ cohortCode: creds.code });
        }}
        onDisableSync={(wipeLocal) => {
          clearSyncCredentials();
          setSyncCreds(null);
          setCloudSyncStatus('idle');
          if (wipeLocal) {
            resetProgress();
            setIsHomeView(true);
            try {
              localStorage.setItem(IN_LESSON_VIEW_KEY, '0');
            } catch {
              // ignore storage errors
            }
          }
        }}
        onImportProgress={(incoming, syncedHash) => {
          if (syncedHash) {
            lastSyncedHashRef.current = syncedHash;
          }
          importProgressState(incoming);
        }}
      />

      {/* Mobile Unit Switcher Sheet (< md) */}
      {isUnitDrawerOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end justify-center bg-[#1a2332]/55 backdrop-blur-xs md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="切換本章單元"
          onClick={() => setIsUnitDrawerOpen(false)}
        >
          <div
            className="blueprint-card safe-bottom flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[#dcd4c3] bg-[#fdfbf7] px-4 py-3">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#0d9488]">
                  CHAPTER {activeChapter} · 單元導覽
                </div>
                <div className="text-sm font-extrabold text-[#1a2332]">
                  {CHAPTER_ROADMAP.find((c) => c.chapterId === activeChapter)?.title ??
                    `CH ${activeChapter}`}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsUnitDrawerOpen(false)}
                aria-label="關閉單元列表"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4e5b6e] hover:bg-[#efeae0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="thin-scroll flex-1 space-y-2 overflow-y-auto p-3">
              {lessons.map((lesson) => {
                const isActive = lesson.id === activeLessonId;
                const isDone = completedLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleSelectLesson(lesson.id)}
                    className={`flex min-h-[52px] w-full items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                      isActive
                        ? 'border-[#0d9488] bg-[#0d9488]/10 ring-1 ring-[#0d9488]/30'
                        : 'border-[#dcd4c3] bg-[#fdfbf7] hover:bg-[#f7f4ec]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] font-bold text-[#0f766e]">
                          {lesson.code}
                        </span>
                        {isActive && (
                          <span className="rounded bg-[#0d9488] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                            目前單元
                          </span>
                        )}
                      </div>
                      <div className="truncate text-sm font-bold text-[#1a2332]">
                        {state.languageMode === 'en'
                          ? lesson.shortTitle.en
                          : lesson.shortTitle.zh}
                      </div>
                    </div>
                    {isDone && (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d9488] text-white">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="shrink-0 border-t border-[#dcd4c3] bg-[#fdfbf7] p-3">
              <button
                type="button"
                onClick={() => {
                  setIsUnitDrawerOpen(false);
                  setIsRoadmapOpen(true);
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#1a2332]/30 bg-[#f7f4ec] px-3 text-xs font-bold text-[#1a2332]"
              >
                <Map className="h-4 w-4 text-[#0d9488]" />
                <span>切換其他章節 (CH 1–6)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Teacher Passcode Gate Modal */}
      {isAuthModalOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1a2332]/55 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleVerifyTeacherSubmit}
            className="blueprint-card w-full max-w-sm space-y-3 rounded-2xl p-5"
          >
            <div className="flex items-center justify-between border-b border-[#dcd4c3] pb-2.5">
              <div className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-[#d97706]" />
                <h2 className="text-sm font-extrabold text-[#1a2332]">
                  教師模式驗證（Teacher Gate）
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(false)}
                className="rounded p-1 text-[#7b8696] hover:bg-[#efeae0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-[#4e5b6e]">
              請輸入臨床教師通關碼以開啟「教師投影模式」與「Q&A 講義產生器」。
            </p>
            <input
              type="password"
              autoFocus
              placeholder="輸入教師通關碼..."
              value={passcodeInput}
              onChange={(e) => {
                setPasscodeInput(e.target.value);
                setAuthError('');
              }}
              className="w-full rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 text-base text-[#1a2332] outline-none focus:border-[#0d9488] md:text-xs"
            />
            {authError && (
              <p className="text-xs font-bold text-[#dc2626]">{authError}</p>
            )}
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(false)}
                className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] px-3.5 py-2 text-xs font-bold text-[#4e5b6e] hover:bg-[#efeae0]"
              >
                取消
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#1a2332] px-4 py-2 text-xs font-bold text-white hover:bg-[#2a384f]"
              >
                解鎖教師工具
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
