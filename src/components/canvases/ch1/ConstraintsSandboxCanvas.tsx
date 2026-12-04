import React from 'react';
import { Layers, Sparkles, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type IndividualConstraint = 'normal' | 'cva' | 'neuropathy' | 'neglect';
export type TaskConstraint = 'sts' | 'gait' | 'carry_cup';
export type EnvironmentConstraint = 'quiet' | 'uneven' | 'crowded';

interface ConstraintsSandboxCanvasProps {
  actionId: string;
  individual: IndividualConstraint;
  task: TaskConstraint;
  environment: EnvironmentConstraint;
  onChangeConstraints: (
    patch: Partial<{
      individual: IndividualConstraint;
      task: TaskConstraint;
      environment: EnvironmentConstraint;
    }>
  ) => void;
  languageMode: LanguageMode;
}

const INDIVIDUAL_OPTIONS: Array<{
  id: IndividualConstraint;
  zh: string;
  en: string;
  sub: string;
  badge: string;
}> = [
  {
    id: 'normal',
    zh: '健康控制整合',
    en: 'Intact Systems',
    sub: 'Action · Perception · Cognition 完整',
    badge: 'BASELINE',
  },
  {
    id: 'cva',
    zh: '中風右側偏癱 (Action↓)',
    en: 'Stroke Hemiparesis (Action↓)',
    sub: '下肢 Brunnstrom III · 腓腸肌 MAS 2 · PROM -5°',
    badge: 'ACTION',
  },
  {
    id: 'neuropathy',
    zh: '周邊神經病變 (Perception↓)',
    en: 'Neuropathy (Perception↓)',
    sub: '足底本體覺減退 · 踝策略延遲',
    badge: 'PERCEPTION',
  },
  {
    id: 'neglect',
    zh: '右腦單側忽略 (Cognition / Perception↓)',
    en: 'Left Neglect & Divided Attn (Cog/Perc↓)',
    sub: 'JOMAC 安全判斷／抽象思考與左掃視缺損 · 肌力 4/5',
    badge: 'COG/PERC',
  },
];

const TASK_OPTIONS: Array<{
  id: TaskConstraint;
  zh: string;
  en: string;
  sub: string;
}> = [
  {
    id: 'sts',
    zh: '定點坐到站 (Stability)',
    en: 'Sit-to-Stand (Stability)',
    sub: '重心前移＋垂直伸直轉換',
  },
  {
    id: 'gait',
    zh: '空手平地行走 (Transport)',
    en: 'Unloaded Walking (Transport)',
    sub: '雙側推進與動態穩定',
  },
  {
    id: 'carry_cup',
    zh: '端水杯行走 (Manipulation)',
    en: 'Walk Carrying Cup (Dual + Manipulation)',
    sub: '上肢物件操作＋雙重任務負荷',
  },
];

const ENV_OPTIONS: Array<{
  id: EnvironmentConstraint;
  zh: string;
  en: string;
  sub: string;
}> = [
  {
    id: 'quiet',
    zh: '安靜平坦治療室 (Closed)',
    en: 'Quiet Flat Gym (Closed)',
    sub: 'Regulatory 條件靜止、低干擾',
  },
  {
    id: 'uneven',
    zh: '昏暗軟墊／不平路面 (Variable)',
    en: 'Dim Uneven Surface (Variable)',
    sub: '體感覺與視覺線索同時打折',
  },
  {
    id: 'crowded',
    zh: '人潮走廊／醫院大廳 (Open)',
    en: 'Crowded Hallway (Open)',
    sub: '移動障礙物＋高度時間預測壓力',
  },
];

function computeEmergentProfile(
  individual: IndividualConstraint,
  task: TaskConstraint,
  environment: EnvironmentConstraint
) {
  let loadScore = 0;
  if (individual !== 'normal') loadScore += 2;
  if (task === 'gait') loadScore += 1;
  if (task === 'carry_cup') loadScore += 2;
  if (environment === 'uneven') loadScore += 1;
  if (environment === 'crowded') loadScore += 2;

  if (individual === 'cva' && task === 'carry_cup' && environment === 'crowded') {
    loadScore = 6;
  } else if (individual === 'neuropathy' && environment === 'uneven') {
    loadScore = Math.max(loadScore, 5);
  } else if (individual === 'neglect' && environment === 'crowded') {
    loadScore = Math.max(loadScore, 5);
  }

  const riskLevel: 'low' | 'moderate' | 'high' =
    loadScore <= 2 ? 'low' : loadScore <= 4 ? 'moderate' : 'high';

  let emergentStrategy = '';
  let functionalLevel = '';
  let strategyLevel = '';
  let impairmentAndResources = '';

  if (individual === 'normal') {
    emergentStrategy =
      task === 'carry_cup' && environment === 'crowded'
        ? '自動微調步幅與上肢阻尼減震，在視覺前饋閃避行人時維持杯水不灑出。'
        : '依據當前任務與環境自由切換高效率踝/髖策略，具充裕安全餘裕。';
    functionalLevel = 'FIM 7/7（BI 100/100），室內外自由調適。';
    strategyLevel = 'Progression、Stability、Adaptation 三要素順暢整合。';
    impairmentAndResources = 'Action / Perception / Cognition 皆完整（Baseline 對照）。';
  } else if (individual === 'cva') {
    if (task === 'carry_cup' && environment === 'crowded') {
      emergentStrategy =
        '⚠️ 系統超載！原本在安靜治療室尚可代償走動的個案，一旦加上「端水杯（手眼與注意力佔用）＋人潮閃避（Open 環境）」後，步速驟降（SWWT）、右擺盪足尖拖地、軀幹強烈代償左傾，跌倒與打翻風險飆升！';
      functionalLevel = '平地獨立走 (BI 步行僅監督) → 到人潮大廳端水杯驟降至需 Min–Mod A 防跌！';
      strategyLevel = '顯露高雙重任務代價、右側劃圈步態加劇、為穩住水杯犧牲骨盆穩定。';
      impairmentAndResources =
        'Impairment：Action（右側無力／MAS 2／PROM -5°）＋多系統姿勢控制。Resources：認知 JOMAC 完好、左側 5/5。';
    } else if (task === 'sts') {
      emergentStrategy =
        '軀幹朝健側（左側）偏移以繞過右側膝伸／踝背屈不足，出現典型非對稱起坐策略（Non-paretic Weight Bias）。';
      functionalLevel = '起坐與轉位需 Min–Mod A（BI 45/100 區間）。';
      strategyLevel = '右腳跟微離地、軀幹過度前傾再向健側轉移完成站起。';
      impairmentAndResources =
        'Impairment：右下肢 Brunnstrom III、MAS 2、PROM -5°。Resources：認知配合度高、左肢 5/5。';
    } else {
      emergentStrategy =
        environment === 'quiet'
          ? '在安靜無干擾環境下，尚能透過視覺盯地與右側劃圈代償（Circumduction）勉強獨立推進。'
          : '遇不平路面或人流時，代償步態失去緩衝餘裕，足尖絆倒風險大幅上升。';
      functionalLevel =
        environment === 'quiet'
          ? '安靜治療室可獨立監督走 30m；複雜環境獨立性下降。'
          : '不平路面或擁擠空間需旁扶協助（Min A）。';
      strategyLevel = '擺盪期骨盆上提＋髖外展劃圈代償踝背屈不足。';
      impairmentAndResources =
        'Impairment：Action 控制與動態平衡。Resources：認知與深層本體覺尚保留。';
    }
  } else if (individual === 'neuropathy') {
    if (environment === 'uneven') {
      emergentStrategy =
        '⚠️ 體感覺本已減退，遇昏暗軟墊環境使體感覺與視覺線索同時失效！個案改以「寬底步態＋膝微屈僵硬＋依賴雙手扶物」硬撐，極易向後或側面傾倒。';
      functionalLevel = '平地可獨立走，昏暗軟地需持枴／扶牆或 Min A 防跌。';
      strategyLevel = '放棄低成本踝策略，強迫切換為早發性寬底髖／跨步策略。';
      impairmentAndResources =
        'Impairment：Perception（足底本體覺↓↓）受不平環境放大。Resources：近端髖股肌力 4–5/5、認知清楚。';
    } else {
      emergentStrategy =
        '在平坦明亮環境下，可透過「低頭看地面（視覺代償 Perception）」維持步態穩定。';
      functionalLevel = '明亮平地獨立行走（FIM 步行 6/7，BI 步行 15/15）。';
      strategyLevel = '視覺依賴度高（抬頭視物或閉眼即顯著搖晃）。';
      impairmentAndResources =
        'Impairment：遠端本體覺減退。Resources：中樞認知與正常視覺可提供 Sensory Reweighting 代償。';
    }
  } else {
    // neglect
    if (environment === 'crowded') {
      emergentStrategy =
        '⚠️ 認知/感知制約引爆！肌力雖有 4/5，但人潮移動刺激超越注意力分配極限，持續忽略左側移動行人與門框而發生碰撞或突然停步。';
      functionalLevel = '安靜房內動作能力尚可，人潮大廳立即變成高度跌倒與碰撞風險（需持續監督）。';
      strategyLevel = '頭眼完全未向左側掃視，遇到多線索時動作順序停頓（Stop-while-scanning）。';
      impairmentAndResources =
        'Impairment：Cognition / Perception（左側忽略＋注意力分散）。Resources：雙側肢體基本肌力 4/5！';
    } else {
      emergentStrategy =
        '在安靜單純環境減少干擾後，經由簡短左視線索提醒可完成基本坐站與短距行走。';
      functionalLevel = '安靜治療室僅需口頭提醒（Supervision, FIM 5/7）。';
      strategyLevel = '起坐對稱性尚可，但轉彎或拿物常遺漏左側空間。';
      impairmentAndResources =
        'Impairment：Cognition（JOMAC 安全判斷／注意力，臨床借用 RLAS-R V 描述混亂分心）／左側忽略。Resources：肌力 4/5、單步驟示範可模仿。';
    }
  }

  return {
    riskLevel,
    loadScore,
    emergentStrategy,
    functionalLevel,
    strategyLevel,
    impairmentAndResources,
  };
}

export const ConstraintsSandboxCanvas: React.FC<ConstraintsSandboxCanvasProps> = ({
  individual,
  task,
  environment,
  onChangeConstraints,
  languageMode,
}) => {
  const profile = computeEmergentProfile(individual, task, environment);
  const isTargetCombo =
    individual === 'cva' && task === 'carry_cup' && environment === 'crowded';

  const riskBadge =
    profile.riskLevel === 'high'
      ? { label: 'HIGH OVERLOAD · 系統超載/高跌倒風險', cls: 'bg-[#dc2626] text-white' }
      : profile.riskLevel === 'moderate'
        ? { label: 'COMPENSATED · 代償緊繃/餘裕有限', cls: 'bg-[#d97706] text-white' }
        : { label: 'OPTIMAL EMERGENCE · 穩定調適', cls: 'bg-[#0d9488] text-white' };

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            SHUMWAY-COOK &amp; NEWELL CONSTRAINTS MODEL SANDBOX
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en'
              ? 'Emergent Movement = Individual × Task × Environment'
              : '動作湧現沙盒：個體 (Action·Perception·Cognition) × 任務 × 環境'}
          </h3>
        </div>
        <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${riskBadge.cls}`}>
          {riskBadge.label}
        </span>
      </div>

      {/* Top Interactive Selectors */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {/* Individual */}
        <div className="rounded-xl border border-[#0d9488]/40 bg-[#f7f4ec] p-2.5">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold text-[#0f766e]">
            <span>1. INDIVIDUAL 個體制約</span>
            <span>Action·Perc·Cog</span>
          </div>
          <div className="space-y-1.5">
            {INDIVIDUAL_OPTIONS.map((opt) => {
              const active = individual === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeConstraints({ individual: opt.id })}
                  className={`w-full rounded-lg border px-2.5 py-1.5 text-left transition ${
                    active
                      ? 'border-[#0d9488] bg-[#0d9488]/12 ring-1 ring-[#0d9488]/40'
                      : 'border-[#dcd4c3] bg-[#fdfbf7] hover:bg-[#efeae0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-[#1a2332]">
                      {languageMode === 'en' ? opt.en : opt.zh}
                    </span>
                    <span className="rounded bg-[#1a2332]/10 px-1 py-0.5 font-mono text-[9px] font-bold text-[#1a2332]">
                      {opt.badge}
                    </span>
                  </div>
                  <div className="text-[10px] text-[#4e5b6e]">{opt.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Task */}
        <div className="rounded-xl border border-[#d97706]/40 bg-[#f7f4ec] p-2.5">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold text-[#b45309]">
            <span>2. TASK 任務制約</span>
            <span>Stability·Mobility</span>
          </div>
          <div className="space-y-1.5">
            {TASK_OPTIONS.map((opt) => {
              const active = task === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeConstraints({ task: opt.id })}
                  className={`w-full rounded-lg border px-2.5 py-1.5 text-left transition ${
                    active
                      ? 'border-[#d97706] bg-[#d97706]/12 ring-1 ring-[#d97706]/40'
                      : 'border-[#dcd4c3] bg-[#fdfbf7] hover:bg-[#efeae0]'
                  }`}
                >
                  <div className="text-[11px] font-bold text-[#1a2332]">
                    {languageMode === 'en' ? opt.en : opt.zh}
                  </div>
                  <div className="text-[10px] text-[#4e5b6e]">{opt.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Environment */}
        <div className="rounded-xl border border-[#4f46e5]/40 bg-[#f7f4ec] p-2.5">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold text-[#3730a3]">
            <span>3. ENVIRONMENT 環境制約</span>
            <span>Regulatory</span>
          </div>
          <div className="space-y-1.5">
            {ENV_OPTIONS.map((opt) => {
              const active = environment === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeConstraints({ environment: opt.id })}
                  className={`w-full rounded-lg border px-2.5 py-1.5 text-left transition ${
                    active
                      ? 'border-[#4f46e5] bg-[#eef2ff] ring-1 ring-[#4f46e5]/40'
                      : 'border-[#dcd4c3] bg-[#fdfbf7] hover:bg-[#efeae0]'
                  }`}
                >
                  <div className="text-[11px] font-bold text-[#1a2332]">
                    {languageMode === 'en' ? opt.en : opt.zh}
                  </div>
                  <div className="text-[10px] text-[#4e5b6e]">{opt.sub}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Middle SVG Venn / Interaction + Emergent Result */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-5">
          <svg viewBox="0 0 320 205" className="w-full max-w-[310px]" aria-label="Constraints Venn Diagram">
            <rect x="6" y="6" width="308" height="193" rx="12" fill="#f7f4ec" stroke="#e6dfce" />
            {/* Individual Circle */}
            <circle
              cx="160"
              cy="68"
              r="50"
              fill={individual === 'normal' ? 'rgba(13,148,136,0.14)' : 'rgba(220,38,38,0.14)'}
              stroke={individual === 'normal' ? '#0d9488' : '#dc2626'}
              strokeWidth="2"
            />
            <text x="160" y="34" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1a2332">
              INDIVIDUAL 個體
            </text>
            <text x="160" y="48" textAnchor="middle" fontSize="8.5" fill="#4e5b6e">
              {individual === 'normal'
                ? 'Act · Perc · Cog OK'
                : individual === 'cva'
                  ? 'Action ↓ (CVA)'
                  : individual === 'neuropathy'
                    ? 'Perception ↓'
                    : 'Cog/Perc ↓ (Neglect)'}
            </text>

            {/* Task Circle */}
            <circle
              cx="116"
              cy="132"
              r="50"
              fill="rgba(217,119,6,0.13)"
              stroke="#d97706"
              strokeWidth="2"
            />
            <text x="90" y="156" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#92400e">
              TASK 任務
            </text>
            <text x="90" y="169" textAnchor="middle" fontSize="8.5" fill="#78350f">
              {task === 'sts' ? 'Sit-to-Stand' : task === 'gait' ? 'Walking' : 'Walk + Cup'}
            </text>

            {/* Environment Circle */}
            <circle
              cx="204"
              cy="132"
              r="50"
              fill="rgba(79,70,229,0.13)"
              stroke="#4f46e5"
              strokeWidth="2"
            />
            <text x="230" y="156" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#3730a3">
              ENV 環境
            </text>
            <text x="230" y="169" textAnchor="middle" fontSize="8.5" fill="#312e81">
              {environment === 'quiet' ? 'Closed' : environment === 'uneven' ? 'Uneven' : 'Open Crowd'}
            </text>

            {/* Center Overlap */}
            <circle
              cx="160"
              cy="112"
              r="26"
              fill={
                profile.riskLevel === 'high'
                  ? '#dc2626'
                  : profile.riskLevel === 'moderate'
                    ? '#d97706'
                    : '#0d9488'
              }
            />
            <text x="160" y="109" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">
              MOTOR
            </text>
            <text x="160" y="121" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">
              OUTPUT
            </text>
          </svg>
          {isTargetCombo && (
            <div className="mt-1 flex items-center gap-1 rounded-md bg-[#0d9488]/15 px-2 py-0.5 text-[10px] font-bold text-[#0f766e]">
              <CheckCircle2 className="h-3 w-3" /> 已設定為第 1 題情境：可前往 QUIZ 驗證！
            </div>
          )}
        </div>

        {/* Emergent Analysis + 3-Level Documentation Mapping */}
        <div className="flex flex-col gap-2.5 md:col-span-7">
          <div
            className={`rounded-xl border p-3 text-xs leading-relaxed ${
              profile.riskLevel === 'high'
                ? 'border-[#dc2626]/50 bg-[#dc2626]/8 text-[#7f1d1d]'
                : profile.riskLevel === 'moderate'
                  ? 'border-[#d97706]/50 bg-[#d97706]/8 text-[#78350f]'
                  : 'border-[#0d9488]/40 bg-[#0d9488]/8 text-[#134e4a]'
            }`}
          >
            <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>EMERGENT MOVEMENT STRATEGY（當前湧現動作策略）</span>
            </div>
            <p className="font-semibold">{profile.emergentStrategy}</p>
          </div>

          {/* 3-Level Clinical Examination Translator */}
          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-[11px]">
            <div className="mb-2 flex items-center justify-between border-b border-[#ece5d5] pb-1.5">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#1a2332]">
                <Layers className="h-3.5 w-3.5 text-[#0d9488]" />
                病歷三層級評估轉譯（將制約模型寫進 O 與 A 欄）
              </span>
              <span className="inline-flex items-center gap-0.5 font-mono text-[9px] text-[#7b8696]">
                Constraints <ArrowRight className="h-2.5 w-2.5" /> SOAP
              </span>
            </div>
            <div className="space-y-1.5 leading-snug">
              <div>
                <span className="mr-1.5 rounded bg-[#1a2332] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                  1. Functional
                </span>
                <span className="text-[#334155]">{profile.functionalLevel}</span>
              </div>
              <div>
                <span className="mr-1.5 rounded bg-[#d97706] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                  2. Strategy
                </span>
                <span className="text-[#334155]">{profile.strategyLevel}</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="mt-0.5 shrink-0 rounded bg-[#0d9488] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                  3. Impair + Res
                </span>
                <span className="text-[#334155]">
                  <Sparkles className="mr-1 inline h-3 w-3 text-[#0d9488]" />
                  {profile.impairmentAndResources}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
