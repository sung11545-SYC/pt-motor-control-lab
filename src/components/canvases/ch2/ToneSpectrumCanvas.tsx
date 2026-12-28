import React from 'react';
import { Gauge, AlertCircle, FileText } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type TonePresetId =
  | 'normal'
  | 'spasticity'
  | 'clonus'
  | 'leadpipe'
  | 'cogwheel'
  | 'flaccidity';

interface ToneSpectrumCanvasProps {
  toneType: TonePresetId;
  velocity: number;
  onChangeToneType: (t: TonePresetId) => void;
  onChangeVelocity: (v: number) => void;
  languageMode: LanguageMode;
}

const TONE_PROFILES: Record<
  TonePresetId,
  {
    nameZh: string;
    nameEn: string;
    badge: string;
    velocityDep: boolean;
    directionZh: string;
    feelZh: string;
    chartingZh: string;
    avoidWarning?: string;
  }
> = {
  normal: {
    nameZh: '正常張力',
    nameEn: 'Normal Tone',
    badge: 'MAS 0 · DTR 2+',
    velocityDep: false,
    directionZh: '全關節角度平順輕微順從感',
    feelZh: '無論慢拉或快拉皆無突然卡頓，協助對抗重力且可隨時流暢啟動動作。',
    chartingZh: 'O：MAS 0，DTR 2+，全關節 PROM 完整且無異常阻抗。',
  },
  spasticity: {
    nameZh: '痙攣 (Spasticity)',
    nameEn: 'Spasticity (UMN)',
    badge: '速度相依 · Catch & Release',
    velocityDep: true,
    directionZh: '單向優勢（如上肢屈肌 / 下肢伸肌與蹠屈肌）',
    feelZh: '慢拉不明顯；一加速牽拉便在特定角度出現「突然卡住（Catch）」，持續施壓可能鬆開（Clasp-knife 摺疊刀）。',
    chartingZh: 'O：右腓腸肌 MAS 2、DTR 3+；A：神經性速度相依高張力限制踝背屈控制。',
  },
  clonus: {
    nameZh: '陣攣 (Clonus)',
    nameEn: 'Sustained Clonus (DTR 4+)',
    badge: 'DTR 4+ · 節律震顫回彈',
    velocityDep: true,
    directionZh: '快速背屈持續牽張時反覆觸發（常見於腳踝）',
    feelZh: '快拉足踝進入背屈並維持壓力時，誘發節律性、反覆性的 Ia 牽張—回彈抽動（≥3 下為陽性；持續不停記為 DTR 4+）。',
    chartingZh: 'O：右踝持續性陣攣（Sustained clonus, DTR 4+）、MAS 3；須注意承重觸發踩不穩。',
  },
  leadpipe: {
    nameZh: '鉛管狀僵直 (Lead-pipe)',
    nameEn: 'Lead-pipe Rigidity',
    badge: '非速度相依 · 雙向恆定',
    velocityDep: false,
    directionZh: '雙向相等阻力（屈曲與伸直兩個方向皆像彎折鉛管）',
    feelZh: '慢拉與快拉的阻力「完全一樣大」！從起始到終點呈現均勻黏稠的固定阻力，DTR 維持正常 2+。',
    chartingZh: 'O：頸部及雙肘被動活動呈 Lead-pipe Rigidity、DTR 2+。',
    avoidWarning: '嚴禁將 Lead-pipe Rigidity 填成「MAS 2 Spasticity」，兩者病理位置（基底核 vs. UMN）與處方完全不同！',
  },
  cogwheel: {
    nameZh: '齒輪狀僵直 (Cogwheel)',
    nameEn: 'Cogwheel Rigidity',
    badge: '非速度相依 · 疊加震顫頓挫',
    velocityDep: false,
    directionZh: '雙向皆有阻力，如轉動生鏽齒輪「一格一格」頓挫',
    feelZh: '本質上是恆定阻力（Lead-pipe）疊加上基底核靜止性震顫，慢拉或快拉都一樣一格一格跳動；對側握拳（Froment）會更明顯。',
    chartingZh: 'O：雙上肢呈 Cogwheel Rigidity（於對側活化時更明顯）、DTR 2+。',
    avoidWarning: '切勿將齒輪一格一格的手感誤判成陣攣（Clonus）或寫成 MAS！齒輪感是非速度相依且雙向存在。',
  },
  flaccidity: {
    nameZh: '低張 / 弛緩 (Flaccidity)',
    nameEn: 'Flaccidity / Hypotonia (LMN)',
    badge: 'Flaccid / Hypotonia · DTR 0–1+ (MAS N/A)',
    velocityDep: false,
    directionZh: '全關節毫無阻力，肢體沉重垂墜',
    feelZh: '常見於脊髓休克期、急性中風極早期或下運動神經元（周邊神經／馬尾）損傷，須高度留意肩半脫位與關節保護！',
    chartingZh: 'O：右上肢弛緩（Flaccid, DTR 0，MAS 不適用—MAS 0 僅表無高張，不可代稱低張）伴肩峰下凹陷；Problem 必須列入肩半脫位預防！',
  },
};

