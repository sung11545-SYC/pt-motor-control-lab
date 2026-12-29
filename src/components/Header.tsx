import React, { useState } from 'react';
import {
  BookOpen,
  Eye,
  EyeOff,
  RotateCcw,
  Globe,
  FileSpreadsheet,
  Map,
  Lock,
  SlidersHorizontal,
  ChevronUp,
  ChevronDown,
  Home,
  Compass,
  ClipboardCheck,
  Type,
  Cloud,
} from 'lucide-react';
import type {
  ChapterId,
  FontScale,
  LanguageMode,
  LearnerRole,
  LessonId,
} from '../types/lab';
import type { CloudSyncStatus } from '../utils/progressSync';

interface HeaderProps {
  isHomeView: boolean;
  activeChapter: ChapterId;
  completedCount: number;
  totalLessons: number;
  totalCompletedAll: number;
  totalLessonsAll: number;
  activeLesson: LessonId;
  activeLessonIndex: number;
  languageMode: LanguageMode;
  fontScale: FontScale;
  learnerRole: LearnerRole;
  instructorMode: boolean;
  teacherUnlocked: boolean;
  tourCompleted: boolean;
  savedNoteCount: number;
  cloudSyncCode: string;
  cloudSyncStatus: CloudSyncStatus;
  onGoHome: () => void;
  onOpenTour: () => void;
  onOpenPreClassSheet: () => void;
  onOpenProgressSync: () => void;
  onOpenUnitDrawer: () => void;
  onChangeLanguage: (mode: LanguageMode) => void;
  onChangeFontScale: (scale: FontScale) => void;
  onChangeRole: (role: LearnerRole) => void;
  onToggleInstructor: () => void;
  onOpenRoadmap: () => void;
  onOpenTeacherDigest: () => void;
  onLogoSecretClick: () => void;
  onLockTeacher: () => void;
  onResetProgress: () => void;
}

const FONT_SCALE_OPTIONS: Array<{ id: FontScale; label: string; short: string }> = [
  { id: 'normal', label: '標準', short: 'A' },
  { id: 'large', label: '放大', short: 'A+' },
  { id: 'xlarge', label: '特大', short: 'A++' },
];

