import React, { useEffect, useState } from 'react';
import { GitBranch, SlidersHorizontal, ArrowRight } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

interface TheoriesDofCanvasProps {
  actionId: string;
  languageMode: LanguageMode;
}

type TheoryId = 'reflex' | 'hierarchical' | 'motor_program' | 'systems' | 'ecological';
type DofStageId = 'freezing' | 'releasing' | 'exploiting';

const THEORY_DATA: Record<
  TheoryId,
  {
    nameZh: string;
    nameEn: string;
    era: string;
    diagramTop: string;
    diagramMid: string;
    diagramBot: string;
    assessmentView: string;
    planAndChartView: string;
    limitation: string;
  }
> = {
  reflex: {
    nameZh: '反射理論',
    nameEn: 'Reflex Theory',
    era: 'Sherrington (1906)',
    diagramTop: 'Sensory Stimulus (外在刺激)',
    diagramMid: 'Reflex Arc Chain (感覺→脊髓反射鏈)',
    diagramBot: 'Passive Motor Output',
    assessmentView:
      '把中風後所有動作障礙歸因於「異常牽張反射與張力過高」，評估重點只看肌腱反射、陣攣與 MAS。',
    planAndChartView:
      '舊式寫法：只寫「張力 2 分 → 被動牽拉抑制反射」，假設消掉張力就能自己站起來走路。',
    limitation: '無法解釋沒有外在刺激時的自發動作、快速動作（打鋼琴）與 APA 前饋控制！',
  },
  hierarchical: {
    nameZh: '階層理論',
    nameEn: 'Hierarchical Theory',
    era: 'Jackson / Brunnstrom / Bobath',
    diagramTop: 'Higher Cortex (最高指揮官)',
    diagramMid: 'Brainstem / Primitive Synergy (解放之低階協同)',
    diagramBot: 'Spinal Execution (由上而下控制)',
    assessmentView:
      '將中風動作視為皮質失去對低階的抑制，因而釋放出「屈曲／伸直協同動作」（如 Brunnstrom Stage I–VI）。',
    planAndChartView:
      '病歷常寫：Brunnstrom Stage III 協同動作明顯，計畫強調「抑制原始反射與依神經發展順序誘發正常模式」。',
    limitation: '可解釋協同動作，但過於忽略「骨骼肌肉力學」與「環境/任務」對動作變異的強烈主導力！',
  },
  motor_program: {
    nameZh: '動作程式理論',
    nameEn: 'Motor Program (GMP)',
    era: 'CPG & Schmidt (1975) GMP',
    diagramTop: 'CPG (脊髓節律) & GMP (Schmidt 廣義動作程式)',
    diagramMid: 'Parameter Selection (力道 · 速度 · 時長參數)',
    diagramBot: 'Feedforward Open-Loop Execution',
    assessmentView:
      '涵蓋神經生理層級的「中樞模式產生器（CPG）」與動作控制層級的「廣義動作程式（GMP，不變相對時序＋可變參數）」；受損時無法正確調整節律與力量縮放參數。',
    planAndChartView:
      '病歷思考：著重誘發「功能性節律動作程式」（如跑步機節律踏步誘發 CPG），而非只練單一孤立肌肉收縮。',
    limitation: '若完全只靠中央程式，為何不同地面軟硬度與肌肉疲勞度會大幅改寫實際動作輸出？',
  },
  systems: {
    nameZh: '系統理論（現代 PT 核心）',
    nameEn: 'Systems / Task-Oriented Theory',
    era: 'Bernstein / Shumway-Cook',
    diagramTop: 'CNS + Musculoskeletal + Sensory-Cognitive Systems',
    diagramMid: 'Heterarchical Interaction × Task & Environment Constraints',
    diagramBot: 'Emergent Task-Specific Goal Achievement',
    assessmentView:
      '⭐ 現代臨床標準！動作是由神經、骨骼肌肉與環境/任務多系統共同湧現。評估必須分 Functional · Strategy · Impairment & Resources。',
    planAndChartView:
      '病歷寫作標準：Functional limitation → due to → Postural control (multisystem) → due to → 單系統損傷；Body function（如 ROM 受限）↔ Body structure（如軟組織短縮）以 related to 連結，並依 HOAC II 聚焦可介入項目！',
    limitation: '需同時整合多面向數據並設計個別化任務環境，對臨床推理能力要求最高。',
  },
  ecological: {
    nameZh: '生態系統理論',
    nameEn: 'Ecological Theory',
    era: 'Gibson (1979)',
    diagramTop: 'Environment Affordances (環境提供線索：門把/椅子)',
    diagramMid: 'Direct Perception-Action Coupling (直接感知－行動耦合)',
    diagramBot: 'Goal-Directed Exploration',
    assessmentView:
      '強調病人如何在真實環境探索「能做什麼」（Affordances），解釋為何醫院治療室做不到、回家看門框與馬桶反而會做！',
    planAndChartView:
      '病歷寫法（尤適用於 Neglect/Apraxia）：Plan 納入「真實物件與環境線索改造（如高對比門把/實物刷牙）」，而非抽象指令。',
    limitation: '較少著墨個別肌群生理損傷機制，臨床上需與 Systems Theory 互補並用。',
  },
};

