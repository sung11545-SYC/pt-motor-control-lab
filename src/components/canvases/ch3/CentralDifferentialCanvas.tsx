import React from 'react';
import { AlertTriangle, CheckCircle2, FileText } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type CentralLesionGroup = 'cortex' | 'basal_ganglia' | 'cerebellum';

interface CentralDifferentialCanvasProps {
  lesion: CentralLesionGroup;
  onSelectLesion: (l: CentralLesionGroup) => void;
  languageMode: LanguageMode;
}

const DIFFERENTIAL_DATA: Record<
  CentralLesionGroup,
  {
    nameZh: string;
    nameEn: string;
    taskBehavior: string;
    keyTools: string;
    badChart: string;
    goodChart: string;
    planFocus: string;
  }
> = {
  cortex: {
    nameZh: '① 大腦皮質 / 皮質脊髓束（Stroke）',
    nameEn: '① Cerebral Cortex / CST (Stroke)',
    taskBehavior:
      '站起偏往健側（非對稱承重）、手端水杯陷入單側肘屈／腕屈協同（或 PPC 忽略杯子位置）、擺盪期右腳劃圈。',
    keyTools: 'Brunnstrom Stage · MAS · MMT/PROM · JOMAC / Neglect',
    badChart: '❌ 地雷寫法：「走路不穩，手腳不太聽使喚、協調不好。」',
    goodChart:
      '✅ 精準寫法：端水杯行走需 Min A 且伴隨右腳劃圈（10mWT 0.45 m/s）due to 動態姿勢控制不足（multisystem）與遠端擺盪控制弱；② 姿勢控制分析：動態姿勢控制不足 due to 伸直協同動作（Brunnstrom III）、遠端無力與踝高張力（MAS 2）。（註：皮質脊髓束損傷屬診斷背景）',
    planFocus: '抑制過度軀幹代償，於任務導向中誘發遠端選擇性恢復與患側承重。',
  },
  basal_ganglia: {
    nameZh: '② 基底核迴路（Parkinson’s Disease）',
    nameEn: '② Basal Ganglia Loop (Parkinson’s Disease)',
    taskBehavior:
      '起身緩慢頓挫、邁第一步卡在原地（FOG）、端水杯走起來變成越走越急的小碎步（Festination）但雙腳肌力其實 4+！',
    keyTools: 'Hoehn & Yahr Stage · Rigidity (Cogwheel/Lead-pipe) · TUG · 10mWT',
    badChart: '❌ 地雷寫法：「雙下肢肌力不足且下肢 MAS 2 導致走路很小步。」',
    goodChart:
      '✅ 精準寫法：起身端杯步行緩慢並伴小碎步凍結（H&Y Stage 3, 10mWT 0.52 m/s）due to 動態姿勢啟動與跨步幅度調整受限（multisystem）；② 姿勢／動作分析：姿勢調整與步態啟動受限 due to 動作緩慢（Bradykinesia）與 Lead-pipe/Cogwheel Rigidity。',
    planFocus: '於 ON 期善用地上視覺條紋／節拍器外在線索繞過 BG 迴路 ＋ 大幅度跨步訓練！',
  },
  cerebellum: {
    nameZh: '③ 小腦誤差比較器（Cerebellar Ataxia）',
    nameEn: '③ Cerebellar Network (Ataxia)',
    taskBehavior:
      '水杯常伸過頭猛晃灑出（Dysmetria + Intention tremor），走路兩腳張很寬且左右不規則偏斜，閉眼睜眼一樣晃！',
    keyTools: 'FTN / HTS / RAM / Rebound · Romberg（睜閉眼對照）· Functional Balance Grades',
    badChart: '❌ 地雷寫法：「協調差、肌肉沒力所以拿水杯會抖。」',
    goodChart:
      '✅ 精準寫法：端杯步行不穩灑水並呈寬底步態 due to 動態平衡控制不足（multisystem）與上肢多關節力量縮放誤差；② 姿勢／協調分析：動態平衡控制不足與取物誤差 due to 同側辨距不良（FTN hypermetria）與末端意向性震顫（睜閉眼皆然）。',
    planFocus: '主動協調與平衡訓練、近端軀幹／肩胛穩定、前臂支撐縮減自由度與分段視覺定點移動（不常規綁肢體沙包負重）！',
  },
};

