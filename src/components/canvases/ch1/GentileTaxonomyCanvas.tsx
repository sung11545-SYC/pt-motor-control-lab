import React from 'react';
import { Route, Target, FileCheck2 } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

interface GentileTaxonomyCanvasProps {
  actionId: string;
  selectedRow: number;
  selectedCol: number;
  onSelectCell: (row: number, col: number) => void;
  showLadder: boolean;
  onToggleLadder: () => void;
  languageMode: LanguageMode;
}

const ROW_LABELS = [
  { code: '1', zh: '環境靜止 · 無變化', en: 'Stationary · No Variability (Closed)' },
  { code: '2', zh: '環境靜止 · 每次變化', en: 'Stationary · Variability' },
  { code: '3', zh: '環境移動 · 無變化', en: 'In Motion · No Variability' },
  { code: '4', zh: '環境移動 · 每次變化', en: 'In Motion · Variability (Open)' },
];

const COL_LABELS = [
  { code: 'A', zh: '身體穩定 · 無操作物', en: 'Stability · No Object' },
  { code: 'B', zh: '身體穩定 · 操作物體', en: 'Stability · Object' },
  { code: 'C', zh: '身體移位 · 無操作物', en: 'Transport · No Object' },
  { code: 'D', zh: '身體移位 · 操作物體', en: 'Transport · Object' },
];

interface CellSpec {
  taskZh: string;
  taskEn: string;
  regulatoryZh: string;
  goalPlanZh: string;
}

