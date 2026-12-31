import type { AssessmentTool } from '../types/lab';

export const ASSESSMENT_TOOLS: Record<string, AssessmentTool> = {
  tis: {
    id: 'tis',
    code: 'TIS',
    name: {
      zh: '軀幹損傷量表',
      en: 'Trunk Impairment Scale (TIS)',
    },
    category: 'A. 軀幹與力學',
    tier: 'BOTH',
    subsystem: {
      zh: '坐姿靜態/動態軀幹控制與上下軀幹協調',
      en: 'Static/dynamic sitting trunk control & coordination',
    },
    cutoffs: {
      zh: '總分 0–23；動態平衡與協調分低反映選擇性側移與 APA 準備不足',
      en: '0–23 pts; low dynamic/coordination subscores reflect poor selective lateral shift & APA',
    },
    citation: 'Verheyden et al., 2004 (Clin Rehabil)',
    populationNote: {
      zh: '主要驗證於腦中風族群；具良好內部一致性，坐姿靜態項易達滿分，實務應重點追蹤「動態」與「協調」兩子項。',
      en: 'Validated primarily in stroke; track dynamic & coordination subscales due to static subscale ceiling.',
    },
    reasoningTip: {
      zh: '病歷寫法：不要只寫「核心無力」，用 TIS 動態項分數連結「骨盆與胸廓選擇性側移」目標。',
      en: 'Documentation: Replace "weak core" with TIS dynamic subscores linked to selective trunk shift goals.',
    },
    linkedLessons: [1, 3, 6],
  },
  sts: {
    id: 'sts',
    code: '5xSTS / 30s CST',
    name: {
      zh: '五次起坐 / 30 秒坐站測試',
      en: '5x Sit-to-Stand / 30s Chair Stand Test',
    },
    category: 'A. 軀幹與力學',
    tier: 'KPT',
    subsystem: {
      zh: '功能性下肢肌力與重心前移（CoM → BoS）轉換',
      en: 'Functional lower-limb power & CoM anterior transfer over BoS',
    },
    cutoffs: {
      zh: '5xSTS：Whitney (2005) 前庭/平衡失能 >13s（>60 歲 >14.2s）；Buatois (2008) 社區反覆跌倒 ≥15s｜30s CST：30 秒起坐總次數對照年齡/性別常模（適合無法完成 5 次者）',
      en: '5xSTS: >13s balance dysfunction (>14.2s age >60, Whitney 2005); ≥15s recurrent falls (Buatois 2008) | 30s CST: total stands in 30s vs. age/sex norms (avoids floor effect)',
    },
    citation: 'Rikli & Jones, 1999 (30s CST); Whitney et al., 2005; Buatois et al., 2008; Tiedemann et al., 2008',
    populationNote: {
      zh: '切點隨族群略異：社區高齡初篩 ≥12s（Tiedemann 2008／慢性中風判別 Mong 2010）、反覆跌倒 ≥15s（Buatois 2008）、平衡／前庭障礙 >13–14.2s（Whitney 2005）；無法連續起坐 5 次者改用 30s CST 計次並記錄手扶或單側承重代償。',
      en: 'Cutoffs vary by cohort (≥12s community screen, Tiedemann 2008 / stroke discrimination, Mong 2010; ≥15s recurrent falls, Buatois 2008; >13–14.2s vestibular, Whitney 2005); use 30s CST if unable to complete 5 reps.',
    },
    reasoningTip: {
      zh: '病歷寫法：區分是「伸膝肌力不足」還是「軀幹未前傾將 CoM 帶進足底 BoS」。',
      en: 'Documentation: Distinguish extensor weakness vs. failure to translate CoM forward over foot BoS.',
    },
    linkedLessons: [1, 6],
  },
  bbs: {
    id: 'bbs',
    code: 'BBS',
    name: {
      zh: '伯格氏平衡量表',
      en: 'Berg Balance Scale (BBS)',
    },
    category: 'B. 多系統平衡',
    tier: 'KPT',
    subsystem: {
      zh: '14 項靜態與預期性功能平衡',
      en: '14-item static & anticipatory functional balance',
    },
    cutoffs: {
      zh: '< 45/56 分跌倒風險高；⚠️ 具天花板效應且未測 RPA 與雙重任務',
      en: '< 45/56 fall risk; ⚠️ ceiling effect & omits reactive stepping (RPA) / dual-task',
    },
    citation: 'Berg et al., 1992 (Arch Phys Med Rehabil)',
    populationNote: {
      zh: '社區長者常用 <45 分（PD 常抓 <46–47 分）；中高功能個案容易出現天花板效應，且完全未含反應性跨步與步行干擾。',
      en: 'Common cutoff <45 (<46–47 in PD); prone to ceiling effects in ambulatory patients and lacks reactive stepping.',
    },
    reasoningTip: {
      zh: '病歷寫法：若 BBS ≥ 48 分但主訴出門易跌，務必於 A 欄說明需補測 Mini-BESTest / FGA。',
      en: 'Documentation: If BBS ≥ 48 yet patient falls outdoors, justify adding Mini-BESTest / FGA.',
    },
    linkedLessons: [2, 6],
  },
  minibest: {
    id: 'minibest',
    code: 'Mini-BESTest',
    name: {
      zh: '迷你平衡評估系統測試',
      en: 'Mini-BESTest (4 Subsystems)',
    },
    category: 'B. 多系統平衡',
    tier: 'BOTH',
    subsystem: {
      zh: '預期性 (APA) · 反應性 (RPA) · 感覺定向 · 動態步態',
      en: 'Anticipatory (APA) · Reactive (RPA) · Sensory Orientation · Dynamic Gait',
    },
    cutoffs: {
      zh: '滿分 28；< 19–20 分具高跌倒風險；四個子面向直接對照 Problem List',
      en: '0–28 pts; < 19–20 indicates high fall risk; 4 subscores map directly to Problem List',
    },
    citation: 'Franchignoni et al., 2010; Leddy et al., 2011',
    populationNote: {
      zh: 'PD 族群跌倒切點約 19–20/28，亞急性中風約 17.5–19/28；MDC 約 3–4 分，極適合用來追蹤動態平衡與反應策略進步。',
      en: 'Fall cutoffs ~19–20/28 in PD and ~17.5–19/28 in stroke; MDC ~3–4 pts.',
    },
    reasoningTip: {
      zh: '病歷寫法：寫出「Reactive Postural Control 1/6（跨步反應延遲）」讓 Plan 精準指向反應訓練。',
      en: 'Documentation: Cite subscores (e.g., Reactive 1/6) so Plan directly targets reactive stepping.',
    },
    linkedLessons: [2, 3, 4, 5, 6],
  },
  mctsib: {
    id: 'mctsib',
    code: 'mCTSIB',
    name: {
      zh: '修正版臨床感覺交互平衡測試',
      en: 'Modified CTSIB (4 Conditions)',
    },
    category: 'C. 感覺統合',
    tier: 'KPT',
    subsystem: {
      zh: '體感覺 / 視覺 / 前庭感覺重權重 (Sensory Reweighting)',
      en: 'Somatosensory / Visual / Vestibular Reweighting',
    },
    cutoffs: {
      zh: 'Cond 1–4 各測 30 秒（總分 0–120 秒）；Cond 2 倒＝本體覺缺損／視覺依賴 (Romberg+)；Cond 4 單獨倒＝前庭失能',
      en: '30s per condition (0–120s total); Cond 2 fail = proprioceptive/visual dependence (Romberg+); isolated Cond 4 fail = vestibular deficit',
    },
    citation: 'Shumway-Cook & Horak, 1986; Cohen et al., 1993',
    populationNote: {
      zh: '標準施測每條件至多 30 秒（常見共測 3 次取平均或總和）；年齡 >60 歲或前庭個案於 Cond 4 秒數顯著下降，判讀重點在「4 條件對比模式」。',
      en: 'Each condition timed up to 30s (often 3 trials); diagnostic meaning derives from comparing stability patterns across Cond 1–4.',
    },
    reasoningTip: {
      zh: '病歷寫法：逐一記錄 4 條件秒數，避免「閉眼踩軟墊倒＝本體覺差」的錯誤推論！',
      en: 'Documentation: Record all 4 conditions; never misattribute isolated Cond 4 failure to proprioception.',
    },
    linkedLessons: [4, 6],
  },
  tug_dt: {
    id: 'tug_dt',
    code: 'TUG / TUG-Cog',
    name: {
      zh: '計時起走 ＋ 認知/動作雙重任務 (TUG-DT)',
      en: 'Timed Up & Go + Cognitive / Manual Dual-Task',
    },
    category: 'D. 動態與雙重任務',
    tier: 'KPT',
    subsystem: {
      zh: '功能移動轉換與雙重任務注意力成本 (DTC% / SWWT)',
      en: 'Functional mobility & Dual-Task Cost (DTC% / SWWT)',
    },
    cutoffs: {
      zh: '一般長者 TUG ≥ 13.5s、TUG-Manual ≥ 14.5s、TUG-Cog ≥ 15s；PD 族群 > 11.5s 為跌倒高風險切點；DTC% > 10–20% 顯著退步',
      en: 'Older adults: TUG ≥ 13.5s, TUG-Manual ≥ 14.5s, TUG-Cog ≥ 15.0s (Shumway-Cook 2000); PD cutoff > 11.5s (Nocera 2013); DTC% > 10–20% marks dual-task interference',
    },
    citation: 'Shumway-Cook et al., 2000 (Phys Ther); Nocera et al., 2013 (Arch Phys Med Rehabil)',
    populationNote: {
      zh: 'Shumway-Cook (2000) 建立社區長者單一 (≥13.5s)、端水杯手動 (≥14.5s) 與認知雙重 (≥15s) 切點；PD 族群依 Nocera (2013) 跌倒切點更嚴格（>11.5s）；可搭配 DTC% (>10–20%) 追蹤干擾程度。',
      en: 'Shumway-Cook (2000) older-adult cutoffs (≥13.5s / ≥14.5s / ≥15.0s); PD fall cutoff is >11.5s (Nocera 2013); pair with DTC% (>10–20%).',
    },
    reasoningTip: {
      zh: '病歷寫法：寫出 ST 與 DT 秒數並算出 DTC%，順便註記是否出現 SWWT（說話即停步）。',
      en: 'Documentation: Report ST vs. DT times, computed DTC%, and presence of SWWT.',
    },
    linkedLessons: [5, 6],
  },
  walk10m: {
    id: 'walk10m',
    code: '10mWT (ST/DT)',
    name: {
      zh: '10 公尺步行測試（單一 vs. 雙重任務）',
      en: '10-Meter Walk Test (Single vs. Dual-Task)',
    },
    category: 'D. 動態與雙重任務',
    tier: 'BOTH',
    subsystem: {
      zh: '功能步速分級與社區多工步行成本',
      en: 'Community ambulation velocity & cognitive gait cost',
    },
    cutoffs: {
      zh: '< 0.4 m/s 室內；0.4–0.8 有限社區；> 0.8 m/s 社區；DTC% > 20% 顯著退步',
      en: '< 0.4 household; 0.4–0.8 limited community; > 0.8 community; DTC% > 20% impaired',
    },
    citation: 'Perry et al., 1995 (Stroke); Perera et al., 2006 (JAGS); Tilson et al., 2010',
    populationNote: {
      zh: 'Perry (1995) 建立中風功能步行分級（0.4 / 0.8 m/s）；Perera (2006) 實質有意義變化為 0.14 m/s，Tilson (2010) 亞急性中風 MCID 為 0.16 m/s，適合做為 SMART Goal 指標。',
      en: 'Perry (1995) functional ambulation tiers (0.4 / 0.8 m/s); substantial change 0.14 m/s (Perera 2006) and subacute stroke MCID 0.16 m/s (Tilson 2010).',
    },
    reasoningTip: {
      zh: '病歷寫法：最適合拿來訂 SMART Goal（例：4 週內 DT 步速由 0.62 提升至 ≥ 0.80 m/s）。',
      en: 'Documentation: Ideal metric for SMART STGs (e.g., increase DT gait speed from 0.62 to ≥0.80 m/s).',
    },
    linkedLessons: [5, 6],
  },
  fga: {
    id: 'fga',
    code: 'FGA',
    name: {
      zh: '功能性步態評估',
      en: 'Functional Gait Assessment (FGA)',
    },
    category: 'D. 動態與雙重任務',
    tier: 'PGY',
    subsystem: {
      zh: '轉頭步行、窄步、跨障礙與閉眼等高階動態控制',
      en: 'Head-turn walking, narrow BoS, obstacle & eyes-closed gait',
    },
    cutoffs: {
      zh: '滿分 30；≤ 22/30 分具高跌倒風險（無 BBS 天花板效應）',
      en: '0–30 pts; ≤ 22/30 predicts falls without BBS ceiling limitation',
    },
    citation: 'Wrisley et al., 2004; Wrisley & Kumar, 2010',
    populationNote: {
      zh: '社區長者跌倒切點 ≤22/30（PD 族群常用 ≤15–18/30）；包含轉頭與閉眼步行，是前庭與高功能 PD 首選。',
      en: 'Fall cutoff ≤22/30 in older adults (≤15–18/30 in PD); ideal for vestibular and high-functioning ambulatory patients.',
    },
    reasoningTip: {
      zh: 'PGY 進階寫法：針對轉頭步態偏斜或前庭個案，FGA 比 BBS 更能呈現問題與進步幅度。',
      en: 'PGY Note: Captures vestibular head-turn gait deficits missed by standard BBS.',
    },
    linkedLessons: [4, 5, 6],
  },
  scp: {
    id: 'scp',
    code: 'SCP / BLS',
    name: {
      zh: '對側推擠量表',
      en: 'Scale for Contraversive Pushing (SCP)',
    },
    category: 'E. 特定病灶量表',
    tier: 'BOTH',
    subsystem: {
      zh: 'SPV（體位垂直感）vs. SVV（視覺垂直感）解離與主動推擠',
      en: 'SPV vs. SVV dissociation & active contraversive pushing',
    },
    cutoffs: {
      zh: 'SCP 原版三面向各 ≥ 1 分（Baccini 修訂切點為三面向皆 > 0 分）；BLS 0–17 分（D\'Aquila ≥ 2 分；Bergmann 2019 建議 ≥ 3 分特異度較高）',
      en: 'SCP classic ≥ 1 per component (modified Baccini > 0 across all 3); BLS 0–17 pts (D\'Aquila ≥ 2; Bergmann 2019 ≥ 3 for higher specificity)',
    },
    citation: "Karnath et al., 2000; Karnath & Broetz, 2003; D'Aquila et al., 2004 (BLS); Baccini et al., 2008; Bergmann et al., 2019",
    populationNote: {
      zh: 'Karnath 原版採坐/站各面向 ≥ 1 分；Baccini (2008) 驗證三面向皆 > 0 分靈敏度更佳；BLS 0–17 分以 D\'Aquila (2004) ≥ 2 分篩檢輕度 lateropulsion，Bergmann (2019) 則建議 ≥ 3 分減少偽陽性。',
      en: 'Classic Karnath requires ≥1 per domain; Baccini (2008) >0 across all 3 boosts sensitivity; BLS ≥2 (D\'Aquila 2004) screens lateropulsion while ≥3 (Bergmann 2019) improves specificity.',
    },
    reasoningTip: {
      zh: '病歷寫法：有 SCP 分數時，Plan 嚴禁寫「被動壓回中線」，必須明確寫「視覺垂直線索主動對齊」。',
      en: 'Documentation: With positive SCP, Plan must specify visual vertical cues—never passive pushing.',
    },
    linkedLessons: [6],
  },
  fma_le: {
    id: 'fma_le',
    code: 'FMA-LE',
    name: {
      zh: 'Fugl-Meyer 下肢動作評估',
      en: 'Fugl-Meyer Assessment — Lower Extremity',
    },
    category: 'E. 特定病灶量表',
    tier: 'PGY',
    subsystem: {
      zh: '中風下肢協同動作與遠端踝關節選擇性控制',
      en: 'Post-stroke synergy coupling vs. isolated distal ankle selectivity',
    },
    cutoffs: {
      zh: '滿分 34；遠端脫離協同項為 0 分者，難於站立執行患側踝策略',
      en: '0–34 pts; 0 on isolated ankle dorsiflexion/plantarflexion limits paretic ankle strategy',
    },
    citation: 'Fugl-Meyer et al., 1975 (Scand J Rehabil Med)',
    populationNote: {
      zh: '專用於中風偏癱；運動分項滿分 34 分，高於 ~21 分常與較佳社區步行能力相關，遠端子項可解釋為何患側踝策略失效。',
      en: 'Stroke-specific (0–34 motor scale); scores >~21 relate to community ambulation while distal items explain ankle strategy deficits.',
    },
    reasoningTip: {
      zh: 'PGY 進階寫法：用 FMA-LE 遠端選擇性分數解釋「為何患側無法執行踝策略，只能依賴健側或髖代償」。',
      en: 'PGY Note: Links poor distal selectivity directly to impaired paretic ankle strategy.',
    },
    linkedLessons: [2, 6],
  },
  abc: {
    id: 'abc',
    code: 'ABC Scale',
    name: {
      zh: '特定活動平衡信心量表 (ABC / FES-I)',
      en: 'Activities-specific Balance Confidence Scale',
    },
    category: 'F. ICF 個人信心因素',
    tier: 'PGY',
    subsystem: {
      zh: 'ICF 個人因素：跌倒畏懼與自我效能對可用 LOS 之抑制',
      en: 'ICF Personal Factor: Fear of falling constricting functional LOS',
    },
    cutoffs: {
      zh: '< 67% 跌倒風險高；< 50% 居家活動受限嚴重',
      en: '< 67% high fall risk; < 50% indicates low homebound confidence',
    },
    citation: 'Powell & Myers, 1995; Lajoie & Gallagher, 2004',
    populationNote: {
      zh: '高齡跌倒切點 <67%（Lajoie & Gallagher, 2004）；PD 族群約 <69%，中風慢性期約 <65–81%。',
      en: 'Fall-risk cutoff <67% in older adults (Lajoie & Gallagher, 2004); ~69% in PD.',
    },
    reasoningTip: {
      zh: 'PGY 進階寫法：將 ABC 寫進 A 欄個人因素，說明為何能力達標卻不敢外出，並納入漸進曝露 Goal。',
      en: 'PGY Note: Captures fear-induced LOS restriction in Assessment and graded-exposure Goals.',
    },
    linkedLessons: [1, 5, 6],
  },
  // --- Ch 1 Tools (Lecture Deck + BI / FIM) ---
  bi_fim: {
    id: 'bi_fim',
    code: 'BI / FIM',
    name: {
      zh: '巴氏量表 / 功能獨立自主量表',
      en: 'Barthel Index (BI) / Functional Independence Measure (FIM)',
    },
    category: 'Ch1 · Functional Level',
    tier: 'BOTH',
    subsystem: {
      zh: 'Functional Level：量化日常生活協助量（Mod A / Min A / Supervision）',
      en: 'Functional Level: Quantifies amount of assistance needed for ADL/mobility',
    },
    cutoffs: {
      zh: 'BI 0–100（≤60 中重度依賴）；FIM 總分 18–126（18 項 × 1–7 分，單項 <6 分需監督或協助）',
      en: 'BI 0–100 (≤60 moderate-severe dependence); FIM 18–126 total (18 items × 1–7 pts; item <6 requires supervision/assistance)',
    },
    citation: 'Mahoney & Barthel, 1965; Keith et al., 1987',
    populationNote: {
      zh: 'BI 常見於台灣醫院病房與 PAC 交班；FIM 在轉位、輪椅推進等單項協助等級（1–7）特別細緻，適合用於 SCI 與中風 Goal 設定。',
      en: 'BI is standard in Taiwan PAC/wards; FIM 1–7 item scoring tracks transfer/wheelchair assistance precisely in SCI & stroke.',
    },
    reasoningTip: {
      zh: '病歷寫法：BI/FIM 屬於 Functional Level（只告訴我們「需要多少協助」），必須在 Problems List 加上「due to」連結背後的損傷才算推理！',
      en: 'Documentation: BI/FIM quantifies assistance (Functional Level); always link it via "due to" to underlying impairments.',
    },
    linkedLessons: [],
  },
  fbg: {
    id: 'fbg',
    code: 'Functional Balance Grades',
    name: {
      zh: '功能性平衡分級 (Static / Dynamic)',
      en: 'Functional Balance Grades (Normal / Good / Fair / Poor)',
    },
    category: 'Ch1 · Multi-System Impairment',
    tier: 'KPT',
    subsystem: {
      zh: 'Multi-system Impairment：靜態維持姿勢與動態抗干擾能力',
      en: 'Multi-system Impairment: Static alignment & dynamic stability under perturbation',
    },
    cutoffs: {
      zh: 'Normal：Static 免手扶穩站／Dynamic 承受最大挑戰全方向移重｜Good：Static 免手扶僅有限搖晃／Dynamic 承受中度挑戰（如撿地上物）｜Fair：Static 需手扶支撐（偶爾需 Min A）／Dynamic 承受輕微挑戰（如轉頭轉身）｜Poor：Static 需手扶且 Mod–Max A／Dynamic 無法承受挑戰一動即失衡',
      en: 'Normal: Static steady without handhold; Dynamic accepts maximal challenge all directions | Good: Static no handhold, limited sway; Dynamic accepts moderate challenge (e.g., pick object off floor) | Fair: Static needs handhold (occasional Min A); Dynamic accepts minimal challenge (turn head/trunk) | Poor: Static needs handhold + Mod–Max A; Dynamic unable to accept challenge/move without LOB',
    },
    citation: "O'Sullivan SB, Schmitz TJ. Physical Rehabilitation (5th ed., p. 254)",
    populationNote: {
      zh: "依 O'Sullivan 原著，Static（手扶支撐與外在協助量）與 Dynamic（承受 maximal / moderate / minimal / unable 挑戰程度）須分開評定；在任務導向架構中 Posture & Balance 歸屬於 Multi-system Impairment。",
      en: "Per O'Sullivan, Static (handhold support & assistance) and Dynamic (maximal/moderate/minimal/unable challenge) are graded separately under Multi-system Impairment.",
    },
    reasoningTip: {
      zh: '病歷寫法：寫出坐姿/站姿的 Static 與 Dynamic 分級後，若為 Fair 以下應再補 mCTSIB 或策略分析找原因。',
      en: 'Documentation: Pair Static/Dynamic grades with strategy or sensory testing to explain why stability fails.',
    },
    linkedLessons: [],
  },
  walk6m: {
    id: 'walk6m',
    code: '6MWT',
    name: {
      zh: '6 分鐘步行測試',
      en: '6-Minute Walk Test (6MWT)',
    },
    category: 'Ch1 · Functional & Endurance',
    tier: 'BOTH',
    subsystem: {
      zh: '跨越 Functional Level（總距離/外出行走能力）與 Impairment Level（心肺與肌耐力）',
      en: 'Spans Functional Level (walking distance) & Impairment Level (cardiopulmonary endurance)',
    },
    cutoffs: {
      zh: '健康成人 ~400–700m；中風社區行走常需 ≥300m；亞急性中風 MDC90 約 54.1m（Fulk 2008）；慢性中風 MCID 約 34.4m（Tang 2012）／顯著有意義變化約 50m（Perera 2006）',
      en: 'Healthy ~400–700m; community stroke ~≥300m; subacute stroke MDC90 ~54.1m (Fulk 2008); chronic MCID ~34.4m (Tang 2012) / substantial MCID ~50m (Perera 2006)',
    },
    citation: 'ATS Statement, 2002; Perera et al., 2006; Fulk et al., 2008; Tang, Eng & Rand, 2012',
    populationNote: {
      zh: '6MWT 橫跨 Functional Level（行走總距離）與 Impairment Level（心肺與肌耐力），注意記錄休息次數與 SpO2/RPE。',
      en: '6MWT spans Functional Level (walking distance) & Impairment Level (endurance); log rests & RPE.',
    },
    reasoningTip: {
      zh: '病歷寫法：若病人走路 150m 就喘停，要在 A 欄區分是「心肺耐力限制」還是「步態代償耗能過高」。',
      en: 'Documentation: Clarify in Assessment whether short distance stems from cardiopulmonary fatigue or inefficient gait energy cost.',
    },
    linkedLessons: [],
  },
  jomac_rlas: {
    id: 'jomac_rlas',
    code: 'JOMAC / RLAS',
    name: {
      zh: '心智認知評估與 Rancho Los Amigos 量表',
      en: 'JOMAC & Rancho Los Amigos Scale (RLAS)',
    },
    category: 'Ch1 · Cognitive Impairment',
    tier: 'BOTH',
    subsystem: {
      zh: '認知快篩 JOMAC：判斷力 (Judgment)、定向感 (Orientation)、記憶 (Memory)、抽象思考 (Abstraction)、計算 (Calculation) 與 RLAS 行為分期',
      en: 'Cognitive Screening (JOMAC): Judgment, Orientation, Memory, Abstraction, Calculation & RLAS Behavioral Staging',
    },
    cutoffs: {
      zh: 'RLAS-R I–X 級（1972 原版為 I–VIII 級，1998 修訂為 I–X 級；IV–VI 混亂/需結構引導；VII–VIII 自動/自主；IX–X 獨立適應）',
      en: 'RLAS-R Levels I–X (1972 original I–VIII, revised 1998 to I–X; IV–VI confused/structured; VII–VIII purposeful; IX–X independent)',
    },
    citation: 'Hagen et al., 1972 (RLAS 8-level); Hagen, 1998 (RLAS-R 10-level); Standard Neurologic Mental Status Exam',
    populationNote: {
      zh: 'RLAS-R 主要用於腦傷（TBI），JOMAC 則是各類神經個案床邊認知五面向快篩（注意 A 為 Abstraction 抽象思考）；實務會連同注意力與安全判斷一併評估監督等級。',
      en: 'RLAS-R tracks TBI cognitive recovery while JOMAC screens Judgment, Orientation, Memory, Abstraction & Calculation to guide safety supervision.',
    },
    reasoningTip: {
      zh: '病歷寫法：寫出「RLAS V 且 JOMAC 注意力/安全判斷受損」，能解釋為何個案肌力夠卻仍需 Mod A 安全監督！',
      en: 'Documentation: Citing impaired safety judgment explains why physically capable patients still require Mod A supervision.',
    },
    linkedLessons: [],
  },
  asia: {
    id: 'asia',
    code: 'ASIA (ISNCSCI)',
    name: {
      zh: '美國脊髓損傷神經學標準分類',
      en: 'ASIA Impairment Scale (ISNCSCI)',
    },
    category: 'Ch1 · Motor & Sensory (SCI)',
    tier: 'BOTH',
    subsystem: {
      zh: '神經節段（Key Muscles / Dermatomes）與完全/不完全損傷分級（A–E）',
      en: 'Neurological level, key muscles (0–5) & completeness (AIS A–E)',
    },
    cutoffs: {
      zh: 'AIS A 完全；B 僅保留感覺；C/D 保留運動；C6 保留腕伸肌可訓練 Tenodesis',
      en: 'AIS A complete; B sensory-incomplete; C/D motor-incomplete; C6 preserves wrist extensors for tenodesis',
    },
    citation: 'ASIA & ISCoS International Standards Committee, 2019 (Spinal Cord); Kirshblum et al., 2011, 2020 (ISNCSCI)',
    populationNote: {
      zh: '對 SCI 個案，應根據 ASIA 保留節段設計「Alternative Strategy（替代策略與優勢資源開發）」。',
      en: 'For SCI, leverage intact ASIA myotomes as Resources for Alternative Strategies.',
    },
    reasoningTip: {
      zh: '病歷寫法：寫出 ASIA 分級同時，一定要把「保留的優勢節段（如 C6 腕伸肌 4/5）」列為 Resources 並寫進轉位 Plan！',
      en: 'Documentation: Pair the AIS level with intact key muscles as Resources driving alternative transfer Plans.',
    },
    linkedLessons: [],
  },
  mmt_prom: {
    id: 'mmt_prom',
    code: 'MMT / PROM',
    name: {
      zh: '徒手肌力測試與被動關節活動度',
      en: 'Manual Muscle Testing (MRC) & PROM Goniometry',
    },
    category: 'Ch1 · Motor & Musculoskeletal',
    tier: 'KPT',
    subsystem: {
      zh: '區分 Primary 神經肌肉無力（MMT）vs. Secondary 關節軟組織緊繃（PROM）',
      en: 'Differentiates Primary neuromuscular weakness (MMT) vs. Secondary contracture (PROM)',
    },
    cutoffs: {
      zh: 'MMT 0–5 分（注意中風協同下單關節 MMT 效度受限）；成人踝背屈正常 PROM 0°–20°（平地步態需求 ≥10°），須註明膝伸直 0° 或屈曲 90°',
      en: 'MRC 0–5 (synergy limits isolated MMT in stroke); normal ankle DF PROM 0–20° (gait demand ≥10°)—specify knee 0° vs. 90°',
    },
    citation: 'Kendall et al.; Hislop & Montgomery; Shumway-Cook & Woollacott',
    populationNote: {
      zh: '評估站立往後倒時，可用「TA MMT」與「Gastroc PROM」逐一驗證假說；中風高張力者建議搭配 Brunnstrom Stage。',
      en: 'Pair TA MMT and Gastroc PROM to test backward-fall hypotheses; pair with Brunnstrom in spastic stroke.',
    },
    reasoningTip: {
      zh: '病歷寫法：不要只把 MMT/PROM 堆在 O 欄！要用「右踝背屈角度受限（ROM limitation, PROM DF -5°） related to 次發性腓腸肌短縮緊繃」寫出 Body function 與 Body structure 的關聯。',
      en: 'Documentation: Link impaired body function to secondary structural changes via "related to" (e.g., limited DF ROM related to secondary gastroc tightness).',
    },
    linkedLessons: [],
  },
  brunnstrom_mas: {
    id: 'brunnstrom_mas',
    code: 'Brunnstrom / MAS',
    name: {
      zh: '布朗斯壯動作分期與修正版艾許沃斯張力量表',
      en: "Brunnstrom Stages & Modified Ashworth Scale (MAS)",
    },
    category: 'Ch1 · Tone & Synergy',
    tier: 'KPT',
    subsystem: {
      zh: '中樞下行抑制喪失所致之異常協同動作與速度相依肌肉張力',
      en: 'Abnormal movement synergies & velocity-dependent stretch hypertonia',
    },
    cutoffs: {
      zh: 'Brunnstrom I–VI（III 協同最強）；MAS 6 級（以約 1 秒完成全 ROM 測試：0 無增高、1 末端微阻、1+ 卡住後 <50% ROM 微阻、2 多數 ROM 明顯阻抗仍可推動、3 被動困難、4 僵硬固定；低張不適用 MAS）',
      en: 'Brunnstrom I–VI (Stage III peak synergy); MAS 6-level (1s full-ROM stretch: 0 none, 1 catch/release or minimal end resistance, 1+ <50% ROM, 2 marked yet easily moved, 3 difficult, 4 rigid; N/A for hypotonia)',
    },
    citation: 'Brunnstrom, 1970; Bohannon & Smith, 1987; Patrick & Ada, 2006; Fleuren et al., 2010',
    populationNote: {
      zh: '適用於 UMN 病變（低張／弛緩與 PD 僵直不適用）。注意：MAS 測「總阻抗」易受次發性攣縮干擾而高估（Patrick & Ada, 2006; Fleuren et al., 2010）；雙速鑑別應採用 Modified Tardieu Scale（V3 R1 vs. V1 R2、痙攣角 R2−R1）並註明膝關節姿勢。',
      en: 'For UMN lesions (N/A for hypotonia or PD rigidity). MAS measures total resistance and is confounded by contracture (Patrick & Ada, 2006; Fleuren et al., 2010)—use Modified Tardieu (V3 R1 vs. V1 R2, R2−R1) and record knee position.',
    },
    reasoningTip: {
      zh: '病歷寫法：寫出 Brunnstrom Stage 與 MAS 後，在 Problem List 連結對動作策略（如劃圈步態、站姿鎖膝）的影響。',
      en: 'Documentation: Link Brunnstrom/MAS scores to abnormal movement patterns (e.g., circumduction or knee hyperextension).',
    },
    linkedLessons: [],
  },
  nudge_romberg: {
    id: 'nudge_romberg',
    code: 'Nudge Test / Romberg',
    name: {
      zh: '輕推測試與隆伯格氏測試',
      en: "Nudge Test (Postural Synergy) & Romberg's Sign",
    },
    category: 'Ch1 · Synergy & Sensory Ataxia',
    tier: 'KPT',
    subsystem: {
      zh: '姿勢反應協同（Nudge Test）與閉眼本體感覺依賴（Romberg）',
      en: 'Reactive postural synergy (Nudge) & proprioceptive sensory ataxia (Romberg)',
    },
    cutoffs: {
      zh: 'Nudge 無法產生正確協同即失衡；Romberg 閉眼顯著搖晃代表體感覺失調',
      en: 'Absent/delayed synergy on Nudge = reactive deficit; sharp EC worsening on Romberg = sensory ataxia',
    },
    citation: 'Shumway-Cook & Woollacott; Khasnis & Gokula, 2003 (Romberg)',
    populationNote: {
      zh: 'Romberg 陽性代表「閉眼明顯惡化（Sensory ataxia）」；Nudge Test 則可用來驗證姿勢反應協同假說！',
      en: 'Romberg+ indicates sensory ataxia; Nudge Test verifies postural synergy timing hypotheses.',
    },
    reasoningTip: {
      zh: '病歷寫法：當肌力 MMT 4/5 卻一推就倒，用 Nudge Test 陽性證明問題在「協調/反應協同」而非純肌力！',
      en: 'Documentation: Use positive Nudge Test when strength is adequate (4/5) to prove the deficit lies in postural coordination.',
    },
    linkedLessons: [],
  },
  // --- Ch 2 Tools (DTR + Rigidity Lead-pipe / Cogwheel) ---
  dtr: {
    id: 'dtr',
    code: 'DTR (0–4+)',
    name: {
      zh: '深層肌腱反射分級',
      en: 'Deep Tendon Reflexes (DTR 0–4+)',
    },
    category: 'Ch2 · Spinal Reflex Excitability',
    tier: 'KPT',
    subsystem: {
      zh: '脊髓單突觸 Ia 牽張反射弧興奮度與中樞下行抑制完整性',
      en: 'Spinal Ia monosynaptic stretch reflex excitability & UMN inhibition',
    },
    cutoffs: {
      zh: '0 消失 · 1+ 減弱 · 2+ 正常 · 3+ 亢進 · 4+ 伴陣攣 (Clonus)；3+ 以上指向 UMN 下行抑制喪失',
      en: '0 absent · 1+ hypo · 2+ normal · 3+ hyperactive · 4+ clonus; ≥3+ signals UMN disinhibition',
    },
    citation: 'Walker HK, 1990 (Clinical Methods); Dick JPR, 2003 (J Neurol Neurosurg Psychiatry)',
    populationNote: {
      zh: '臨床快速鑑別 UMN（中風/SCI 慢性期常見 3+–4+）vs. LMN/脊髓休克期（0–1+）；巴金森氏症 Rigidity 通常維持正常 2+！',
      en: 'Differentiates UMN (3+–4+ in stroke/chronic SCI) vs. LMN/spinal shock (0–1+); PD rigidity typically preserves 2+ DTR.',
    },
    reasoningTip: {
      zh: '病歷寫法：將 DTR 3+/4+ 與 MAS、PROM 並陳於 O 欄，能幫讀者立刻區分神經性脊髓反射亢進 vs. 周邊軟組織問題。',
      en: 'Documentation: Pair DTR (3+/4+) with MAS and PROM to clarify central reflex hyperexcitability.',
    },
    linkedLessons: [],
  },
  rigidity: {
    id: 'rigidity',
    code: 'Rigidity (Lead-pipe / Cogwheel)',
    name: {
      zh: '肌肉僵直手感鑑別：鉛管狀 / 齒輪狀',
      en: 'Rigidity Classification (Lead-pipe vs. Cogwheel)',
    },
    category: 'Ch2 · Basal Ganglia Tone',
    tier: 'BOTH',
    subsystem: {
      zh: '基底核多巴胺系統失衡所致之「非速度相依、雙向恆定」肌張力異常',
      en: 'Basal ganglia velocity-independent, bidirectional constant tone',
    },
    cutoffs: {
      zh: 'Lead-pipe（鉛管狀）：全程各方向均勻阻力；Cogwheel（齒輪狀）：均勻阻力疊加震顫頓挫感；兩者皆不具速度相依性！',
      en: 'Lead-pipe: uniform resistance all directions; Cogwheel: constant resistance + tremor ratchet; velocity-independent',
    },
    citation: 'Postuma RB et al., 2015 (Mov Disord); Shumway-Cook & Woollacott',
    populationNote: {
      zh: '臨床僅區分 Lead-pipe（鉛管狀）與 Cogwheel（齒輪狀）；可請對側手執行握拳活化測試（Froment maneuver，區別於尺神經麻痺的 Froment’s sign）使輕微齒輪感更明顯。',
      en: 'Clinically classified as Lead-pipe vs. Cogwheel; contralateral activation (Froment’s maneuver, distinct from ulnar nerve Froment’s sign) amplifies subtle cogwheeling.',
    },
    reasoningTip: {
      zh: '病歷寫法：巴金森氏症的齒輪/鉛管狀僵直「不可寫成 MAS 2」！應明確記為 Rigidity (Cogwheel / Lead-pipe)，Plan 重點在於動態啟動與幅度放大而非強拉筋。',
      en: 'Documentation: Never score PD rigidity as MAS; record Lead-pipe or Cogwheel Rigidity and target cueing/amplitude in Plan.',
    },
    linkedLessons: [],
  },
  // --- Ch 3 Tools (Non-Equilibrium Coordination & Hoehn & Yahr) ---
  non_eq_coord: {
    id: 'non_eq_coord',
    code: 'FTN / HTS / RAM / Rebound',
    name: {
      zh: '傳統床邊非平衡協調測試',
      en: 'Non-Equilibrium Coordination Tests (FTN · HTS · RAM · Rebound)',
    },
    category: 'Ch3 · Cerebellar & Coordination',
    tier: 'KPT',
    subsystem: {
      zh: '小腦誤差修正迴路：指鼻 (FTN)、足跟脛骨 (HTS)、輪替動作 (RAM) 與回彈測試',
      en: 'Cerebellar error correction: Finger-to-Nose, Heel-to-Shin, Rapid Alternating Movements & Rebound',
    },
    cutoffs: {
      zh: '定性記錄：過衝/不及 (Dysmetria)、末端意向性震顫 (Intention tremor)、輪替不能 (Dysdiadochokinesia)、煞車不及 (Rebound+)',
      en: 'Qualitative findings: Dysmetria (hyper/hypometria), terminal intention tremor, dysdiadochokinesia, rebound (+)',
    },
    citation: "O'Sullivan SB & Schmitz TJ, Physical Rehabilitation; Bastian AJ, 1997 (Phys Ther)",
    populationNote: {
      zh: '小腦半球病灶表現於「病灶同側」肢體；測試時建議比較睜眼與閉眼，若睜閉眼一樣明顯過衝震顫即為小腦性（有別於閉眼才急遽惡化的感覺性失調）。執行 Stewart-Holmes Rebound 測試突放阻力時，治療師另一手務必擋在病人胸前／臉部保護防自傷！',
      en: 'Cerebellar hemisphere lesions present ipsilaterally; deficits persist with eyes open or closed, unlike sensory ataxia. When releasing resistance during the Stewart-Holmes Rebound test, always guard the patient’s chest/face with your free hand!',
    },
    reasoningTip: {
      zh: '病歷寫法：嚴禁只寫「協調差」！必須寫出具體陽性項目與術語（例：右 FTN 呈過衝性辨距不良與末端意向性震顫，RAM 輪替不能）。',
      en: 'Documentation: Never write vague "poor coordination"—specify exact test findings (e.g., right FTN hypermetria & terminal intention tremor).',
    },
    linkedLessons: [],
  },
  hoehn_yahr: {
    id: 'hoehn_yahr',
    code: 'Hoehn & Yahr (H&Y 1–5)',
    name: {
      zh: '巴金森氏症 Hoehn & Yahr 分期',
      en: 'Modified Hoehn & Yahr Staging Scale (Stages 1–5)',
    },
    category: 'Ch3 · Basal Ganglia Progression',
    tier: 'BOTH',
    subsystem: {
      zh: '基底核功能失能進程：單側 → 雙側 → 出現姿勢不穩（Stage 3 黃金轉折）→ 重度失能',
      en: 'PD progression: unilateral (1) → bilateral (2) → postural instability (3) → severe disability (4–5)',
    },
    cutoffs: {
      zh: 'Stage 1 單側；Stage 2 雙側無平衡障礙；Stage 2.5 輕度雙側且後拉測試可自行恢復；Stage 3 輕中度雙側伴姿勢不穩但生活獨立（防跌關鍵轉折）；Stage 4 重度失能但仍可無他人協助站立/行走；Stage 5 輪椅/臥床',
      en: 'Stage 1 unilateral; 2 bilateral no balance deficit; 2.5 mild bilateral w/ pull-test recovery; 3 postural instability yet independent; 4 severe disability, stands/walks unassisted; 5 wheelchair/bedbound',
    },
    citation: 'Hoehn MM & Yahr MD, 1967 (Neurology); Goetz CG et al., 2004 (Mov Disord)',
    populationNote: {
      zh: '依 MDS Task Force (Goetz 2004) Modified H&Y 定義：Stage 4 雖屬重度失能但「仍可無協助站走」；進入 Stage 3 起姿勢不穩明顯，需結合 TUG / 10mWT 與步態凍結線索處方。',
      en: 'Per Goetz et al. (2004) Modified H&Y: Stage 4 remains able to stand/walk unassisted despite severe disability; Stage ≥3 signals fall risk requiring balance & cueing.',
    },
    reasoningTip: {
      zh: '病歷寫法：於 Impression 或 O 欄清楚標註 H&Y Stage 與測試時之服藥狀態（ON / OFF），讓 Goal 與跌倒預防等級一目了然。',
      en: 'Documentation: Record H&Y Stage alongside medication ON/OFF state to anchor fall-risk Goals and cueing Plans.',
    },
    linkedLessons: [],
  },
  // --- Ch 5 Tools (ANPT MAT 2026 + BBT + FMA-UE) ---
  anpt_mat: {
    id: 'anpt_mat',
    code: 'ANPT MAT (2026)',
    name: {
      zh: 'ANPT 任務動作分析 8 大建構與 4 階段',
      en: 'ANPT Movement Analysis of Tasks (2026 Update)',
    },
    category: 'Ch5 · Strategy Level (Movement Quality)',
    tier: 'BOTH',
    subsystem: {
      zh: '於準備/起始/執行/終止 4 階段觀察 8 大建構（速度·幅度·排列·垂直度·穩定度·平順度·時序與時機·症狀誘發）',
      en: '4-phase observation across 8 constructs: Speed, Amplitude, Alignment, Verticality, Stability, Smoothness, Sequencing/Timing, Symptom Provocation',
    },
    cutoffs: {
      zh: '質性策略觀察（非計分測驗）：任一構念出現異常即產出系統假說，並引導選用任務退階（Regression）或任務進階（Progression）',
      en: 'Qualitative strategy observation: abnormal constructs drive targeted impairment hypotheses & task Regressions/Progressions',
    },
    citation: 'Quinn et al., 2021 (Phys Ther); Tyrell et al., 2026 (JNPT, 50:96–107)',
    populationNote: {
      zh: '2026 JNPT 更新版將原 11 建構精簡為 8 建構（合併時序與時機，刪除重複對稱性與偏重結果的準確度），並擴充至躺到坐等日常任務。與標準化量表互補而不互相取代。',
      en: '2026 update refined 11 constructs into 8 (merging Sequencing & Timing; removing Symmetry & Accuracy) and added universal tasks like supine-to-sit.',
    },
    reasoningTip: {
      zh: '病歷寫法：用 ANPT 8 大建構寫 O/Strategy（例：起始期軀幹前傾幅度不足、執行期排列向左偏斜），完全對齊 3D 骨架分析課！',
      en: 'Documentation: Use the 8 constructs in Strategy notes to directly generate causal hypotheses and Regression/Progression Plans.',
    },
    linkedLessons: [],
  },
  bbt: {
    id: 'bbt',
    code: 'BBT',
    name: {
      zh: '箱塊測試（粗大抓握與手部操作）',
      en: 'Box and Block Test (BBT)',
    },
    category: 'Ch5 · Upper Extremity Activity',
    tier: 'KPT',
    subsystem: {
      zh: 'Activity / Functional Level：60 秒內單手抓取並跨過隔板搬運 1 吋木塊之效率',
      en: 'Activity Level: Unilateral gross manual dexterity (blocks transferred over partition in 60s)',
    },
    cutoffs: {
      zh: '健康成人常模約 70–85 塊/分（依年齡）；中風患側 MDC（最小可偵測變化值 / SRD）約 5.5 塊/分（進步 ≥ 6 塊超過量測誤差）',
      en: 'Healthy norm ~70–85 blocks/min; post-stroke affected hand MDC/SRD ~5.5 blocks/min (Chen et al., 2009)',
    },
    citation: 'Mathiowetz V et al., 1985 (AJOT); Chen HM et al., 2009 (Arch Phys Med Rehabil)',
    populationNote: {
      zh: '臨床 1 分鐘即可施測完畢，極適合追蹤中風或腦傷上肢粗大抓握與手指張開釋放功能進步；對完全無抓握能力（Brunnstrom II）者需配合質性觀察。',
      en: 'Rapid 1-min bedside measure tracking gross grasp-and-release speed; pair with qualitative observation when hand function is minimal.',
    },
    reasoningTip: {
      zh: '病歷寫法：極適合設定上肢功能 SMART Goal（例：3 週內右手 BBT 由 14 塊提升至 ≥20 塊且減少軀幹前傾代償）。',
      en: 'Documentation: Ideal for quantifiable UE SMART Goals paired with MAT trunk alignment control.',
    },
    linkedLessons: [],
  },
  fma_ue: {
    id: 'fma_ue',
    code: 'FMA-UE',
    name: {
      zh: 'Fugl-Meyer 上肢動作評估（0–66 分）',
      en: 'Fugl-Meyer Assessment — Upper Extremity (FMA-UE)',
    },
    category: 'Ch5 · UE Impairment & Selectivity',
    tier: 'PGY',
    subsystem: {
      zh: 'Impairment Level：量化上肢屈肌/伸肌協同脫離程度、手腕穩定與抓握選擇性控制',
      en: 'Impairment Level: Post-stroke upper-limb synergy coupling vs. isolated shoulder, wrist & grasp selectivity (0–66)',
    },
    cutoffs: {
      zh: '滿分 66；三層分級常用 <19–28 重度、29–42（或 19–47）中度、43–66（或 48–65）輕度；亞急性 MCID 約 9–10 分、慢性期約 4.25–7.25 分',
      en: '0–66 pts (3-tier: 0–28 severe, 29–42 moderate, 43–66 mild [Woytowicz]; or <19/19–47/48–65 [Woodbury]); subacute MCID ~9–10, chronic ~4.25–7.25',
    },
    citation: 'Fugl-Meyer AR et al., 1975; Arya KN et al., 2011; Page SJ et al., 2012; Woodbury ML et al., 2013; Woytowicz EJ et al., 2017',
    populationNote: {
      zh: '與 Ch 4 的 FMA-LE 成對使用；Woytowicz (2017) 另提出 4 層非重疊分級（0–15 重度 / 16–34 中重度 / 35–53 輕中度 / 54–66 輕度），可協助 PGY 判斷個案具備「真實恢復潛力（限制軀幹代償練遠端）」或需「優先發展替代策略」。',
      en: 'Pairs with Ch 4 FMA-LE; Woytowicz (2017) also defines non-overlapping 4-tier thresholds (0–15 severe / 16–34 mod-severe / 35–53 mild-mod / 54–66 mild) to guide recovery vs. compensation choices.',
    },
    reasoningTip: {
      zh: 'PGY 進階寫法：連結 FMA-UE 手指伸展／協同脫離子項低分，解釋為何患者 BBT 卡關與取杯時得靠軀幹前傾代償！',
      en: 'PGY Note: Links low FMA-UE hand-opening/synergy subscores to slow BBT and compensatory trunk forward lean during reach.',
    },
    linkedLessons: [],
  },
  psfs: {
    id: 'psfs',
    code: 'PSFS',
    name: {
      zh: '病患特定功能量表',
      en: 'Patient-Specific Functional Scale (PSFS)',
    },
    category: 'Ch6 · Salience & Goal Transfer',
    tier: 'KPT',
    subsystem: {
      zh: 'Participation & Autonomy：由個案自選 3–5 項最重要日常功能（0–10 分），對齊顯著性與保留遷移',
      en: 'Participation & Autonomy: Patient-nominated 3–5 valued functional tasks (0–10) driving Salience & Transfer',
    },
    cutoffs: {
      zh: '0（完全無法執行）至 10（恢復病前水準）；平均分數 MDC/MCID ≥ 2 分、單項活動 ≥ 3 分',
      en: '0–10 per item; clinically meaningful change typically ≥ 2 pts average / ≥ 3 pts single task',
    },
    citation: 'Stratford P et al., 1995 (Physiother Can); Horn KK et al., 2012 (JOSPT)',
    populationNote: {
      zh: '跨族群（骨科、神經、高齡）皆適用；由個案自主挑選目標符合 Wulf OPTIMAL 自主權與 Kleim & Jones 顯著性原則（Salience），但認知/失語者需輔助視覺圖卡。',
      en: 'Cross-diagnosis tool reinforcing OPTIMAL autonomy & neuroplasticity Salience; adapt with visual cues for aphasia.',
    },
    reasoningTip: {
      zh: '病歷寫法：將 PSFS 自選高意義任務寫入 Goal（例：獨立從廚房取碗放至餐桌 PSFS 由 3/10 升至 6/10），讓訓練直接指向生活遷移！',
      en: 'Documentation: Anchor Goals & Transfer Plans to PSFS patient-valued tasks rather than generic clinic drills.',
    },
    linkedLessons: [],
  },
  rpe_higt: {
    id: 'rpe_higt',
    code: 'Borg RPE / %HRR (HIGT)',
    name: {
      zh: '自覺用力係數與高強度步態劑量監測',
      en: 'Borg RPE (6–20) & %HRR High-Intensity Gait Dosing',
    },
    category: 'Ch6 · Neuroplasticity & Dose',
    tier: 'PGY',
    subsystem: {
      zh: 'Neuroplastic Intensity & Safety：量化有氧／神經可塑性訓練強度（70–85% HRmax 或 60–80% HRR）並兼顧症狀誘發安全停損',
      en: 'Neuroplastic Intensity & Safety: Tracks aerobic/stepping dose (60–80% HRR / RPE 14–17) alongside cardiovascular stop flags',
    },
    cutoffs: {
      zh: 'PGY HIGT 臨床指引目標：慢性期（>6 個月）建議 60–80% HRR（70–85% HRmax）或 Borg RPE 14–17（高強度 15–17）；若心率越線、SpO2 < 90%、胸悶頭暈即須降階停損',
      en: 'HIGT target (Hornby 2020 CPG chronic >6 mo): 60–80% HRR (70–85% HRmax) or Borg RPE 14–17; halt/regress if SpO2 < 90% or chest pain',
    },
    citation: 'Borg GA, 1982 (Med Sci Sports Exerc); Hornby TG et al., 2020 (JNPT Locomotor CPG); Kleim & Jones, 2008',
    populationNote: {
      zh: 'Hornby (2020 CPG) 原係針對慢性期（>6 個月）中風、脊髓不全損傷與腦傷患者；若延伸至經醫療篩檢穩定之亞急性期（參考 Hornby 等 2016/2019 亞急性研究）須嚴密監測生命徵象。未控制心律不整、急性心肌缺血或嚴重喘鳴禁忌強行拉高心率。',
      en: 'Hornby (2020 CPG) targets chronic (>6 mo) stroke, iSCI & TBI; medically cleared subacute extension cites Hornby 2016/2019 under vitals monitoring. Contraindicated in unstable cardiopulmonary states.',
    },
    reasoningTip: {
      zh: 'PGY 進階寫法：在 Plan 寫明目標強度與安全界線（例：Variable stepping 於 60–75% HRR / RPE 14–15 持續執行，SpO2 < 90% 則休息退階）。',
      en: 'PGY Note: Specify exact intensity window (60–75% HRR / RPE 14–15) plus objective safety stop/regression thresholds in Plan.',
    },
    linkedLessons: [],
  },
};

export function getToolsForLesson(lessonId: number): AssessmentTool[] {
  return Object.values(ASSESSMENT_TOOLS).filter((t) =>
    t.linkedLessons.includes(lessonId as never)
  );
}
