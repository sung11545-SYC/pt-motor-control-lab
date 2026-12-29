import { useState, useEffect, useCallback } from 'react';
import type {
  ChallengeAnswerRecord,
  ChapterId,
  FontScale,
  LabProgressState,
  LanguageMode,
  LearnerRole,
  LessonId,
} from '../types/lab';

const STORAGE_KEY = 'pt-motor-control-lab-v4';
const LEGACY_STORAGE_KEY = 'pt-motor-control-lab-v3';

const DEFAULT_STATE: LabProgressState = {
  activeChapter: 1,
  activeLessonByChapter: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1 },
  completedLessonsByChapter: { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] },
  solvedQuizIds: [],
  mcqSelections: {},
  weakConcepts: [],
  challengeAnswers: {},
  learnerRole: 'KPT',
  cohortCode: '',
  preClassQ1: '',
  preClassQ2: '',
  preClassQ2Mode: 'own_case',
  chapterNotes: {},
  googleFormPrefillTemplate: '',
  instructorMode: false,
  languageMode: 'bilingual',
  fontScale: 'normal',
};

function normalizeProgressState(
  parsed: Partial<LabProgressState>,
  fallback: LabProgressState = DEFAULT_STATE
): LabProgressState {
  const validChapter: ChapterId =
    parsed.activeChapter === 1 ||
    parsed.activeChapter === 2 ||
    parsed.activeChapter === 3 ||
    parsed.activeChapter === 4 ||
    parsed.activeChapter === 5 ||
    parsed.activeChapter === 6
      ? parsed.activeChapter
      : fallback.activeChapter;

  return {
    ...fallback,
    ...parsed,
    activeChapter: validChapter,
    activeLessonByChapter: {
      ...fallback.activeLessonByChapter,
      ...(parsed.activeLessonByChapter ?? {}),
    },
    completedLessonsByChapter: {
      1: Array.isArray(parsed.completedLessonsByChapter?.[1])
        ? parsed.completedLessonsByChapter[1]
        : fallback.completedLessonsByChapter[1],
      2: Array.isArray(parsed.completedLessonsByChapter?.[2])
        ? parsed.completedLessonsByChapter[2]
        : fallback.completedLessonsByChapter[2],
      3: Array.isArray(parsed.completedLessonsByChapter?.[3])
        ? parsed.completedLessonsByChapter[3]
        : fallback.completedLessonsByChapter[3],
      4: Array.isArray(parsed.completedLessonsByChapter?.[4])
        ? parsed.completedLessonsByChapter[4]
        : fallback.completedLessonsByChapter[4],
      5: Array.isArray(parsed.completedLessonsByChapter?.[5])
        ? parsed.completedLessonsByChapter[5]
        : fallback.completedLessonsByChapter[5],
      6: Array.isArray(parsed.completedLessonsByChapter?.[6])
        ? parsed.completedLessonsByChapter[6]
        : fallback.completedLessonsByChapter[6],
    },
    solvedQuizIds: Array.isArray(parsed.solvedQuizIds)
      ? parsed.solvedQuizIds
      : fallback.solvedQuizIds,
    mcqSelections:
      parsed.mcqSelections && typeof parsed.mcqSelections === 'object'
        ? parsed.mcqSelections
        : fallback.mcqSelections,
    weakConcepts: Array.isArray(parsed.weakConcepts)
      ? parsed.weakConcepts
      : fallback.weakConcepts,
    challengeAnswers:
      parsed.challengeAnswers && typeof parsed.challengeAnswers === 'object'
        ? parsed.challengeAnswers
        : fallback.challengeAnswers,
    preClassQ2Mode:
      parsed.preClassQ2Mode === 'lab_concept'
        ? 'lab_concept'
        : parsed.preClassQ2Mode === 'own_case'
          ? 'own_case'
          : fallback.preClassQ2Mode,
    chapterNotes:
      parsed.chapterNotes && typeof parsed.chapterNotes === 'object'
        ? parsed.chapterNotes
        : fallback.chapterNotes,
    fontScale:
      parsed.fontScale === 'large' || parsed.fontScale === 'xlarge'
        ? parsed.fontScale
        : parsed.fontScale === 'normal'
          ? 'normal'
          : fallback.fontScale,
  };
}

function loadInitialState(): LabProgressState {
  let base = DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LabProgressState>;
      base = normalizeProgressState(parsed, DEFAULT_STATE);
    } else {
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw) as Partial<LabProgressState>;
        const legacyMcq = legacy.mcqSelections ?? {};
        const filteredMcq: Record<string, number> = {};
        for (const [k, v] of Object.entries(legacyMcq)) {
          if (!k.startsWith('ch1_')) filteredMcq[k] = v;
        }
        const legacyChallenges = legacy.challengeAnswers ?? {};
        const filteredChallenges: typeof legacyChallenges = {};
        for (const [k, v] of Object.entries(legacyChallenges)) {
          if (!k.startsWith('ch1_')) filteredChallenges[k] = v;
        }
        base = {
          ...DEFAULT_STATE,
          activeChapter: legacy.activeChapter ?? 1,
          activeLessonByChapter: {
            1: 1,
            2: 1,
            3: 1,
            4: legacy.activeLessonByChapter?.[4] ?? 1,
            5: 1,
            6: 1,
          },
          completedLessonsByChapter: {
            1: [],
            2: [],
            3: [],
            4: Array.isArray(legacy.completedLessonsByChapter?.[4])
              ? legacy.completedLessonsByChapter[4]
              : [],
            5: [],
            6: [],
          },
          solvedQuizIds: Array.isArray(legacy.solvedQuizIds)
            ? legacy.solvedQuizIds.filter((id) => !id.startsWith('ch1_'))
            : [],
          mcqSelections: filteredMcq,
          weakConcepts: Array.isArray(legacy.weakConcepts)
            ? legacy.weakConcepts.filter((w) => !w.startsWith('Ch1'))
            : [],
          challengeAnswers: filteredChallenges,
          learnerRole: legacy.learnerRole ?? 'KPT',
          cohortCode: legacy.cohortCode ?? '',
          googleFormPrefillTemplate: legacy.googleFormPrefillTemplate ?? '',
          instructorMode: legacy.instructorMode ?? false,
          languageMode: legacy.languageMode ?? 'bilingual',
          fontScale: 'normal',
        };
      }
    }
  } catch {
    base = DEFAULT_STATE;
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const sharedForm = params.get('form');
    if (sharedForm && sharedForm.startsWith('https://docs.google.com/forms/')) {
      base = { ...base, googleFormPrefillTemplate: sharedForm };
    }
  } catch {
    // ignore URL parse error
  }
  return base;
}

