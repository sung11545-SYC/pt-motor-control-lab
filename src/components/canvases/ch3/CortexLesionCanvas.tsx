import React from 'react';
import { Brain, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type CortexRegionId = 'm1_cst' | 'sma' | 'pmc' | 'ppc';

interface CortexLesionCanvasProps {
  region: CortexRegionId;
  onSelectRegion: (r: CortexRegionId) => void;
  languageMode: LanguageMode;
}

const REGION_PROFILES: Record<
  CortexRegionId,
  {
    code: string;
    nameZh: string;
    nameEn: string;
    tractZh: string;
    hallmarksZh: string;
    assessmentZh: string;
    planZh: string;
  }
> = {
  m1_cst: {
    code: 'M1 / CST',
    nameZh: '初級運動皮質與皮質脊髓束',
    nameEn: 'Primary Motor Cortex (M1) & Corticospinal Tract',
    tractZh: '外側皮質脊髓束（Lateral CST）主導對側遠端個別指/踝精細選擇控制',
    hallmarksZh:
      '對側肌力喪失（Paresis）、精細分化控制消失（無法單獨勾腳踝或單指抓握）、協同動作綁定（Brunnstrom II–III）與速度相依張力（MAS↑）。',
    assessmentZh:
      'O：右下肢 Brunnstrom III、踝背屈 MMT 1/5；神經機轉背景：對側 M1/CST 損傷；A（可改善問題）：步行擺盪足尖拖地 due to 遠端踝背屈無力、選擇性控制受限、伸直協同與高張力（若伴慢拉 PROM 受限，再以 related to 連結次發性小腿短縮緊繃）。',
    planZh:
      'Plan：於高重複任務導向情境誘發遠端選擇性動作恢復（避免過早放任軀幹前傾或劃圈代償固化）。',
  },
  sma: {
    code: 'SMA',
    nameZh: '輔助運動區（內在啟動與雙手順序）',
    nameEn: 'Supplementary Motor Area (Internal Sequencing & Bimanual)',
    tractZh: '內側面 SMA ↔ 基底核迴路：主導自發性動作啟動（Self-initiated）與多步驟序列',
    hallmarksZh:
      '肌力 MMT 可能高達 4/5，但患者站著「不會自己發起第一步」或雙手協調（一手扶杯、一手倒水）順序混亂卡住。',
    assessmentZh:
      'O：雙手功能操作停頓且缺乏自發起始（MMT 4/5）；神經機轉背景：SMA 路徑損傷；A（可改善問題）：雙手日常任務執行停頓 due to 自發動作起始與多步驟序列協調受損（非單純肌力不足）。',
    planZh:
      'Plan：提供外在明確節拍或口頭起始提示（Bypassing SMA），並將雙手複雜任務拆解為規律兩段步驟練習。',
  },
  pmc: {
    code: 'PMC',
    nameZh: '運動前皮質（外在線索準備與近端穩定）',
    nameEn: 'Premotor Cortex (External Cue Readiness & Proximal Stabilization)',
    tractZh: '外側 PMC ↔ 小腦／網狀脊髓系統：主導依據「視覺/聽覺外在線索」準備姿勢與近端關節穩定',
    hallmarksZh:
      '看到目標物件時無法提前調整肩膀與軀幹預期姿勢（APA 準備缺失），或無法依照地標視覺線索順暢引導伸手／跨步方向。',
    assessmentZh:
      'O：伸手前近端肩胛與軀幹預期穩定延遲；神經機轉背景：PMC 路徑損傷；A（可改善問題）：伸手取物前傾失穩 due to 近端姿勢準備（APA）與視覺導引動作轉換延遲。',
    planZh:
      'Plan：先給予明確近端軀幹與肩帶穩定支持，再結合清楚的外在視覺對比線索（Visual affordance）建立準備動作。',
  },
  ppc: {
    code: 'PPC',
    nameZh: '後頂葉皮質（空間轉換與動作運用 Apraxia）',
    nameEn: 'Posterior Parietal Cortex (Spatial Mapping & Praxis)',
    tractZh: '頂葉感覺聯合區 → 運動計畫區：負責將空間視覺、體感覺轉化為身體基模與工具操作概念（具半球優勢差異）',
    hallmarksZh:
      '🌟 肌力 4–5/5 卻出現高階失用／空間障礙：優勢半球（多為左腦頂葉／運動前區）典型造成意念運動性／意念性失用症（Ideomotor / Ideational Apraxia，工具步驟錯亂）；非優勢半球（多為右腦頂葉）典型造成左側單側空間忽略（Unilateral Neglect）與結構性／穿衣失用症！',
    assessmentZh:
      'O：肌力 4/5 卻無法依序鎖輪椅煞車、推輪椅碰撞左側門框；神經機轉背景：PPC 空間／動作概念整合損傷；A（可改善問題）：輪椅操作不安全 due to 左側空間忽略（Neglect）或動作運用順序障礙（Apraxia）。',
    planZh:
      'Plan：嚴禁長篇大論口頭抽象說教！改採高對比視覺錨點（左側色標）＋真實物品單步驟「徒手引導（手覆手觸覺示範）」。',
  },
};

export const CortexLesionCanvas: React.FC<CortexLesionCanvasProps> = ({
  region,
  onSelectRegion,
  languageMode,
}) => {
  const prof = REGION_PROFILES[region];

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            CORTICAL MOTOR NETWORKS · PLANNING vs. EXECUTION
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en' ? prof.nameEn : prof.nameZh}
          </h3>
        </div>
        <span className="rounded-full bg-[#1a2332] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
          {prof.code}
        </span>
      </div>

      {/* 4 Cortex Region Selector Buttons */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {(['m1_cst', 'sma', 'pmc', 'ppc'] as CortexRegionId[]).map((rid) => {
          const item = REGION_PROFILES[rid];
          const active = region === rid;
          return (
            <button
              key={rid}
              type="button"
              onClick={() => onSelectRegion(rid)}
              className={`rounded-xl border px-2.5 py-2 text-left text-[11px] transition ${
                active
                  ? rid === 'ppc'
                    ? 'border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm'
                    : 'border-[#0d9488] bg-[#0d9488] text-white shadow-sm'
                  : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
              }`}
            >
              <div className="font-mono text-[10px] font-extrabold">{item.code}</div>
              <div className="mt-0.5 truncate font-bold">
                {rid === 'm1_cst'
                  ? 'M1 執行/皮質脊髓'
                  : rid === 'sma'
                    ? 'SMA 內在啟動'
                    : rid === 'pmc'
                      ? 'PMC 線索準備'
                      : 'PPC 空間/運用'}
              </div>
            </button>
          );
        })}
      </div>

      {/* SVG Brain Map + Clinical Translation */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-5">
          <svg viewBox="0 0 300 205" className="w-full max-w-[295px]" aria-label="Cerebral Cortex Functional Map">
            <rect x="6" y="6" width="288" height="193" rx="12" fill="#f7f4ec" stroke="#e6dfce" />

            {/* Stylized Lateral Brain Silhouette */}
            <path
              d="M52,126 C44,96 58,50 112,38 C154,28 214,34 242,66 C264,90 258,132 232,146 C206,158 176,144 152,144 C122,144 106,162 78,154 C60,148 56,138 52,126 Z"
              fill="#efeae0"
              stroke="#1a2332"
              strokeWidth="2.2"
            />

            {/* SMA (Superior medial/dorsal front) */}
            <g onClick={() => onSelectRegion('sma')} className="cursor-pointer">
              <rect
                x="110"
                y="34"
                width="46"
                height="26"
                rx="7"
                fill={region === 'sma' ? '#0d9488' : '#fdfbf7'}
                stroke="#0d9488"
                strokeWidth="2"
              />
              <text
                x="133"
                y="50"
                textAnchor="middle"
                fontSize="9"
                fontWeight="bold"
                fill={region === 'sma' ? '#ffffff' : '#0f766e'}
              >
                SMA
              </text>
            </g>

            {/* PMC (Lateral anterior to M1) */}
            <g onClick={() => onSelectRegion('pmc')} className="cursor-pointer">
              <rect
                x="104"
                y="68"
                width="48"
                height="46"
                rx="8"
                fill={region === 'pmc' ? '#0d9488' : '#fdfbf7'}
                stroke="#d97706"
                strokeWidth="2"
              />
              <text
                x="128"
                y="94"
                textAnchor="middle"
                fontSize="9"
                fontWeight="bold"
                fill={region === 'pmc' ? '#ffffff' : '#b45309'}
              >
                PMC
              </text>
            </g>

            {/* M1 (Motor Strip) */}
            <g onClick={() => onSelectRegion('m1_cst')} className="cursor-pointer">
              <rect
                x="158"
                y="46"
                width="30"
                height="78"
                rx="8"
                fill={region === 'm1_cst' ? '#dc2626' : '#fdfbf7'}
                stroke="#dc2626"
                strokeWidth="2"
              />
              <text
                x="173"
                y="88"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="bold"
                fill={region === 'm1_cst' ? '#ffffff' : '#b91c1c'}
              >
                M1
              </text>
            </g>

            {/* PPC (Posterior Parietal) */}
            <g onClick={() => onSelectRegion('ppc')} className="cursor-pointer">
              <rect
                x="196"
                y="54"
                width="48"
                height="58"
                rx="8"
                fill={region === 'ppc' ? '#4f46e5' : '#fdfbf7'}
                stroke="#4f46e5"
                strokeWidth="2"
              />
              <text
                x="220"
                y="86"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="bold"
                fill={region === 'ppc' ? '#ffffff' : '#3730a3'}
              >
                PPC
              </text>
            </g>

            {/* Descending CST arrow */}
            <line
              x1="173"
              y1="124"
              x2="173"
              y2="172"
              stroke={region === 'm1_cst' ? '#dc2626' : '#64748b'}
              strokeWidth={region === 'm1_cst' ? '3.2' : '2'}
              strokeDasharray={region === 'm1_cst' ? '4 3' : undefined}
            />
            <polygon points="168,168 178,168 173,176" fill={region === 'm1_cst' ? '#dc2626' : '#64748b'} />
            <text x="150" y="190" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#4e5b6e">
              點擊腦區切換：規劃區 (SMA/PMC/PPC) → 執行徑路 (M1/CST)
            </text>
          </svg>

          {region === 'ppc' && (
            <div className="mt-1.5 flex items-center gap-1 rounded-md bg-[#4f46e5]/15 px-2 py-0.5 text-[10px] font-bold text-[#3730a3]">
              <CheckCircle2 className="h-3 w-3" /> 已切換至 PPC 後頂葉區，可前往 QUIZ 驗證！
            </div>
          )}
        </div>

        {/* Mechanism + Clinical Documentation */}
        <div className="flex flex-col justify-between gap-2 md:col-span-7">
          <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-2.5 text-xs">
            <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
              <Brain className="h-3.5 w-3.5" />
              <span>神經路徑與核心控制任務</span>
            </div>
            <p className="font-bold text-[#134e4a]">{prof.tractZh}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#334155]">{prof.hallmarksZh}</p>
          </div>

          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 text-xs">
            <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#d97706]">
              <FileText className="h-3.5 w-3.5" />
              <span>客觀評估 (O) → 問題分析 (A) 病歷歸因</span>
            </div>
            <p className="font-semibold leading-relaxed text-[#1a2332]">{prof.assessmentZh}</p>
          </div>

          <div className="rounded-xl border border-[#4f46e5]/35 bg-[#eef2ff] p-2.5 text-xs">
            <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#3730a3]">
              <ArrowRight className="h-3.5 w-3.5" />
              <span>對症 PT Plan 策略</span>
            </div>
            <p className="font-semibold leading-relaxed text-[#312e81]">{prof.planZh}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
