import type { ChallengeCase } from '../types/lab';

export const CH5_CHALLENGES: ChallengeCase[] = [
  {
    id: 'ch5_case_1',
    caseNumber: 1,
    patientLabel: {
      zh: '個案 1 · 66 歲 亞急性左側中風（STS 離座失敗 ＋ 躺到坐床邊移動）',
      en: 'Case 1 · 66yo Subacute Stroke (STS Momentum Failure + Supine-to-Sit)',
    },
    vignette: {
      zh: '左側梗塞第 3 週，早晚從病床起身都需要治療師協助。觀察 ANPT 坐到站測試發現雙腳放得很前面、起始期前傾角度不足且向健側偏斜，屁股剛離床就往後坐回，無法一氣呵成站起。',
      en: '3 weeks post-left stroke. Needs assistance rising from bed/chair. Places feet too far forward, leans insufficiently (~24°) with leftward bias, and sits back down immediately at seat-off.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BI 50/100（躺到坐與起坐需 Mod A）；5xSTS 目前無法不扶手完成（>20 秒基準）。',
        en: 'BI 50/100 (Mod A for supine-to-sit & STS); unable to finish 5xSTS without hand support.',
      },
      strategy: {
        zh: '【ANPT MAT 觀察】準備期足位過前；起始期軀幹前傾幅度不足（僅 ~24°）合併垂直度向左偏；執行期離座瞬間穩定度失衡後坐，躺到坐時亦缺乏節段翻身。',
        en: '[ANPT MAT] Prep: anterior foot placement; Init: insufficient trunk lean (~24°) & leftward verticality bias; Exec: failed seat-off & poor segmental rolling.',
      },
      impairment: {
        zh: '右膝伸 MMT 3-/5、右踝背屈 PROM -5°（限制脛骨前移）；軀幹動態控制 TIS 11/23；右肩無脫位痛。',
        en: 'Right knee ext MMT 3-/5, ankle DF PROM -5° (blocking tibial advancement); TIS 11/23; pain-free right shoulder.',
      },
      resources: {
        zh: '⭐ 認知 JOMAC 完整、能聽懂單步驟口頭線索、健側左側肌力 5/5！',
        en: '⭐ Intact JOMAC cognition, follows verbal cues, 5/5 left limbs!',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'ANPT MAT (2026)',
        result: {
          zh: '起始期前傾幅度不足 (~24°)、垂直度偏左，執行期離座失敗後坐',
          en: 'Insufficient lean amplitude (~24°), leftward verticality bias, failed seat-off',
        },
      },
      {
        toolCode: '5xSTS / 30s CST',
        result: {
          zh: '標準椅高無扶手下離座失敗（需提高椅面＋足位後收退階方能站起）',
          en: 'Failed standard unassisted STS (succeeds only with raised seat + foot tuck Regression)',
        },
      },
      {
        toolCode: 'BI / FIM',
        result: {
          zh: 'BI 50/100（躺到坐與坐到站轉位需中度協助 Mod A）',
          en: 'BI 50/100 (Mod A for supine-to-sit & STS transfers)',
        },
      },
    ],
    step1Problem: {
      id: 'ch5_c1_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（結合 ANPT MAT 構念與 STS 動量轉換力學）',
        en: 'Step 1 · Problem Analysis (Integrating ANPT MAT constructs & STS biomechanics)',
      },
      options: [
        {
          zh: '① 功能受限：坐到站與躺到坐需 Mod A 且離座往左偏坐回（BI 50/100）due to 動態姿勢控制不足（multisystem，含前傾動量與垂直度控制不足）與右踝背屈角度受限；② 姿勢控制分析：動態姿勢控制不足 due to 動態軀幹控制弱（TIS 11/23）與右膝伸無力（3-/5）；③ 損傷關聯：右踝背屈角度受限（ROM limitation, body function） related to 次發性小腿短縮緊繃（PROM -5°, body structure）',
          en: '① Functional: Mod A STS & supine-to-sit with leftward lean/sit-back (BI 50) due to impaired dynamic postural control (multisystem: forward-lean momentum & verticality deficit) & limited ankle DF ROM; ② Postural control: impaired dynamic postural control due to weak dynamic trunk control (TIS 11/23) & R quad weakness (3-/5); ③ Impairment link: limited DF ROM (body function) related to secondary calf shortening/tightness (PROM -5°, body structure)',
        },
        {
          zh: '只因病人懶惰不想起身，肌力與關節角度完全正常',
          en: 'Purely lack of effort with normal strength and PROM',
        },
        {
          zh: '因左手 5/5 肌力太強導致往後倒',
          en: 'Because 5/5 left-side strength pushes patient backward',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '清楚交代「在哪一期（準備/起始/執行）、哪個建構（幅度/垂直度）、為何失敗（動量無法把 CoM 帶入足部 BoS）」，完美接軌 Motor Control 與病歷推理！',
        en: 'Pinpoints exact MAT phases, constructs, and momentum-transfer failure linked to quad/trunk/ankle impairments.',
      },
      conceptTag: { zh: 'Ch5 個案1：STS 動量與 MAT 問題歸因', en: 'Ch5 Case 1: STS & MAT Problem' },
    },
    step2Goal: {
      id: 'ch5_c1_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（明訂椅高條件退階 → 逐步標準化進階目標）',
        en: 'Step 2 · Task-Oriented Goal (Graded seat height Regression → standard STS)',
      },
      options: [
        {
          zh: '3 週內先於微墊高椅面（退階）下以雙腳後收對稱前傾獨立站起，並進展至標準椅高無扶手於 Supervision/Min A 完成 5 次坐到站（5xSTS ≤ 18s）及獨立躺到坐',
          en: 'In 3 wks, rise independently from raised seat with tucked feet first, then progress to standard chair height for 5xSTS ≤18s (Supervision/Min A) & independent supine-to-sit',
        },
        {
          zh: '1 週內能負重 30 公斤深蹲跳 20 下',
          en: 'Perform 20 weighted 30-kg jump squats in 1 week',
        },
        {
          zh: '永遠使用 2 人抬抱離床不再練習起坐',
          en: 'Use 2-person dependent lift permanently',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '把 ANPT 的任務退階／進階階梯寫進短期目標，既安全有成就感又能量化進步（5xSTS）！',
        en: 'Builds graded seat-height progression directly into quantifiable 5xSTS Goals.',
      },
      conceptTag: { zh: 'Ch5 個案1：分階起坐與床邊目標', en: 'Ch5 Case 1: Graded STS Goal' },
    },
    step3Plan: {
      id: 'ch5_c1_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（整合任務退階、踝背屈改善與床邊節段練習）',
        en: 'Step 3 · Plan Alignment (Regressions, DF stretch & segmental bed mobility)',
      },
      options: [
        {
          zh: '① 環境與任務退階：暫調高床/椅面並引導雙腳後收（改善準備期排列、降低力矩需求），配合「鼻子過腳尖」口頭與觸覺前傾提示；② 右小腿軟組織鬆動／牽拉合併承重下踝背屈活動（必要時輔以擺位）增加脛骨前移＋患側承重起坐練垂直對稱；③ 練習側躺屈膝放下小腿之躺到坐節段控制，再逐步調低椅面進階',
          en: '① Raise seat height & tuck feet back (Regression) with "nose over toes" cues; ② calf mobilization/stretching combined with weight-bearing ankle DF mobility for tibial advancement + symmetrical weight-shift STS; ③ segmental supine-to-sit drills, progressively lowering seat height',
        },
        {
          zh: '把椅子降到離地 15 公分低矮軟沙發並要求把雙腳伸直離椅一公尺站起',
          en: 'Lower seat to 15-cm soft sofa with legs stretched 1m forward',
        },
        {
          zh: '只做仰臥直膝抬腿，不做任何起身訓練',
          en: 'Supine SLR only without any transfer or STS practice',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '退階讓病人立刻做得起來、慢拉解決踝緊繃、承重起坐訓練動量轉換、逐步調低椅面完成 Progression——完全零斷鏈！',
        en: 'Combines immediate seat/foot Regression, DF stretch, momentum cues, and gradual seat-lowering Progression.',
      },
      conceptTag: { zh: 'Ch5 個案1：STS 退階與進階處方', en: 'Ch5 Case 1: STS Regression Plan' },
    },
    pgyExtension: {
      id: 'ch5_c1_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：執行坐到站練習時，口頭提示「看前面某目標並想像把鼻子帶到腳尖上方前傾」屬於何種回饋設計？為何比說「右股四頭肌收縮出力 30%」更符合動量轉換？',
        en: '⭐ PGY Extension: Cueing "nose over toes toward target" represents what attentional focus, and why is it superior to "contract quads 30%"?',
      },
      options: [
        {
          zh: '屬高效率之空間目標導向提示（近外部焦點概念），能引導整個系統自發協調前衝水平動量與軀幹/骨盆轉換，避免個案緊繃僵硬（Freezing）只死盯膝蓋導致後坐',
          en: 'An external/goal-directed spatial cue promoting natural whole-body momentum transfer without stiff conscious knee-locking',
        },
        {
          zh: '只是為了讓病人看治療師鞋子',
          en: 'Purely to look at therapist shoes',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '預告連接下一章（Ch 6 動作學習）：目標導向與 External Focus 提示能讓中樞系統自動組織多關節自由度完成起坐！',
        en: 'Bridges cleanly toward Ch 6 motor learning principles on external-focus coordination.',
      },
      conceptTag: { zh: 'PGY：動量提示與注意力焦點連結', en: 'PGY: Momentum Cue Focus' },
    },
  },
  {
    id: 'ch5_case_2',
    caseNumber: 2,
    patientLabel: {
      zh: '個案 2 · 69 歲 慢性腦中風（步態 CPG 髖伸不足 ＋ 轉彎與 7 吋階梯症狀誘發）',
      en: 'Case 2 · 69yo Chronic Stroke (Trailing Hip Limit + Turn & Stair Adaptation)',
    },
    vignette: {
      zh: '左側中風 10 個月，社區平地能走但步態緩慢拖步；家住無電梯 2 樓公寓，反映「走沒多久右腳就甩不大出來、爬一樓梯會氣喘胸悶且轉彎很慢怕撞牆」。',
      en: '10 months post-left stroke living in a walk-up apartment. Reports right swing lag, shortness of breath climbing 1 flight of stairs, and marked slowdown on turns.',
    },
    threeLevelSummary: {
      functional: {
        zh: '10mWT 0.56 m/s（有限社區步行）；6MWT 210m（中途休息 1 次）；FGA 16/30（高跌倒風險）。',
        en: '10mWT 0.56 m/s (limited community); 6MWT 210m (1 rest); FGA 16/30 (high fall risk).',
      },
      strategy: {
        zh: '【ANPT MAT 觀察】步行執行期右終末站立期髖伸角度明顯不足（Trailing limb 缺失）＋右擺盪期平順度頓挫微劃圈；180° 轉彎速度劇降；爬 7 吋階梯至第 6 階誘發呼吸喘（RPE 15/20）。',
        en: '[ANPT MAT] Reduced right trailing hip ext, jerky swing clearance, marked 180° turn slowdown, and dyspnea Symptom Provocation (RPE 15) on 7-inch stairs.',
      },
      impairment: {
        zh: '右髖屈肌緊繃（Thomas Test +12° 限制髖伸）與踝背屈 2/5；站立往後腳轉移承重時右足卸載不完全；心肺有氧耐力下降（6MWT 210m, SpO2 95%→92%）。',
        en: 'Right hip flexor tightness (Thomas +12°) limiting extension, DF 2/5, incomplete limb unloading, and reduced endurance (6MWT 210m, SpO2 95%→92%).',
      },
      resources: {
        zh: '⭐ 認知完整、社區行走動機極高、左側肌力與平衡控制皆佳！',
        en: '⭐ Intact cognition, high home-stair motivation, 5/5 left limb!',
      },
    },
    objectiveFindings: [
      {
        toolCode: '10mWT (ST/DT)',
        result: {
          zh: '單一任務步速 0.56 m/s；雙重任務 0.43 m/s（DTC% 23% 警示）',
          en: 'ST 0.56 m/s; DT 0.43 m/s (DTC% 23%)',
        },
      },
      {
        toolCode: '6MWT',
        result: {
          zh: '210 公尺（中途休 1 次，SpO2 由 95% 降至 92%、喘 RPE 15/20）',
          en: '210 m (1 rest, SpO2 95%→92%, dyspnea RPE 15/20)',
        },
      },
      {
        toolCode: 'FGA',
        result: {
          zh: '16/30 分（轉頭走、窄步與階梯轉向項顯著扣分，≤22 跌倒高風險）',
          en: '16/30 (impaired head-turn, narrow gait & stairs; ≤22 high fall risk)',
        },
      },
    ],
    step1Problem: {
      id: 'ch5_c2_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（整合 CPG 門控缺失、轉彎速度與階梯症狀誘發）',
        en: 'Step 1 · Problem Analysis (CPG gating, turning & symptom provocation)',
      },
      options: [
        {
          zh: '① 功能受限：社區步行與爬樓梯受限伴擺盪頓挫微劃圈、轉彎減速與階梯喘累（10mWT 0.56 m/s, FGA 16/30, 6MWT 210m）due to 動態姿勢與步態控制不足（multisystem）、終末髖伸／擺盪離地受限及心肺耐力下降（RPE 15/20, SpO2 92%）；② 姿勢與動作分析：動態姿勢與擺盪離地受限 due to 踝背屈無力（2/5）與右髖伸展角度受限；③ 損傷關聯：右髖伸展角度受限（ROM limitation, body function） related to 右髖屈肌緊繃短縮（+12°, body structure）',
          en: '① Functional: limited community gait & stairs with jerky swing, slow turns & dyspnea (0.56 m/s, FGA 16, 6MWT 210m) due to impaired dynamic postural/locomotor control (multisystem), limited terminal hip extension/clearance & cardiopulmonary deconditioning (RPE 15/20, SpO2 92%); ② Postural & motor analysis: impaired dynamic locomotor control due to DF weakness (2/5) & limited R hip extension ROM; ③ Impairment link: limited R hip extension ROM (body function) related to R hip flexor tightness/shortening (+12°, body structure)',
        },
        {
          zh: '僅因腳底有長繭需要修指甲',
          en: 'Purely mild heel callus requiring pedicure',
        },
        {
          zh: '只有小腦蚓部眼震導致的眼球問題',
          en: 'Isolated vermis nystagmus only',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '把 CPG 髖伸/卸載原理、ANPT 症狀誘發與三大量表（10mWT / 6MWT / FGA）完整統整成無漏洞的因果陳述！',
        en: 'Unifies CPG gating mechanics, Symptom Provocation, and 10mWT/6MWT/FGA metrics seamlessly.',
      },
      conceptTag: { zh: 'Ch5 個案2：CPG 髖伸＋耐力症狀分析', en: 'Ch5 Case 2: CPG & Symptom Problem' },
    },
    step2Goal: {
      id: 'ch5_c2_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（兼顧步速社區門檻、爬梯安全與耐力）',
        en: 'Step 2 · Task-Oriented Goal (Community gait speed, stair safety & endurance)',
      },
      options: [
        {
          zh: '4 週內於單手扶欄杆（退階策略）安全上下 1 層樓梯且喘度維持 RPE ≤12（SpO2 ≥93%），同時 10mWT 提升至 ≥0.72 m/s、FGA ≥20/30、6MWT ≥260 公尺',
          en: 'In 4 wks, safely ascend/descend 1 flight with single handrail at RPE ≤12 (SpO2 ≥93%), increasing 10mWT ≥0.72 m/s, FGA ≥20 & 6MWT ≥260m',
        },
        {
          zh: '2 週內不喘氣衝刺跑上 101 大樓 50 層',
          en: 'Sprint 50 floors without breathing heavily in 2 weeks',
        },
        {
          zh: '永久不准踏出家門也不准爬樓梯',
          en: 'Ban stair climbing permanently',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '同時涵蓋返家實務功能（扶欄爬 1 層樓梯＋安全 RPE/SpO2）與步速／耐力達真實臨床進步之量化指標！',
        en: 'Aligns home-return stair safety (vitals/RPE) with clinically meaningful 10mWT/6MWT/FGA targets.',
      },
      conceptTag: { zh: 'Ch5 個案2：步態階梯與心肺整合目標', en: 'Ch5 Case 2: Integrated Mobility Goal' },
    },
    step3Plan: {
      id: 'ch5_c2_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（解鎖 CPG 髖伸卸載 ＋ 分段調適處方）',
        en: 'Step 3 · Plan Alignment (CPG hip ext/unloading + stair/cardio adaptation)',
      },
      options: [
        {
          zh: '① 延展緊繃右髖屈肌並合併承重主動終末髖伸訓練＋跑步機或平地刻意誘導「跨步後側髖伸超過 10° 與重心轉移卸載」（重啟 CPG 擺盪）；② 180° 頭帶身轉彎＋轉頭步行進階練 FGA；③ 間歇階梯（扶欄退階與控制上下階離心速度）併行有氧耐力訓練及 SpO2/RPE 監測',
          en: '① Hip flexor lengthening paired with active weight-bearing trailing hip extension (>10°) & limb unloading (CPG swing cue); ② head-leading 180° turn & head-turn FGA progression; ③ interval stair training (handrail Regression + eccentric descent) with SpO2/RPE pacing',
        },
        {
          zh: '只做坐姿膝蓋踢沙包，禁止任何跨步與階梯訓練',
          en: 'Seated knee kicks only; prohibit stepping and stairs',
        },
        {
          zh: '強迫個案憋氣連爬 5 層樓直到昏倒',
          en: 'Force breath-holding stair climb up 5 flights continuously',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '完整串聯「髖屈緊繃→髖伸與卸載訓練→CPG 擺盪」、「轉頭轉彎→FGA」、「喘累→間歇階梯與血氧監測」三大對應軸！',
        en: 'Directly addresses hip tightness/CPG gating, turn/head-turn adaptation, and cardiopulmonary stair pacing.',
      },
      conceptTag: { zh: 'Ch5 個案2：CPG 步態與階梯調適計畫', en: 'Ch5 Case 2: CPG & Stair Plan' },
    },
    pgyExtension: {
      id: 'ch5_c2_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：針對這位右腳踝背屈僅 2/5 且爬梯喘累個案，上下 7 吋階梯時的「領先腳安全策略（Good leg up, Bad leg down）」與離心控制重點為何？',
        en: '⭐ PGY Extension: For this patient with 2/5 right ankle DF, what is the biomechanical rationale behind "Good leg up, Bad leg down" during stair negotiation?',
      },
      options: [
        {
          zh: '上樓由健側（左腳）向心登階撐起全身重量，下樓則由健側在上方執行「離心緩降控制」讓患側先下踏；因離心緩慢下放不衝擊膝關節，最能在體能與遠端肌力未足前安全返家',
          en: 'Sound leg concentrically lifts body upstairs and eccentrically lowers body weight while affected leg descends first—maximizing safety before paretic eccentric strength recovers',
        },
        {
          zh: '只是因為左腳穿的鞋子比較好看',
          en: 'Purely aesthetic shoe preference',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '結合「好上壞下」的生物力學離心保護原則＋階段性雙腳交替進階條件，這才是返家出院準備的黃金實務推理！',
        en: 'Pairs sound-leg concentric/eccentric safety rules with clear criteria for future step-over-step progression.',
      },
      conceptTag: { zh: 'PGY：好上壞下登階生物力學', en: 'PGY: Stair Biomechanics' },
    },
  },
  {
    id: 'ch5_case_3',
    caseNumber: 3,
    patientLabel: {
      zh: '個案 3 · 58 歲 亞急性左側中風上肢受損（ANPT 取杯倒水 ＋ BBT 14 塊 ＋ FMA-UE 36/66）',
      en: 'Case 3 · 58yo Subacute Stroke UE (ANPT Cup-Pour + BBT 14 + FMA-UE 36/66)',
    },
    vignette: {
      zh: '左側中風第 5 週，右手已經能抓起東西但非常卡頓。執行 ANPT「6 吋取杯倒物」時，發現肩胛會太早聳起、整個人把身體往前趴過去用胸口帶手臂摸杯子，手部移動一頓一頓且快撞到杯子才張開虎口。',
      en: '5 weeks post-stroke. Can grasp objects clumsily. During ANPT 6-inch cup-pour, exhibits early scapular hike, heavy forward trunk lean compensation, jerky reach, and late hand preshaping.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BBT 箱塊測試：右手 14 塊/分（健側左手 64 塊/分）；拿水杯進食需輔助或容易撞翻。',
        en: 'BBT: Right 14 blocks/min (Left 64/min); cup drinking & manipulation clumsy/unreliable.',
      },
      strategy: {
        zh: '【ANPT MAT 取杯觀察】起始期右肩早聳；執行期以大幅「軀幹前傾排列代償」代替伸肘，Transport 速度多峰不平順（Smoothness↓），手部預塑形延遲（Sequencing & Timing）。',
        en: '[ANPT MAT Cup] Early shoulder hike, excessive forward trunk lean (Alignment), jerky transport (Smoothness↓), and delayed preshaping.',
      },
      impairment: {
        zh: 'FMA-UE 36/66 分（中度協同綁定：肩屈＋伸肘部分萌芽但需脫離屈曲協同，手指群體伸展釋放僅 1/2）；肘屈肌 MAS 1+；表層觸覺與本體覺完整！',
        en: 'FMA-UE 36/66 (moderate synergy coupling; incomplete hand release); elbow flexor MAS 1+; intact light touch & proprioception!',
      },
      resources: {
        zh: '⭐ 手部感覺保留完整（可練 Grip-Load 精準度）、FMA-UE 36/66 具良好真實恢復潛力、認知清楚！',
        en: '⭐ Intact sensation (supports grip-load tuning), moderate 36/66 FMA-UE recovery potential & intact cognition!',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'ANPT MAT (2026)',
        result: {
          zh: '取杯倒物呈現肩早聳、軀幹前傾排列代償、運輸不平順與虎口預塑形延遲',
          en: 'Shoulder hike, trunk lean compensation, jerky transport & late preshaping on cup task',
        },
      },
      {
        toolCode: 'BBT',
        result: {
          zh: '右手 14 塊/分（健側 64 塊/分；抓握釋放動作慢且易疲勞）',
          en: 'Right 14 blocks/min (Left 64/min; slow release)',
        },
      },
      {
        toolCode: 'FMA-UE',
        result: {
          zh: '36/66 分（中度協同限制，手指張開與伸肘協調未完全分離）',
          en: '36/66 pts (moderate synergy coupling; incomplete finger release & elbow extension)',
        },
      },
    ],
    step1Problem: {
      id: 'ch5_c3_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（串聯 ANPT 取杯質性、BBT 效率與 FMA-UE 協同）',
        en: 'Step 1 · Problem Analysis (Linking ANPT cup quality, BBT & FMA-UE)',
      },
      options: [
        {
          zh: '① 功能受限：右手拿杯與手部操作效率嚴重受限並伴肩早聳與軀幹前傾代償（BBT 14 塊/分）due to 伸手運輸／預塑形時序不足與遠端握放控制受限；② 單系統動作損傷：伸手運輸與伸肘／張指釋放控制受限 due to 中度屈曲協同綁定、選擇性控制不足（FMA-UE 36/66）與輕度肘屈高張（MAS 1+）',
          en: '① Functional: impaired right UE manipulation with shoulder hike & trunk lean compensation (BBT 14/min) due to jerky transport, delayed preshaping & poor distal release; ② Motor impairments: reach-grasp control deficit due to moderate flexor synergy, poor selectivity (FMA-UE 36/66) & mild elbow flexor spasticity (MAS 1+)',
        },
        {
          zh: '因為指尖完全沒有任何感覺所以捏爆紙杯',
          en: 'Due to total sensory loss crushing paper cups',
        },
        {
          zh: '單純因為左手 64 塊太慢',
          en: 'Solely because left BBT 64 is too slow',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '完整融合 ANPT 取杯（Strategy）、BBT 14（Activity）與 FMA-UE 36/66（Impairment），是上肢神經病歷的黃金結構！',
        en: 'Synthesizes ANPT cup quality, BBT score, and FMA-UE impairment cleanly.',
      },
      conceptTag: { zh: 'Ch5 個案3：上肢取杯 BBT/FMA-UE 歸因', en: 'Ch5 Case 3: UE Cup/BBT Problem' },
    },
    step2Goal: {
      id: 'ch5_c3_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（採用 BBT MDC 與無代償取杯標準）',
        en: 'Step 2 · Task-Oriented Goal (BBT MDC + trunk-aligned cup pour)',
      },
      options: [
        {
          zh: '3 週內於椅背靠緊限制過度軀幹前傾下，能平順完成近距離桌面取杯倒水且虎口於移動中及時預塑形，並將右手 BBT 提升至 ≥21 塊/分（超越 MDC 5.5 塊，進步 ≥6 塊）',
          en: 'In 3 wks, pour cup smoothly with earlier preshaping under light trunk restraint, boosting right BBT to ≥21 blocks/min (exceeding 5.5-block MDC)',
        },
        {
          zh: '1 週內右手 BBT 必須立刻超越正常青年達到 90 塊/分',
          en: 'Reach 90 blocks/min in 1 week',
        },
        {
          zh: '禁止右手觸摸任何日常生活水杯',
          en: 'Prohibit touching any cup with right hand',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: 'BBT ≥21 塊符合中風最小可偵測變化值（MDC ~5.5 塊/分，進步 ≥6 塊即超越量測誤差），搭配減少軀幹排列代償，既真實恢復又可明確追蹤！',
        en: 'Pairs evidence-based BBT MDC (~5.5 blocks/min; ≥+6 blocks) with trunk-aligned reach quality.',
      },
      conceptTag: { zh: 'Ch5 個案3：BBT MDC 與取杯目標', en: 'Ch5 Case 3: BBT MDC Goal' },
    },
    step3Plan: {
      id: 'ch5_c3_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（如何用退階＋軀幹約束逼出 Transport 與 Preshaping？）',
        en: 'Step 3 · Plan Alignment (Distance Regression + trunk restraint for reach coupling)',
      },
      options: [
        {
          zh: '① 輕度軀幹約束／靠背（抑制前傾排列代償）＋ 先執行距離退階（杯子拉近桌前、改採粗大易握杯身），高重複誘導肩前屈＋伸肘平順運輸；② 結合桌面不同大小積木/木塊釋放訓練提前誘發 Preshaping 張指時序；③ 逐步將水杯放回標準 6 吋外距離進階（Progression）',
          en: '① Mild trunk restraint/backrest + initial cup distance/size Regression to drive smooth shoulder-elbow transport; ② multi-width grasp/release tasks (BBT-style) to prime earlier preshaping; ③ progressively advance cup distance beyond arm length',
        },
        {
          zh: '叫病人把椅子移離桌子更遠（1 公尺外）盡全力彎腰用嘴巴含水杯',
          en: 'Move chair 1m away and bend trunk maximally',
        },
        {
          zh: '每天只做被動手腕按摩 40 分鐘不做任何抓握任務',
          en: 'Passive wrist massage only without active grasping',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '「先縮短杯距退階＋限制軀幹代償 → 同時誘發伸肘 Transport 與提早 Preshaping 張開 → 逐步拉遠距離進階」，完美發揮 FMA-UE 36/66 與完整感覺的恢復潛能！',
        en: 'Distance Regression + trunk restraint turns 36/66 FMA-UE recovery potential into smoother transport and earlier preshaping.',
      },
      conceptTag: { zh: 'Ch5 個案3：距離退階＋限制代償計畫', en: 'Ch5 Case 3: Reach Recovery Plan' },
    },
    pgyExtension: {
      id: 'ch5_c3_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：日後將這位個案的取杯錄影放進 PT-3D-MAT 實作系統比對 3D 骨架時，若 3D 報表顯示他仍出現「初期聳肩（Early scapular hike）」與「執行期多峰抖動」，哪一項任務條件調整能最直接檢查「是不是桌面擺位高度不當」？',
        en: '⭐ PGY Extension: When reviewing this patient’s 3D skeleton in PT-3D-MAT, early scapular hike & jerky reach appear—which environmental modification tests if table/object height is driving the compensation?',
      },
      options: [
        {
          zh: '執行環境高度調整（降低桌面／改採低高度起始桌面與前置近距離目標），觀察肩胛過早代償是否立即減緩，進而在 Plan 寫明精確桌高條件',
          en: 'Perform an environmental height Regression (lower table height & closer target) to test if scapular elevation drops immediately, specifying exact surface heights in Plan',
        },
        {
          zh: '把水杯架在頭頂上方 50 公分高處測試',
          en: 'Raise cup 50 cm above head height',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '這正是理論網與 PT-3D-MAT 實作課的最高結合：用數據抓到排列/平順度異常 → 立刻改環境高度測試假說 → 寫出精確處方！',
        en: 'Directly links 3D kinematic observation to environmental hypothesis testing and precision charting.',
      },
      conceptTag: { zh: 'PGY：3D-MAT 肩胛排列與桌高假說', en: 'PGY: 3D-MAT Surface Height Testing' },
    },
  },
];