export const CentralDifferentialCanvas: React.FC<CentralDifferentialCanvasProps> = ({
  lesion,
  onSelectLesion,
  languageMode,
}) => {
  const data = DIFFERENTIAL_DATA[lesion];

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            SAME TASK DIFFERENTIAL · CORTEX vs. BASAL GANGLIA vs. CEREBELLUM
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en'
              ? 'Same Task (Stand & Carry Cup 5m) Across 3 Central Lesions'
              : '同台對比「站起端杯走 5 公尺」：三大中樞病灶的動作特徵與病歷升級'}
          </h3>
        </div>
        <span className="rounded-full bg-[#1a2332] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
          {lesion.toUpperCase()}
        </span>
      </div>

      {/* 3 Lesion Switch Buttons */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {(['cortex', 'basal_ganglia', 'cerebellum'] as CentralLesionGroup[]).map((lid) => {
          const item = DIFFERENTIAL_DATA[lid];
          const active = lesion === lid;
          return (
            <button
              key={lid}
              type="button"
              onClick={() => onSelectLesion(lid)}
              className={`rounded-xl border p-2.5 text-left text-xs transition ${
                active
                  ? lid === 'cortex'
                    ? 'border-[#dc2626] bg-[#dc2626] text-white shadow-sm'
                    : lid === 'basal_ganglia'
                      ? 'border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm'
                      : 'border-[#d97706] bg-[#d97706] text-white shadow-sm'
                  : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
              }`}
            >
              <div className="font-bold">
                {languageMode === 'en' ? item.nameEn : item.nameZh}
              </div>
            </button>
          );
        })}
      </div>

      {/* Trajectory + Bad vs Good SOAP Comparison */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-col justify-between gap-2 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 md:col-span-5">
          <svg viewBox="0 0 280 125" className="w-full" aria-label="Gait Velocity Profile Comparison">
            <rect x="4" y="4" width="272" height="117" rx="9" fill="#f7f4ec" stroke="#e6dfce" />
            <text x="140" y="21" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1a2332">
              步行速度／軌跡特徵波形（5 公尺通道）
            </text>
            <line x1="24" y1="98" x2="256" y2="98" stroke="#94a3b8" strokeWidth="1.2" />
            {lesion === 'cortex' && (
              <path
                d="M28,96 L52,58 L76,66 L100,56 L124,68 L148,58 L172,70 L200,59 L250,65"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}
            {lesion === 'basal_ganglia' && (
              <path
                d="M28,96 L65,94 L72,62 L90,62 L100,94 L125,94 L132,70 L165,78 L210,84 L250,86"
                fill="none"
                stroke="#4f46e5"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}
            {lesion === 'cerebellum' && (
              <path
                d="M28,96 L56,42 L84,84 L112,38 L142,88 L172,40 L204,82 L250,56"
                fill="none"
                stroke="#d97706"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}
            <text x="140" y="112" textAnchor="middle" fontSize="7.8" fill="#4e5b6e">
              {lesion === 'cortex'
                ? '一高一低非對稱推進（Asymmetric Paretic Stance）'
                : lesion === 'basal_ganglia'
                  ? '啟動延遲 → 步態凍結停頓 → 小碎步低振幅（Hypokinesia）'
                  : '大幅過衝上下左右震盪（High Variability / Ataxia）'}
            </text>
          </svg>

          <div className="text-xs">
            <div className="font-mono text-[10px] font-bold text-[#0f766e]">
              臨床表現與對應評估工具：
            </div>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#334155]">
              {data.taskBehavior}
            </p>
            <div className="mt-1.5 rounded bg-[#f4efe4] px-2 py-1 font-mono text-[10px] font-bold text-[#1a2332]">
              工具：{data.keyTools}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 md:col-span-7">
          <div className="flex items-start gap-2 rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/8 p-2.5 text-xs text-[#7f1d1d]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" />
            <span className="font-semibold leading-relaxed">{data.badChart}</span>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-[#0d9488]/50 bg-[#0d9488]/10 p-3 text-xs text-[#134e4a]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d9488]" />
            <span className="font-semibold leading-relaxed">{data.goodChart}</span>
          </div>

          <div className="rounded-xl border border-[#4f46e5]/35 bg-[#eef2ff] p-2.5 text-xs text-[#312e81]">
            <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#3730a3]">
              <FileText className="h-3.5 w-3.5" />
              <span>對症 PT 介入核心（Plan）</span>
            </div>
            <p className="font-semibold">{data.planFocus}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