export const Header: React.FC<HeaderProps> = ({
  isHomeView,
  activeChapter,
  completedCount,
  totalLessons,
  totalCompletedAll,
  totalLessonsAll,
  activeLessonIndex,
  languageMode,
  fontScale,
  learnerRole,
  instructorMode,
  teacherUnlocked,
  tourCompleted,
  savedNoteCount,
  cloudSyncCode,
  cloudSyncStatus,
  onGoHome,
  onOpenTour,
  onOpenPreClassSheet,
  onOpenProgressSync,
  onOpenUnitDrawer,
  onChangeLanguage,
  onChangeFontScale,
  onChangeRole,
  onToggleInstructor,
  onOpenRoadmap,
  onOpenTeacherDigest,
  onLogoSecretClick,
  onLockTeacher,
  onResetProgress,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cycleFontScale = () => {
    const next: FontScale =
      fontScale === 'normal'
        ? 'large'
        : fontScale === 'large'
          ? 'xlarge'
          : 'normal';
    onChangeFontScale(next);
  };
  const currentFontMeta =
    FONT_SCALE_OPTIONS.find((o) => o.id === fontScale) ?? FONT_SCALE_OPTIONS[0];
  const pct = isHomeView
    ? totalLessonsAll > 0
      ? Math.round((totalCompletedAll / totalLessonsAll) * 100)
      : 0
    : totalLessons > 0
      ? Math.round((completedCount / totalLessons) * 100)
      : 0;

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#dcd4c3] bg-[#f7f4ec]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2 lg:px-6 lg:py-2.5">
        {/* Brand Emblem + Chapter Switcher */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onLogoSecretClick}
            aria-label="PT Motor Control Lab Emblem"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1a2332]/20 bg-[#1a2332] text-[#fdfbf7] shadow-sm transition active:scale-95 sm:h-10 sm:w-10"
          >
            <svg viewBox="0 0 32 32" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" aria-hidden="true">
              <polygon
                points="16,2 28,9 28,23 16,30 4,23 4,9"
                stroke="#0D9488"
                strokeWidth="2"
                fill="rgba(13,148,136,0.12)"
              />
              <circle cx="16" cy="11" r="2.6" fill="#F59E0B" />
              <line x1="16" y1="13.6" x2="16" y2="23" stroke="#FDFBF7" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="10.5" y1="17" x2="21.5" y2="17" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
              <line x1="11.5" y1="25.5" x2="20.5" y2="25.5" stroke="#FDFBF7" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h1 className="hidden truncate text-sm font-extrabold tracking-wider text-[#1a2332] sm:block sm:text-base">
                PT MOTOR CONTROL LAB
              </h1>
              {!isHomeView && (
                <button
                  type="button"
                  onClick={onGoHome}
                  aria-label="返回首頁"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] font-mono text-[10px] font-bold text-[#1a2332] transition hover:border-[#0d9488] hover:text-[#0f766e] md:h-auto md:w-auto md:gap-1 md:rounded md:px-2 md:py-0.5"
                  title="返回全系列總覽首頁"
                >
                  <Home className="h-3.5 w-3.5 md:h-3 md:w-3" />
                  <span className="hidden md:inline">首頁</span>
                </button>
              )}

              {/* Mobile compact chapter/unit button (< md) */}
              {isHomeView ? (
                <button
                  type="button"
                  onClick={onOpenRoadmap}
                  className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-[#0d9488]/30 bg-[#0d9488]/10 px-2.5 font-mono text-[11px] font-bold text-[#0f766e] md:hidden"
                >
                  <Map className="h-3.5 w-3.5" />
                  <span>PT LAB · 6 章</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenUnitDrawer}
                  className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-[#0d9488]/35 bg-[#0d9488]/10 px-2.5 font-mono text-[11px] font-bold text-[#0f766e] md:hidden"
                  title="切換本單元或章節"
                >
                  <span>CH {activeChapter} · {activeLessonIndex}/{totalLessons}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              )}

              {/* Tablet & Desktop roadmap button (≥ md) */}
              <button
                type="button"
                onClick={onOpenRoadmap}
                className="hidden shrink-0 items-center gap-1 rounded bg-[#0d9488]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0f766e] transition hover:bg-[#0d9488]/22 md:inline-flex"
                title="檢視全系列 6 大自學章節地圖"
              >
                <Map className="h-3 w-3" />
                <span>{isHomeView ? '6 章地圖' : `CH ${activeChapter}/6 · 切換章節`}</span>
              </button>
            </div>
            <p className="hidden font-mono text-[10px] tracking-[0.18em] text-[#4e5b6e] sm:block">
              {isHomeView
                ? '6-CHAPTER INTERACTIVE CURRICULUM · KPT & PGY CLINICAL REASONING'
                : activeChapter === 1
                  ? 'CONSTRAINTS · CLINICAL REASONING · SOAP ALIGNMENT'
                  : activeChapter === 2
                    ? 'SPINAL CIRCUITS · TONE REGULATION · SOAP ALIGNMENT'
                    : activeChapter === 3
                      ? 'CENTRAL NETWORKS · LESION SIMULATION · SOAP ALIGNMENT'
                      : activeChapter === 5
                        ? 'MOBILITY · REACH & GRASP · ANPT MAT 2026'
                        : activeChapter === 6
                          ? 'MOTOR LEARNING · PRACTICE · SOAP PLAN'
                          : 'BALANCE · CLINICAL REASONING · SOAP ALIGNMENT'}
            </p>
          </div>
        </div>

        {/* Mobile/Tablet Compact Right Controls (< lg) */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <div className="hidden items-center gap-1 rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2 py-1 font-mono text-[10px] font-bold text-[#1a2332] md:flex">
            <BookOpen className="h-3 w-3 text-[#0d9488]" />
            <span>
              {isHomeView
                ? `${totalCompletedAll}/${totalLessonsAll}`
                : `${completedCount}/${totalLessons}`}
            </span>
          </div>
          <button
            type="button"
            onClick={cycleFontScale}
            aria-label={`切換字體大小，目前：${currentFontMeta.label}`}
            title={`點擊切換字體大小（目前：${currentFontMeta.label}）`}
            className={`inline-flex h-9 items-center gap-0.5 rounded-lg border px-2 font-mono text-[11px] font-bold transition md:h-auto md:py-1 md:text-[10px] ${
              fontScale !== 'normal'
                ? 'border-[#0d9488] bg-[#0d9488]/15 text-[#0f766e]'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332]'
            }`}
          >
            <Type className="h-3.5 w-3.5" />
            <span>{currentFontMeta.short}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle mobile settings"
            className={`inline-flex h-9 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold transition md:h-auto md:px-2 md:py-1 ${
              mobileMenuOpen
                ? 'border-[#1a2332] bg-[#1a2332] text-white'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332]'
            }`}
          >
            {mobileMenuOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#0d9488]" />
            )}
            <span className="font-mono text-[10px]">{learnerRole === 'KPT' ? 'UGY' : 'PGY'}</span>
          </button>
        </div>

        {/* Desktop Right Controls (≥ lg) */}
        <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
          {/* UGY vs PGY Dual-Track Quick Selector */}
          <div
            className="flex items-center rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] p-0.5 text-[11px]"
            title="切換 UGY 實習生（核心必修）或 PGY 治療師（自動展開進階推理與量表）"
          >
            {(['KPT', 'PGY'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onChangeRole(r)}
                className={`whitespace-nowrap rounded-md px-2 py-1 font-bold transition ${
                  learnerRole === r
                    ? r === 'PGY'
                      ? 'bg-[#4f46e5] text-white'
                      : 'bg-[#0d9488] text-white'
                    : 'text-[#4e5b6e] hover:bg-[#efeae0]'
                }`}
              >
                {r === 'KPT' ? 'UGY 實習生' : 'PGY 治療師'}
              </button>
            ))}
          </div>

          {/* Language Toggle */}
          <div className="flex items-center rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] p-0.5 text-[11px]">
            <Globe className="mx-1 h-3.5 w-3.5 text-[#7b8696]" />
            {(
              [
                { id: 'bilingual', label: '雙語' },
                { id: 'zh', label: '繁中' },
                { id: 'en', label: 'EN' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLanguage(opt.id)}
                className={`whitespace-nowrap rounded-md px-1.5 py-1 font-medium transition-colors ${
                  languageMode === opt.id
                    ? 'bg-[#1a2332] text-[#fdfbf7]'
                    : 'text-[#4e5b6e] hover:bg-[#efeae0]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Global Font Scale Quick Toggle */}
          <button
            type="button"
            onClick={cycleFontScale}
            title={`點擊切換全站字體大小（目前：${currentFontMeta.label}，可切換 標準 / 放大 / 特大）`}
            className={`flex items-center gap-1 whitespace-nowrap rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
              fontScale !== 'normal'
                ? 'border-[#0d9488] bg-[#0d9488]/15 text-[#0f766e]'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:border-[#0d9488]'
            }`}
          >
            <Type className="h-3.5 w-3.5 text-[#0d9488]" />
            <span>{currentFontMeta.label}</span>
          </button>

          <button
            type="button"
            onClick={onOpenTour}
            title="開啟網站 30 秒導覽學習教學"
            className="relative flex items-center gap-1 whitespace-nowrap rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2 py-1.5 text-[11px] font-bold text-[#1a2332] transition hover:border-[#0d9488] hover:text-[#0f766e]"
          >
            <Compass className="h-3.5 w-3.5 text-[#0d9488]" />
            <span>導覽學習</span>
            {!tourCompleted && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPreClassSheet}
            title="全站統一 1 份課前提問單與總通關卡"
            className="relative flex items-center gap-1 whitespace-nowrap rounded-lg border border-[#0d9488]/40 bg-[#0d9488]/10 px-2 py-1.5 text-[11px] font-bold text-[#0f766e] transition hover:bg-[#0d9488]/20"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            <span>課前提問單</span>
            {savedNoteCount > 0 && (
              <span className="rounded-full bg-[#0d9488] px-1.5 font-mono text-[9px] font-bold text-white">
                {savedNoteCount}
              </span>
            )}
          </button>

          {teacherUnlocked && (
            <>
              {/* Teacher Q&A Handout Generator */}
              <button
                type="button"
                onClick={onOpenTeacherDigest}
                className="flex items-center gap-1.5 rounded-lg border border-[#4f46e5]/40 bg-[#4f46e5]/10 px-2.5 py-1.5 text-xs font-bold text-[#3730a3] transition hover:bg-[#4f46e5]/20"
                title="把 Google 試算表課前提問單貼入，一鍵產出 60 分鐘課堂 Q&A 講義"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Q&A 講義產生器</span>
              </button>

              {/* Instructor Mode Toggle */}
              <button
                type="button"
                onClick={onToggleInstructor}
                title="課堂投影時隱藏測驗預設答案，可由教師點擊顯示"
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  instructorMode
                    ? 'border-[#d97706] bg-[#d97706]/15 text-[#92400e] shadow-sm'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#4e5b6e] hover:bg-[#efeae0]'
                }`}
              >
                {instructorMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{instructorMode ? '教師投影 ON' : '教師模式'}</span>
              </button>

              {/* Lock Back to Clean Student View */}
              <button
                type="button"
                onClick={onLockTeacher}
                title="鎖定並切換回學生乾淨檢視"
                className="flex items-center gap-1 rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2 py-1.5 text-xs font-semibold text-[#7b8696] transition hover:border-[#dc2626]/40 hover:text-[#dc2626]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">鎖回學生版</span>
              </button>
            </>
          )}

          {/* Cross-Device Cloud Sync Button */}
          <button
            type="button"
            onClick={onOpenProgressSync}
            title={
              cloudSyncCode
                ? `已啟用雲端同步（${cloudSyncCode}）— 點擊管理或載入跨裝置進度`
                : '開啟手機／平板／筆電跨裝置進度同步或離線備份碼'
            }
            className={`hidden items-center gap-1 whitespace-nowrap rounded-lg border px-2 py-1.5 text-[11px] font-bold transition xl:flex ${
              cloudSyncCode
                ? cloudSyncStatus === 'error'
                  ? 'border-[#dc2626]/45 bg-[#fef2f2] text-[#b91c1c]'
                  : 'border-[#0d9488]/50 bg-[#0d9488]/10 text-[#0f766e]'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#4e5b6e] hover:border-[#0d9488] hover:text-[#0f766e]'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" />
            <span>
              {cloudSyncCode
                ? cloudSyncStatus === 'syncing'
                  ? '同步中'
                  : cloudSyncStatus === 'error'
                    ? '待重試'
                    : cloudSyncCode
                : '進度同步'}
            </span>
          </button>

          {/* Module Progress Pill */}
          <div className="flex items-center gap-1.5 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] px-2 py-1">
            <BookOpen className="h-3.5 w-3.5 text-[#0d9488]" />
            <div className="min-w-[74px]">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold tracking-wider text-[#1a2332]">
                <span>{isHomeView ? 'ALL' : `CH ${activeChapter}`}</span>
                <span className="text-[#0d9488]">
                  {isHomeView
                    ? `${totalCompletedAll}/${totalLessonsAll}`
                    : `${completedCount}/${totalLessons}`}
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#e6dfce]">
                <div
                  className="h-full rounded-full bg-[#0d9488] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetProgress}
            title="重設學習進度"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] text-[#7b8696] transition hover:border-[#dc2626]/40 hover:text-[#dc2626]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Settings Drawer (< lg) */}
      {mobileMenuOpen && (
        <div className="border-t border-[#dcd4c3] bg-[#fdfbf7] px-3 py-3 lg:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Font Scale Selector */}
            <div className="flex items-center gap-1 rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-0.5 text-[11px]">
              <Type className="mx-1 h-3.5 w-3.5 text-[#0d9488]" />
              {FONT_SCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFontScale(opt.id)}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 font-bold transition ${
                    fontScale === opt.id
                      ? 'bg-[#0d9488] text-white'
                      : 'text-[#4e5b6e]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Role Toggle */}
            <div className="flex items-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-0.5 text-[11px]">
              {(['KPT', 'PGY'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChangeRole(r)}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 font-bold transition ${
                    learnerRole === r
                      ? r === 'PGY'
                        ? 'bg-[#4f46e5] text-white'
                        : 'bg-[#0d9488] text-white'
                      : 'text-[#4e5b6e]'
                  }`}
                >
                  {r === 'KPT' ? 'UGY 實習生' : 'PGY 治療師'}
                </button>
              ))}
            </div>

            {/* Language Toggle */}
            <div className="flex items-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-0.5 text-[11px]">
              {(
                [
                  { id: 'bilingual', label: '雙語' },
                  { id: 'zh', label: '繁中' },
                  { id: 'en', label: 'EN' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeLanguage(opt.id)}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 font-medium transition-colors ${
                    languageMode === opt.id
                      ? 'bg-[#1a2332] text-[#fdfbf7]'
                      : 'text-[#4e5b6e]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex w-full flex-wrap items-center gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  onOpenTour();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#0d9488]/40 bg-[#0d9488]/10 px-3 py-1.5 text-[11px] font-bold text-[#0f766e]"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>導覽學習</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenPreClassSheet();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#0d9488]/50 bg-[#0d9488] px-3 py-1.5 text-[11px] font-bold text-white"
              >
                <ClipboardCheck className="h-3.5 w-3.5" />
                <span>課前提問單</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenProgressSync();
                  setMobileMenuOpen(false);
                }}
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-lg border px-3 py-1.5 text-[11px] font-bold ${
                  cloudSyncCode
                    ? 'border-[#0d9488]/50 bg-[#0d9488]/12 text-[#0f766e]'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332]'
                }`}
              >
                <Cloud className="h-3.5 w-3.5 text-[#0d9488]" />
                <span>
                  {cloudSyncCode ? `雲端同步 (${cloudSyncCode})` : '跨裝置同步'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] px-2.5 py-1.5 text-[11px] font-semibold text-[#7b8696] hover:text-[#dc2626]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>重設進度</span>
              </button>
            </div>
          </div>

          {teacherUnlocked && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-[#ece5d5] pt-2">
              <button
                type="button"
                onClick={() => {
                  onOpenTeacherDigest();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-1 rounded-lg border border-[#4f46e5]/40 bg-[#4f46e5]/10 px-2 py-1 text-[11px] font-bold text-[#3730a3]"
              >
                <FileSpreadsheet className="h-3 w-3" /> Q&amp;A 講義
              </button>
              <button
                type="button"
                onClick={onToggleInstructor}
                className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold ${
                  instructorMode
                    ? 'border-[#d97706] bg-[#d97706]/15 text-[#92400e]'
                    : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#4e5b6e]'
                }`}
              >
                {instructorMode ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                <span>{instructorMode ? '教師投影 ON' : '教師模式'}</span>
              </button>
              <button
                type="button"
                onClick={onLockTeacher}
                className="flex items-center gap-1 rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] px-2 py-1 text-[11px] font-semibold text-[#7b8696]"
              >
                <Lock className="h-3 w-3" /> 鎖回學生版
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