export const ToneSpectrumCanvas: React.FC<ToneSpectrumCanvasProps> = ({
  toneType,
  velocity,
  onChangeToneType,
  onChangeVelocity,
  languageMode,
}) => {
  const prof = TONE_PROFILES[toneType];
  const speedRatio = velocity / 100; // 0.1 .. 1.0

  // Build SVG resistance path across X = 35..325 (0% to 100% ROM)
  const buildCurvePath = () => {
    const pts: string[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0..1 ROM
      const x = 36 + t * 288;
      let res = 0.08;

      if (toneType === 'normal') {
        res = 0.1 + t * 0.06;
      } else if (toneType === 'flaccidity') {
        res = 0.02 + t * 0.02;
      } else if (toneType === 'leadpipe') {
        res = 0.62; // uniform regardless of velocity
      } else if (toneType === 'cogwheel') {
        res = 0.58 + Math.sin(t * Math.PI * 16) * 0.11; // steady + ratchet regardless of velocity
      } else if (toneType === 'spasticity') {
        if (speedRatio < 0.35) {
          res = 0.16 + t * 0.15;
        } else {
          // Catch around t=0.45, then clasp-knife drop after 0.72
          const catchCenter = 0.52 - speedRatio * 0.14;
          const peak = 0.35 + speedRatio * 0.55;
          if (t < catchCenter) {
            res = 0.12 + (t / catchCenter) * 0.14;
          } else if (t < 0.74) {
            res = peak;
          } else {
            res = peak - ((t - 0.74) / 0.26) * 0.32;
          }
        }
      } else if (toneType === 'clonus') {
        if (speedRatio < 0.4) {
          res = 0.18 + t * 0.18;
        } else {
          const osc = t > 0.38 ? Math.abs(Math.sin((t - 0.38) * Math.PI * 12)) * (0.38 * speedRatio) : 0;
          res = (t > 0.38 ? 0.36 * speedRatio : 0.15) + osc;
        }
      }

      const clamped = Math.min(0.95, Math.max(0.02, res));
      const y = 148 - clamped * 116;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            PASSIVE STRETCH VELOCITY LAB · MAS vs. DTR vs. RIGIDITY
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {languageMode === 'en' ? prof.nameEn : prof.nameZh}
          </h3>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
            toneType === 'leadpipe' || toneType === 'cogwheel'
              ? 'bg-[#4f46e5] text-white'
              : toneType === 'spasticity' || toneType === 'clonus'
                ? 'bg-[#dc2626] text-white'
                : 'bg-[#0d9488] text-white'
          }`}
        >
          {prof.badge}
        </span>
      </div>

      {/* 6 Tone Preset Buttons */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {(Object.keys(TONE_PROFILES) as TonePresetId[]).map((tid) => {
          const item = TONE_PROFILES[tid];
          const active = toneType === tid;
          return (
            <button
              key={tid}
              type="button"
              onClick={() => onChangeToneType(tid)}
              className={`rounded-xl border px-2.5 py-2 text-left text-[11px] transition ${
                active
                  ? 'border-[#1a2332] bg-[#1a2332] text-white shadow-sm'
                  : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
              }`}
            >
              <div className="font-bold">
                {languageMode === 'en' ? item.nameEn : item.nameZh}
              </div>
              <div
                className={`truncate font-mono text-[9px] ${
                  active ? 'text-teal-300' : 'text-[#7b8696]'
                }`}
              >
                {item.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Velocity Slider + Resistance Curve SVG */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="space-y-2 rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 md:col-span-6">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#1a2332]">
              <Gauge className="h-3.5 w-3.5 text-[#0d9488]" />
              被動牽拉速度滑桿：{velocity}%
            </span>
            <span className="font-mono text-[10px] font-bold text-[#d97706]">
              {velocity < 35 ? '慢速 (測試靜態長度)' : velocity < 70 ? '中速' : '快速 (誘發牽張反射)'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="降低牽拉速度"
              onClick={() => onChangeVelocity(Math.max(10, velocity - 5))}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
            >
              −
            </button>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={velocity}
              onChange={(e) => onChangeVelocity(Number(e.target.value))}
              className="w-full accent-[#0d9488]"
            />
            <button
              type="button"
              aria-label="提高牽拉速度"
              onClick={() => onChangeVelocity(Math.min(100, velocity + 5))}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] text-base font-bold text-[#1a2332] active:scale-95 hover:bg-[#efeae0]"
            >
              +
            </button>
          </div>

          <svg viewBox="0 0 350 175" className="w-full" aria-label="Tone Resistance Curve">
            <rect x="4" y="4" width="342" height="167" rx="10" fill="#f7f4ec" stroke="#e6dfce" />
            {/* Grid */}
            <line x1="36" y1="26" x2="36" y2="148" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="36" y1="148" x2="328" y2="148" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="36" y1="90" x2="328" y2="90" stroke="#cbd5e1" strokeDasharray="3 3" />

            <text x="16" y="88" transform="rotate(-90 16,88)" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#4e5b6e">
              阻抗 Resistance
            </text>
            <text x="182" y="164" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#4e5b6e">
              關節被動活動角度（0% → 100% ROM）
            </text>

            {/* Resistance Curve */}
            <path
              d={buildCurvePath()}
              fill="none"
              stroke={
                toneType === 'leadpipe' || toneType === 'cogwheel'
                  ? '#4f46e5'
                  : toneType === 'spasticity' || toneType === 'clonus'
                    ? '#dc2626'
                    : '#0d9488'
              }
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            <text x="324" y="22" textAnchor="end" fontSize="8.5" fontWeight="bold" fill="#1a2332">
              {prof.velocityDep
                ? '★ 速度越快，卡頓/陣攣越早越強！'
                : toneType === 'leadpipe' || toneType === 'cogwheel'
                  ? '● 速度調快調慢，曲線完全一樣！'
                  : '平滑無速度突變'}
            </text>
          </svg>
        </div>

        {/* Bedside Feeling & Documentation Card */}
        <div className="flex flex-col justify-between gap-2 md:col-span-6">
          <div className="rounded-xl border border-[#dcd4c3] bg-[#f7f4ec] p-3 text-xs leading-relaxed">
            <div className="font-mono text-[10px] font-bold text-[#0f766e]">
              BEDSIDE FEEL &amp; DIRECTION（方向性與臨床手感）
            </div>
            <div className="mt-1 font-bold text-[#1a2332]">{prof.directionZh}</div>
            <p className="mt-1 text-[11px] text-[#334155]">{prof.feelZh}</p>
          </div>

          <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-3 text-xs leading-relaxed">
            <div className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold text-[#3730a3]">
              <FileText className="h-3.5 w-3.5" />
              <span>標準病歷紀錄寫法（MAS / DTR / Rigidity）</span>
            </div>
            <p className="font-semibold text-[#312e81]">{prof.chartingZh}</p>
          </div>

          {prof.avoidWarning && (
            <div className="flex items-start gap-2 rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/10 p-2.5 text-[11px] font-semibold text-[#7f1d1d]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" />
              <span>{prof.avoidWarning}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
