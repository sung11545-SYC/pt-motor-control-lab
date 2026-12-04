import React from 'react';
import { ArrowDown, Link2, ShieldAlert, Sparkles, Target } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

interface MotorToSoapBridgeCanvasProps {
  actionId: string;
  languageMode: LanguageMode;
}

const CAUSAL_CASES = {
  causal_cva: {
    badge: 'CVA · 中風偏癱（階層式 Problems List + HOAC II）',
    lesion: '左側 MCA 梗塞（醫療診斷／預後背景，不列為 PT 待消除之 Problem）',
    primary: '可改善之神經動作控制損傷：右側無力（MMT 1–3）、高張力（MAS 2）、伸直協同（Brunnstrom III）、動態平衡控制不足',
    secondary: '次發可改善肌肉骨骼問題：缺乏承重牽拉 → 右腓腸肌短縮緊繃（PROM DF -5°）',
    resources: '認知 JOMAC 完整、左側肢體 5/5 → 可主動參與視覺／口頭回饋修正！',
    prevention: '右側肩關節半脫位疼痛風險與踝關節固定性蹠屈攣縮風險（Potential future problems）。',
    functionalBlock:
      '起坐與轉位需 Mod A（BI 45/100）且起身時明顯向左偏斜代償（ability & quality） due to 動態姿勢控制不足（multisystem）。',
    posturalBlock:
      '動態姿勢控制不足（multisystem） due to 右下肢肌力無力（MMT 3-/5）、伸直協同動作（Brunnstrom III）、高張力（MAS 2）與右踝背屈角度受限（PROM DF -5°）。',
    impairmentLinks: [
      '右踝背屈角度受限（ROM limitation, PROM DF -5°, body function） related to 次發性腓腸肌短縮緊繃（body structure）。',
      'Potential future problems：右側肩關節半脫位疼痛風險（related to 垂重拉扯與肩胛穩定肌無力）與踝關節固定性蹠屈攣縮風險。',
    ],
    goalSummary: '3 週內將右踝 DF PROM 拉回 ≥0° 並能對稱承重起坐（Min A, BI ≥65），全程無肩痛。',
  },
  causal_sci: {
    badge: 'SCI · C6 AIS B（階層式推理 + 排除無支配肌群）',
    lesion: 'C6 感覺不完全損傷（AIS B：C7 三頭肌 1/5、C8 以下及 T1–L5 軀幹腹背肌群去支配 0/5 → 置於背景預後，決定走代償性坐姿穩定與替代轉位策略路線）',
    primary: '可改善之損傷／技巧缺口：坐姿動態姿勢控制不足（頭肩反向配重與撐床策略未建立）、具支配之肩帶／上肢肌群（三角肌、肩胛穩定肌、胸大肌鎖骨部、C6 腕伸肌 4/5）支撐耐力與 Tenodesis 代償技巧不足',
    secondary: '可預防之潛在系統問題：久坐薦骨／坐骨高壓傷風險、無腹肌／肋間肌支配所致之排痰效率下降風險',
    resources: '雙側 C6 腕伸肌 4/5 與三角肌 5/5 完整 → 建立 Tenodesis 抓握、肩外轉鎖肘撐床與三角肌轉位策略的最大支點！',
    prevention: '每 20 分鐘減壓防壓傷、肺容積擴張與輔助咳痰技巧（Potential future problems）。',
    functionalBlock:
      '床椅轉位與輪椅推進高度依賴（FIM 2–3/7）且缺乏騰空轉位與推輪技巧（ability & quality） due to 坐姿動態姿勢控制不足（multisystem）與尚未建立 Tenodesis 抓握／三角肌鎖肘轉位代償技巧。',
    posturalBlock:
      '坐姿動態姿勢控制不足（multisystem） due to 尚未建立高節位代償平衡策略（頭頸—肩帶反向配重與肩外轉鎖肘撐床 prop-sitting），以及具神經支配之肩帶／上肢肌群（三角肌、肩胛穩定肌、胸大肌鎖骨部）支撐耐力不足。',
    impairmentLinks: [
      'Potential future problems：坐骨壓傷風險（related to 減壓技巧未建立與坐姿感覺缺損）及排痰效率下降風險（related to 輔助咳痰與肺容積擴張技巧未建立）。',
    ],
    goalSummary: '4 週內善用完整 C6 腕伸肌與三角肌資源，習得轉位板、撐床平衡與 Tenodesis 推進達 FIM ≥5/7 且零壓傷。',
  },
};

