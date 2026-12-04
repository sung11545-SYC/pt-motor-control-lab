import React from 'react';
import { Crosshair, Eye, EyeOff, FileText } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type CerebellarZoneId = 'normal' | 'hemisphere' | 'vermis' | 'flocculonodular';

interface CerebellumComparatorCanvasProps {
  zone: CerebellarZoneId;
  eyesClosed: boolean;
  onSelectZone: (z: CerebellarZoneId) => void;
  onToggleEyesClosed: () => void;
  languageMode: LanguageMode;
}

const ZONE_DATA: Record<
  CerebellarZoneId,
  {
    nameZh: string;
    nameEn: string;
    badge: string;
    nonEqFindings: string;
    rombergCompare: string;
    chartingTip: string;
  }
> = {
  normal: {
    nameZh: '① 正常小腦誤差比較器',
    nameEn: '① Intact Cerebellar Feedforward Comparator',
    badge: 'SMOOTH SCALING',
    nonEqFindings: 'FTN / HTS 平順準確無過衝；RAM 快速輪替規律；Rebound 煞車即時。',
    rombergCompare: '睜眼與閉眼皆能穩定站立與準確觸鼻（僅靠本體覺即可修正）。',
    chartingTip: 'O：FTN / HTS / RAM 均正常無辨距不良或意向性震顫。',
  },
  hemisphere: {
    nameZh: '② 小腦半球病灶（同側肢體協調失調）',
    nameEn: '② Cerebellar Hemisphere Lesion (Ipsilateral Ataxia)',
    badge: 'IPSILATERAL LIMB',
    nonEqFindings:
      '同側 FTN / HTS 出現「過衝/不及（Dysmetria）」與「接近目標時加劇的意向性震顫（Intention tremor）」；RAM 出現輪替不能（Dysdiadochokinesia）；Rebound Test 陽性（無法及時煞車）！',
    rombergCompare:
      '⚠️ 睜眼閉眼一樣過衝晃動！不同於周邊感覺性失調（Sensory Ataxia 只在閉眼 Romberg+ 才劇烈惡化）。',
    chartingTip:
      'O：右 FTN 過衝（Hypermetria）伴末端意向性震顫、右 RAM 輪替不能（睜閉眼皆顯）；Plan：近端關節穩定訓練＋視覺定點分段動作（避免「協調差」一語帶過）。',
  },
  vermis: {
    nameZh: '③ 小腦蚓部 / 前葉病灶（軀幹與步態失調）',
    nameEn: '③ Cerebellar Vermis (Truncal & Gait Ataxia)',
    badge: 'TRUNK & GAIT',
    nonEqFindings:
      '躺在床上測四肢 FTN 可能還過得去，但一坐起或站立就出現大幅度軀幹前後/左右晃動（Titubation）與寬底醉漢步態！',
    rombergCompare: '⚠️ 睜眼站立就明顯寬步基搖晃，閉眼沒有像脊髓背柱病變那樣出現「突然大幅崩盤」。',
    chartingTip:
      'O：坐姿動態平衡 Poor–Fair 伴軀幹晃動、站立採寬底步態不穩；神經機轉背景：小腦蚓部損傷；A：坐站轉換與步行不穩 due to 軸向軀幹姿勢穩定與平衡協調調控受損。',
  },
  flocculonodular: {
    nameZh: '④ 絨球小結葉（前庭小腦 · 眼震與平衡）',
    nameEn: '④ Flocculonodular Lobe (Vestibulocerebellar)',
    badge: 'VOR & NYSTAGMUS',
    nonEqFindings:
      '明顯眼球震顫（Nystagmus）、頭暈與直立姿勢控制困難；前庭動眼反射（VOR）增益調校失準，轉頭走路立刻偏移！',
    rombergCompare: '閉眼或站軟墊失去視覺/體感覺替代時，前庭平衡更受考驗（睜眼即帶眼震不穩）。',
    chartingTip:
      'O：伴隨水平眼震且轉頭步態偏斜；神經機轉背景：前庭小腦迴路損傷；A：轉頭步行偏移 due to 前庭動態姿勢穩定與 VOR 凝視控制受損；動態姿勢不穩 due to 視覺前庭協調誤差與 VOR 增益失衡，Plan 須納入凝視穩定與漸進姿勢訓練。',
  },
};

