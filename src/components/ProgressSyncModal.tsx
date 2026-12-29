import React, { useState, useEffect } from 'react';
import {
  Cloud,
  CloudDownload,
  CloudUpload,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  X,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  LogOut,
  Archive,
} from 'lucide-react';
import type { ChapterId, LabProgressState } from '../types/lab';
import { getEffectiveGasUrl } from '../utils/gasClient';
import {
  buildProgressSummary,
  decodeBackupCode,
  encodeBackupCode,
  extractSyncableProgress,
  isValidPin,
  isValidStudentCode,
  loadProgressFromGas,
  saveProgressToGas,
  type CloudSyncCredentials,
  type CloudSyncStatus,
} from '../utils/progressSync';

interface ProgressSyncModalProps {
  isOpen: boolean;
  progress: LabProgressState;
  chapterTotals: Record<ChapterId, number>;
  syncCreds: CloudSyncCredentials | null;
  syncStatus: CloudSyncStatus;
  onClose: () => void;
  onEnableSync: (creds: CloudSyncCredentials, syncedHash: string) => void;
  onDisableSync: (wipeLocal: boolean) => void;
  onImportProgress: (incoming: Partial<LabProgressState>, syncedHash?: string) => void;
}

export const ProgressSyncModal: React.FC<ProgressSyncModalProps> = ({
  isOpen,
  progress,
  chapterTotals,
  syncCreds,
  syncStatus,
  onClose,
  onEnableSync,
  onDisableSync,
  onImportProgress,
}) => {
  const [codeInput, setCodeInput] = useState(syncCreds?.code || progress.cohortCode || '');
  const [pinInput, setPinInput] = useState(syncCreds?.pin || '');
  const [showPin, setShowPin] = useState(false);
  const [busy, setBusy] = useState<'save' | 'load' | null>(null);
  const [msg, setMsg] = useState<{ tone: 'ok' | 'err' | 'info'; text: string } | null>(null);
  const [showOffline, setShowOffline] = useState(false);
  const [backupInput, setBackupInput] = useState('');
  const [copiedBackup, setCopiedBackup] = useState(false);
  const [wipeOnUnlink, setWipeOnUnlink] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCodeInput(syncCreds?.code || progress.cohortCode || '');
      setPinInput(syncCreds?.pin || '');
      setMsg(null);
      setBackupInput('');
      setCopiedBackup(false);
      setWipeOnUnlink(false);
    }
  }, [isOpen, syncCreds, progress.cohortCode]);

  if (!isOpen) return null;

  const gasUrl = getEffectiveGasUrl();
  const summary = buildProgressSummary(progress, chapterTotals);
  const solvedCount = progress.solvedQuizIds.length;

  const validateCreds = (): { code: string; pin: string } | null => {
    const code = codeInput.trim().toUpperCase();
    const pin = pinInput.trim();
    if (/[\u4e00-\u9fff]/.test(code) || !isValidStudentCode(code)) {
      setMsg({
        tone: 'err',
        text: '代號格式錯誤：請輸入 KPT+3碼（如 KPT042）或 PGY+2碼（如 PGY01），嚴禁輸入中文姓名。',
      });
      return null;
    }
    if (!isValidPin(pin)) {
      setMsg({
        tone: 'err',
        text: '請設定或輸入 4 碼純數字個人 PIN 碼（例：2580），用來保護您的進度不被他人誤覆蓋。',
      });
      return null;
    }
    return { code, pin };
  };

  const handleCloudSave = async () => {
    const creds = validateCreds();
    if (!creds) return;
    if (!gasUrl) {
      setMsg({
        tone: 'err',
        text: '尚未設定雲端後端網址，請暫時使用下方「離線進度備份碼」。',
      });
      return;
    }

    setBusy('save');
    setMsg({ tone: 'info', text: '正在將目前學習進度加密備份至雲端...' });
    try {
      const stateJson = JSON.stringify(extractSyncableProgress(progress));
      const res = await saveProgressToGas(gasUrl, creds.code, creds.pin, summary, stateJson);
      if (res.ok) {
        const ts = res.timestamp || new Date().toLocaleTimeString('zh-TW', { hour12: false });
        onEnableSync({ code: creds.code, pin: creds.pin, lastSyncedAt: ts }, stateJson);
        setMsg({
          tone: 'ok',
          text: `✅ 已同步至雲端（代號 ${creds.code} · ${ts}）！之後作答或做筆記將自動靜默更新，換手機／平板／筆電輸入同一組代號＋PIN 即可載入。`,
        });
      } else {
        setMsg({
          tone: 'err',
          text: res.error || '雲端儲存失敗，請稍後再試。',
        });
        if (res.legacyBackend) {
          setShowOffline(true);
        }
      }
    } catch (err) {
      setMsg({
        tone: 'err',
        text: `網路連線失敗（${err instanceof Error ? err.message : String(err)}）。您可先展開下方「離線進度備份碼」複製保存。`,
      });
    } finally {
      setBusy(null);
    }
  };

  const handleCloudLoad = async () => {
    const creds = validateCreds();
    if (!creds) return;
    if (!gasUrl) {
      setMsg({
        tone: 'err',
        text: '尚未設定雲端後端網址，請暫時使用下方「離線進度備份碼」。',
      });
      return;
    }

    setBusy('load');
    setMsg({ tone: 'info', text: '正在從雲端查詢您的學習紀錄...' });
    try {
      const res = await loadProgressFromGas(gasUrl, creds.code, creds.pin);
      if (!res.ok) {
        setMsg({
          tone: 'err',
          text: res.error || '雲端讀取失敗，請確認代號與 PIN 是否正確。',
        });
        if (res.legacyBackend) {
          setShowOffline(true);
        }
        return;
      }
      if (!res.found || !res.stateJson) {
        setMsg({
          tone: 'info',
          text: `雲端目前查無 ${creds.code} 的紀錄。若您是第一次使用跨裝置同步，請直接點「存入雲端並開啟同步」。`,
        });
        return;
      }

      const parsed = JSON.parse(res.stateJson) as Partial<LabProgressState>;
      const okConfirm = window.confirm(
        `找到雲端進度（${creds.code}｜${res.summary || ''}｜更新時間：${res.timestamp || ''}）。\n\n確定要用雲端紀錄覆蓋這台裝置目前的進度嗎？`
      );
      if (!okConfirm) {
        setMsg({ tone: 'info', text: '已取消載入，保留這台裝置原本的進度。' });
        return;
      }

      const normalizedJson = JSON.stringify(
        extractSyncableProgress({
          ...progress,
          ...parsed,
        })
      );
      onImportProgress(parsed, normalizedJson);
      onEnableSync(
        { code: creds.code, pin: creds.pin, lastSyncedAt: res.timestamp },
        normalizedJson
      );
      setMsg({
        tone: 'ok',
        text: `✅ 已從雲端成功載入 ${creds.code} 的進度（${res.summary || ''}）！`,
      });
    } catch (err) {
      setMsg({
        tone: 'err',
        text: `雲端載入失敗（${err instanceof Error ? err.message : String(err)}）。`,
      });
    } finally {
      setBusy(null);
    }
  };

  const handleCopyBackup = async () => {
    try {
      const code = encodeBackupCode(progress);
      await navigator.clipboard.writeText(code);
      setCopiedBackup(true);
      setMsg({
        tone: 'ok',
        text: '📋 已複製離線進度備份碼！可貼到 LINE Keep 或傳給自己，到另一台裝置再貼上還原。',
      });
      setTimeout(() => setCopiedBackup(false), 3000);
    } catch {
      setMsg({
        tone: 'err',
        text: '瀏覽器限制自動複製，請手動從下方文字框選取複製。',
      });
    }
  };

  const handleRestoreBackup = () => {
    const decoded = decodeBackupCode(backupInput);
    if (!decoded.ok) {
      setMsg({ tone: 'err', text: decoded.error });
      return;
    }
    const okConfirm = window.confirm(
      '確定要用這段備份碼覆蓋這台裝置目前的學習進度嗎？'
    );
    if (!okConfirm) return;
    onImportProgress(decoded.data);
    setBackupInput('');
    setMsg({
      tone: 'ok',
      text: '✅ 已從離線備份碼還原全部學習進度、測驗與筆記！',
    });
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1a2332]/55 p-3 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="跨裝置學習進度同步"
      onClick={onClose}
    >
      <div
        className="blueprint-card flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#dcd4c3] bg-[#f7f4ec] px-4 py-3">
          <div className="flex items-center gap-2">
            <Cloud className="h-4 w-4 text-[#0d9488]" />
            <div>
              <h2 className="text-sm font-extrabold text-[#1a2332]">
                跨裝置學習進度同步（手機 ↔ 平板 ↔ 筆電）
              </h2>
              <p className="font-mono text-[10px] text-[#4e5b6e]">
                AUTO-SAVE LOCAL + PIN-PROTECTED CLOUD SYNC
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉視窗"
            className="rounded-lg p-1.5 text-[#7b8696] transition hover:bg-[#efeae0] hover:text-[#1a2332]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 overflow-y-auto p-4">
          {/* Status Banner */}
          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#1a2332]">目前本機進度</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                  syncCreds
                    ? syncStatus === 'error'
                      ? 'bg-[#dc2626]/12 text-[#dc2626]'
                      : 'bg-[#0d9488]/15 text-[#0f766e]'
                    : 'bg-[#e6dfce] text-[#4e5b6e]'
                }`}
              >
                {syncCreds
                  ? syncStatus === 'syncing'
                    ? `同步中 · ${syncCreds.code}`
                    : syncStatus === 'error'
                      ? `待重試 · ${syncCreds.code}`
                      : `已綁定雲端 · ${syncCreds.code}`
                  : '僅本機自動儲存'}
              </span>
            </div>
            <div className="mt-1.5 font-mono text-[11px] text-[#4e5b6e]">
              {summary} · 已通過 {solvedCount} 題檢核
            </div>
            {syncCreds?.lastSyncedAt && (
              <div className="mt-1 text-[10px] text-[#0f766e]">
                最後雲端同步：{syncCreds.lastSyncedAt}
              </div>
            )}
          </div>

          {/* Section 1: Cloud Sync */}
          <div className="space-y-3 rounded-xl border border-[#0d9488]/35 bg-[#0d9488]/5 p-3.5">
            <div className="text-xs font-extrabold text-[#134e4a]">
              ☁️ 方式一：雲端自動同步（推薦跨裝置使用）
            </div>
            <p className="text-[11px] leading-relaxed text-[#334155]">
              第一次使用請填寫<strong>去識別化代號</strong>並自訂一組 <strong>4 碼數字 PIN 碼</strong>後按「存入雲端並開啟同步」；換到其他裝置輸入同一組代號＋PIN 按「從雲端載入」即可接續！
            </p>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <label className="space-y-1 text-[11px]">
                <span className="font-bold text-[#1a2332]">去識別化代號（勿填中文）</span>
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value.toUpperCase());
                    setMsg(null);
                  }}
                  placeholder="例：KPT042 或 PGY01"
                  maxLength={10}
                  className="w-full rounded-lg border border-[#dcd4c3] bg-white px-3 py-2 font-mono text-sm font-bold text-[#1a2332] outline-none focus:border-[#0d9488]"
                />
              </label>

              <label className="space-y-1 text-[11px]">
                <span className="font-bold text-[#1a2332]">個人 4 碼數字 PIN 碼</span>
                <div className="relative">
                  <input
                    type={showPin ? 'text' : 'password'}
                    inputMode="numeric"
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                      setMsg(null);
                    }}
                    placeholder="4 碼數字（例：2580）"
                    maxLength={4}
                    className="w-full rounded-lg border border-[#dcd4c3] bg-white px-3 py-2 pr-9 font-mono text-sm font-bold tracking-widest text-[#1a2332] outline-none focus:border-[#0d9488]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin((v) => !v)}
                    aria-label={showPin ? '隱藏 PIN 碼' : '顯示 PIN 碼'}
                    className="absolute inset-y-0 right-2 flex items-center text-[#7b8696] hover:text-[#1a2332]"
                  >
                    {showPin ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                disabled={busy !== null}
                onClick={handleCloudSave}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0d9488] px-3 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#0f766e] disabled:opacity-60"
              >
                <CloudUpload className="h-4 w-4" />
                <span>
                  {busy === 'save'
                    ? '同步中...'
                    : syncCreds
                      ? '立即同步至雲端'
                      : '存入雲端並開啟同步'}
                </span>
              </button>

              <button
                type="button"
                disabled={busy !== null}
                onClick={handleCloudLoad}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1a2332]/30 bg-white px-3 py-2.5 text-xs font-bold text-[#1a2332] transition hover:border-[#0d9488] hover:bg-[#f7f4ec] disabled:opacity-60"
              >
                <CloudDownload className="h-4 w-4 text-[#0d9488]" />
                <span>{busy === 'load' ? '載入中...' : '從雲端載入進度'}</span>
              </button>
            </div>

            {syncCreds && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0d9488]/20 pt-2.5 text-[11px]">
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-[#4e5b6e]">
                  <input
                    type="checkbox"
                    checked={wipeOnUnlink}
                    onChange={(e) => setWipeOnUnlink(e.target.checked)}
                    className="rounded border-[#dcd4c3]"
                  />
                  <span>同時清除此台公用電腦的本機紀錄</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    onDisableSync(wipeOnUnlink);
                    setMsg({
                      tone: 'info',
                      text: wipeOnUnlink
                        ? '已解除綁定並清除此裝置的本機進度（雲端紀錄完整保留）。'
                        : '已解除此裝置雲端綁定（本機與雲端紀錄皆保留）。',
                    });
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#dc2626]/30 bg-white px-2.5 py-1 text-[11px] font-bold text-[#dc2626] hover:bg-[#fef2f2]"
                >
                  <LogOut className="h-3 w-3" />
                  <span>解除此裝置綁定</span>
                </button>
              </div>
            )}

            <p className="text-[10px] leading-relaxed text-[#4e5b6e]">
              提示：若在醫院公用電腦使用，離開前記得按「解除此裝置綁定」並勾選清除本機紀錄。
            </p>
          </div>

          {/* Feedback message */}
          {msg && (
            <div
              className={`flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                msg.tone === 'ok'
                  ? 'border-[#0d9488]/40 bg-[#0d9488]/10 text-[#134e4a]'
                  : msg.tone === 'err'
                    ? 'border-[#dc2626]/40 bg-[#fef2f2] text-[#7f1d1d]'
                    : 'border-[#3b82f6]/35 bg-[#eff6ff] text-[#1e3a8a]'
              }`}
            >
              {msg.tone === 'ok' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d9488]" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{msg.text}</span>
            </div>
          )}

          {/* Section 2: Collapsible Offline Backup Code (B1) */}
          <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec]">
            <button
              type="button"
              onClick={() => setShowOffline((v) => !v)}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-bold text-[#334155]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Archive className="h-3.5 w-3.5 text-[#7b8696]" />
                <span>方式二：離線進度備份碼（無網路時備用）</span>
              </span>
              {showOffline ? (
                <ChevronUp className="h-4 w-4 text-[#7b8696]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#7b8696]" />
              )}
            </button>

            {showOffline && (
              <div className="space-y-2.5 border-t border-[#dcd4c3] bg-[#fdfbf7] p-3.5">
                <button
                  type="button"
                  onClick={handleCopyBackup}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#1a2332]/25 bg-white px-3 py-2 text-xs font-bold text-[#1a2332] hover:bg-[#efeae0]"
                >
                  {copiedBackup ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0d9488]" />
                      <span>已複製備份碼！</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#0d9488]" />
                      <span>複製目前進度備份碼（PTLAB1:...）</span>
                    </>
                  )}
                </button>

                <textarea
                  rows={2}
                  value={backupInput}
                  onChange={(e) => setBackupInput(e.target.value)}
                  placeholder="在此貼上先前複製的 PTLAB1:... 備份碼以還原進度"
                  className="w-full rounded-lg border border-[#dcd4c3] bg-white px-2.5 py-2 font-mono text-[11px] text-[#1a2332] outline-none focus:border-[#0d9488]"
                />
                <button
                  type="button"
                  onClick={handleRestoreBackup}
                  className="w-full rounded-lg bg-[#1a2332] px-3 py-2 text-xs font-bold text-white hover:bg-[#2a384f]"
                >
                  貼上並還原進度
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