const CELL_MATRIX: CellSpec[][] = [
  [
    {
      taskZh: '安靜治療室・固定床緣靜坐（無干擾）',
      taskEn: 'Quiet static sitting on fixed mat table',
      regulatoryZh: '封閉式基線任務：僅需處理靜態抗重力穩定（APA 需求低）。',
      goalPlanZh: 'Goal：無支撐穩定坐於固定床緣 60 秒；Plan：關閉雜訊下練骨盆中立位承重。',
    },
    {
      taskZh: '坐於固定椅面・伸手取桌面上同一水杯',
      taskEn: 'Sitting on fixed chair reaching for stationary cup',
      regulatoryZh: '環境靜止不變，但上肢操作引入預期性姿勢調整（APA）重心位移。',
      goalPlanZh: 'Goal：固定椅面伸手拿水杯不往健側傾倒；Plan：TIS 坐姿動態側移＋雙手拿杯。',
    },
    {
      taskZh: '安靜平地走廊・空手直走 10 公尺（固定地面）',
      taskEn: 'Walking 10m in empty flat corridor (no object)',
      regulatoryZh: '身體重心移位（Transport），但地面與視覺環境固定可預測。',
      goalPlanZh: 'Goal：平地安靜走廊以單拐走 30m 達 0.6 m/s；Plan：固定地面對稱承重步態練習。',
    },
    {
      taskZh: '空曠平坦治療室・邊走邊端空托盤或單手提袋',
      taskEn: 'Walking across flat empty gym carrying a tray',
      regulatoryZh: '雙重動作負荷（步行＋操作物體），但外界無突然移動障礙物。',
      goalPlanZh: 'Goal：平地治療室雙手端托盤走 20m 不晃動；Plan：先固定路面加載物件操控。',
    },
  ],
  [
    {
      taskZh: '坐於不同高度與軟硬坐墊（木椅／氣墊／病床）維持平衡',
      taskEn: 'Sitting balance across varied seat heights & firmness',
      regulatoryZh: '環境仍屬靜止，但「跨次嘗試條件改變」要求體感覺重新加權與調整策略。',
      goalPlanZh: 'Goal：能於硬椅及軟墊獨立起坐（Min A→Supv）；Plan：多樣椅高/軟硬表面起坐練習。',
    },
    {
      taskZh: '站於不同材質地墊（硬地／泡棉）・取放不同重量水瓶',
      taskEn: 'Standing on varied surfaces reaching weighted bottles',
      regulatoryZh: '需依每次物重與腳底硬度即席修正 APA 預縮力度與踝/髖策略。',
      goalPlanZh: 'Goal：站立泡棉上操作不同重量物件無需扶撐；Plan：漸進軟墊＋變換物件重心伸手。',
    },
    {
      taskZh: '變換地面組合空手行走（磁磚→地毯→軟墊→微斜坡）',
      taskEn: 'Walking across varied surfaces (tile, carpet, ramp)',
      regulatoryZh: '無外部移動者，但每跨一步 Regulatory 支撐面特性都在改變（Adaptation）。',
      goalPlanZh: 'Goal：依序走過磁磚與地毯 20m 無須停步代償；Plan：變換路面空手步態調適訓練。',
    },
    {
      taskZh: '變換高度台階或戶外斜坡・邊走邊端半滿水杯',
      taskEn: 'Walking ramps/steps while carrying half-full cup',
      regulatoryZh: '高階靜止變異組合：同時要求地形適應、下肢推進與上肢穩定。',
      goalPlanZh: 'Goal：端半滿水杯上下緩坡 15m 不灑出；Plan：跨步墊高＋手部穩定減震結合訓練。',
    },
  ],
  [
    {
      taskZh: '站在定速電扶梯上維持靜態站姿（或等速跑步機上定拍踏步維持空間位置）',
      taskEn: 'Standing steady on constant-speed escalator (or constant-pace stepping in place on treadmill)',
      regulatoryZh: '環境規律等速移動、跨次條件不變，而身體相對空間位置維持穩定（無物件操作）。',
      goalPlanZh: 'Goal：定速動態支撐面上維持無扶手穩定站姿或固定低速跑步機踏步 5 分鐘；Plan：利用規律移動環境訓練姿勢調適與對稱節律。',
    },
    {
      taskZh: '站在規律慢速電動步道或穩定晃動平衡板上接固定節拍拋球',
      taskEn: 'Standing on steady moving walkway catching regular toss',
      regulatoryZh: '等速環境移動中疊加上肢規律操作，需維持時間預測與穩定核心。',
      goalPlanZh: 'Goal：規律動態支撐下接住 10 球不跨步代償；Plan：動態平台固定頻率拋接練習。',
    },
    {
      taskZh: '空手搭上定速手扶梯／規律寬度電動走道向前移行',
      taskEn: 'Walking on steady-speed moving walkway (no object)',
      regulatoryZh: '人與地面同時穩定移動，需完成速度匹配與入口轉換（Transition）。',
      goalPlanZh: 'Goal：定速自動走道平順上/下無停頓；Plan：跑步機速度匹配與定拍轉移訓練。',
    },
    {
      taskZh: '定速運行平穩車廂或電動步道上・提穩定輕物前進',
      taskEn: 'Carrying light bag on steady-speed moving platform',
      regulatoryZh: '定常移動背景＋負重推進，考驗穩態速度下的持續核心調節。',
      goalPlanZh: 'Goal：平穩移動平面上單手提 1kg 物品行走 15m；Plan：結合負重與穩定外推干擾。',
    },
  ],
  [
    {
      taskZh: '擁擠公車／搖晃捷運車廂內無扶手維持站姿穩定',
      taskEn: 'Maintaining standing balance inside unpredictably swaying bus',
      regulatoryZh: '完全開放式環境（Open）：隨機加速/急煞要求高階反應性跨步（RPA）！',
      goalPlanZh: 'Goal：多向隨機外力推擾下能以有效跨步維持穩定（Mini-BESTest RPA 滿分）。Plan：不規則擾動訓練。',
    },
    {
      taskZh: '人潮百貨或車廂晃動中・站著單手拿飲料／滑手機防碰撞',
      taskEn: 'Standing in swaying train holding drink & adjusting posture',
      regulatoryZh: '開放式環境＋雙重操控：注意力被物件佔用，同時應對突發加減速。',
      goalPlanZh: 'Goal：外部不規則晃動時兼顧手持物件不灑漏；Plan：軟墊/不定期推擾＋認知雙重任務。',
    },
    {
      taskZh: '人來人往的醫院大廳或菜市場・空手閃避行人走 50 公尺',
      taskEn: 'Walking 50m through crowded lobby dodging pedestrians',
      regulatoryZh: '高度開放式環境：需視覺前饋掃視、變速轉向與即時步幅調適（FGA 情境）。',
      goalPlanZh: 'Goal：人潮醫院大廳空手閃避走 50m（DTC% <15%）；Plan：多人走廊變向閃避＋轉頭步態。',
    },
    {
      taskZh: '⭐ 終極 4D 情境：在人潮大廳邊走閃避行人、邊端八分滿熱咖啡／手機',
      taskEn: '⭐ Peak 4D: Navigating crowded lobby while carrying hot coffee',
      regulatoryZh: '16 格最複雜象限（Open + Transport + Manipulation）：同時極限負荷 Action / Perception / Cognition！',
      goalPlanZh: 'Goal：社區人潮中端飲料安全步行 50m（FGA ≥24/30）；Plan：Variable-Priority 雙重任務＋開放走廊進階。',
    },
  ],
];

