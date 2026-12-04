import React from 'react';
import { ClipboardList, ArrowLeftRight, Sparkles, Clock, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../../../config/siteConfig';
import type { LanguageMode } from '../../../types/lab';

export type MatBridgeView = 'constructs' | 'variations' | 'bridge_3d';

interface MatBridgeCanvasProps {
  activeView: MatBridgeView;
  selectedConstruct: number;
  onSelectConstruct: (idx: number) => void;
  variationAxis: 'task' | 'env';
  onChangeAxis: (a: 'task' | 'env') => void;
  languageMode: LanguageMode;
}

const CONSTRUCTS_2026 = [
  {
    zh: '1. 速度 (Speed)',
    def: '身體或肢體節段從任務開始至結束之位移速率或總耗時。',
    ex: '例：10 公尺步行耗時、坐到站或伸手拿杯總時間。',
    hypo: 'If No → 評估：功能耐力 (6MWT)、肌力爆發力、基底核起動或畏懼跌倒。',
  },
  {
    zh: '2. 幅度 (Amplitude)',
    def: '完成任務過程中，全身或單一關節使用的動作範圍或距離。',
    ex: '例：軀幹前傾角度、跨步步長、手臂擺動幅度、手舉高度。',
    hypo: 'If No → 評估：關節 PROM、肌肉表現（MMT）、軟組織緊繃或基底核縮小。',
  },
  {
    zh: '3. 排列 (Alignment)',
    def: '身體各節段之間、以及相對基底底面積（BOS）之生物力學對位關係。',
    ex: '例：患側肩聳起、骨盆後縮、膝外翻或伸手時軀幹過度前傾代償。',
    hypo: 'If No → 評估：骨骼關節活動度、核心肌力、疼痛避痛姿勢。',
  },
  {
    zh: '4. 垂直度 (Verticality)',
    def: '身體相對「重力垂線（Line of gravity）」定向保持直立的能力（姿勢控制構念一）。',
    ex: '例：坐站時明顯向左側傾（Pusher/軀幹控制弱）或頭頸歪斜。',
    hypo: 'If No → 評估：SPV/SVV (SCP)、前庭感覺統合、軀幹對稱控制 (TIS)。',
  },
  {
    zh: '5. 穩定度 (Stability)',
    def: '在靜態與動態下控制身體質心（COM）維持於底面積（BOS）之內的能力（姿勢控制構念二）。',
    ex: '例：終止期站定時前後／左右晃動過大、或伸手時須用手撐床防跌。',
    hypo: 'If No → 評估：平衡測試（mCTSIB / Mini-BESTest）、體感覺與姿勢反應。',
  },
  {
    zh: '6. 平順度 (Smoothness)',
    def: '動作以連續不中斷、無速度抖動突波或軌跡頓挫完成之能力（協調構念一）。',
    ex: '例：伸手時手肘猶豫抖動、擺盪期向前推進頓挫、小腦意向震顫。',
    hypo: 'If No → 評估：小腦非平衡協調（FTN / RAM）、痙攣（MAS）或感覺回饋。',
  },
  {
    zh: '7. 時序與時機 (Sequencing & Timing)',
    def: '2026 版合併！不同身體節段執行任務的空間順序與時間分配結構（協調構念二）。',
    ex: '例：起坐還沒前傾就急著伸膝、肩胛太早聳起、轉彎啟動延遲。',
    hypo: 'If No → 評估：Nudge Test 姿勢協同、多關節協調或基底核啟動。',
  },
  {
    zh: '8. 症狀誘發 (Symptom Provocation)',
    def: '執行動作過程中出現的客觀徵兆或患者主訴之不適反應。',
    ex: '例：爬樓梯時血氧下降／呼吸喘（RPE↑）、疼痛、頭暈或怕跌畏懼。',
    hypo: 'If Yes → 評估：心肺耐力（SpO2/HR/6MWT）、疼痛來源或跌倒畏懼量表。',
  },
];

export const MatBridgeCanvas: React.FC<MatBridgeCanvasProps> = ({
  activeView,
  selectedConstruct,
  onSelectConstruct,
  variationAxis,
  onChangeAxis,
  languageMode,
}) => {
  const c = CONSTRUCTS_2026[selectedConstruct] ?? CONSTRUCTS_2026[0];

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            ANPT MAT (2026 UPDATE) · STRATEGY TO REGRESSION/PROGRESSION &amp; 3D LAB
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {activeView === 'constructs'
              ? languageMode === 'en'
                ? '8 Revised Observable Movement Constructs (2026 JNPT)'
                : 'ANPT 2026 八大可觀察建構（全面對齊 3D-MAT 系統用詞）'
              : activeView === 'variations'
                ? '2026 Figure 1：任務退階（Regression）↔ 任務進階（Progression）'
                : '🔬 進階選修延伸：前往 PT-3D-MAT 動作觀察與 AI 批判平台'}
          </h3>
        </div>

        <div className="flex items-center">
          <span className="rounded bg-[#1a2332] px-2 py-1 font-mono text-[10px] font-bold text-white">
            {activeView.toUpperCase()}
          </span>
        </div>
      </div>

      {activeView === 'constructs' && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="grid grid-cols-2 gap-1.5 md:col-span-6">
            {CONSTRUCTS_2026.map((item, idx) => {
              const active = idx === selectedConstruct;
              return (
                <button
                  key={item.zh}
                  type="button"
                  onClick={() => onSelectConstruct(idx)}
                  className={`rounded-xl border px-2.5 py-2 text-left text-[11px] font-bold transition ${
                    active
                      ? 'border-[#0d9488] bg-[#0d9488] text-white shadow-sm'
                      : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                  }`}
                >
                  {item.zh}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-2 md:col-span-6">
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs space-y-1.5">
              <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
                <ClipboardList className="h-3.5 w-3.5" />
                <span>{c.zh} · 權威操作定義</span>
              </div>
              <p className="font-bold text-[#1a2332]">{c.def}</p>
              <p className="text-[11px] text-[#4e5b6e]">{c.ex}</p>
            </div>

            <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-3 text-xs text-[#312e81]">
              <div className="font-mono text-[10px] font-bold text-[#3730a3]">
                ANPT WORKSHEET 假說提示（If Abnormal...）
              </div>
              <p className="mt-1 font-semibold leading-relaxed">{c.hypo}</p>
            </div>
          </div>
        </div>
      )}

      {activeView === 'variations' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => onChangeAxis('task')}
                className={`rounded-md px-3 py-1 font-bold transition ${
                  variationAxis === 'task' ? 'bg-[#1a2332] text-white' : 'text-[#4e5b6e]'
                }`}
              >
                任務條件變化 (Task Variations)
              </button>
              <button
                type="button"
                onClick={() => onChangeAxis('env')}
                className={`rounded-md px-3 py-1 font-bold transition ${
                  variationAxis === 'env' ? 'bg-[#4f46e5] text-white' : 'text-[#4e5b6e]'
                }`}
              >
                環境與線索變化 (Environmental Variations)
              </button>
            </div>
            <span className="hidden font-mono text-[10px] text-[#7b8696] sm:inline">
              協助順序：口頭提示 → 觸覺提示 → 實體協助
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 text-xs">
            <div className="rounded-xl border border-[#0d9488]/45 bg-[#0d9488]/8 p-3 space-y-1.5">
              <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>任務退階 REGRESSION（無法順利完成時降難度）</span>
              </div>
              {variationAxis === 'task' ? (
                <ul className="list-disc space-y-1 pl-4 text-[#134e4a]">
                  <li><strong>底面積 BOS：</strong>放寬雙腳站距或坐距以提升穩定度</li>
                  <li><strong>速度 Speed：</strong>允許以較慢且從容的速度執行任務</li>
                  <li><strong>視覺 Vision：</strong>提供清楚視線（移除閉眼要求）</li>
                  <li><strong>原則：</strong>至少設定 1 項退階使患者能安全啟動獨立動作！</li>
                </ul>
              ) : (
                <ul className="list-disc space-y-1 pl-4 text-[#134e4a]">
                  <li><strong>支撐面/高度：</strong>調高椅面（坐到站）或降低台階高度</li>
                  <li><strong>外部支持：</strong>提供助行器、AFO、扶手或手撐補助</li>
                  <li><strong>線索與協助順序：</strong>① 口頭提示 → ② 觸覺提示 → ③ 實體協助</li>
                  <li><strong>環境輸入：</strong>安靜、光線明亮之封閉治療空間</li>
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-[#d97706]/45 bg-[#d97706]/8 p-3 space-y-1.5">
              <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#b45309]">
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>任務進階 PROGRESSION（常規輕鬆達標時探測上限）</span>
              </div>
              {variationAxis === 'task' ? (
                <ul className="list-disc space-y-1 pl-4 text-[#78350f]">
                  <li><strong>底面積 BOS：</strong>雙腳併攏或串列步（Tandem walk）</li>
                  <li><strong>內在干擾：</strong>邊走邊轉頭（Head turns）、坐/站原地踏步</li>
                  <li><strong>認知/雙重負荷：</strong>邊走邊倒數減法，或邊走邊端水杯</li>
                  <li><strong>速度與視覺：</strong>鼓勵加速或閉眼測試感覺依賴度</li>
                </ul>
              ) : (
                <ul className="list-disc space-y-1 pl-4 text-[#78350f]">
                  <li><strong>支撐面/高度：</strong>降低椅面、加高階梯或踩泡棉軟墊/草地</li>
                  <li><strong>抽離協助：</strong>逐步移除輔具、鏡子與口頭／觸覺提示</li>
                  <li><strong>開放與外推：</strong>人潮大廳閃避走動、加上輕推反應干擾（Nudge/Pull）</li>
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {activeView === 'bridge_3d' && (
        <div className="rounded-xl border-2 border-[#0d9488]/50 bg-[#0d9488]/8 p-4 text-xs space-y-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#0f766e]">
            <Sparkles className="h-4 w-4" />
            <span>進階選修延伸 · PT-3D-MAT 選修平台雙站串聯</span>
          </div>
          <p className="leading-relaxed font-semibold text-[#1a2332]">
            在本章扎實建立 <strong>Motor Control 科學機轉</strong> 與 <strong>ANPT 2026 四階段（準備 / 起始 / 執行 / 終止）× 八大建構（速度·幅度·排列·垂直度·穩定度·平順度·時序與時機·症狀誘發）</strong> 後，若想進一步練習影片動作拆解與 AI 盲點批判，可自由選修 <strong>PT-3D-MAT 平台</strong>（於實體課介紹並提供選修作業）：
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-[11px]">
            <div className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] p-2.5">
              <strong className="text-[#0f766e]">1. 角度抓出異常</strong>
              <p className="mt-1 text-[#4e5b6e]">例如 3D 骨架抓出 STS Trunk Lean 僅 24° 或冠狀面側傾</p>
            </div>
            <div className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] p-2.5">
              <strong className="text-[#4f46e5]">2. 連結 Ch 5 機轉</strong>
              <p className="mt-1 text-[#4e5b6e]">立刻看懂為何是「動量轉換與踝背屈限制」導致離座失敗</p>
            </div>
            <div className="rounded-lg border border-[#dcd4c3] bg-[#fdfbf7] p-2.5">
              <strong className="text-[#b45309]">3. 產出對症處方</strong>
              <p className="mt-1 text-[#4e5b6e]">直接套用椅高/足位退階與 due to / related to 完整寫進病歷</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#0d9488]/30 bg-[#fdfbf7] px-3 py-2 text-[11px]">
            {SITE_CONFIG.pt3dMatUrl ? (
              <>
                <span className="font-semibold text-[#134e4a]">
                  已完成 Ch 5 動作控制與 ANPT MAT 預習？可點此進入 PT-3D-MAT 選修練習平台！
                </span>
                <a
                  href={SITE_CONFIG.pt3dMatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0d9488] px-3 py-1.5 font-bold text-white hover:bg-[#0f766e]"
                >
                  <span>前往 PT-3D-MAT 選修</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-medium text-[#4e5b6e]">
                <Clock className="h-3.5 w-3.5 text-[#0d9488]" />
                <span>延伸實作網站尚未公開部署 — 部署後填入系統設定即可於首頁與此處一鍵開啟。</span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