const DOF_STAGES: Record<
  DofStageId,
  {
    titleZh: string;
    titleEn: string;
    badge: string;
    shoulderAngle: number;
    elbowAngle: number;
    wristAngle: number;
    summaryZh: string;
    clinicalLinkZh: string;
  }
> = {
  freezing: {
    titleZh: 'Stage 1 · 凍結自由度（Freezing DoF）',
    titleEn: 'Stage 1 · Freezing Degrees of Freedom',
    badge: '共收縮 · 減少控制變數',
    shoulderAngle: -28,
    elbowAngle: 22,
    wristAngle: 5,
    summaryZh:
      '初學者或剛恢復的中風患者，為了避免關節失控晃動，會把肘/腕關節「鎖死共收縮（Co-contraction）」，甚至用整塊軀幹前傾帶動整隻手臂移動。',
    clinicalLinkZh:
      '病歷 Strategy 寫法：「伸手拿杯時鎖住肘/腕關節（減少 DoF），代償以軀幹前傾完成任務」。',
  },
  releasing: {
    titleZh: 'Stage 2 · 逐步釋放自由度（Releasing DoF）',
    titleEn: 'Stage 2 · Releasing Degrees of Freedom',
    badge: '肩肘腕解耦 · 選擇性控制',
    shoulderAngle: -55,
    elbowAngle: 68,
    wristAngle: -14,
    summaryZh:
      '隨著控制能力改善，逐步「解鎖」遠端關節並進行肩—肘協調配合；訓練策略應逐步要求固定軀幹、釋放肘伸與腕穩定參與。',
    clinicalLinkZh:
      'Plan 寫法：「給予軀幹靠背或約束限制軀幹代償，誘導肩前屈伴隨主動肘伸釋放自由度」。',
  },
  exploiting: {
    titleZh: 'Stage 3 · 善用被動力與慣性（Exploiting Passive Dynamics）',
    titleEn: 'Stage 3 · Exploiting Reactive Forces',
    badge: '節能流暢 · 熟練動作',
    shoulderAngle: -72,
    elbowAngle: 86,
    wristAngle: -18,
    summaryZh:
      '最高階動作控制：不再處處用肌肉對抗，而是巧妙利用重力、慣性與互動扭矩（Interaction torques）完成省力且流暢的雙手協調或快走！',
    clinicalLinkZh:
      'Goal 進階層次（PGY）：「以流暢無共收縮僵硬之肩肘協調速度（≤1.5 秒）在動態環境連續伸手抓握」。',
  },
};

