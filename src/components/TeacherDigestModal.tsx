import React, { useMemo, useState } from 'react';
import {
  X,
  FileSpreadsheet,
  Printer,
  Link2,
  Sparkles,
  Copy,
  BarChart3,
  MessageSquareText,
  KeyRound,
  CloudDownload,
  Box,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  fetchSheetRowsFromGas,
  getEffectiveGasUrl,
  getLocalGasUrlOverride,
  getLocalTeacherReadKey,
  isValidGasUrl,
  pingGasEndpoint,
  saveLocalGasUrlOverride,
  saveLocalTeacherReadKey,
  type GasMat3dRow,
  type GasPreClassRow,
} from '../utils/gasClient';
import {
  resetLocalTeacherPasscode,
  updateLocalTeacherPasscode,
} from '../utils/teacherAuth';

interface TeacherDigestModalProps {
  isOpen: boolean;
  onClose: () => void;
  googleFormTemplate: string;
  onSaveGoogleFormTemplate: (url: string) => void;
}

const SAMPLE_MAIN_TSV = `KPT012\tKPT\t[ALL 6CH] 30/30\tmCTSIB 條件判讀與前庭隔離 ; 病歷除錯：Pusher Plan 前後矛盾\t請問 mCTSIB Cond 4 倒下來時，在病歷 A 欄要怎麼跟本體覺障礙區分？\t[個案病歷] 最近遇到一位剛站起來一直往左邊推的個案，不確定要不要用拐杖
KPT019\tKPT\t[ALL 6CH] 26/30\tmCTSIB 條件判讀與前庭隔離 ; 雙重任務成本（DTC%）與前後呼應\t雙重任務算出來 DTC 35%，SMART Goal 的時間跟步速基準怎麼抓比較合理？\t[合成案例/概念] 無
KPT027\tKPT\t[ALL 6CH] 30/30\t病歷除錯：小腦 vs. 感覺失調歸因\t小腦失調張眼平地就很晃，但臨床上若病人同時合併膝蓋退化痛要怎麼鑑別？\t[個案病歷] 寫 Plan 時很容易寫成通用平衡訓練，希望能多練幾題對照
KPT034\tKPT\t[ALL 6CH] 28/30\t個案 B：Pusher SVV 介入計畫 ; mCTSIB 條件判讀與前庭隔離\tPusher 病人若連門框都不願意看，還有其他視覺或環境線索可用嗎？\t[合成案例/概念] 無
PGY04\tPGY\t[ALL 6CH] 30/30\tPGY：雙重任務揭露額葉代償\tBBS 拿 52 分但主訴出門頭暈的病人，病歷上怎麼同時呈現 FGA 與 ABC 的因果連結？\t[個案病歷] 想討論高功能 PD 個案 10mWT-DT 的進階目標設定
PGY09\tPGY\t[ALL 6CH] 29/30\t病歷除錯：Pusher Plan 前後矛盾 ; PGY：BBS 天花板效應與 FGA 選用\t對於急性期中風 FMA-LE 遠端還是 0 分的病人，病歷 Goal 寫踝策略會不會不切實際？\t[個案病歷] 無`;

const SAMPLE_MAT3D_TSV = `2026-12-03 19:20:00\tKPT012\tKPT\tSit-to-Stand\t起始期前傾幅度不足（僅 24°）且執行期垂直度向左（健側）偏斜\tAI 僅報告膝伸肌無力，未抓出右踝背屈角度受限造成脛骨前移阻滯與雙腳擺位過前\t想確認 3D 骨架抓到的側傾角度要怎麼寫進問題分析 (A) 才不會跟 Pusher 搞混？
2026-12-03 20:05:00\tKPT027\tKPT\t6 吋取杯倒水\t執行期出現早期右肩聳起與大幅軀幹前傾排列代償，虎口預塑形延遲\tAI 判定伸手完成即達標，但忽略軀幹前傾代償與多峰不平順速度曲線\t若病人 FMA-UE 只有 34 分，課後練習限制軀幹時距離應退階到多近較合適？
2026-12-03 21:10:00\tPGY04\tPGY\t步行與 180° 轉彎\t轉彎執行期呈現圓木式轉向（時序與時機延遲），終末站立期左髖伸不足 6°\tAI 將轉彎減速歸因於股四頭肌弱，但實際主因是脊髓 CPG 髖伸與卸載門控未啟動\t如何向實習生講解 ANPT 排列/時序偏差與 CPG 感覺門控的因果轉換？`;

