import React, { useState } from 'react';
import {
  X,
  ClipboardCheck,
  ShieldAlert,
  Copy,
  Download,
  Send,
  Link2,
  PlusCircle,
  FileText,
  Sprout,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import type { ChapterId, LabProgressState, LearnerRole } from '../types/lab';
import {
  getEffectiveGasUrl,
  isValidGasUrl,
  submitPreClassToGas,
} from '../utils/gasClient';

interface PreClassQuestionModalProps {
  isOpen: boolean;
  progress: LabProgressState;
  chapterTotals: Record<ChapterId, number>;
  teacherUnlocked: boolean;
  onClose: () => void;
  onUpdateSubmissionMeta: (
    patch: Partial<
      Pick<
        LabProgressState,
        | 'learnerRole'
        | 'cohortCode'
        | 'preClassQ1'
        | 'preClassQ2'
        | 'preClassQ2Mode'
      >
    >
  ) => void;
  onOpenGoogleFormGuide: () => void;
}

const CHAPTER_SHORT_NAMES: Record<ChapterId, string> = {
  1: '動作控制基礎',
  2: '脊髓迴路張力',
  3: '中樞網路病灶',
  4: '姿勢平衡策略',
  5: '移動抓握 MAT',
  6: '動作學習處方',
};

export const PreClassQuestionModal: React.FC<PreClassQuestionModalProps> = ({
  isOpen,
  progress,
  chapterTotals,
  teacherUnlocked,
  onClose,
  onUpdateSubmissionMeta,
  onOpenGoogleFormGuide,
}) => {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<{
    tone: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  if (!isOpen) return null;

  const chapterIds: ChapterId[] = [1, 2, 3, 4, 5, 6];
  const totalLessonsAll = chapterIds.reduce((sum, id) => sum + (chapterTotals[id] ?? 0), 0);
  const totalCompletedAll = chapterIds.reduce(
    (sum, id) => sum + (progress.completedLessonsByChapter[id]?.length ?? 0),
    0
  );

  const savedNotes = chapterIds
    .map((id) => ({ chapterId: id, text: (progress.chapterNotes?.[id] ?? '').trim() }))
    .filter((n) => n.text.length > 0);

  // Strict anonymized code validation: KPT + 3 digits OR PGY + 2 digits
  const codePattern = progress.learnerRole === 'KPT' ? /^KPT\d{3}$/ : /^PGY\d{2}$/;
  const normalizedCode = progress.cohortCode.trim().toUpperCase();
  const hasChinese = /[\u4e00-\u9fff]/.test(progress.cohortCode);
  const isCodeValid = codePattern.test(normalizedCode) && !hasChinese;

  const q2ModeLabel =
    progress.preClassQ2Mode === 'lab_concept' ? '合成案例/概念' : '個案病歷';

  const effectiveGasUrl = getEffectiveGasUrl();
  const hasGasConfigured = isValidGasUrl(effectiveGasUrl);
  const legacyTemplate = progress.googleFormPrefillTemplate.trim();
  const hasLegacyForm = legacyTemplate.startsWith('https://docs.google.com/forms/');

  const getBreakdownText = () => {
    const chBreakdown = chapterIds
      .map(
        (id) =>
          `CH${id}:${progress.completedLessonsByChapter[id]?.length ?? 0}/${chapterTotals[id] ?? 0}`
      )
      .join(' ');
    return `[ALL 6CH] ${totalCompletedAll}/${totalLessonsAll} (${chBreakdown})`;
  };

  const handleBringNoteToQ1 = (ch: ChapterId, text: string) => {
    const tagText = `[CH ${ch}] ${text}`;
    const existing = progress.preClassQ1.trim();
    if (existing.includes(text)) return;
    onUpdateSubmissionMeta({
      preClassQ1: existing ? `${existing}；${tagText}` : tagText,
    });
  };

  const buildStructuredLine = () => {
    const weakText =
      progress.weakConcepts.length > 0
        ? progress.weakConcepts.join(' ; ')
        : '無明顯盲區';
    const q1 = (progress.preClassQ1 || '未填寫').replace(/[\r\n\t]+/g, ' ');
    const q2Raw = (progress.preClassQ2 || '無').replace(/[\r\n\t]+/g, ' ');
    const q2 = `[${q2ModeLabel}] ${q2Raw}`;
    return `${normalizedCode || progress.learnerRole + '000'}\t${progress.learnerRole}\t${getBreakdownText()}\t${weakText}\t${q1}\t${q2}`;
  };

  const handlePrimarySubmit = async () => {
    if (!isCodeValid) {
      setSubmitNotice({
        tone: 'error',
        text:
          progress.learnerRole === 'KPT'
            ? '請先輸入正確去識別化代號格式（例：KPT042），嚴禁輸入中文姓名！'
            : '請先輸入正確去識別化代號格式（例：PGY08），嚴禁輸入中文姓名！',
      });
      return;
    }
    if (!progress.preClassQ1.trim()) {
      setSubmitNotice({
        tone: 'error',
        text: '請填寫「課前提問 Q1」，讓教師能彙整大家最卡關的問題放進課堂 Q&A！',
      });
      return;
    }

    const weakText =
      progress.weakConcepts.length > 0 ? progress.weakConcepts.join(' ; ') : '無明顯盲區';
    const q1 = progress.preClassQ1.trim();
    const q2 = `[${q2ModeLabel}] ${progress.preClassQ2.trim() || '無'}`;
    const progressText = getBreakdownText();

    // 1. Primary path: direct 1-click GAS Web App submission
    if (hasGasConfigured) {
      setIsSubmitting(true);
      setSubmitNotice(null);
      try {
        const res = await submitPreClassToGas(effectiveGasUrl, {
          target: 'preclass',
          code: normalizedCode,
          role: progress.learnerRole,
          progress: progressText,
          weakConcepts: weakText,
          q1,
          q2,
        });
        if (res.ok) {
          setSubmitNotice({
            tone: 'success',
            text: `已成功一鍵送出至指導教師試算表！代號 ${normalizedCode} · 送出時間 ${res.timestamp ?? '剛剛'}（免另開表單）`,
          });
          return;
        }
        throw new Error(res.error || '後端驗證失敗');
      } catch (err) {
        await navigator.clipboard?.writeText(buildStructuredLine()).catch(() => {});
        setSubmitNotice({
          tone: 'error',
          text: `雲端一鍵送出失敗（${err instanceof Error ? err.message : '網路連線異常'}），已自動將您的紀錄複製到剪貼簿作為備援！`,
        });
        return;
      } finally {
        setIsSubmitting(false);
      }
    }

    // 2. Legacy Google Form prefill URL fallback
    if (hasLegacyForm) {
      try {
        const url = new URL(legacyTemplate);
        const entryKeys = Array.from(url.searchParams.keys()).filter((k) =>
          k.startsWith('entry.')
        );
        const values = [
          normalizedCode,
          progress.learnerRole,
          progressText,
          progress.weakConcepts.join(' ; ') || 'None',
          q1,
          q2,
        ];
        entryKeys.forEach((key, idx) => {
          if (values[idx] !== undefined) {
            url.searchParams.set(key, values[idx]);
          }
        });
        window.open(url.toString(), '_blank', 'noopener,noreferrer');
        setSubmitNotice({
          tone: 'info',
          text: '已自動帶入 6 欄資料並開啟 Google 表單，請於新分頁點選「提交」！',
        });
        return;
      } catch {
        // Fallback below
      }
    }

    // 3. Offline clipboard TSV fallback when neither GAS nor Google Form is bound
    await navigator.clipboard?.writeText(buildStructuredLine()).catch(() => {});
    setSubmitNotice({
      tone: 'info',
      text: '已將您的全站去識別化預習紀錄複製到剪貼簿（尚未設定雲端一鍵收件網址，請直接貼上繳交給指導教師）！',
    });
  };

  const handleCopyStructured = async () => {
    await navigator.clipboard.writeText(buildStructuredLine());
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadPngPass = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 580;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#F7F4EC';
    ctx.fillRect(0, 0, 960, 580);
    ctx.strokeStyle = '#1A2332';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 920, 540);

    ctx.fillStyle = '#1A2332';
    ctx.fillRect(20, 20, 920, 76);

    ctx.fillStyle = '#FDFBF7';
    ctx.font = 'bold 23px sans-serif';
    ctx.fillText('PT MOTOR CONTROL LAB — UNIFIED PRE-CLASS PASS', 44, 58);
    ctx.font = '13px monospace';
    ctx.fillStyle = '#0D9488';
    ctx.fillText('ALL 6 CHAPTERS SUMMARY · ANONYMIZED CODE ONLY', 44, 82);

    ctx.fillStyle = '#1A2332';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(
      `ID CODE: ${normalizedCode || progress.learnerRole + '***'}   |   TRACK: ${progress.learnerRole}`,
      44,
      138
    );

    ctx.font = '15px monospace';
    ctx.fillStyle = '#0D9488';
    ctx.fillText(
      `TOTAL PROGRESS: ${totalCompletedAll} / ${totalLessonsAll} UNITS ACROSS CH 1–6`,
      44,
      170
    );

    // 6-chapter breakdown on left
    chapterIds.forEach((id, idx) => {
      const done = progress.completedLessonsByChapter[id]?.length ?? 0;
      const tot = chapterTotals[id] ?? 5;
      const y = 214 + idx * 42;
      ctx.font = 'bold 14px sans-serif';
      ctx.fillStyle = done >= tot ? '#0D9488' : '#1A2332';
      ctx.fillText(`CH ${id} · ${CHAPTER_SHORT_NAMES[id]}: ${done}/${tot}`, 48, y);
    });

    // Weak concepts
    ctx.fillStyle = '#FDFBF7';
    ctx.fillRect(460, 194, 455, 130);
    ctx.strokeStyle = '#DCD4C3';
    ctx.lineWidth = 2;
    ctx.strokeRect(460, 194, 455, 130);
    ctx.fillStyle = '#B45309';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('待釐清盲區 / Weak Spots:', 478, 222);
    ctx.fillStyle = '#1A2332';
    ctx.font = '13px sans-serif';
    const weakList =
      progress.weakConcepts.length > 0
        ? progress.weakConcepts.slice(0, 4)
        : ['表現穩健，無明顯錯題盲區！'];
    weakList.forEach((w, i) => ctx.fillText(`• ${w.slice(0, 32)}`, 478, 248 + i * 21));

    // Q1 & Q2 Reflection
    ctx.fillStyle = '#FDFBF7';
    ctx.fillRect(460, 340, 455, 185);
    ctx.strokeRect(460, 340, 455, 185);
    ctx.fillStyle = '#0D9488';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('課前提問 Q1（帶進 60 分鐘實體課討論）:', 478, 366);
    ctx.fillStyle = '#1A2332';
    ctx.font = '13px sans-serif';
    const q1Text = progress.preClassQ1 || '（尚未填寫課前提問）';
    const q1Lines = q1Text.match(/.{1,27}/g) || [q1Text];
    q1Lines.slice(0, 3).forEach((line, i) => ctx.fillText(line, 478, 392 + i * 20));

    ctx.fillStyle = '#4F46E5';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`Q2 (${q2ModeLabel}):`, 478, 466);
    ctx.fillStyle = '#334155';
    ctx.font = '12px sans-serif';
    const q2Text = progress.preClassQ2 || '（無）';
    const q2Lines = q2Text.match(/.{1,30}/g) || [q2Text];
    q2Lines.slice(0, 2).forEach((line, i) => ctx.fillText(line, 478, 488 + i * 18));

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `PT-Lab-Pass-${normalizedCode || progress.learnerRole}.png`;
    a.click();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-[#1a2332]/60 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unified-preclass-title"
    >
      <div className="blueprint-card flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl sm:max-h-[92vh] sm:rounded-2xl">
        {/* Sticky Header */}
        <div className="flex shrink-0 items-start justify-between gap-2 border-b border-[#dcd4c3] bg-[#fdfbf7] px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0d9488]/15 text-[#0f766e]">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold tracking-wider text-[#0f766e]">
                UNIFIED PRE-CLASS SHEET · 全系列 6 章只需填寫 1 份
              </span>
              <h2
                id="unified-preclass-title"
                className="text-sm font-extrabold text-[#1a2332] sm:text-base"
              >
                60 分鐘實體課・全站統一課前提問單 &amp; 總通關卡
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉課前提問單"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#4e5b6e] hover:bg-[#efeae0]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="thin-scroll flex-1 overflow-y-auto px-4 pb-4 sm:px-6 sm:pb-5">

        {/* 6-Chapter Progress Strip */}
        <div className="mt-3 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#1a2332]">全系列學習進度自動彙整</span>
            <span className="rounded-full bg-[#0d9488]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0f766e]">
              已完成 {totalCompletedAll} / {totalLessonsAll} 單元
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-6">
            {chapterIds.map((id) => {
              const done = progress.completedLessonsByChapter[id]?.length ?? 0;
              const tot = chapterTotals[id] ?? 5;
              const complete = done >= tot && tot > 0;
              return (
                <div
                  key={id}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] ${
                    complete
                      ? 'border-[#0d9488]/50 bg-[#0d9488]/10 text-[#0f766e]'
                      : 'border-[#e6dfce] bg-[#f7f4ec] text-[#334155]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                    <span>CH {id}</span>
                    <span>
                      {done}/{tot}
                    </span>
                  </div>
                  <div className="truncate text-[10px] font-medium">
                    {CHAPTER_SHORT_NAMES[id]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Saved Quick Notes across chapters */}
        {savedNotes.length > 0 && (
          <div className="mt-3 rounded-xl border border-[#4f46e5]/30 bg-[#eef2ff]/60 p-3 space-y-2">
            <div className="font-mono text-[10px] font-bold text-[#3730a3]">
              你在各章隨手記下的疑問（點擊「+ 帶入 Q1」可直接彙整至提問）：
            </div>
            <div className="flex flex-wrap gap-1.5">
              {savedNotes.map((n) => (
                <button
                  key={n.chapterId}
                  type="button"
                  onClick={() => handleBringNoteToQ1(n.chapterId, n.text)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#4f46e5]/40 bg-[#fdfbf7] px-2.5 py-1 text-left text-[11px] font-semibold text-[#1e1b4b] transition hover:bg-[#4f46e5] hover:text-white"
                >
                  <span className="font-mono text-[10px] font-bold">[CH {n.chapterId}]</span>
                  <span className="max-w-[260px] truncate">{n.text}</span>
                  <PlusCircle className="h-3.5 w-3.5 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Strict PDPA / PHI Warning Banner */}
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/8 px-3 py-2 text-xs font-semibold text-[#991b1b]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" />
          <span>
            個資與病人隱私保護：嚴禁輸入個人中文姓名、學號及真實病人姓名、床號或病歷號！請一律使用匿名代號（如 KPT042 / PGY08）與去識別化描述（如「62歲右視丘中風個案」）。
          </span>
        </div>

        {/* Form Fields */}
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Role Selector */}
          <div className="md:col-span-4">
            <label className="mb-1 block text-xs font-bold text-[#1a2332]">
              身分層級 Track
            </label>
            <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-1">
              {(['KPT', 'PGY'] as LearnerRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onUpdateSubmissionMeta({ learnerRole: r })}
                  className={`rounded-md py-1.5 text-xs font-bold transition ${
                    progress.learnerRole === r
                      ? 'bg-[#1a2332] text-white'
                      : 'text-[#4e5b6e] hover:bg-[#efeae0]'
                  }`}
                >
                  {r === 'KPT' ? 'UGY 實習生' : 'PGY 治療師'}
                </button>
              ))}
            </div>
          </div>

          {/* Anonymized Code Input */}
          <div className="md:col-span-4">
            <label className="mb-1 block text-xs font-bold text-[#1a2332]">
              去識別化代號 ({progress.learnerRole === 'KPT' ? 'KPT + 3碼' : 'PGY + 2碼'})
            </label>
            <input
              type="text"
              placeholder={progress.learnerRole === 'KPT' ? '例：KPT042' : '例：PGY08'}
              value={progress.cohortCode}
              onChange={(e) =>
                onUpdateSubmissionMeta({ cohortCode: e.target.value.toUpperCase() })
              }
              className={`w-full rounded-lg border bg-[#fdfbf7] px-3 py-2 font-mono text-base outline-none md:text-xs ${
                !progress.cohortCode
                  ? 'border-[#dcd4c3]'
                  : isCodeValid
                    ? 'border-[#0d9488] text-[#0f766e]'
                    : 'border-[#dc2626] text-[#dc2626]'
              }`}
            />
            {progress.cohortCode && !isCodeValid && (
              <p className="mt-1 text-[10px] font-bold text-[#dc2626]">
                {hasChinese
                  ? '⚠️ 禁止輸入中文姓名！'
                  : `格式須為 ${progress.learnerRole === 'KPT' ? 'KPT001' : 'PGY01'}`}
              </p>
            )}
          </div>

          {/* Weak concepts display */}
          <div className="md:col-span-4">
            <div className="mb-1 text-xs font-bold text-[#1a2332]">
              系統自動彙整錯題盲區
            </div>
            <div className="rounded-lg border border-[#e6dfce] bg-[#f7f4ec] px-3 py-2 text-[11px] font-semibold text-[#b45309]">
              {progress.weakConcepts.length > 0
                ? progress.weakConcepts.slice(0, 3).join('、')
                : '尚無錯題盲區紀錄'}
            </div>
          </div>

          {/* Q1 Required */}
          <div className="md:col-span-12">
            <label className="mb-1 block text-xs font-bold text-[#1a2332]">
              課前提問 Q1（必填 · 本次 6 章自學中，最想在 60 分鐘實體課請教老師的 1 個機轉或病歷問題）
            </label>
            <input
              type="text"
              placeholder="例如：還是不太確定 Pusher 跟單純無力側倒在 SCP 評估的差別，或是坐到站足位怎麼寫進 Problem..."
              value={progress.preClassQ1}
              onChange={(e) => onUpdateSubmissionMeta({ preClassQ1: e.target.value })}
              className="w-full rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 text-base text-[#1a2332] outline-none focus:border-[#0d9488] md:text-xs"
            />
          </div>

          {/* Q2 Branched Selector */}
          <div className="md:col-span-12 space-y-2 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#1a2332]">
                課前提問 Q2（請依你的實習進度二選一，沒寫過病歷也能輕鬆作答！）
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onUpdateSubmissionMeta({ preClassQ2Mode: 'own_case' })}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                  progress.preClassQ2Mode === 'own_case'
                    ? 'border-[#0d9488] bg-[#0d9488]/10 text-[#0f766e] ring-1 ring-[#0d9488]'
                    : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
                }`}
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span>我已有實際臨床個案（寫過病歷）</span>
              </button>

              <button
                type="button"
                onClick={() => onUpdateSubmissionMeta({ preClassQ2Mode: 'lab_concept' })}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                  progress.preClassQ2Mode === 'lab_concept'
                    ? 'border-[#4f46e5] bg-[#4f46e5]/10 text-[#3730a3] ring-1 ring-[#4f46e5]'
                    : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
                }`}
              >
                <Sprout className="h-4 w-4 shrink-0" />
                <span>我剛報到／寫過不到 2 份病歷（選填合成案例）</span>
              </button>
            </div>

            <label className="block text-[11px] font-semibold text-[#4e5b6e]">
              {progress.preClassQ2Mode === 'own_case'
                ? '請分享自己近期病歷中「最滿意」或「最卡關」的 1–2 句問題分析 / 目標 / 處方（⚠️ 嚴禁真實姓名或床號）：'
                : '免寫真實個案！請從本站 6 章的合成病例中，挑 1 個覺得最難區辨的動作控制機制或寫法（如快拉 MAS vs. 慢拉 PROM、起坐動量、ANPT 8 建構或五要素 Plan）寫下你的想法或疑問：'}
            </label>
            <input
              type="text"
              placeholder={
                progress.preClassQ2Mode === 'own_case'
                  ? '例：起坐需中度協助且向左偏斜 due to 動態姿勢控制不足；動態姿勢控制不足 due to 右下肢無力與右踝背屈角度受限（ROM limitation related to 次發性腓腸肌短縮緊繃）——不確定肩半脫位應寫進哪一段？'
                  : '例：我挑選 CH 2 混合型張力，還是不太確定現場拉 MAS 跟慢拉 PROM 手感該怎麼分別記錄進 O 與 A...'
              }
              value={progress.preClassQ2}
              onChange={(e) => onUpdateSubmissionMeta({ preClassQ2: e.target.value })}
              className="w-full rounded-lg border border-[#dcd4c3] bg-white px-3 py-2 text-base text-[#1a2332] outline-none focus:border-[#0d9488] md:text-xs"
            />
          </div>
        </div>

        {submitNotice && (
          <div
            className={`mt-3 flex items-start gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
              submitNotice.tone === 'success'
                ? 'border-[#0d9488]/40 bg-[#0d9488]/10 text-[#0f766e]'
                : submitNotice.tone === 'error'
                  ? 'border-[#dc2626]/40 bg-[#dc2626]/10 text-[#991b1b]'
                  : 'border-[#4f46e5]/30 bg-[#eef2ff] text-[#3730a3]'
            }`}
          >
            {submitNotice.tone === 'success' && (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d9488]" />
            )}
            <span>{submitNotice.text}</span>
          </div>
        )}

        </div>

        {/* Sticky Footer Action Buttons */}
        <div className="safe-bottom shrink-0 flex flex-wrap items-center justify-between gap-2 border-t border-[#dcd4c3] bg-[#fdfbf7] px-4 py-3 sm:px-6">
          <div className="text-xs text-[#4e5b6e]">
            {teacherUnlocked && !hasGasConfigured && (
              <button
                type="button"
                onClick={onOpenGoogleFormGuide}
                className="inline-flex items-center gap-1 font-bold text-[#4f46e5] underline"
              >
                <Link2 className="h-3.5 w-3.5" /> 教師綁定雲端一鍵收件 (GAS)
              </button>
            )}
          </div>

          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            <button
              type="button"
              onClick={handleCopyStructured}
              className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] px-3 py-2 text-xs font-bold text-[#1a2332] hover:bg-[#efeae0] sm:flex-none"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copied ? '已複製紀錄！' : '複製結構化紀錄'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPngPass}
              className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#1a2332] bg-[#fdfbf7] px-3 py-2 text-xs font-bold text-[#1a2332] hover:bg-[#efeae0] sm:flex-none"
            >
              <Download className="h-3.5 w-3.5" />
              <span>下載 PNG 總通關卡</span>
            </button>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handlePrimarySubmit}
              className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0d9488] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0f766e] disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>
                {isSubmitting
                  ? '送出中...'
                  : hasGasConfigured
                    ? '一鍵送出課前提問'
                    : hasLegacyForm
                      ? '開啟 Google 表單送出'
                      : '一鍵送出 / 複製紀錄'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