export const MotorToSoapBridgeCanvas: React.FC<MotorToSoapBridgeCanvasProps> = ({
  actionId,
  languageMode,
}) => {
  const isGoalTiers = actionId === 'goal_tiers';
  const caseKey = actionId === 'causal_sci' ? 'causal_sci' : 'causal_cva';
  const data = CAUSAL_CASES[caseKey];

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            MOTOR CONTROL TO SOAP BRIDGE · CAUSAL LINKAGE &amp; GOALS
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {isGoalTiers
              ? 'Task-Oriented 3 大目標層次（銜接 Gentile 環境調適）'
              : data.badge}
          </h3>
        </div>
        <span className="rounded-full bg-[#0d9488]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0f766e]">
          {languageMode === 'en' ? 'MECHANISM → SOAP' : '機轉轉譯病歷'}
        </span>
      </div>

      {isGoalTiers ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-[#0d9488]/50 bg-[#0d9488]/8 p-3.5 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#0f766e]">
              TIER 1 · IMPAIRMENT &amp; PREVENTION
            </div>
            <div className="mt-1 font-extrabold text-[#1a2332]">
              Resolve, reduce, or prevent impairment
            </div>
            <p className="mt-1.5 leading-relaxed text-[#334155]">
              解決原發/次發損傷或落實預防（例：3 週內將右踝 DF PROM 拉回 ≥0°、維持右肩無半脫位痛、每 20 分鐘減壓防壓傷）。
            </p>
          </div>
          <div className="rounded-xl border border-[#d97706]/50 bg-[#d97706]/8 p-3.5 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#b45309]">
              TIER 2 · TASK-SPECIFIC STRATEGY
            </div>
            <div className="mt-1 font-extrabold text-[#1a2332]">
              Develop effective &amp; efficient task-specific strategies
            </div>
            <p className="mt-1.5 leading-relaxed text-[#334155]">
              建立有效率之任務策略（例：對稱患側承重起坐；C6 SCI 善用腕伸肌 4/5 資源建立 Tenodesis 與轉位板獨立轉位）。
            </p>
          </div>
          <div className="rounded-xl border border-[#4f46e5]/50 bg-[#eef2ff] p-3.5 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#3730a3]">
              TIER 3 · ADAPTATION (GENTILE 2C→4D)
            </div>
            <div className="mt-1 font-extrabold text-[#1a2332]">
              Adapt strategies to changing task &amp; environment
            </div>
            <p className="mt-1.5 leading-relaxed text-[#334155]">
              直接呼應單元 02 Gentile 矩陣：從封閉治療室進階至不同高度椅面、變換路面或人潮大廳安全執行！
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Causal Flow Top */}
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
            <div className="space-y-1.5 md:col-span-6">
              <div className="rounded-xl border border-[#1a2332]/25 bg-[#f4efe4] px-3 py-2 text-xs">
                <div className="font-mono text-[9px] font-bold text-[#7b8696]">1. DIAGNOSIS / PROGNOSIS CONTEXT（背景非問題清單）</div>
                <div className="font-bold text-[#1a2332]">{data.lesion}</div>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="h-3.5 w-3.5 text-[#0d9488]" />
              </div>
              <div className="rounded-xl border border-[#0d9488]/60 bg-[#0d9488]/8 px-3 py-2 text-xs">
                <div className="font-mono text-[9px] font-bold text-[#0f766e]">2. MODIFIABLE IMPAIRMENTS（可介入損傷）</div>
                <div className="font-semibold text-[#134e4a]">{data.primary}</div>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="h-3.5 w-3.5 text-[#d97706]" />
              </div>
              <div className="rounded-xl border border-[#d97706]/60 bg-[#d97706]/8 px-3 py-2 text-xs">
                <div className="font-mono text-[9px] font-bold text-[#b45309]">3. SECONDARY / ANTICIPATED RISKS</div>
                <div className="font-semibold text-[#78350f]">{data.secondary}</div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2 md:col-span-6">
              <div className="rounded-xl border border-[#0d9488] bg-[#0d9488]/12 p-3 text-xs">
                <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>INTACT RESOURCES（必寫優勢資源）</span>
                </div>
                <p className="font-semibold leading-relaxed text-[#134e4a]">{data.resources}</p>
              </div>
              <div className="rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/8 p-3 text-xs">
                <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold text-[#b91c1c]">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>POTENTIAL FUTURE PROBLEMS（預防項）</span>
                </div>
                <p className="leading-relaxed text-[#7f1d1d]">{data.prevention}</p>
              </div>
              <div className="rounded-xl border border-[#4f46e5]/35 bg-[#eef2ff] p-2.5 text-xs">
                <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#3730a3]">
                  <Target className="h-3.5 w-3.5" />
                  <span>ALIGNED GOAL</span>
                </div>
                <p className="font-semibold text-[#312e81]">{data.goalSummary}</p>
              </div>
            </div>
          </div>

          {/* Layered Problems List Structure + Formula Strip */}
          <div className="space-y-2 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
              <span className="rounded bg-[#1a2332] px-2 py-0.5 font-bold text-white">
                ① Functional (ability &amp; quality)
              </span>
              <span className="inline-flex items-center gap-0.5 font-mono font-extrabold text-[#0d9488]">
                <Link2 className="h-3 w-3" /> DUE TO
              </span>
              <span className="rounded bg-[#0d9488] px-2 py-0.5 font-bold text-white">
                Postural Control (multisystem) [+ 直接單系統限制]
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
              <span className="rounded bg-[#0d9488] px-2 py-0.5 font-bold text-white">
                ② Postural Control (multisystem)
              </span>
              <span className="inline-flex items-center gap-0.5 font-mono font-extrabold text-[#0f766e]">
                <Link2 className="h-3 w-3" /> DUE TO
              </span>
              <span className="rounded bg-[#4f46e5] px-2 py-0.5 font-bold text-white">
                Single-system Impairments (Motor / Sensory / Cognitive)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
              <span className="rounded bg-[#b45309] px-2 py-0.5 font-bold text-white">
                ③ Body Function (e.g., ROM limitation) / Risk
              </span>
              <span className="inline-flex items-center gap-0.5 font-mono font-extrabold text-[#d97706]">
                <Link2 className="h-3 w-3" /> RELATED TO
              </span>
              <span className="rounded bg-[#d97706] px-2 py-0.5 font-bold text-white">
                Body Structure / Secondary Factor
              </span>
            </div>

            <div className="space-y-1.5 border-t border-[#ece5d5] pt-2 leading-relaxed text-[#1a2332]">
              <p>
                <strong className="text-[#0f766e]">• ① Functional limitation：</strong>
                {data.functionalBlock}
              </p>
              <p>
                <strong className="text-[#3730a3]">• ② Postural control 分析：</strong>
                {data.posturalBlock}
              </p>
              <div>
                <strong className="text-[#b45309]">• ③ Body function ↔ structure 與 Potential future problems：</strong>
                <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[#334155]">
                  {data.impairmentLinks.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
              <p className="rounded bg-[#f7f4ec] px-2 py-1 text-[10.5px] font-semibold text-[#4e5b6e]">
                HOAC II 篩選原則：Problem List 只寫可改善／可代償／可預防項目，Pathology 與 SCI 無支配肌群放診斷預後背景。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