function getDefaultSinceDate(): string {
  const d = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function splitWeakConcepts(raw: string): string[] {
  return raw
    .split(/[;；、]+/)
    .map((s) => s.trim())
    .filter((s) => s && s !== '無' && s !== 'None' && s !== '無明顯盲區');
}

function parseMainTsv(raw: string): GasPreClassRow[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const rows: GasPreClassRow[] = [];
  for (const line of lines) {
    const cols = line.split('\t');
    if (cols.length < 4) continue;
    const first = cols[0].trim();
    if (/^(timestamp|時間戳記|代號)$/i.test(first)) continue;

    const hasTimestamp = /^\d{4}[\/\-]/.test(first);
    const offset = hasTimestamp ? 1 : 0;
    const timestamp = hasTimestamp ? first : '';
    const code = (cols[offset] ?? 'ANON').trim().toUpperCase();
    const roleRaw = (cols[offset + 1] ?? '').toUpperCase();
    const role = roleRaw.includes('PGY') || code.startsWith('PGY') ? 'PGY' : 'KPT';

    rows.push({
      timestamp,
      code,
      role,
      progress: (cols[offset + 2] ?? '-').trim(),
      weakConcepts: (cols[offset + 3] ?? '').trim(),
      q1: (cols[offset + 4] ?? '').trim(),
      q2: (cols[offset + 5] ?? '').trim(),
    });
  }
  return rows;
}

function parseMat3dTsv(raw: string): GasMat3dRow[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const rows: GasMat3dRow[] = [];
  for (const line of lines) {
    const cols = line.split('\t');
    if (cols.length < 4) continue;
    const first = cols[0].trim();
    if (/^(timestamp|時間戳記|代號)$/i.test(first)) continue;

    const hasTimestamp = /^\d{4}[\/\-]/.test(first);
    const offset = hasTimestamp ? 1 : 0;
    const timestamp = hasTimestamp ? first : '';
    const code = (cols[offset] ?? 'ANON').trim().toUpperCase();
    const roleRaw = (cols[offset + 1] ?? '').toUpperCase();
    const role = roleRaw.includes('PGY') || code.startsWith('PGY') ? 'PGY' : 'KPT';

    rows.push({
      timestamp,
      code,
      role,
      task: (cols[offset + 2] ?? '未指定任務').trim(),
      observation: (cols[offset + 3] ?? '').trim(),
      aiCritique: (cols[offset + 4] ?? '').trim(),
      question: (cols[offset + 5] ?? '').trim(),
    });
  }
  return rows;
}

export const TeacherDigestModal: React.FC<TeacherDigestModalProps> = ({
  isOpen,
  onClose,
  googleFormTemplate,
  onSaveGoogleFormTemplate,
}) => {
  const [activeTab, setActiveTab] = useState<'digest' | 'mat3d' | 'form'>('digest');

  // Handout A: Pre-Class Main state
  const [mainTsvText, setMainTsvText] = useState(SAMPLE_MAIN_TSV);
  const [cloudMainRows, setCloudMainRows] = useState<GasPreClassRow[] | null>(null);
  const [mainSince, setMainSince] = useState(getDefaultSinceDate);
  const [mainUntil, setMainUntil] = useState('');
  const [mainLoading, setMainLoading] = useState(false);
  const [mainStatus, setMainStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [teacherNotes, setTeacherNotes] = useState<Record<string, string>>({});

  // Handout B: Elective PT-3D-MAT state
  const [matTsvText, setMatTsvText] = useState(SAMPLE_MAT3D_TSV);
  const [cloudMatRows, setCloudMatRows] = useState<GasMat3dRow[] | null>(null);
  const [matSince, setMatSince] = useState(getDefaultSinceDate);
  const [matUntil, setMatUntil] = useState('');
  const [matLoading, setMatLoading] = useState(false);
  const [matStatus, setMatStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [matTeacherNotes, setMatTeacherNotes] = useState<Record<string, string>>({});

  // Settings Tab state
  const [gasUrlInput, setGasUrlInput] = useState(getLocalGasUrlOverride);
  const [readKeyInput, setReadKeyInput] = useState(getLocalTeacherReadKey);
  const [gasConnMsg, setGasConnMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pinging, setPinging] = useState(false);

  const [formInput, setFormInput] = useState(googleFormTemplate);
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);

  const [currPass, setCurrPass] = useState('');
  const [nextPass, setNextPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passMsg, setPassMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const effectiveGasUrl = gasUrlInput.trim() || getEffectiveGasUrl();

  const mainRows = useMemo(
    () => cloudMainRows ?? parseMainTsv(mainTsvText),
    [cloudMainRows, mainTsvText]
  );

  const matRows = useMemo(
    () => cloudMatRows ?? parseMat3dTsv(matTsvText),
    [cloudMatRows, matTsvText]
  );

  const mainStats = useMemo(() => {
    const kptCount = mainRows.filter((r) => r.role === 'KPT').length;
    const pgyCount = mainRows.filter((r) => r.role === 'PGY').length;
    const tagCounts: Record<string, { total: number; kpt: number; pgy: number }> = {};

    mainRows.forEach((r) => {
      splitWeakConcepts(r.weakConcepts).forEach((tag) => {
        if (!tagCounts[tag]) tagCounts[tag] = { total: 0, kpt: 0, pgy: 0 };
        tagCounts[tag].total += 1;
        if (r.role === 'KPT') tagCounts[tag].kpt += 1;
        else tagCounts[tag].pgy += 1;
      });
    });

    const topWeak = Object.entries(tagCounts)
      .sort((a, b) => b[1].total - a[1].total)
      .slice(0, 6);

    return { kptCount, pgyCount, topWeak };
  }, [mainRows]);

  const matStats = useMemo(() => {
    const kptCount = matRows.filter((r) => r.role === 'KPT').length;
    const pgyCount = matRows.filter((r) => r.role === 'PGY').length;
    const taskCounts: Record<string, number> = {};
    matRows.forEach((r) => {
      const t = r.task || '未指定任務';
      taskCounts[t] = (taskCounts[t] ?? 0) + 1;
    });
    return {
      kptCount,
      pgyCount,
      taskSummary: Object.entries(taskCounts).sort((a, b) => b[1] - a[1]),
    };
  }, [matRows]);

  const shareableStudentUrl = useMemo(() => {
    if (!formInput.trim().startsWith('https://docs.google.com/forms/')) return '';
    try {
      const base = window.location.origin + window.location.pathname;
      return `${base}?form=${encodeURIComponent(formInput.trim())}`;
    } catch {
      return '';
    }
  }, [formInput]);

  if (!isOpen) return null;

  const handleLoadFromCloud = async (target: 'preclass' | 'mat3d') => {
    const url = effectiveGasUrl;
    const key = readKeyInput.trim() || getLocalTeacherReadKey();
    const setLoading = target === 'preclass' ? setMainLoading : setMatLoading;
    const setStatus = target === 'preclass' ? setMainStatus : setMatStatus;

    if (!isValidGasUrl(url)) {
      setStatus({
        ok: false,
        text: '尚未設定 GAS 網頁應用程式網址，請先前往「3. 雲端一鍵收件與密碼設定」完成綁定。',
      });
      return;
    }
    if (!key) {
      setStatus({
        ok: false,
        text: '請先至「3. 雲端一鍵收件與密碼設定」輸入您本機的教師讀取金鑰（TEACHER_READ_KEY）。',
      });
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const since = target === 'preclass' ? mainSince : matSince;
      const until = target === 'preclass' ? mainUntil : matUntil;
      const res = await fetchSheetRowsFromGas(url, key, target, since, until);
      if (!res.ok) {
        throw new Error(res.error || '讀取失敗');
      }
      if (target === 'preclass') {
        const rows = (res.rows ?? []) as GasPreClassRow[];
        setCloudMainRows(rows);
        setStatus({
          ok: true,
          text: `已從 Google 試算表載入 ${rows.length} 筆必修課前提問！`,
        });
      } else {
        const rows = (res.rows ?? []) as GasMat3dRow[];
        setCloudMatRows(rows);
        setStatus({
          ok: true,
          text: `已從 Google 試算表載入 ${rows.length} 筆選修 PT-3D-MAT 回饋！`,
        });
      }
    } catch (err) {
      setStatus({
        ok: false,
        text: `載入失敗：${err instanceof Error ? err.message : '網路異常'}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a2332]/55 p-3 backdrop-blur-xs sm:p-6">
      <div className="print-only-handout blueprint-card flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl">
        {/* Modal Header */}
        <div className="no-print flex items-center justify-between border-b border-[#dcd4c3] bg-[#f4efe4] px-5 py-3">
          <div className="flex items-center gap-2.5">
            <FileSpreadsheet className="h-5 w-5 text-[#4f46e5]" />
            <div>
              <h2 className="text-sm font-extrabold text-[#1a2332]">
                教師工具：雙講義自動產生器（必修課前 Q&amp;A ＋ 選修 PT-3D-MAT）
              </h2>
              <p className="text-[11px] text-[#4e5b6e]">
                依日期一鍵從您的 Google 試算表載入資料，獨立列印兩份 A4 PDF 課堂講義。
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#4e5b6e] hover:bg-[#e6dfce] hover:text-[#1a2332]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="no-print flex flex-wrap gap-1 border-b border-[#dcd4c3] bg-[#fdfbf7] px-5 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('digest')}
            className={`border-b-2 px-3 py-2 text-xs font-bold transition ${
              activeTab === 'digest'
                ? 'border-[#0d9488] text-[#0f766e]'
                : 'border-transparent text-[#6c7787] hover:text-[#1a2332]'
            }`}
          >
            1. 必修課前 Q&amp;A 講義（主站）
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mat3d')}
            className={`border-b-2 px-3 py-2 text-xs font-bold transition ${
              activeTab === 'mat3d'
                ? 'border-[#4f46e5] text-[#3730a3]'
                : 'border-transparent text-[#6c7787] hover:text-[#1a2332]'
            }`}
          >
            2. 選修 PT-3D-MAT 討論講義
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('form')}
            className={`border-b-2 px-3 py-2 text-xs font-bold transition ${
              activeTab === 'form'
                ? 'border-[#1a2332] text-[#1a2332]'
                : 'border-transparent text-[#6c7787] hover:text-[#1a2332]'
            }`}
          >
            3. 雲端一鍵收件與密碼設定
          </button>
        </div>

        {/* Body */}
        <div className="thin-scroll flex-1 overflow-y-auto p-5">
          {activeTab === 'digest' && (
            <div className="space-y-5">
              {/* Cloud Fetch + Paste Fallback */}
              <div className="no-print space-y-3 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3.5">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div className="flex flex-wrap items-end gap-2 text-xs">
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-bold text-[#4e5b6e]">
                        本梯次起始日期 (Since)
                      </label>
                      <input
                        type="date"
                        value={mainSince}
                        onChange={(e) => setMainSince(e.target.value)}
                        className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2.5 py-1.5 font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-bold text-[#4e5b6e]">
                        結束日期 (選填)
                      </label>
                      <input
                        type="date"
                        value={mainUntil}
                        onChange={(e) => setMainUntil(e.target.value)}
                        className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2.5 py-1.5 font-mono text-[11px]"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={mainLoading}
                      onClick={() => handleLoadFromCloud('preclass')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0d9488] px-3 py-2 text-xs font-bold text-white hover:bg-[#0f766e] disabled:opacity-60"
                    >
                      {mainLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <CloudDownload className="h-3.5 w-3.5" />
                      )}
                      <span>一鍵載入必修回覆</span>
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCloudMainRows(null);
                        setMainTsvText(SAMPLE_MAIN_TSV);
                        setMainStatus(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2.5 py-1 text-[11px] font-bold text-[#4f46e5] hover:bg-[#eef2ff]"
                    >
                      <Sparkles className="h-3 w-3" /> 載入範例 (4 KPT + 2 PGY)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCloudMainRows(null);
                        setMainTsvText('');
                        setMainStatus(null);
                      }}
                      className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-2.5 py-1 text-[11px] font-semibold text-[#7b8696] hover:text-[#dc2626]"
                    >
                      清空
                    </button>
                  </div>
                </div>

                {mainStatus && (
                  <div
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      mainStatus.ok
                        ? 'bg-[#0d9488]/12 text-[#0f766e]'
                        : 'bg-[#dc2626]/12 text-[#991b1b]'
                    }`}
                  >
                    {mainStatus.text}
                  </div>
                )}

                <details className="text-[11px] text-[#4e5b6e]">
                  <summary className="cursor-pointer font-bold hover:text-[#1a2332]">
                    離線備援：手動貼上 Google 試算表／剪貼簿資料列 (TSV)
                  </summary>
                  <textarea
                    rows={3}
                    value={mainTsvText}
                    onChange={(e) => {
                      setCloudMainRows(null);
                      setMainTsvText(e.target.value);
                    }}
                    placeholder="從 Google 試算表複製貼到這裡（Tab 分隔格式）..."
                    className="mt-2 w-full rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 font-mono text-[11px] text-[#1a2332] outline-none focus:border-[#0d9488]"
                  />
                </details>
              </div>

              {/* Printable Handout A */}
              <div className="space-y-4 rounded-xl border border-[#dcd4c3] bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[#1a2332] pb-3">
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-widest text-[#0d9488]">
                      PT MOTOR CONTROL LAB · FLIPPED CLASSROOM HANDOUT A
                    </div>
                    <h3 className="text-lg font-extrabold text-[#1a2332]">
                      60 分鐘「Clinical Reasoning 進階病歷書寫」本梯次 Q&amp;A 講義
                    </h3>
                    <p className="text-xs text-[#4e5b6e]">
                      彙整自去識別化課前提問單（KPT：{mainStats.kptCount} 位 ／ PGY：{mainStats.pgyCount} 位）
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="no-print flex items-center gap-1.5 rounded-xl bg-[#1a2332] px-4 py-2 text-xs font-bold text-white hover:bg-[#2a384f]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>列印 / 另存 PDF 講義</span>
                  </button>
                </div>

                {/* Weak Spots Chart */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1a2332]">
                    <BarChart3 className="h-4 w-4 text-[#d97706]" />
                    <span>一、前 15 分鐘優先講解：本梯次錯題盲區 TOP 熱點</span>
                  </div>
                  {mainStats.topWeak.length === 0 ? (
                    <p className="text-xs text-[#7b8696]">尚無偵測到錯題紀錄。</p>
                  ) : (
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                      {mainStats.topWeak.map(([tag, counts]) => (
                        <div
                          key={tag}
                          className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-2.5 text-xs"
                        >
                          <div className="flex items-center justify-between font-bold text-[#1a2332]">
                            <span>{tag}</span>
                            <span className="font-mono text-[#dc2626]">
                              {counts.total} 人需加強
                            </span>
                          </div>
                          <div className="mt-1 flex gap-2 font-mono text-[10px] text-[#4e5b6e]">
                            <span>KPT: {counts.kpt}</span>
                            <span>·</span>
                            <span>PGY: {counts.pgy}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Categorized Questions */}
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1a2332]">
                    <MessageSquareText className="h-4 w-4 text-[#0d9488]" />
                    <span>二、學員課前提問彙整與課堂討論指引（可直接填寫講師補充）</span>
                  </div>

                  {mainRows.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#dcd4c3] p-4 text-center text-xs text-[#7b8696]">
                      此日期區間尚無必修課前提問資料。
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {mainRows.map((row, idx) => (
                        <div
                          key={`${row.code}-${idx}`}
                          className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold text-white ${
                                  row.role === 'PGY' ? 'bg-[#4f46e5]' : 'bg-[#0d9488]'
                                }`}
                              >
                                {row.code}
                              </span>
                              <span className="font-mono text-[10px] text-[#6c7787]">
                                {row.progress}
                              </span>
                              {row.timestamp && (
                                <span className="font-mono text-[10px] text-[#94a3b8]">
                                  {row.timestamp}
                                </span>
                              )}
                            </div>
                            {splitWeakConcepts(row.weakConcepts).length > 0 && (
                              <span className="font-mono text-[10px] text-[#b45309]">
                                盲區：{splitWeakConcepts(row.weakConcepts).join(' / ')}
                              </span>
                            )}
                          </div>
                          <div className="mt-2 font-semibold text-[#1a2332]">
                            Q1：{row.q1 || '（未填寫）'}
                          </div>
                          {row.q2 && row.q2 !== '無' && (
                            <div className="mt-1 text-[#4e5b6e]">
                              Q2（病歷／案例分享）：{row.q2}
                            </div>
                          )}
                          <input
                            type="text"
                            value={teacherNotes[row.code] ?? ''}
                            onChange={(e) =>
                              setTeacherNotes((p) => ({
                                ...p,
                                [row.code]: e.target.value,
                              }))
                            }
                            placeholder="教師課堂補充筆記（列印時會一併印出）..."
                            className="mt-2 w-full rounded border border-dashed border-[#cbd5e1] bg-white px-2.5 py-1.5 text-[11px] text-[#1a2332] outline-none focus:border-[#0d9488]"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mat3d' && (
            <div className="space-y-5">
              {/* Cloud Fetch + Paste Fallback for Elective PT-3D-MAT */}
              <div className="no-print space-y-3 rounded-xl border border-[#4f46e5]/30 bg-[#eef2ff]/60 p-3.5">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div className="flex flex-wrap items-end gap-2 text-xs">
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-bold text-[#3730a3]">
                        選修起始日期 (Since)
                      </label>
                      <input
                        type="date"
                        value={matSince}
                        onChange={(e) => setMatSince(e.target.value)}
                        className="rounded-lg border border-[#c7d2fe] bg-white px-2.5 py-1.5 font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-bold text-[#3730a3]">
                        結束日期 (選填)
                      </label>
                      <input
                        type="date"
                        value={matUntil}
                        onChange={(e) => setMatUntil(e.target.value)}
                        className="rounded-lg border border-[#c7d2fe] bg-white px-2.5 py-1.5 font-mono text-[11px]"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={matLoading}
                      onClick={() => handleLoadFromCloud('mat3d')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#4f46e5] px-3 py-2 text-xs font-bold text-white hover:bg-[#4338ca] disabled:opacity-60"
                    >
                      {matLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <CloudDownload className="h-3.5 w-3.5" />
                      )}
                      <span>一鍵載入選修回覆</span>
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCloudMatRows(null);
                        setMatTsvText(SAMPLE_MAT3D_TSV);
                        setMatStatus(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#c7d2fe] bg-white px-2.5 py-1 text-[11px] font-bold text-[#4f46e5] hover:bg-[#eef2ff]"
                    >
                      <Sparkles className="h-3 w-3" /> 載入選修範例 (2 KPT + 1 PGY)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCloudMatRows(null);
                        setMatTsvText('');
                        setMatStatus(null);
                      }}
                      className="rounded-lg border border-[#dcd4c3] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#7b8696] hover:text-[#dc2626]"
                    >
                      清空
                    </button>
                  </div>
                </div>

                {matStatus && (
                  <div
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      matStatus.ok
                        ? 'bg-[#0d9488]/12 text-[#0f766e]'
                        : 'bg-[#dc2626]/12 text-[#991b1b]'
                    }`}
                  >
                    {matStatus.text}
                  </div>
                )}

                <details className="text-[11px] text-[#3730a3]">
                  <summary className="cursor-pointer font-bold hover:underline">
                    離線備援：手動貼上 Elective_PT3DMAT 試算表資料列 (TSV)
                  </summary>
                  <textarea
                    rows={3}
                    value={matTsvText}
                    onChange={(e) => {
                      setCloudMatRows(null);
                      setMatTsvText(e.target.value);
                    }}
                    placeholder="從 Elective_PT3DMAT 分頁複製貼到這裡（Tab 分隔格式）..."
                    className="mt-2 w-full rounded-lg border border-[#c7d2fe] bg-white p-2.5 font-mono text-[11px] text-[#1a2332] outline-none focus:border-[#4f46e5]"
                  />
                </details>
              </div>

              {/* Printable Handout B: Independent Elective PT-3D-MAT Handout */}
              <div className="space-y-4 rounded-xl border border-[#dcd4c3] bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[#4f46e5] pb-3">
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-widest text-[#4f46e5]">
                      PT-3D-MAT ELECTIVE · 3D MOVEMENT ANALYSIS HANDOUT B
                    </div>
                    <h3 className="text-lg font-extrabold text-[#1a2332]">
                      選修「PT-3D-MAT 動作分析與 AI 批判」延伸討論講義
                    </h3>
                    <p className="text-xs text-[#4e5b6e]">
                      獨立彙整選修學員回饋（KPT：{matStats.kptCount} 位 ／ PGY：{matStats.pgyCount} 位）
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="no-print flex items-center gap-1.5 rounded-xl bg-[#4f46e5] px-4 py-2 text-xs font-bold text-white hover:bg-[#4338ca]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>列印 / 另存選修 PDF 講義</span>
                  </button>
                </div>

                {/* Task Summary */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1a2332]">
                    <Box className="h-4 w-4 text-[#4f46e5]" />
                    <span>一、選修練習任務分布（Task Coverage）</span>
                  </div>
                  {matStats.taskSummary.length === 0 ? (
                    <p className="text-xs text-[#7b8696]">尚無選修練習任務紀錄。</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {matStats.taskSummary.map(([task, count]) => (
                        <div
                          key={task}
                          className="rounded-lg border border-[#c7d2fe] bg-[#eef2ff]/60 px-3 py-1.5 text-xs font-bold text-[#312e81]"
                        >
                          {task}：<span className="font-mono text-[#4f46e5]">{count} 人</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Per-student Elective Cards */}
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1a2332]">
                    <MessageSquareText className="h-4 w-4 text-[#4f46e5]" />
                    <span>二、3D 異常建構觀察 × AI 盲點批判與延伸提問</span>
                  </div>

                  {matRows.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#c7d2fe] p-4 text-center text-xs text-[#7b8696]">
                      此日期區間尚無選修 PT-3D-MAT 回饋資料。
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {matRows.map((row, idx) => (
                        <div
                          key={`${row.code}-${idx}`}
                          className="rounded-xl border border-[#c7d2fe] bg-[#fdfbf7] p-3 text-xs space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold text-white ${
                                  row.role === 'PGY' ? 'bg-[#4f46e5]' : 'bg-[#0d9488]'
                                }`}
                              >
                                {row.code}
                              </span>
                              <span className="rounded bg-[#eef2ff] px-2 py-0.5 font-mono text-[10px] font-bold text-[#3730a3]">
                                任務：{row.task}
                              </span>
                            </div>
                            {row.timestamp && (
                              <span className="font-mono text-[10px] text-[#94a3b8]">
                                {row.timestamp}
                              </span>
                            )}
                          </div>
                          <div>
                            <strong className="text-[#0f766e]">3D 異常建構觀察：</strong>
                            <span className="text-[#1a2332]">{row.observation || '無'}</span>
                          </div>
                          <div>
                            <strong className="text-[#b45309]">AI 盲點批判與心得：</strong>
                            <span className="text-[#334155]">{row.aiCritique || '無'}</span>
                          </div>
                          {row.question && row.question !== '無' && (
                            <div>
                              <strong className="text-[#4f46e5]">選修延伸提問：</strong>
                              <span className="text-[#1a2332]">{row.question}</span>
                            </div>
                          )}
                          <input
                            type="text"
                            value={matTeacherNotes[row.code] ?? ''}
                            onChange={(e) =>
                              setMatTeacherNotes((p) => ({
                                ...p,
                                [row.code]: e.target.value,
                              }))
                            }
                            placeholder="教師選修點評筆記（列印時會一併印出）..."
                            className="mt-1 w-full rounded border border-dashed border-[#cbd5e1] bg-white px-2.5 py-1.5 text-[11px] text-[#1a2332] outline-none focus:border-[#4f46e5]"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'form' && (
            <div className="space-y-4 text-xs leading-relaxed text-[#334155]">
              {/* Primary GAS Setup Guide */}
              <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#134e4a]">
                    單一 Google 試算表 × 雙站一鍵收件（Google Apps Script）
                  </h3>
                  <span className="rounded-full bg-[#0d9488] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    設定 1 次・永久沿用
                  </span>
                </div>
                <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[#1e293b]">
                  <li>
                    在 Google 雲端硬碟開 1 份空白試算表 → 點上方「<strong>擴充功能 → Apps Script</strong>」。
                  </li>
                  <li>
                    貼上專案中的 <code>docs/gas-backend/Code.gs</code>，只修改最上方 <code>TEACHER_READ_KEY</code>（與可選的 <code>NOTIFY_EMAIL</code>）並儲存。
                  </li>
                  <li>
                    點「<strong>部署 → 新增部署作業 → 網頁應用程式</strong>」，執行身分選「我」、誰可以存取選「<strong>所有人</strong>」，複製產生的 <code>.../exec</code> 網址。
                  </li>
                  <li>
                    正式上線前將該網址寫入 <code>src/config/siteConfig.ts</code> 的 <code>gasEndpointUrl</code>（學生開啟單一主網址即可一鍵送出）；下方輸入框可供本機測試及輸入<strong>教師讀取金鑰</strong>（金鑰僅存於您本機瀏覽器，絕不上傳 GitHub）。
                  </li>
                </ol>
              </div>

              {/* GAS Endpoint & Teacher Key Config */}
              <div className="space-y-3 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[#1a2332]">
                    目前全站預設 GAS 網址（siteConfig.ts）：
                  </span>
                  <span className="font-mono text-[11px] text-[#0f766e]">
                    {SITE_CONFIG.gasEndpointUrl ? SITE_CONFIG.gasEndpointUrl : '尚未填入（僅使用下方本機測試覆寫）'}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-[#1a2332]">
                    GAS 網頁應用程式網址（本機測試覆寫，或於此貼上測試）：
                  </label>
                  <input
                    type="url"
                    value={gasUrlInput}
                    onChange={(e) => setGasUrlInput(e.target.value)}
                    placeholder="https://script.google.com/macros/s/....../exec"
                    className="w-full rounded-lg border border-[#dcd4c3] bg-white px-3 py-2 font-mono text-[11px] outline-none focus:border-[#0d9488]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-[#1a2332]">
                    教師讀取金鑰 TEACHER_READ_KEY（⚠️ 僅存於您本機瀏覽器，絕不寫進公開 GitHub 程式碼）：
                  </label>
                  <input
                    type="password"
                    value={readKeyInput}
                    onChange={(e) => setReadKeyInput(e.target.value)}
                    placeholder="輸入您在 Code.gs 設定的 TEACHER_READ_KEY..."
                    className="w-full rounded-lg border border-[#dcd4c3] bg-white px-3 py-2 font-mono text-[11px] outline-none focus:border-[#4f46e5]"
                  />
                </div>

                {gasConnMsg && (
                  <div
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${
                      gasConnMsg.ok
                        ? 'bg-[#0d9488]/12 text-[#0f766e]'
                        : 'bg-[#dc2626]/12 text-[#991b1b]'
                    }`}
                  >
                    {gasConnMsg.ok && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    <span>{gasConnMsg.text}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      saveLocalGasUrlOverride(gasUrlInput);
                      saveLocalTeacherReadKey(readKeyInput);
                      setGasConnMsg({
                        ok: true,
                        text: '已將 GAS 網址（本機測試）與教師讀取金鑰儲存於本機瀏覽器！',
                      });
                    }}
                    className="rounded-lg bg-[#0d9488] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0f766e]"
                  >
                    儲存本機連線設定
                  </button>
                  <button
                    type="button"
                    disabled={pinging}
                    onClick={async () => {
                      const targetUrl = gasUrlInput.trim() || getEffectiveGasUrl();
                      if (!isValidGasUrl(targetUrl)) {
                        setGasConnMsg({
                          ok: false,
                          text: '請先填入有效的 https://script.google.com/.../exec 網址。',
                        });
                        return;
                      }
                      setPinging(true);
                      setGasConnMsg(null);
                      try {
                        const res = await pingGasEndpoint(targetUrl);
                        if (res.ok) {
                          setGasConnMsg({
                            ok: true,
                            text: `連線成功！後端服務 ${res.service ?? 'GAS'} 已就緒（支援分頁：${(res.tabs ?? []).join(', ')}）。`,
                          });
                        } else {
                          setGasConnMsg({ ok: false, text: res.error || '連線回應異常' });
                        }
                      } catch (err) {
                        setGasConnMsg({
                          ok: false,
                          text: `無法連線 GAS：${err instanceof Error ? err.message : '請檢查部署權限是否設為「所有人」'}`,
                        });
                      } finally {
                        setPinging(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#4f46e5] bg-[#eef2ff] px-3.5 py-2 text-xs font-bold text-[#3730a3] hover:bg-[#e0e7ff] disabled:opacity-60"
                  >
                    {pinging && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>測試連線 (Ping)</span>
                  </button>
                </div>
              </div>

              {/* Legacy Google Form Fallback (Collapsible) */}
              <details className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-4">
                <summary className="cursor-pointer font-bold text-[#1a2332]">
                  舊版備援方案：Google 表單自動預填連結設定（僅當醫院擋住 script.google.com 時使用）
                </summary>
                <div className="mt-3 space-y-2.5">
                  <p className="text-[11px] text-[#4e5b6e]">
                    若醫院網路封鎖 <code>script.google.com</code>，可改回貼上含 6 個 <code>entry.xxx</code> 欄位的 Google 表單預填網址並產生學生連結。
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={formInput}
                      onChange={(e) => setFormInput(e.target.value)}
                      placeholder="https://docs.google.com/forms/d/e/.../viewform?usp=pp_url&entry.111=..."
                      className="flex-1 rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 font-mono text-[11px] outline-none focus:border-[#4f46e5]"
                    />
                    <button
                      type="button"
                      onClick={() => onSaveGoogleFormTemplate(formInput.trim())}
                      className="rounded-lg bg-[#4f46e5] px-4 py-2 font-bold text-white hover:bg-[#4338ca]"
                    >
                      儲存表單設定
                    </button>
                  </div>

                  {shareableStudentUrl && (
                    <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/10 p-3">
                      <div className="mb-1 flex items-center gap-1.5 font-bold text-[#134e4a]">
                        <Link2 className="h-4 w-4" />
                        <span>已產生舊版表單學生專屬網址：</span>
                      </div>
                      <div className="break-all rounded bg-white p-2 font-mono text-[11px] text-[#1a2332]">
                        {shareableStudentUrl}
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await navigator.clipboard.writeText(shareableStudentUrl);
                          setCopiedShareUrl(true);
                          setTimeout(() => setCopiedShareUrl(false), 2000);
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#0d9488] px-3 py-1.5 font-bold text-white hover:bg-[#0f766e]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copiedShareUrl ? '已複製分享網址！' : '複製學生分享網址'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </details>

              {/* Local Teacher Passcode Settings */}
              <div className="space-y-3 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-4">
                <div className="flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-[#d97706]" />
                  <h3 className="text-sm font-extrabold text-[#1a2332]">
                    變更本機教師通關碼（目前這台瀏覽器）
                  </h3>
                </div>
                <p className="text-[11px] text-[#4e5b6e]">
                  通關碼以 SHA-256 單向雜湊儲存於本機瀏覽器。若要同步更新所有教室公用電腦的預設密碼，請由專案重新發佈更新。
                </p>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <input
                    type="password"
                    placeholder="輸入目前通關碼"
                    value={currPass}
                    onChange={(e) => setCurrPass(e.target.value)}
                    className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 text-xs outline-none focus:border-[#4f46e5]"
                  />
                  <input
                    type="password"
                    placeholder="新通關碼（至少 4 碼）"
                    value={nextPass}
                    onChange={(e) => setNextPass(e.target.value)}
                    className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 text-xs outline-none focus:border-[#4f46e5]"
                  />
                  <input
                    type="password"
                    placeholder="再次確認新通關碼"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-3 py-2 text-xs outline-none focus:border-[#4f46e5]"
                  />
                </div>

                {passMsg && (
                  <div
                    className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                      passMsg.ok
                        ? 'bg-[#0d9488]/12 text-[#0f766e]'
                        : 'bg-[#dc2626]/12 text-[#b91c1c]'
                    }`}
                  >
                    {passMsg.text}
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      if (nextPass !== confirmPass) {
                        setPassMsg({ ok: false, text: '兩次輸入的新通關碼不一致。' });
                        return;
                      }
                      const res = await updateLocalTeacherPasscode(currPass, nextPass);
                      if (res.ok) {
                        setCurrPass('');
                        setNextPass('');
                        setConfirmPass('');
                        setPassMsg({ ok: true, text: '已更新本機瀏覽器的教師通關碼！' });
                      } else {
                        setPassMsg({ ok: false, text: res.error ?? '更新失敗' });
                      }
                    }}
                    className="rounded-lg bg-[#1a2332] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#2a384f]"
                  >
                    更新本機密碼
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetLocalTeacherPasscode();
                      setPassMsg({ ok: true, text: '已恢復為專案預設教師通關碼。' });
                    }}
                    className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] px-3.5 py-2 text-xs font-bold text-[#4e5b6e] hover:bg-[#efeae0]"
                  >
                    恢復預設密碼
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
