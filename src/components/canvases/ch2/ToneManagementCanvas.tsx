import React from 'react';
import { ShieldAlert, Scale, Layers, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { LanguageMode } from '../../../types/lab';

export type ToneManageMode = 'pos_neg' | 'red_flags' | 'ladder';
export type RedFlagTrigger = 'catheter' | 'ulcer' | 'pain';

interface ToneManagementCanvasProps {
  mode: ToneManageMode;
  functionalToneOn: boolean;
  onToggleFunctionalTone: () => void;
  selectedRedFlag: RedFlagTrigger;
  onSelectRedFlag: (r: RedFlagTrigger) => void;
  onChangeMode: (m: ToneManageMode) => void;
  languageMode: LanguageMode;
}

const RED_FLAG_DATA: Record<
  RedFlagTrigger,
  {
    title: string;
    mechanism: string;
    clinicalSign: string;
    firstAction: string;
  }
> = {
  catheter: {
    title: '導尿管阻塞 / 尿滯留 / UTI 泌尿道感染',
    mechanism: '膀胱脹痛產生大量骨盆內臟傷害性感覺傳入（Noxious afferents），直接轟炸失去下行抑制的脊髓中間神經元，引爆雙下肢持續陣攣與屈肌痙攣！',
    clinicalSign: '平時 MAS 1+–2，今天一進治療室突變 MAS 3–4、陣攣停不下來，且伴隨冒冷汗或血壓飆升（AD 自主神經反射異常徵兆）。',
    firstAction: '🚨 立即停止強拉與劇烈運動、維持坐起頭高位！鬆開緊身衣物／腹帶與綁帶並每 2–5 分鐘監測血壓，確認導尿管是否折堵後馬上通報護理師／醫師處理（嚴禁平躺或硬拉）！',
  },
  ulcer: {
    title: '薦骨 / 坐骨壓傷或足跟皮膚破損',
    mechanism: '皮膚深層疼痛刺激持續輸入相同脊髓節段，誘發保護性屈肌回縮反射亢進（Flexor spasms）。',
    clinicalSign: 'SCI 個案坐輪椅或擺位時出現無預警下肢彈跳抽動，翻身檢查發現尾薦骨紅腫或水泡。',
    firstAction: '🚨 先減壓離床、檢視皮膚完整性並照會護理端傷口換藥，同時檢討輪椅坐墊減壓習慣（每 20 分鐘減壓）！',
  },
  pain: {
    title: '嵌甲 / DVT 深層靜脈栓塞 / 異位性骨化 (HO) 疼痛',
    mechanism: '任何下肢局部發炎或深層血管/骨關節疼痛，都會降低脊髓牽張反射閾值，使原本可控制的張力瞬間失控。',
    clinicalSign: '單側小腿異常腫脹發熱合併張力暴衝（警惕 DVT），或大關節紅腫活動度驟降（警惕 HO）。',
    firstAction: '🚨 暫停被動暴力關節活動與小腿深層按摩，先量腿圍／觀察紅腫熱痛並即時照會醫師排除 DVT 或 HO！',
  },
};

export const ToneManagementCanvas: React.FC<ToneManagementCanvasProps> = ({
  mode,
  functionalToneOn,
  onToggleFunctionalTone,
  selectedRedFlag,
  onSelectRedFlag,
  onChangeMode,
  languageMode,
}) => {
  const rf = RED_FLAG_DATA[selectedRedFlag];

  return (
    <div className="blueprint-card flex flex-col gap-3 rounded-2xl p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-2.5">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#7b8696]">
            POSITIVE vs. NEGATIVE UMN SIGNS · RED FLAGS · TONE LADDER
          </span>
          <h3 className="mt-0.5 text-sm font-extrabold text-[#1a2332]">
            {mode === 'pos_neg'
              ? languageMode === 'en'
                ? 'Positive vs. Negative Signs & Functional Tone Trade-Off'
                : 'UMN 陽性/陰性徵候權衡 × 功能性張力判斷'
              : mode === 'red_flags'
                ? languageMode === 'en'
                  ? 'Sudden Spasticity Spike: Noxious Red-Flag Protocol'
                  : '張力突然暴衝警報：紅旗傷害性刺激排查'
                : '跨專業張力管理階梯（從擺位誘因到跨團隊藥物）'}
          </h3>
        </div>

        <div className="flex rounded-lg border border-[#dcd4c3] bg-[#f7f4ec] p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => onChangeMode('pos_neg')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-bold transition ${
              mode === 'pos_neg' ? 'bg-[#1a2332] text-white' : 'text-[#4e5b6e] hover:bg-[#efeae0]'
            }`}
          >
            <Scale className="h-3 w-3" /> 陽/陰性與承重
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('red_flags')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-bold transition ${
              mode === 'red_flags' ? 'bg-[#dc2626] text-white' : 'text-[#4e5b6e] hover:bg-[#efeae0]'
            }`}
          >
            <ShieldAlert className="h-3 w-3" /> 張力暴衝紅旗
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('ladder')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-bold transition ${
              mode === 'ladder' ? 'bg-[#0d9488] text-white' : 'text-[#4e5b6e] hover:bg-[#efeae0]'
            }`}
          >
            <Layers className="h-3 w-3" /> 處置階梯
          </button>
        </div>
      </div>

      {mode === 'pos_neg' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            <div className="rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/8 p-3 text-xs">
              <div className="font-mono text-[10px] font-bold text-[#b91c1c]">
                POSITIVE SIGNS（陽性徵候：多出來的異常反應）
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#7f1d1d]">
                <li>速度相依高張力（MAS↑）、DTR 3+/4+ 亢進與陣攣（Clonus）</li>
                <li>異常屈肌／伸肌協同（Brunnstrom II–III）與 Babinski sign (+)</li>
                <li>
                  <strong>關鍵盲點</strong>：很多人只盯著陽性徵候消滅它，卻忽略真正常限制功能的往往是右側的陰性徵候！
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-3 text-xs">
              <div className="font-mono text-[10px] font-bold text-[#3730a3]">
                NEGATIVE SIGNS（陰性徵候：失去的正常控制）
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#312e81]">
                <li>肌肉無力（Paresis）、動作啟動慢與耐力不足</li>
                <li>選擇性關節控制喪失（無法單獨背屈踝或伸直膝）</li>
                <li>
                  <strong>臨床意義</strong>：即使把 MAS 降到 0，無力與選擇性喪失仍在，因此必須同步進行「任務導向主動訓練」！
                </li>
              </ul>
            </div>
          </div>

          {/* Functional Tone Interactive Toggle */}
          <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#0f766e]">
                  情境模擬：右股四頭肌 MMT 2+/5 合併中度伸肌張力（MAS 1+）的中風站立期
                </div>
                <div className="mt-0.5 font-bold text-[#1a2332]">
                  {functionalToneOn
                    ? '✅ 保留適度功能性張力（Functional Tone）：助於站立支撐膝關節避免軟腳跌倒'
                    : '⚠️ 過度消滅張力（未重建主動肌力前）：失去伸肌反射支撐 → 承重時膝關節瞬間軟腳塌陷！'}
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleFunctionalTone}
                className={`rounded-lg px-3 py-1.5 font-bold text-white transition ${
                  functionalToneOn
                    ? 'bg-[#d97706] hover:bg-[#b45309]'
                    : 'bg-[#0d9488] hover:bg-[#0f766e]'
                }`}
              >
                {functionalToneOn ? '模擬過度壓抑張力後果' : '恢復功能性張力支撐'}
              </button>
            </div>
            <p className="mt-2 rounded-lg bg-[#f7f4ec] p-2 text-[11px] text-[#4e5b6e]">
              {functionalToneOn ? (
                <span className="inline-flex items-start gap-1">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0d9488]" />
                  <span>
                    在實務上，PT 會先利用可控的伸直張力安全進行站立承重練習，同時漸進誘發股四頭肌主動控制，而非盲目追求把所有部位張力洗成 0 分！
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-start gap-1 text-[#7f1d1d]">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#dc2626]" />
                  <span>
                    若主動肌力僅 2+/5（陰性徵候嚴重）卻強行將伸肌張力完全壓制，病人站起轉位時反而會立刻膝軟屈曲（Buckling），轉位協助量不減反增！
                  </span>
                </span>
              )}
            </p>
          </div>
        </div>
      )}

      {mode === 'red_flags' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(['catheter', 'ulcer', 'pain'] as RedFlagTrigger[]).map((rid) => {
              const active = selectedRedFlag === rid;
              return (
                <button
                  key={rid}
                  type="button"
                  onClick={() => onSelectRedFlag(rid)}
                  className={`rounded-xl border p-2.5 text-left text-xs transition ${
                    active
                      ? 'border-[#dc2626] bg-[#dc2626] text-white shadow-sm'
                      : 'border-[#dcd4c3] bg-[#fdfbf7] text-[#1a2332] hover:bg-[#efeae0]'
                  }`}
                >
                  <div className="font-mono text-[9px] font-bold opacity-80">RED FLAG</div>
                  <div className="mt-0.5 font-bold">{RED_FLAG_DATA[rid].title}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 text-xs">
            <div className="rounded-xl border border-[#dcd4c3] bg-[#fdfbf7] p-3">
              <div className="font-mono text-[10px] font-bold text-[#b91c1c]">
                脊髓迴路機制（為何張力突暴衝？）
              </div>
              <p className="mt-1 leading-relaxed text-[#334155]">{rf.mechanism}</p>
              <div className="mt-2 font-mono text-[10px] font-bold text-[#1a2332]">
                床邊常見表現：
              </div>
              <p className="mt-0.5 text-[11px] text-[#4e5b6e]">{rf.clinicalSign}</p>
            </div>

            <div className="rounded-xl border-2 border-[#dc2626]/50 bg-[#dc2626]/8 p-3 text-[#7f1d1d]">
              <div className="font-mono text-[10px] font-bold text-[#dc2626]">
                PT 臨床第一順位應變與病歷紀錄重點
              </div>
              <p className="mt-1.5 font-bold leading-relaxed">{rf.firstAction}</p>
            </div>
          </div>
        </div>
      )}

      {mode === 'ladder' && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-[#0d9488]/40 bg-[#0d9488]/8 p-3 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#0f766e]">
              STEP 1 · 排除誘發與抗張力擺位
            </div>
            <p className="mt-1 leading-relaxed text-[#134e4a]">
              先排查疼痛/導尿管/壓傷等傷害性刺激；床與輪椅擺位避免持續觸發牽張或張力反射（如足板穩定支撐、減輕足尖懸空垂吊）。
            </p>
          </div>
          <div className="rounded-xl border border-[#4f46e5]/40 bg-[#eef2ff] p-3 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#3730a3]">
              STEP 2 · 慢速持續擺位、副木與系列石膏
            </div>
            <p className="mt-1 leading-relaxed text-[#312e81]">
              針對混合型緊繃（PROM 受限）採慢速長時間擺位／副木或系列石膏（避免快拉激發 Ia）；依 Harvey (2017) Cochrane 實證，單靠短時被動拉筋改善有限，須整合 Step 3 主動承重或 Step 4 共管！
            </p>
          </div>
          <div className="rounded-xl border border-[#d97706]/40 bg-[#d97706]/8 p-3 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#b45309]">
              STEP 3 · 承重訓練與任務導向拮抗肌活化
            </div>
            <p className="mt-1 leading-relaxed text-[#78350f]">
              透過可控患側承重與主動任務收縮拮抗肌（重塑交互抑制與對抗陰性徵候無力），把改善的角度轉化為站走功能！
            </p>
          </div>
          <div className="rounded-xl border border-[#1a2332]/30 bg-[#f4efe4] p-3 text-xs">
            <div className="font-mono text-[10px] font-bold text-[#1a2332]">
              STEP 4 · 跨專業共管（藥物 / 肉毒桿菌 BoNT-A）
            </div>
            <p className="mt-1 leading-relaxed text-[#334155]">
              當局部性重度張力（MAS ≥3）已嚴重影響衛生照護或穿戴 AFO 時，於病歷客觀記錄 MAS 與 PROM 缺口並與醫師討論藥物或肉毒桿菌注射後黃金復健窗口。
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