export function useLabProgress() {
  const [state, setState] = useState<LabProgressState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.fontScale = state.fontScale;
    }
  }, [state.fontScale]);

  const setActiveChapter = useCallback((activeChapter: ChapterId) => {
    setState((prev) => ({ ...prev, activeChapter }));
  }, []);

  const setActiveLesson = useCallback((lesson: LessonId) => {
    setState((prev) => ({
      ...prev,
      activeLessonByChapter: {
        ...prev.activeLessonByChapter,
        [prev.activeChapter]: lesson,
      },
    }));
  }, []);

  const setLanguageMode = useCallback((languageMode: LanguageMode) => {
    setState((prev) => ({ ...prev, languageMode }));
  }, []);

  const setFontScale = useCallback((fontScale: FontScale) => {
    setState((prev) => ({ ...prev, fontScale }));
  }, []);

  const setLearnerRole = useCallback((learnerRole: LearnerRole) => {
    setState((prev) => ({ ...prev, learnerRole }));
  }, []);

  const toggleInstructorMode = useCallback(() => {
    setState((prev) => ({ ...prev, instructorMode: !prev.instructorMode }));
  }, []);

  const setInstructorMode = useCallback((instructorMode: boolean) => {
    setState((prev) => ({ ...prev, instructorMode }));
  }, []);

  const markQuizSolved = useCallback(
    (
      quizId: string,
      isCorrect: boolean,
      conceptTag: string,
      selectedIndex?: number
    ) => {
      setState((prev) => {
        const nextSelections =
          selectedIndex !== undefined
            ? { ...prev.mcqSelections, [quizId]: selectedIndex }
            : prev.mcqSelections;
        const nextSolved =
          isCorrect && !prev.solvedQuizIds.includes(quizId)
            ? [...prev.solvedQuizIds, quizId]
            : prev.solvedQuizIds;
        const nextWeak =
          !isCorrect && !prev.weakConcepts.includes(conceptTag)
            ? [...prev.weakConcepts, conceptTag]
            : prev.weakConcepts;
        return {
          ...prev,
          mcqSelections: nextSelections,
          solvedQuizIds: nextSolved,
          weakConcepts: nextWeak,
        };
      });
    },
    []
  );

  const markLessonComplete = useCallback((lessonId: LessonId) => {
    setState((prev) => {
      const ch = prev.activeChapter;
      const currentList = prev.completedLessonsByChapter[ch] ?? [];
      if (currentList.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessonsByChapter: {
          ...prev.completedLessonsByChapter,
          [ch]: [...currentList, lessonId].sort((a, b) => a - b),
        },
      };
    });
  }, []);

  const updateChallengeAnswer = useCallback(
    (caseId: string, record: ChallengeAnswerRecord, weakTag?: string) => {
      setState((prev) => {
        const nextWeak =
          weakTag && !prev.weakConcepts.includes(weakTag)
            ? [...prev.weakConcepts, weakTag]
            : prev.weakConcepts;
        return {
          ...prev,
          challengeAnswers: {
            ...prev.challengeAnswers,
            [caseId]: record,
          },
          weakConcepts: nextWeak,
        };
      });
    },
    []
  );

  const setSubmissionMeta = useCallback(
    (
      patch: Partial<
        Pick<
          LabProgressState,
          | 'learnerRole'
          | 'cohortCode'
          | 'preClassQ1'
          | 'preClassQ2'
          | 'preClassQ2Mode'
          | 'googleFormPrefillTemplate'
        >
      >
    ) => {
      setState((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  const setChapterNote = useCallback((chapterId: ChapterId, note: string) => {
    setState((prev) => ({
      ...prev,
      chapterNotes: {
        ...prev.chapterNotes,
        [chapterId]: note,
      },
    }));
  }, []);

  const importProgressState = useCallback(
    (incoming: Partial<LabProgressState>) => {
      setState((prev) => {
        const sanitized = normalizeProgressState(incoming, DEFAULT_STATE);
        return {
          ...sanitized,
          // Always preserve local device display preferences & teacher/form flags
          instructorMode: prev.instructorMode,
          googleFormPrefillTemplate: prev.googleFormPrefillTemplate,
          languageMode: prev.languageMode,
          fontScale: prev.fontScale,
        };
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      activeChapter: prev.activeChapter,
      languageMode: prev.languageMode,
      fontScale: prev.fontScale,
      instructorMode: prev.instructorMode,
      googleFormPrefillTemplate: prev.googleFormPrefillTemplate,
    }));
  }, []);

  return {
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
  };
}
