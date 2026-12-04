import React from 'react';
import { Sliders, CheckCircle2, ClipboardCheck } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type PatientStagePreset = 'acute_cognitive' | 'subacute_community';
export type ScheduleType = 'blocked' | 'random';
export type VariabilityType = 'constant' | 'variable';
export type SpacingType = 'massed' | 'distributed';
export type TaskBreakType = 'whole_simple' | 'part_chain';

interface PracticeStructureCanvasProps {
  preset: PatientStagePreset;
  schedule: ScheduleType;
  variability: VariabilityType;
  spacing: SpacingType;
  taskBreak: TaskBreakType;
  onChangePreset: (p: PatientStagePreset) => void;
  onChangeSchedule: (v: ScheduleType) => void;
  onChangeVariability: (v: VariabilityType) => void;
  onChangeSpacing: (v: SpacingType) => void;
  onChangeTaskBreak: (v: TaskBreakType) => void;
  languageMode: LanguageMode;
}

export const PracticeStructureCanvas: React.FC<PracticeStructureCanvasProps> = ({
  preset,
  schedule,
  variability,
  spacing,
  taskBreak,
  onChangePreset,
  onChangeSchedule,
  onChangeVariability,
  onChangeSpacing,
  onChangeTaskBreak,
  languageMode,
}) => {
  const isCommunityOptimal =
    preset === 'subacute_community' &&
    schedule === 'random' &&
    variability === 'variable' &&
    taskBreak === 'whole_simple';

  const isAcuteOptimal =
    preset === 'acute_cognitive' &&
    schedule === 'blocked' &&
    variability === 'constant' &&
    spacing === 'distributed' &&
    taskBreak === 'whole_simple';

  const safetyScore =
    (preset === 'acute_cognitive' ? 30 : 55) +
    (spacing === 'distributed' ? 25 : 10) +
    (schedule === 'blocked' ? 20 : 10) +
    (variability === 'constant' ? 10 : 0) +
    (taskBreak === 'whole_simple' ? 15 : 5);

  const transferScore =
    20 +
    (schedule === 'random' ? 30 : 10) +
    (variability === 'variable' ? 30 : 10) +
    (taskBreak === 'whole_simple' ? 20 : 5);

  const generatedPlan =
    preset === 'acute_cognitive'
      ? `【急性認知期處方】採 ${schedule === 'blocked' ? 'Blocked 區段' : 'Random 隨機'} × ${
          variability === 'constant' ? 'Constant 固定單一椅高' : 'Variable 變異條件（⚠️ 急性認知期恐過載）'
        } × ${
          spacing === 'distributed' ? 'Distributed 分散休息' : 'Massed 密集'
        } × ${
          taskBreak === 'whole_simple'
            ? '簡化整體練習（調高椅面＋雙腳後收保留動量連續性）'
            : '分段單關節拆練（⚠️ 動量易斷裂）'
        }，先穩固基本起坐安全度與離座對稱。`
      : `【亞急性社區遷移處方】採 ${schedule === 'random' ? 'Random 隨機排程' : 'Blocked 區段'} × ${
          variability === 'variable' ? 'Variable 變異環境（不同鋪面／跨障／轉彎）' : 'Constant 單一條件'
        } × ${
          spacing === 'distributed' ? 'Distributed 間歇補水喘息' : 'Massed 高連貫耐力推量'
        } × ${
          taskBreak === 'whole_simple' ? '整體功能任務整合' : '過度拆解分段（不利自動流暢）'
        }，強化跨情境遷移！`;

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[#0d9488]">
            CH 6 · UNIT 02 · PRACTICE STRUCTURE CONFIGURATOR
          </span>
          <h2 className="text-base font-extrabold text-[#1a2332]">
            練習結構四大面向配置器：何時 Blocked、何時 Random？
            {languageMode === 'bilingual' && (
              <span className="ml-2 text-xs font-medium text-[#4e5b6e]">
                Blocked/Random · Constant/Variable · Whole/Part
              </span>
            )}
          </h2>
        </div>

        {(isCommunityOptimal || isAcuteOptimal) && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0d9488]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0f766e]">
            <CheckCircle2 className="h-3 w-3" />
            <span>
              {isCommunityOptimal ? 'COMMUNITY TRANSFER MATCH!' : 'ACUTE COGNITIVE MATCH!'}
            </span>
          </span>
        )}
      </div>

      {/* Patient Context Selector */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onChangePreset('acute_cognitive')}
          className={`rounded-xl border p-2.5 text-left text-xs transition ${
            preset === 'acute_cognitive'
              ? 'border-[#d97706] bg-[#d97706]/10 ring-1 ring-[#d97706]'
              : 'border-[#dcd4c3] bg-[#fdfbf7] hover:bg-[#f7f4ec]'
          }`}
        >
          <div className="font-mono text-[10px] font-bold text-[#b45309]">
            個案情境 A｜急性中風（認知期・高疲勞）
          </div>
          <div className="mt-0.5 font-bold text-[#1a2332]">
            起坐動量常失敗，易喘且尚在抓基本動作概念
          </div>
        </button>

        <button
          type="button"
          onClick={() => onChangePreset('subacute_community')}
          className={`rounded-xl border p-2.5 text-left text-xs transition ${
            preset === 'subacute_community'
              ? 'border-[#0d9488] bg-[#0d9488]/10 ring-1 ring-[#0d9488]'
              : 'border-[#dcd4c3] bg-[#fdfbf7] hover:bg-[#f7f4ec]'
          }`}
        >
          <div className="font-mono text-[10px] font-bold text-[#0f766e]">
            個案情境 B｜亞急性中風（連結期・目標社區）
          </div>
          <div className="mt-0.5 font-bold text-[#1a2332]">
            平地已可站走，但換環境、轉彎或跨障仍容易失誤
          </div>
        </button>
      </div>

      {/* 4 Dimensions */}
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {/* 1. Schedule */}
        <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 text-xs space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#334155]">
            <span>① 排程：脈絡干擾 (Contextual Interference)</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeSchedule('blocked')}
              className={`rounded-lg border px-2 py-1.5 font-bold transition ${
                schedule === 'blocked'
                  ? 'border-[#1a2332] bg-[#1a2332] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
              }`}
            >
              Blocked 區段（先穩定 A→B）
            </button>
            <button
              type="button"
              onClick={() => onChangeSchedule('random')}
              className={`rounded-lg border px-2 py-1.5 font-bold transition ${
                schedule === 'random'
                  ? 'border-[#0d9488] bg-[#0d9488] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
              }`}
            >
              Random 隨機（交替提取）
            </button>
          </div>
        </div>

        {/* 2. Variability */}
        <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 text-xs space-y-1.5">
          <div className="font-mono text-[10px] font-bold text-[#334155]">
            ② 條件：Schema 變異度 (Closed vs. Open)
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeVariability('constant')}
              className={`rounded-lg border px-2 py-1.5 font-bold transition ${
                variability === 'constant'
                  ? 'border-[#1a2332] bg-[#1a2332] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
              }`}
            >
              Constant 固定單一椅高/平面
            </button>
            <button
              type="button"
              onClick={() => onChangeVariability('variable')}
              className={`rounded-lg border px-2 py-1.5 font-bold transition ${
                variability === 'variable'
                  ? 'border-[#0d9488] bg-[#0d9488] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
              }`}
            >
              Variable 變異椅高/路面
            </button>
          </div>
        </div>

        {/* 3. Spacing */}
        <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 text-xs space-y-1.5">
          <div className="font-mono text-[10px] font-bold text-[#334155]">
            ③ 休息比：Massed vs. Distributed（疲勞管理）
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeSpacing('massed')}
              className={`rounded-lg border px-2 py-1.5 font-bold transition ${
                spacing === 'massed'
                  ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
              }`}
            >
              Massed 密集（適合耐力訓練）
            </button>
            <button
              type="button"
              onClick={() => onChangeSpacing('distributed')}
              className={`rounded-lg border px-2 py-1.5 font-bold transition ${
                spacing === 'distributed'
                  ? 'border-[#d97706] bg-[#d97706] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
              }`}
            >
              Distributed 分散（防疲勞歪斜）
            </button>
          </div>
        </div>

        {/* 4. Whole vs Part */}
        <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 text-xs space-y-1.5">
          <div className="font-mono text-[10px] font-bold text-[#334155]">
            ④ 任務拆解：Whole vs. Part（高耦合動量原則）
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeTaskBreak('whole_simple')}
              className={`rounded-lg border px-2 py-1.5 font-bold transition ${
                taskBreak === 'whole_simple'
                  ? 'border-[#0d9488] bg-[#0d9488] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
              }`}
            >
              簡化整體（高椅退階/連續）
            </button>
            <button
              type="button"
              onClick={() => onChangeTaskBreak('part_chain')}
              className={`rounded-lg border px-2 py-1.5 font-bold transition ${
                taskBreak === 'part_chain'
                  ? 'border-[#dc2626] bg-[#dc2626] text-white'
                  : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#334155]'
              }`}
            >
              拆成仰臥單膝/停頓前傾
            </button>
          </div>
        </div>
      </div>

      {/* Telemetry Bars + Live SOAP Plan */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs space-y-2 md:col-span-5">
          <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#1a2332]">
            <Sliders className="h-3.5 w-3.5 text-[#0d9488]" />
            <span>治療效應即時指標</span>
          </div>
          <div>
            <div className="mb-1 flex justify-between text-[11px] font-semibold">
              <span>當下安全與掌握度</span>
              <span className="font-mono text-[#d97706]">{Math.min(100, safetyScore)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#e6dfce]">
              <div
                className="h-full bg-[#d97706] transition-all"
                style={{ width: `${Math.min(100, safetyScore)}%` }}
              />
            </div>
          </div>
          <div>
            <div className="mb-1 flex justify-between text-[11px] font-semibold">
              <span>24h 保留與跨情境遷移</span>
              <span className="font-mono text-[#0f766e]">{Math.min(100, transferScore)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#e6dfce]">
              <div
                className="h-full bg-[#0d9488] transition-all"
                style={{ width: `${Math.min(100, transferScore)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-3 text-xs leading-relaxed text-[#134e4a] md:col-span-7">
          <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
            <ClipboardCheck className="h-3.5 w-3.5" />
            <span>自動生成的 SOAP P 欄練習結構預覽</span>
          </div>
          <p>{generatedPlan}</p>
        </div>
      </div>
    </div>
  );
};