export const CerebellumComparatorCanvas: React.FC<CerebellumComparatorCanvasProps> = ({
  zone,
  eyesClosed,
  onSelectZone,
  onToggleEyesClosed,
  languageMode,
}) => {
  const data = ZONE_DATA[zone];

  // Build trajectory SVG curve from start (45,135) to target (255,68)
  const trajectoryPath =
    zone === 'normal'
      ? 'M45,135 Q150,70 255,68'
      : zone === 'hemisphere'
        ? eyesClosed
          ? 'M45,135 C115,100 185,32 276,48 C286,52 242,84 268,74 C272,62 248,72 257,68'
          : 'M45,135 C118,104 188,36 274,50 C282,55 244,80 265,72 C268,64 249,71 256,68'
        : zone === 'vermis'
          ? 'M45,135 Q125,85 170,108 Q210,122 255,68'
          : 'M45,135 C105,65 190,115 262,56';

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            CEREBELLAR ERROR COMPARATOR · FTN / HTS / RAM / REBOUND
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en' ? data.nameEn : data.nameZh}
          </h3>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
            zone === 'normal' ? 'bg-[#0d9488] text-white' : 'bg-[#d97706] text-white'
          }`}
        >
          {data.badge}
        </span>
      </div>

      {/* Zone Selector + Eyes Open/Closed Toggle */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:col-span-9">
          {(['normal', 'hemisphere', 'vermis', 'flocculonodular'] as CerebellarZoneId[]).map(
            (zid) => {
              const active = zone === zid;
              return (
                <button
                  key={zid}
                  type="button"
                  onClick={() => onSelectZone(zid)}
                  className={`rounded-xl border px-2 py-2 text-left text-[11px] transition ${
                    active
                      ? 'border-[#1a2332] bg-[#1a2332] text-white shadow-sm'
                      : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                  }`}
                >
                  <div className="font-bold">
                    {zid === 'normal'
                      ? '正常比較器'
                      : zid === 'hemisphere'
                        ? '小腦半球'
                        : zid === 'vermis'
                          ? '蚓部 (軀幹)'
                          : '絨球小結葉'}
                  </div>
                  <div
                    className={`truncate font-mono text-[9px] ${
                      active ? 'text-amber-300' : 'text-[#7b8696]'
                    }`}
                  >
                    {ZONE_DATA[zid].badge}
                  </div>
                </button>
              );
            }
          )}
        </div>

        <button
          type="button"
          onClick={onToggleEyesClosed}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition sm:col-span-3 ${
            eyesClosed
              ? 'border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm'
              : 'border-[#dcd4c3] bg-[#f7f4ec] text-[#1a2332] hover:bg-[#efeae0]'
          }`}
        >
          {eyesClosed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>{eyesClosed ? '目前：閉眼測試' : '目前：睜眼測試'}</span>
        </button>
      </div>

      {/* Trajectory SVG + Bedside Non-Equilibrium Readout */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 md:col-span-5">
          <svg viewBox="0 0 310 185" className="w-full max-w-[300px]" aria-label="FTN Target Reach Trajectory">
            <rect x="6" y="6" width="298" height="173" rx="10" fill="#f7f4ec" stroke="#e6dfce" />

            <text x="155" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1a2332">
              FTN 指鼻目標軌跡模擬（{eyesClosed ? '閉眼 Eyes Closed' : '睜眼 Eyes Open'}）
            </text>

            {/* Ideal dashed arc */}
            <path
              d="M45,135 Q150,70 255,68"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Actual path */}
            <path
              d={trajectoryPath}
              fill="none"
              stroke={zone === 'normal' ? '#0d9488' : '#dc2626'}
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Start point */}
            <circle cx="45" cy="135" r="6" fill="#1a2332" />
            <text x="45" y="154" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#1a2332">
              起點
            </text>

            {/* Target */}
            <circle cx="255" cy="68" r="10" fill="none" stroke="#0d9488" strokeWidth="2" />
            <circle cx="255" cy="68" r="4" fill="#0d9488" />
            <text x="255" y="92" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0f766e">
              目標 TARGET
            </text>

            {zone === 'hemisphere' && (
              <text x="225" y="42" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#dc2626">
                過衝 + 末端意向震顫!
              </text>
            )}

            <text x="155" y="169" textAnchor="middle" fontSize="7.8" fill="#4e5b6e">
              小腦失調核心鑑別：睜閉眼軌跡誤差皆明顯存在
            </text>
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-2 md:col-span-7">
          <div className="rounded-xl border border-[#d97706]/45 bg-[#d97706]/8 p-3 text-xs leading-relaxed">
            <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold text-[#b45309]">
              <Crosshair className="h-3.5 w-3.5" />
              <span>非平衡協調測試表現（FTN · HTS · RAM · Rebound）</span>
            </div>
            <p className="font-semibold text-[#78350f]">{data.nonEqFindings}</p>
          </div>

          <div className="rounded-xl border border-[#4f46e5]/35 bg-[#eef2ff] p-2.5 text-xs leading-relaxed text-[#312e81]">
            <div className="font-mono text-[10px] font-bold text-[#3730a3]">
              ROMBERG 睜閉眼鑑別（Cerebellar vs. Sensory Ataxia）
            </div>
            <p className="mt-0.5 font-semibold">{data.rombergCompare}</p>
          </div>

          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-2.5 text-xs leading-relaxed text-[#1a2332]">
            <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-[#0f766e]">
              <FileText className="h-3.5 w-3.5" />
              <span>拒絕寫「協調差」→ 正確病歷記述</span>
            </div>
            <p className="font-semibold">{data.chartingTip}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