export const TheoriesDofCanvas: React.FC<TheoriesDofCanvasProps> = ({
  actionId,
  languageMode,
}) => {
  const [panelMode, setPanelMode] = useState<'theories' | 'dof'>('theories');
  const [selectedTheory, setSelectedTheory] = useState<TheoryId>('systems');
  const [dofStage, setDofStage] = useState<DofStageId>('freezing');

  useEffect(() => {
    if (actionId === 'bernstein_dof') {
      setPanelMode('dof');
    } else if (actionId === 'theory_reflex') {
      setPanelMode('theories');
      setSelectedTheory('reflex');
    } else if (actionId === 'theory_hierarchical') {
      setPanelMode('theories');
      setSelectedTheory('hierarchical');
    } else if (actionId === 'theory_ecological') {
      setPanelMode('theories');
      setSelectedTheory('ecological');
    } else if (actionId === 'theory_systems') {
      setPanelMode('theories');
      setSelectedTheory('systems');
    }
  }, [actionId]);

  const theory = THEORY_DATA[selectedTheory];
  const dof = DOF_STAGES[dofStage];

  // Compute SVG arm coordinates from joint angles
  const shoulderX = 85;
  const shoulderY = 140;
  const upperLen = 58;
  const foreLen = 52;
  const sRad = (dof.shoulderAngle * Math.PI) / 180;
  const elbowX = shoulderX + Math.cos(sRad) * upperLen;
  const elbowY = shoulderY + Math.sin(sRad) * upperLen;
  const eRad = ((dof.shoulderAngle + dof.elbowAngle * 0.45) * Math.PI) / 180;
  const wristX = elbowX + Math.cos(eRad) * foreLen;
  const wristY = elbowY + Math.sin(eRad) * foreLen;

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header + Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            MOTOR CONTROL THEORIES &amp; BERNSTEIN DEGREES OF FREEDOM
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {panelMode === 'theories'
              ? languageMode === 'en'
                ? '5 Motor Control Theories Applied to the Same Stroke Case'
                : '5 大動作控制理論對照：同一位中風個案的不同評估與病歷寫法'
              : languageMode === 'en'
                ? "Bernstein's Degrees of Freedom (Freezing → Releasing → Exploiting)"
                : 'Bernstein 自由度演進：凍結僵硬 → 釋放協調 → 善用慣性'}
          </h3>
        </div>

        <div className="flex rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setPanelMode('theories')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-bold transition ${
              panelMode === 'theories'
                ? 'bg-[#1a2332] text-white'
                : 'text-[#4e5b6e] hover:bg-[#efeae0]'
            }`}
          >
            <GitBranch className="h-3 w-3" /> 5 大理論對照
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('dof')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-bold transition ${
              panelMode === 'dof'
                ? 'bg-[#4f46e5] text-white'
                : 'text-[#4e5b6e] hover:bg-[#efeae0]'
            }`}
          >
            <SlidersHorizontal className="h-3 w-3" /> Bernstein 自由度
          </button>
        </div>
      </div>

      {panelMode === 'theories' ? (
        <div className="space-y-3">
          {/* 5 Theory Selector Pills */}
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
            {(Object.keys(THEORY_DATA) as TheoryId[]).map((tid) => {
              const item = THEORY_DATA[tid];
              const active = selectedTheory === tid;
              return (
                <button
                  key={tid}
                  type="button"
                  onClick={() => setSelectedTheory(tid)}
                  className={`rounded-xl border px-2 py-2 text-left text-[11px] transition ${
                    active
                      ? tid === 'systems'
                        ? 'border-[#0d9488] bg-[#0d9488] text-white shadow-sm'
                        : 'border-[#1a2332] bg-[#1a2332] text-white shadow-sm'
                      : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                  }`}
                >
                  <div className="font-bold">
                    {languageMode === 'en' ? item.nameEn : item.nameZh}
                  </div>
                  <div
                    className={`mt-0.5 truncate font-mono text-[9px] ${
                      active ? 'text-white/80' : 'text-[#7b8696]'
                    }`}
                  >
                    {item.era}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Schematic + Side-by-Side Clinical Translation */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 md:col-span-5">
              <svg viewBox="0 0 280 185" className="w-full max-w-[270px]" aria-label="Control Theory Flow">
                <rect x="6" y="6" width="268" height="173" rx="10" fill="#f7f4ec" stroke="#e6dfce" />
                <rect
                  x="14"
                  y="18"
                  width="252"
                  height="36"
                  rx="8"
                  fill={selectedTheory === 'systems' ? '#0d9488' : '#1a2332'}
                />
                <text x="140" y="40" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">
                  {theory.diagramTop}
                </text>

                <line x1="140" y1="54" x2="140" y2="70" stroke="#7b8696" strokeWidth="2" />
                <polygon points="135,66 145,66 140,73" fill="#7b8696" />

                <rect x="14" y="73" width="252" height="36" rx="8" fill="#d97706" fillOpacity="0.16" stroke="#d97706" strokeWidth="1.5" />
                <text x="140" y="95" textAnchor="middle" fontSize="8.2" fontWeight="bold" fill="#92400e">
                  {theory.diagramMid}
                </text>

                <line x1="140" y1="109" x2="140" y2="125" stroke="#7b8696" strokeWidth="2" />
                <polygon points="135,121 145,121 140,128" fill="#7b8696" />

                <rect x="14" y="128" width="252" height="36" rx="8" fill="#4f46e5" fillOpacity="0.12" stroke="#4f46e5" strokeWidth="1.5" />
                <text x="140" y="150" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#3730a3">
                  {theory.diagramBot}
                </text>
              </svg>
            </div>

            <div className="space-y-2 md:col-span-7">
              <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-2.5 text-xs">
                <div className="font-mono text-[10px] font-bold text-[#0f766e]">
                  ASSESSMENT 視角（如何解讀同一位中風偏癱個案）
                </div>
                <p className="mt-1 leading-relaxed text-[#134e4a]">{theory.assessmentView}</p>
              </div>
              <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-2.5 text-xs">
                <div className="font-mono text-[10px] font-bold text-[#3730a3]">
                  PLAN &amp; 病歷寫法比較
                </div>
                <p className="mt-1 leading-relaxed text-[#312e81]">{theory.planAndChartView}</p>
              </div>
              <div className="rounded-xl border border-[#d97706]/40 bg-[#d97706]/8 p-2.5 text-[11px]">
                <span className="font-mono text-[10px] font-bold text-[#b45309]">限制 / 臨床省思：</span>
                <span className="text-[#78350f]">{theory.limitation}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Bernstein 3 Stage Buttons */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(['freezing', 'releasing', 'exploiting'] as DofStageId[]).map((sid, idx) => {
              const st = DOF_STAGES[sid];
              const active = dofStage === sid;
              return (
                <button
                  key={sid}
                  type="button"
                  onClick={() => setDofStage(sid)}
                  className={`rounded-xl border p-2.5 text-left transition ${
                    active
                      ? 'border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm'
                      : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                    <span>STAGE 0{idx + 1}</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold">
                    {languageMode === 'en' ? st.titleEn : st.titleZh}
                  </div>
                  <div
                    className={`mt-0.5 text-[10px] ${
                      active ? 'text-indigo-100' : 'text-[#4e5b6e]'
                    }`}
                  >
                    {st.badge}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Arm Kinematics SVG + Explanation */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 md:col-span-5">
              <svg viewBox="0 0 280 185" className="w-full max-w-[270px]" aria-label="Degrees of Freedom Arm Schematic">
                <rect x="6" y="6" width="268" height="173" rx="10" fill="#f7f4ec" stroke="#e6dfce" />
                {/* Trunk */}
                <line
                  x1={dofStage === 'freezing' ? 68 : 78}
                  y1="168"
                  x2={shoulderX}
                  y2={shoulderY}
                  stroke="#1a2332"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Head */}
                <circle cx={shoulderX - 2} cy={shoulderY - 24} r="13" fill="#fdfbf7" stroke="#1a2332" strokeWidth="2.5" />

                {/* Upper Arm */}
                <line
                  x1={shoulderX}
                  y1={shoulderY}
                  x2={elbowX}
                  y2={elbowY}
                  stroke={dofStage === 'freezing' ? '#dc2626' : '#0d9488'}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Forearm */}
                <line
                  x1={elbowX}
                  y1={elbowY}
                  x2={wristX}
                  y2={wristY}
                  stroke={dofStage === 'freezing' ? '#dc2626' : '#4f46e5'}
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Joint markers */}
                <circle cx={shoulderX} cy={shoulderY} r="5.5" fill="#d97706" />
                <circle
                  cx={elbowX}
                  cy={elbowY}
                  r={dofStage === 'freezing' ? 7 : 5}
                  fill={dofStage === 'freezing' ? '#dc2626' : '#0d9488'}
                />
                <circle cx={wristX} cy={wristY} r="4.5" fill="#4f46e5" />

                {/* Target Cup */}
                <rect x="225" y="102" width="24" height="32" rx="4" fill="#0d9488" fillOpacity="0.2" stroke="#0d9488" strokeWidth="2" />
                <text x="237" y="148" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0f766e">
                  TARGET
                </text>

                {/* Labels */}
                <text x="140" y="25" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1a2332">
                  {dofStage === 'freezing'
                    ? 'Trunk Lean + Elbow Locked (Co-contraction)'
                    : dofStage === 'releasing'
                      ? 'Trunk Stabilized · Shoulder-Elbow Uncoupled'
                      : 'Smooth Multi-Joint + Passive Inertia'}
                </text>
              </svg>
            </div>

            <div className="space-y-2.5 md:col-span-7">
              <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-3 text-xs leading-relaxed text-[#312e81]">
                <div className="font-mono text-[10px] font-bold text-[#3730a3]">
                  MOTOR CONTROL MECHANISM
                </div>
                <p className="mt-1 font-semibold">{dof.summaryZh}</p>
              </div>
              <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-3 text-xs leading-relaxed text-[#134e4a]">
                <div className="font-mono text-[10px] font-bold text-[#0f766e]">
                  病歷 Strategy / Plan 應用實例
                </div>
                <p className="mt-1 font-semibold">{dof.clinicalLinkZh}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
