export type LanguageMode = 'bilingual' | 'zh' | 'en';

export type FontScale = 'normal' | 'large' | 'xlarge';

export type LearnerRole = 'KPT' | 'PGY';

export interface LocalizedText {
  zh: string;
  en: string;
}

export type LessonId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ChapterId = 1 | 2 | 3 | 4 | 5 | 6;

export type InspectorTab = 'overview' | 'try' | 'signals' | 'quiz';

export type PathologyId =
  | 'stroke'
  | 'pusher'
  | 'parkinson'
  | 'ataxia'
  | 'neuropathy'
  | 'vestibular';

export interface ReferenceEntry {
  citation: string;
  note: LocalizedText;
}

export interface AssessmentTool {
  id: string;
  code: string;
  name: LocalizedText;
  category: string;
  tier: 'KPT' | 'PGY' | 'BOTH';
  subsystem: LocalizedText;
  cutoffs: LocalizedText;
  citation: string;
  populationNote: LocalizedText;
  reasoningTip: LocalizedText;
  linkedLessons: LessonId[];
}

export interface TryItAction {
  id: string;
  label: LocalizedText;
  badge?: string;
  description: LocalizedText;
}

export interface McqQuizItem {
  type: 'mcq';
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  rationale: LocalizedText;
  conceptTag: LocalizedText;
}

export interface LabVerifyQuizItem {
  type: 'lab_verify';
  id: string;
  prompt: LocalizedText;
  targetHint: LocalizedText;
  checkKey:
    | 'unit1_cane_los'
    | 'ch1_unit1_constraints'
    | 'ch2_unit1_umn_hyperreflexia'
    | 'ch2_unit3_mixed_mas_prom'
    | 'ch3_unit1_ppc_apraxia'
    | 'ch3_unit2_bg_cue_bypass'
    | 'ch5_unit1_sts_regression'
    | 'ch5_unit2_cpg_gating'
    | 'ch6_unit1_retention_crossover'
    | 'ch6_unit2_practice_match';
  rationale: LocalizedText;
  conceptTag: LocalizedText;
}

export interface MatchingPair {
  id: string;
  left: LocalizedText;
  right: LocalizedText;
}

export interface MatchingQuizItem {
  type: 'matching';
  id: string;
  prompt: LocalizedText;
  pairs: MatchingPair[];
  rationale: LocalizedText;
  conceptTag: LocalizedText;
}

export type SoapRowKey = 'O' | 'Problem' | 'Goal' | 'Plan';

export interface AuditQuizItem {
  type: 'audit';
  id: string;
  caseTitle: LocalizedText;
  noteRows: Record<SoapRowKey, LocalizedText>;
  brokenRow: SoapRowKey;
  fixOptions: LocalizedText[];
  correctFixIndex: number;
  rationale: LocalizedText;
  conceptTag: LocalizedText;
}

export type QuizItem =
  | McqQuizItem
  | LabVerifyQuizItem
  | MatchingQuizItem
  | AuditQuizItem;

export interface LessonDefinition {
  id: LessonId;
  code: string;
  shortTitle: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  overview: {
    summary: LocalizedText;
    keyPoints: LocalizedText[];
    clinicalPearl: LocalizedText;
    pgyInsight?: LocalizedText;
  };
  assessmentToolIds: string[];
  references: ReferenceEntry[];
  simulationNote: LocalizedText;
  tryItActions: TryItAction[];
  quizItems: QuizItem[];
}

export interface PathologyPreset {
  id: PathologyId;
  name: LocalizedText;
  lesionSite: LocalizedText;
  primarySubsystem: LocalizedText;
  viewPlane: 'sagittal' | 'coronal' | 'dual';
  weightDistribution: { left: number; right: number };
  sensoryWeights: { somato: number; vestibular: number; visual: number };
  spvTiltDeg: number;
  svvTiltDeg: number;
  apaDelayMs: number;
  oscillationGain: number;
  dualTaskCostPct: number;
  clinicalHallmarks: LocalizedText[];
  whatHappensOnTest: Record<
    'baseline' | 'mctsib4' | 'pull' | 'dualtask' | 'passive_correct',
    LocalizedText
  >;
  ptIntervention: {
    title: LocalizedText;
    strategy: LocalizedText;
    effectSummary: LocalizedText;
    avoidWarning?: LocalizedText;
  };
}

export interface ReasoningQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  rationale: LocalizedText;
  conceptTag: LocalizedText;
}

export interface ChallengeCase {
  id: string;
  caseNumber: number;
  patientLabel: LocalizedText;
  vignette: LocalizedText;
  pathologyId?: PathologyId;
  recommendedTests?: Array<
    'baseline' | 'mctsib4' | 'pull' | 'dualtask' | 'passive_correct'
  >;
  threeLevelSummary?: {
    functional: LocalizedText;
    strategy: LocalizedText;
    impairment: LocalizedText;
    resources: LocalizedText;
  };
  objectiveFindings: Array<{
    toolCode: string;
    result: LocalizedText;
  }>;
  step1Problem: ReasoningQuestion;
  step2Goal: ReasoningQuestion;
  step3Plan: ReasoningQuestion;
  pgyExtension: ReasoningQuestion;
}

export interface ChallengeAnswerRecord {
  caseId: string;
  step1Selected: number | null;
  step1Correct: boolean;
  step2Selected: number | null;
  step2Correct: boolean;
  step3Selected: number | null;
  step3Correct: boolean;
  pgySelected: number | null;
  pgyCorrect: boolean;
}

export type PreClassQ2Mode = 'own_case' | 'lab_concept';

export interface LabProgressState {
  activeChapter: ChapterId;
  activeLessonByChapter: Record<ChapterId, LessonId>;
  completedLessonsByChapter: Record<ChapterId, LessonId[]>;
  solvedQuizIds: string[];
  mcqSelections: Record<string, number>;
  weakConcepts: string[];
  challengeAnswers: Record<string, ChallengeAnswerRecord>;
  learnerRole: LearnerRole;
  cohortCode: string;
  preClassQ1: string;
  preClassQ2: string;
  preClassQ2Mode: PreClassQ2Mode;
  chapterNotes: Partial<Record<ChapterId, string>>;
  googleFormPrefillTemplate: string;
  instructorMode: boolean;
  languageMode: LanguageMode;
  fontScale: FontScale;
}
