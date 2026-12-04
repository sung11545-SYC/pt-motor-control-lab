import React from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import type { LanguageMode, LessonDefinition, LessonId } from '../types/lab';

interface LessonStripProps {
  lessons: LessonDefinition[];
  activeLesson: LessonId;
  completedLessons: LessonId[];
  languageMode: LanguageMode;
  onSelectLesson: (id: LessonId) => void;
}

function renderMiniIcon(id: LessonId, isActive: boolean) {
  const stroke = isActive ? '#0D9488' : '#4E5B6E';
  switch (id) {
    case 1:
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <line x1="6" y1="24" x2="30" y2="24" stroke={stroke} strokeWidth="2" />
          <line x1="18" y1="24" x2="22" y2="7" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <circle cx="22" cy="6" r="3" fill="#D97706" />
          <path d="M18 24 L13 9 M18 24 L27 9" stroke={stroke} strokeDasharray="2 2" strokeWidth="1" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <path d="M8 23 L14 23 L16 14 L22 8" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 23 L26 23" stroke={stroke} strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="22" cy="6" r="2.4" fill={stroke} />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <line x1="18" y1="3" x2="18" y2="25" stroke="#DC2626" strokeWidth="1.3" strokeDasharray="2 2" />
          <polyline points="4,19 11,19 13,9 16,19 32,19" stroke="#D97706" strokeWidth="1.8" fill="none" />
          <polyline points="4,23 19,23 22,13 25,23 32,23" stroke={stroke} strokeWidth="1.6" fill="none" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <rect x="6" y="19" width="24" height="5" rx="1.5" stroke={stroke} strokeWidth="1.6" fill="rgba(13,148,136,0.12)" />
          <circle cx="12" cy="10" r="3" stroke={stroke} strokeWidth="1.6" />
          <circle cx="24" cy="10" r="3" stroke="#4F46E5" strokeWidth="1.6" />
          <path d="M12 13 V18 M24 13 V18" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <circle cx="14" cy="14" r="8" stroke={stroke} strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="23" cy="14" r="6" stroke="#4F46E5" strokeWidth="1.6" />
          <text x="19" y="16.5" fontSize="7" fill="#4F46E5" fontWeight="bold">DT</text>
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <line x1="18" y1="3" x2="18" y2="25" stroke="#0D9488" strokeWidth="1.5" strokeDasharray="2 2" />
          <line x1="18" y1="24" x2="25" y2="6" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="25.5" cy="5.5" r="2.2" fill="#DC2626" />
        </svg>
      );
    case 7:
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <rect x="7" y="5" width="22" height="18" rx="2.5" stroke={stroke} strokeWidth="1.7" />
          <path d="M12 14 L16 18 L24 10" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export const LessonStrip: React.FC<LessonStripProps> = ({
  lessons,
  activeLesson,
  completedLessons,
  languageMode,
  onSelectLesson,
}) => {
  const prevLesson = activeLesson > 1 ? ((activeLesson - 1) as LessonId) : null;
  const nextLesson =
    activeLesson < lessons.length ? ((activeLesson + 1) as LessonId) : null;

  return (
    <footer className="sticky bottom-0 z-20 border-t border-[#dcd4c3] bg-[#f4efe4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-3 py-2 lg:px-6">
        <div className="hidden shrink-0 flex-col pr-2 lg:flex">
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            CURRICULUM
          </span>
          <span className="text-xs font-bold text-[#1a2332]">
            {languageMode === 'en'
              ? `${lessons.length} MODULES`
              : `${lessons.length} 堂互動單元`}
          </span>
        </div>

        <div className="thin-scroll flex flex-1 snap-x snap-mandatory items-center gap-1.5 overflow-x-auto pb-0.5 sm:gap-2">
          {lessons.map((lesson) => {
            const isActive = lesson.id === activeLesson;
            const isDone = completedLessons.includes(lesson.id);
            const label =
              languageMode === 'en' ? lesson.shortTitle.en : lesson.shortTitle.zh;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectLesson(lesson.id)}
                className={`group relative flex min-w-[104px] shrink-0 snap-start items-center gap-2 rounded-xl border px-2 py-1.5 text-left transition-all sm:min-w-[126px] ${
                  isActive
                    ? 'border-[#1a2332] bg-[#fdfbf7] shadow-sm ring-1 ring-[#1a2332]/15'
                    : 'border-[#dcd4c3] bg-[#fdfbf7]/60 hover:border-[#9e947f] hover:bg-[#fdfbf7]'
                }`}
              >
                <div className="hidden shrink-0 rounded-lg bg-[#f4efe4] p-1 sm:block">
                  {renderMiniIcon(lesson.id, isActive)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] font-bold text-[#7b8696]">
                      {lesson.code}
                    </span>
                    {isDone && (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0d9488] text-white">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                    )}
                  </div>
                  <div className="truncate text-xs font-bold text-[#1a2332]">{label}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Prev / Next Navigation Buttons */}
        <div className="flex shrink-0 items-center gap-1.5 pl-1">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && onSelectLesson(prevLesson)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] transition hover:bg-[#efeae0] disabled:opacity-35"
            aria-label="Previous Lesson"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && onSelectLesson(nextLesson)}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1a2332] text-[#fdfbf7] transition hover:bg-[#2a384f] disabled:opacity-35"
            aria-label="Next Lesson"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