const LADDER_COORDS = new Set(['0-0', '1-1', '2-2', '3-3']);

export const GentileTaxonomyCanvas: React.FC<GentileTaxonomyCanvasProps> = ({
  selectedRow,
  selectedCol,
  onSelectCell,
  showLadder,
  onToggleLadder,
  languageMode,
}) => {
  const safeRow = Math.min(3, Math.max(0, selectedRow));
  const safeCol = Math.min(3, Math.max(0, selectedCol));
  const cellCode = `${ROW_LABELS[safeRow].code}${COL_LABELS[safeCol].code}`;
  const spec = CELL_MATRIX[safeRow][safeCol];
  const complexityScore = safeRow + safeCol + 2; // 2 (easiest 1A) .. 8 (hardest 4D)

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            GENTILE&apos;S TAXONOMY OF TASKS · 16-CELL PROGRESSION MATRIX
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en'
              ? 'From Closed Rehab Gym (1A) to Open Community Chaos (4D)'
              : 'Gentile 16 格任務矩陣：從封閉治療室 (1A) 到開放社區大廳 (4D)'}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLadder}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold transition ${
              showLadder
                ? 'border-[#d97706] bg-[#d97706] text-white'
                : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#4e5b6e] hover:bg-[#efeae0]'
            }`}
          >
            <Route className="h-3 w-3" />
            <span>{showLadder ? '進階階梯 ON (1A→4D)' : '顯示進階階梯'}</span>
          </button>
          <span className="rounded-full bg-[#1a2332] px-2.5 py-1 font-mono text-[10px] font-bold text-white">
            目前：{cellCode} · 難度 {complexityScore}/8
          </span>
        </div>
      </div>

      {/* Mobile-only Quick Axis Picker (< md) */}
      <div className="space-y-2 rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-2.5 md:hidden">
        <div>
          <div className="mb-1 font-mono text-[10px] font-bold text-[#4f46e5]">
            ① 選擇環境條件（ROW 1–4）
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {ROW_LABELS.map((r, rowIdx) => (
              <button
                key={r.code}
                type="button"
                onClick={() => onSelectCell(rowIdx, safeCol)}
                className={`min-h-[38px] rounded-lg border px-2 py-1 text-left text-[11px] font-bold transition ${
                  safeRow === rowIdx
                    ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-85">{r.code}. </span>
                <span>{languageMode === 'en' ? r.en : r.zh}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1 font-mono text-[10px] font-bold text-[#0f766e]">
            ② 選擇動作任務（COL A–D）
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {COL_LABELS.map((c, colIdx) => (
              <button
                key={c.code}
                type="button"
                onClick={() => onSelectCell(safeRow, colIdx)}
                className={`min-h-[38px] rounded-lg border px-2 py-1 text-left text-[11px] font-bold transition ${
                  safeCol === colIdx
                    ? 'border-[#0d9488] bg-[#0d9488] text-white'
                    : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-85">{c.code}. </span>
                <span>{languageMode === 'en' ? c.en : c.zh}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="text-center font-mono text-[10px] font-semibold text-[#7b8696]">
          ← 下方 16 格矩陣可左右滑動檢視完整對應 →
        </div>
      </div>

      {/* 4x4 Interactive Grid */}
      <div className="thin-scroll overflow-x-auto">
        <div className="min-w-[540px]">
          {/* Col Headers */}
          <div className="mb-1.5 grid grid-cols-5 gap-1.5 text-center">
            <div className="flex items-center justify-center rounded-lg bg-[#f4efe4] px-1 py-1 font-mono text-[9px] font-bold text-[#7b8696]">
              ENV \ ACTION
            </div>
            {COL_LABELS.map((c, colIdx) => (
              <div
                key={c.code}
                className={`rounded-lg border px-1.5 py-1 text-[10px] ${
                  safeCol === colIdx
                    ? 'border-[#0d9488] bg-[#0d9488]/12 font-bold text-[#0f766e]'
                    : 'border-[#e6dfce] bg-[#f7f4ec] font-semibold text-[#4e5b6e]'
                }`}
              >
                <div className="font-mono text-[9px] font-bold">COL {c.code}</div>
                <div className="truncate">{languageMode === 'en' ? c.en : c.zh}</div>
              </div>
            ))}
          </div>

          {/* 4 Rows */}
          <div className="space-y-1.5">
            {ROW_LABELS.map((r, rowIdx) => (
              <div key={r.code} className="grid grid-cols-5 gap-1.5">
                {/* Row Header */}
                <div
                  className={`flex flex-col justify-center rounded-lg border px-2 py-1.5 text-[10px] ${
                    safeRow === rowIdx
                      ? 'border-[#4f46e5] bg-[#eef2ff] font-bold text-[#3730a3]'
                      : 'border-[#e6dfce] bg-[#f7f4ec] font-semibold text-[#4e5b6e]'
                  }`}
                >
                  <div className="font-mono text-[9px] font-bold">ROW {r.code}</div>
                  <div className="leading-tight">
                    {languageMode === 'en' ? r.en : r.zh}
                  </div>
                </div>

                {/* 4 Cells */}
                {COL_LABELS.map((c, colIdx) => {
                  const isSelected = safeRow === rowIdx && safeCol === colIdx;
                  const onLadder = showLadder && LADDER_COORDS.has(`${rowIdx}-${colIdx}`);
                  const level = rowIdx + colIdx; // 0..6 gradient
                  const baseTone =
                    level <= 1
                      ? 'bg-[#0d9488]/8 border-[#0d9488]/25'
                      : level <= 3
                        ? 'bg-[#f7f4ec] border-[#dcd4c3]'
                        : level <= 4
                          ? 'bg-[#d97706]/8 border-[#d97706]/30'
                          : 'bg-[#dc2626]/8 border-[#dc2626]/30';

                  return (
                    <button
                      key={`${rowIdx}-${colIdx}`}
                      type="button"
                      onClick={() => onSelectCell(rowIdx, colIdx)}
                      className={`relative flex flex-col items-start justify-between rounded-lg border p-2 text-left transition ${
                        isSelected
                          ? 'border-[#1a2332] bg-[#1a2332] text-white shadow-sm ring-2 ring-[#0d9488]/50'
                          : onLadder
                            ? 'border-[#d97706] bg-[#d97706]/18 text-[#1a2332] ring-1 ring-[#d97706]'
                            : `${baseTone} text-[#1a2332] hover:border-[#0d9488]`
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`font-mono text-[11px] font-extrabold ${
                            isSelected ? 'text-[#5eead4]' : 'text-[#0f766e]'
                          }`}
                        >
                          {r.code}
                          {c.code}
                        </span>
                        {onLadder && (
                          <span
                            className={`rounded px-1 font-mono text-[8px] font-bold ${
                              isSelected
                                ? 'bg-[#d97706] text-white'
                                : 'bg-[#d97706]/25 text-[#92400e]'
                            }`}
                          >
                            STEP {rowIdx + 1}
                          </span>
                        )}
                      </div>
                      <span
                        className={`mt-1 line-clamp-2 text-[10px] leading-tight ${
                          isSelected ? 'text-[#fdfbf7]/90' : 'text-[#4e5b6e]'
                        }`}
                      >
                        {languageMode === 'en'
                          ? CELL_MATRIX[rowIdx][colIdx].taskEn
                          : CELL_MATRIX[rowIdx][colIdx].taskZh}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Cell Clinical + SOAP Translator */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
        <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#0f766e]">
            <Target className="h-3.5 w-3.5" />
            <span>CELL {cellCode} · 任務與調節條件解析</span>
          </div>
          <p className="mt-1 font-bold text-[#1a2332]">
            {languageMode === 'en' ? spec.taskEn : spec.taskZh}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#4e5b6e]">
            {spec.regulatoryZh}
          </p>
        </div>

        <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-3 text-xs">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#3730a3]">
            <FileCheck2 className="h-3.5 w-3.5" />
            <span>SOAP GOAL &amp; PLAN 寫作轉換（拒絕寫「練習走路」）</span>
          </div>
          <p className="mt-1 text-[11px] font-semibold leading-relaxed text-[#312e81]">
            {spec.goalPlanZh}
          </p>
        </div>
      </div>
    </div>
  );
};
