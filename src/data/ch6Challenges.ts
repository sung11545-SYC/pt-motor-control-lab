import type { ChallengeCase } from '../types/lab';

export const CH6_CHALLENGES: ChallengeCase[] = [
  {
    id: 'ch6_case_1',
    caseNumber: 1,
    patientLabel: {
      zh: 'Case 1｜急性左腦中風第 6 天：認知期起坐動量學習與疲勞管理（合成案例）',
      en: 'Case 1 | Day-6 Acute L CVA: Cognitive-Stage STS Learning & Fatigue Control',
    },
    vignette: {
      zh: '62 歲男性（急性左側中大腦動脈梗塞第 6 天，生命徵象穩定；輕度右側偏癱、無明顯失語）。處於動作學習「認知期」，5xSTS 於標準 43 cm 椅無法獨立離座（起始期前傾不足且易向後坐回），連續嘗試 5 次即顯疲倦呼吸變喘（RPE 14/20）。PSFS 自選目標「自己從床邊／馬桶站起來不靠家人抱」（目前 2/10）。',
      en: '62M, day-6 acute L MCA stroke (vitals stable, mild R hemiparesis, intact language). Cognitive stage: cannot clear 43 cm chair on 5xSTS (falls back at seat-off), fatigues quickly (RPE 14/20 after 5 trials). PSFS goal: standing from bed/toilet unaided (2/10).',
    },
    objectiveFindings: [
      {
        toolCode: '5xSTS',
        result: {
          zh: '標準 43 cm 椅無法獨立離座（起始期前傾不足回跌），嘗試 5 次即 Borg RPE 14/20',
          en: 'Unable to clear 43 cm chair independently (posterior sit-back); RPE 14/20 by 5th attempt',
        },
      },
      {
        toolCode: 'PSFS',
        result: {
          zh: '「自己從床邊／馬桶站起不靠家人抱」2/10 分（高度動機與顯著性）',
          en: '"Stand from bed/toilet without family lift" 2/10 (high patient salience)',
        },
      },
      {
        toolCode: 'Learning Stage',
        result: {
          zh: 'Fitts & Posner 認知期（Cognitive）：認知清晰，但疲勞後動作控制迅速惡化',
          en: 'Cognitive Stage: intact comprehension, rapid motor breakdown under fatigue',
        },
      },
    ],
    threeLevelSummary: {
      functional: {
        zh: '無法由標準 43 cm 椅獨立站起，PSFS 轉位項目 2/10，易於第 5 次試作時出現疲勞（RPE 14/20）。',
        en: 'Unable to stand independently from 43 cm chair (PSFS 2/10); fatigues by 5th attempt (RPE 14/20).',
      },
      strategy: {
        zh: '處於認知期探索：起坐動量時序未穩，疲勞後軀幹前傾與對稱承重急速惡化。',
        en: 'Early cognitive trial-and-error; forward lean and bilateral loading deteriorate sharply with fatigue.',
      },
      impairment: {
        zh: '右伸膝肌力不足、水平動量轉換不熟練；心肺早期耐力有限。',
        en: 'Right extensor weakness, uncalibrated STS momentum coupling, and low early endurance.',
      },
      resources: {
        zh: '認知理解清楚、動機極高（PSFS 明確）；搭配椅高退階與適度休息可安全保留動量連續性。',
        en: 'Intact cognition and strong PSFS motivation; responds safely to chair-height Regression + distributed rest.',
      },
    },
    step1Problem: {
      id: 'ch6_c1_s1',
      prompt: {
        zh: 'Step 1 · Problem Formulation（定位學習階段、練習負荷與高耦合限制）',
        en: 'Step 1 · Problem Formulation (Learning stage, fatigue load & STS coupling)',
      },
      options: [
        {
          zh: '① 功能受限：標準 43 cm 椅獨立轉位起坐失敗且易後跌（PSFS 2/10）due to 動態姿勢與動量轉換控制不足（multisystem）及早期疲勞耐受度低（5 次即 RPE 14/20）；② 姿勢與動作分析：起始動量轉換不足 due to 認知期前傾時序未熟練與右伸膝肌力不足',
          en: '① Functional: failed independent 43 cm STS transfers with posterior sit-back (PSFS 2/10) due to impaired dynamic postural/momentum control (multisystem) & rapid fatigue (RPE 14/20 at 5 reps); ② Postural & motor analysis: impaired initial momentum transfer due to uncalibrated cognitive-stage lean timing & R knee extensor weakness',
        },
        {
          zh: '病人不配合且大腿肌力永久喪失，需完全放棄坐到站練習',
          en: 'Poor cooperation and permanent leg weakness requiring complete cessation of STS',
        },
        {
          zh: '因手部抓握太弱導致站不起來',
          en: 'Weak finger pinch prevents standing up',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '把「認知期試誤特性＋早期疲勞界線＋Ch 5 動量離座機制」合寫進 Problem，就能直接推出對應的練習結構！',
        en: 'Links cognitive-stage learning state, fatigue threshold, and Ch 5 seat-off mechanics directly to practice design.',
      },
      conceptTag: { zh: 'Ch6 個案1：認知期問題整合', en: 'Ch6 Case 1: Problem Link' },
    },
    step2Goal: {
      id: 'ch6_c1_s2',
      prompt: {
        zh: 'Step 2 · Goal（納入「無提示獨立保留 Retention」與 PSFS 顯著性指標）',
        en: 'Step 2 · Goal (Uncued Retention + PSFS Salience Target)',
      },
      options: [
        {
          zh: '2 週內於無口頭或觸覺提醒下，在 48 cm 椅高獨立完成 5 次對稱前傾起坐（全程 RPE ≤ 12），且 PSFS「床邊／馬桶起身」達 ≥ 5/10',
          en: 'In 2 wks, complete 5 independent uncued STS repetitions symmetrically from a 48 cm seat (RPE ≤ 12) and reach PSFS ≥ 5/10',
        },
        {
          zh: '在治療師每下大喊並扶腰協助下做完 10 次坐站（不設無提醒測驗）',
          en: 'Complete 10 STS trials under continuous therapist waist-hold and loud every-rep shouting',
        },
        {
          zh: '1 週內仰臥抬腿能撐住 20 公斤沙包',
          en: 'Hold 20-kg ankle weight during supine SLR within 1 week',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '明確排除治療師拐杖提醒（考驗 Retention）、控制疲勞上限（RPE ≤ 12），並綁定個案重視的 PSFS（Salience）！',
        en: 'Requires uncued Retention, enforces safe fatigue cap, and tracks patient-selected PSFS.',
      },
      conceptTag: { zh: 'Ch6 個案1：保留與顯著性目標', en: 'Ch6 Case 1: Retention Goal' },
    },
    step3Plan: {
      id: 'ch6_c1_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（五要素：Blocked / Distributed / 簡化整體＋回饋退場規劃）',
        en: 'Step 3 · Plan Alignment (5-Element Cognitive-Stage STS Plan)',
      },
      options: [
        {
          zh: '採 Blocked＋Distributed 分散練習（每組 4–5 下組間休 60s）× 簡化整體起坐（先調高椅面至 50cm 退階＋雙腳後收保留動量）；搭配外在焦點口令「朝前方目標點傾身、把地板穩穩踩實站起」，KP 回饋由初期 70% 漸減至 30%；若連續 2 回在 50cm 無失衡且 RPE ≤ 12 則降椅高 2cm 進階並轉為 Variable 練習',
          en: 'Blocked + Distributed (4–5 reps, 60s rest) × Simplified Whole STS (50 cm raised chair + tucked feet Regression); External cue ("lean toward the forward target and push the floor straight down") with KP faded 70%→30%; lower chair 2 cm & shift to Variable once 2 sessions pass smoothly at RPE ≤ 12',
        },
        {
          zh: '立即採 Random 切換 5 種高低凳子並 Massed 連續做到 30 次不休息',
          en: 'Immediate Random 5-height stools with Massed 30 non-stop reps',
        },
        {
          zh: '拆分成只練仰臥屈髖屈膝兩週，完全不練坐到站',
          en: 'Break into isolated supine hip/knee flexion only for 2 weeks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '急性認知期與高疲勞個案以 Blocked＋Distributed＋簡化整體保護動量品質，並事先寫好 Faded 退場與降椅進階門檻！',
        en: 'All 5 Plan elements addressed: safe regression, fatigue spacing, simplified whole coupling, external cue fade-out, and objective progression rule.',
      },
      conceptTag: { zh: 'Ch6 個案1：五要素認知期處方', en: 'Ch6 Case 1: 5-Element Plan' },
    },
    pgyExtension: {
      id: 'ch6_c1_pgy',
      prompt: {
        zh: '⭐ PGY 進階挑戰：依 Guadagnoli & Lee 挑戰點架構（Challenge Point），為何第 6 天不宜直接用 Random 練習，何時代表該把挑戰點推進至 Variable（不同椅高與馬桶模擬）？',
        en: '⭐ PGY Challenge: Using Challenge Point Framework, why avoid premature Random practice at Day 6 and what objective criterion triggers progression to Variable practice?',
      },
      options: [
        {
          zh: '第 6 天功能性任務難度已近上限（離座失敗＋RPE 14），再加 Random 脈絡干擾會造成認知／疲勞過載；待 50cm 簡化整體起坐於無肢體接觸提醒下穩定達 5×3 組且 RPE ≤ 12 時，才表示最適挑戰點上移，應切換 Variable＋Faded 回饋',
          en: 'Day-6 functional difficulty is already near ceiling (seat-off fail + RPE 14), so Random interference causes overload; once 3×5 unassisted 50 cm trials succeed cleanly at RPE ≤ 12, progress challenge point to Variable heights + Faded feedback',
        },
        {
          zh: 'Challenge Point 只適用於奧運選手，中風病人永遠只需要 Blocked 到出院',
          en: 'Challenge Point applies only to athletes; stroke patients stay Blocked until discharge',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '精準拿捏最適挑戰點：先以退階維持成功經驗與表徵形成，再隨技能與耐力提升動態切換為變異與隨機遷移！',
        en: 'Correctly calibrates Functional Task Difficulty per Guadagnoli & Lee (2004).',
      },
      conceptTag: { zh: 'PGY：挑戰點與動態進階', en: 'PGY: Challenge Point' },
    },
  },
  {
    id: 'ch6_case_2',
    caseNumber: 2,
    patientLabel: {
      zh: 'Case 2｜亞急性右腦中風第 10 週：社區步行 HIGT 高強度與遷移處方（合成案例）',
      en: 'Case 2 | 10-Wk Subacute R CVA: Community Gait HIGT & Transfer Plan',
    },
    vignette: {
      zh: '55 歲女性（右側大腦梗塞後第 10 週，處於「連結期」；經醫師評估無不穩定心肺疾病）。治療室內平地直線步行穩（10mWT 0.68 m/s、RPE 僅 10/20），但到戶外柏油斜坡、閃避行人或轉彎時步態頓挫且左下肢終末髖伸不足；PSFS 目標「自己走去巷口公園並買早餐回家」（目前 3/10）。',
      en: '55F, 10 wks post R CVA (Associative stage; MD cleared for exercise, no unstable cardiopulmonary disease). Steady indoors (10mWT 0.68 m/s, RPE 10/20), yet stalls with short L trailing hip extension on outdoor slopes, obstacles & turns. PSFS goal: walk to neighborhood park/shop (3/10).',
    },
    objectiveFindings: [
      {
        toolCode: '10mWT',
        result: {
          zh: '室內直線 0.68 m/s（僅屬有限社區步行能力），治療時 Borg RPE 僅 10/20',
          en: 'Indoor corridor 0.68 m/s (limited community speed), therapy RPE only 10/20',
        },
      },
      {
        toolCode: 'ANPT MAT',
        result: {
          zh: '開放坡道／轉彎執行期左終末髖伸不足、擺盪平順度頓挫，無心血管紅旗禁忌',
          en: 'Execution phase on outdoor slopes/turns: short L trailing hip ext & jerky swing; MD cleared',
        },
      },
      {
        toolCode: 'PSFS',
        result: {
          zh: '「自己走去巷口公園並買早餐回家」3/10 分',
          en: '"Walk to neighborhood park & buy breakfast" 3/10',
        },
      },
    ],
    threeLevelSummary: {
      functional: {
        zh: '10mWT 0.68 m/s（室內低強度 RPE 10），戶外複雜環境步行遷移嚴重不足（PSFS 3/10）。',
        en: '10mWT 0.68 m/s (low indoor RPE 10); fails to transfer to open outdoor terrains (PSFS 3/10).',
      },
      strategy: {
        zh: '封閉平地表現穩，遇 180° 轉彎、斜坡或閃避干擾時缺乏即時調適變異。',
        en: 'Stable in closed corridors, but lacks adaptive variability on turns, slopes, and obstacle avoidance.',
      },
      impairment: {
        zh: '左終末站立期髖伸不足影響 CPG 擺盪輸入，且長期低強度慢步未能達驅動神經可塑性門檻。',
        en: 'Insufficient L trailing hip extension (CPG input) compounded by chronic under-dosed training intensity.',
      },
      resources: {
        zh: '醫療篩檢穩定無心肺禁忌、認知清晰、具備獨立站走基礎，適合推進 Random＋Variable HIGT。',
        en: 'Cardiopulmonary clearance, intact cognition, and solid baseline stance—ideal for Random/Variable HIGT.',
      },
    },
    step1Problem: {
      id: 'ch6_c2_s1',
      prompt: {
        zh: 'Step 1 · Problem Formulation（點出「低強度 Constant 平台期」與遷移不足主因）',
        en: 'Step 1 · Problem Formulation (Identifying Low-Intensity / Closed-Env Plateau)',
      },
      options: [
        {
          zh: '① 功能受限：社區開放環境步行速度與遷移受限（10mWT 0.68 m/s、PSFS 3/10）due to 動態步態控制與開放環境調適不足（multisystem）；② 姿勢與動作分析：動態步態控制不足 due to 左終末站立期髖伸與轉彎調適不足，且原訓練處方長期停於低強度（RPE 10）與封閉固定走廊（Constant/Blocked），未達神經可塑性刺激門檻',
          en: '① Functional: limited community gait speed & open-env transfer (10mWT 0.68 m/s, PSFS 3/10) due to impaired dynamic gait control & open-env adaptation (multisystem); ② Postural & motor analysis: impaired dynamic gait control due to poor L trailing hip ext/turn adaptation, compounded by chronic low-intensity (RPE 10), closed Constant/Blocked practice lacking neuroplastic challenge',
        },
        {
          zh: '因為治療室地面材質太新導致小腦急性發炎',
          en: 'New clinic floor tiles caused acute cerebellar inflammation',
        },
        {
          zh: '病人已經 0.68 m/s 不可能再進步，應永久限制只走室內',
          en: 'Gait has reached absolute ceiling at 0.68 m/s; confine indoors permanently',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '看穿治療室平台期往往不是「病人不行」，而是處方停在舒適圈（RPE 10＋Constant 平地）！',
        en: 'Recognizes therapy plateau as an under-dosed Constant/Blocked prescription rather than patient ceiling.',
      },
      conceptTag: { zh: 'Ch6 個案2：平台期原因歸因', en: 'Ch6 Case 2: Plateau Audit' },
    },
    step2Goal: {
      id: 'ch6_c2_s2',
      prompt: {
        zh: 'Step 2 · Goal（設定邁入社區步行速度 0.85 m/s 與戶外遷移目標）',
        en: 'Step 2 · Goal (Community Speed Threshold & Outdoor Transfer)',
      },
      options: [
        {
          zh: '4 週內於無治療師提示下 10mWT 達 ≥ 0.85 m/s，且能手提 1 公斤輕物於戶外平緩坡道與 180° 轉彎連續步行不頓挫，PSFS 達 ≥ 6/10',
          en: 'In 4 wks uncued, achieve 10mWT ≥ 0.85 m/s and negotiate outdoor gentle slopes, 180-deg turns carrying 1 kg load smoothly with PSFS ≥ 6/10',
        },
        {
          zh: '永遠只在安靜治療室平行桿內走 5 公尺',
          en: 'Walk 5 m inside parallel bars only',
        },
        {
          zh: '在治療師每一步喊左腳抬高下走 10 公尺',
          en: 'Walk 10 m with therapist calling every step',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '對齊社區步行切點（≥0.80–0.85 m/s）、開放情境雙重提物遷移及 PSFS MDC（≥ 3 分進步）！',
        en: 'Targets community speed, open-environment transfer, and meaningful PSFS gain.',
      },
      conceptTag: { zh: 'Ch6 個案2：社區遷移目標', en: 'Ch6 Case 2: Community Goal' },
    },
    step3Plan: {
      id: 'ch6_c2_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（整合 Random + Variable + OPTIMAL 外在焦點與 Bandwidth 回饋）',
        en: 'Step 3 · Plan Alignment (Random/Variable + OPTIMAL External Cue + Bandwidth)',
      },
      options: [
        {
          zh: '轉為 Random＋Variable 開放情境步行（隨機交替跨 10 cm 障礙、180° 轉彎、戶外斜坡與提輕袋）；給予 OPTIMAL 外在焦點口令「用左前腳掌把地板往後推開踩向前面目標線」改善終末髖伸；採 Bandwidth 頻寬回饋（僅步幅短 >20% 才提醒），連兩回穩定即再縮短組間休與加轉頭干擾進階',
          en: 'Shift to Random + Variable open-env walking (10 cm obstacles, 180-deg turns, slopes, carrying light bag); OPTIMAL External cue ("push floor behind you toward forward line"); Bandwidth feedback (>20% error threshold); progress with reduced rest & head-turns',
        },
        {
          zh: '繼續安靜走廊直線慢走並每一步口頭提醒「收縮左臀大肌 12 度」',
          en: 'Continue quiet corridor straight walking with 100% internal cueing ("contract glutes 12 deg")',
        },
        {
          zh: '停掉走路訓練，改做躺床腿部推舉機 30 分鐘',
          en: 'Stop walking and switch to 30 min supine leg press',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '五要素俱全：任務走向開放變異、Random 提取提升遷移、地板推蹬外在焦點解鎖 CPG 髖伸，再配 Bandwidth 防依賴！',
        en: 'Complete 5-element Plan connecting Ch 5 CPG trailing hip ext to Ch 6 Random/Variable + OPTIMAL + Bandwidth.',
      },
      conceptTag: { zh: 'Ch6 個案2：遷移與外在焦點處方', en: 'Ch6 Case 2: Transfer Plan' },
    },
    pgyExtension: {
      id: 'ch6_c2_pgy',
      prompt: {
        zh: '⭐ PGY 進階挑戰：參酌 Hornby 等（2020 JNPT 慢性期步態臨床指引）與亞急性高強度實證，若要對此經醫療篩檢穩定之亞急性第 10 週個案導入 HIGT 促進神經可塑性，下列哪組生理強度監測與安全停損（Symptom Provocation）規範才完整正確？',
        en: '⭐ PGY Challenge (Hornby et al. 2020 JNPT & subacute HIGT evidence): Which HIGT dosing & cardiovascular safety-stop specification is evidence-based and complete for this medically cleared subacute patient?',
      },
      options: [
        {
          zh: '說明 Hornby (2020 CPG) 原係針對慢性期（>6 個月）強烈建議 60–80% HRR（70–85% HRmax 或 Borg RPE 14–17）；延伸至本案醫療篩檢穩定之亞急性期時，可在任務特異高重複跨步達成 60–75% HRR（70–85% HRmax 或 Borg RPE 14–16）並全程監測 HR、BP、SpO2 與症狀誘發——若出現 SpO2 < 90%、胸痛、頭暈或血壓異常飆升則立即降階休息停損',
          en: 'Note that Hornby (2020 CPG) targets chronic (>6 mo) at 60–80% HRR (70–85% HRmax / Borg RPE 14–17); extending carefully to this medically cleared subacute case, perform high-step volume at 60–75% HRR (70–85% HRmax / Borg RPE 14–16) with continuous HR/BP/SpO2 & Symptom Provocation monitoring—halt/regress if SpO2 < 90%, chest pain, dizziness, or abnormal BP spike',
        },
        {
          zh: '不必評估心肺狀況，直接叫所有病人衝刺跑跑到 RPE 20 到昏倒才算有強度',
          en: 'Skip medical screening and sprint all patients to RPE 20 until exhaustion',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '精準區分 Hornby (2020 JNPT CPG) 之慢性期（>6 個月）適用範圍與亞急性延伸（Hornby 等 2016/2019），並落實 ANPT Symptom Provocation 安全護欄，展現 PGY 級嚴謹臨床推理！',
        en: 'Distinguishes the chronic (>6 mo) primary scope of Hornby (2020 CPG) from screened subacute HIGT trials (Hornby 2016/2019) while enforcing cardiopulmonary safety-stop rules.',
      },
      conceptTag: { zh: 'PGY：HIGT 高強度與安全界線', en: 'PGY: HIGT & Safety Stops' },
    },
  },
  {
    id: 'ch6_case_3',
    caseNumber: 3,
    patientLabel: {
      zh: 'Case 3｜PD H&Y III 期合併輕中度工作記憶退化：內隱學習與居家遷移（合成案例）',
      en: 'Case 3 | PD H&Y III + Working-Memory Deficit: Implicit Learning & Home Transfer',
    },
    vignette: {
      zh: '73 歲男性（PD Hoehn & Yahr III 期，ON 期服藥穩定），合併輕中度執行功能與工作記憶下降（只能記住 1–2 項簡單提示）。日前治療師曾教他「起身前背誦 5 個關節動作步驟」，結果個案一站起來就出現步態凍結（Freezing of Gait, FOG），家屬回報在臥室門口與客廳轉彎最常卡住且跌倒風險高（PSFS 2/10）。',
      en: '73M, PD H&Y III (ON state), mild-moderate executive/working-memory decline (retains max 1–2 cues). Freezes immediately when forced to recite 5 internal joint steps; caregiver reports frequent doorway/turn freezing at home (PSFS 2/10).',
    },
    objectiveFindings: [
      {
        toolCode: 'H&Y / 5xSTS',
        result: {
          zh: 'PD H&Y III 期（ON 期）；5xSTS 18s，起走／門口轉彎步態凍結（FOG）',
          en: 'PD H&Y III (ON); 5xSTS 18s with doorway & turn freezing episodes',
        },
      },
      {
        toolCode: 'Cognition Screen',
        result: {
          zh: '工作記憶下降（最多複誦 1–2 項提示）；背 5 步驟立即加劇步態凍結',
          en: 'Reduced working memory (max 1–2 steps); 5-step rule memorization worsens freezing',
        },
      },
      {
        toolCode: 'PSFS',
        result: {
          zh: '「自己安全從臥室走出客廳上廁所」2/10 分；對地面鮮豔橫線反應佳',
          en: '"Walk safely from bedroom to bathroom" 2/10; steps cleanly over bright floor strips',
        },
      },
    ],
    threeLevelSummary: {
      functional: {
        zh: '居家門檻與客廳轉彎頻繁出現步態凍結，無法於高認知規則記憶下獨立安全行走（PSFS 2/10）。',
        en: 'Frequent doorway/turn freezing at home; breaks down under explicit rule memorization (PSFS 2/10).',
      },
      strategy: {
        zh: '多步驟外顯口訣耗盡工作記憶導致步態凍結加劇；但對地面鮮豔貼條有即時跨越反應。',
        en: 'Multi-step explicit rules overload working memory and worsen freezing, whereas bright floor strips trigger immediate stride.',
      },
      impairment: {
        zh: '基底核內部自動起動與動作縮放缺損（如 Ch 3 所學），加上額葉工作記憶資源受限。',
        en: 'Basal ganglia internal cue/amplitude deficit (Ch 3) compounded by impaired frontal working-memory capacity.',
      },
      resources: {
        zh: 'PMC／小腦視覺聽覺繞道完整，內隱與環境線索驅動能力佳且家屬合作度極高。',
        en: 'Intact PMC/cerebellar visual-auditory bypass, preserved cue-driven implicit learning, and supportive caregiver.',
      },
    },
    step1Problem: {
      id: 'ch6_c3_s1',
      prompt: {
        zh: 'Step 1 · Problem Formulation（拆解基底核內在啟動缺損＋外顯規則過載）',
        en: 'Step 1 · Problem Formulation (BG cue deficit + Explicit rule overload)',
      },
      options: [
        {
          zh: '① 功能受限：居家門檻與轉彎頻繁步態凍結、跌倒風險高（PSFS 2/10）due to 動作啟動困難與雙重認知負荷干擾；② 損傷與負荷關聯：步態凍結與動作調整惡化 related to 工作記憶下降合併治療上強加多步驟外顯口訣造成認知資源過載（Constrained Action）',
          en: '① Functional: frequent doorway/turn FOG & high fall risk (PSFS 2/10) due to impaired gait initiation & cognitive interference; ② Impairments: worsening FOG related to reduced working memory compounded by cognitive overload from multi-step Explicit rule memorization',
        },
        {
          zh: '表示個案根本對物理治療免疫，只能全天候綁在輪椅上',
          en: 'Patient cannot benefit from PT and requires permanent wheelchair restraint',
        },
        {
          zh: '步態凍結是因為雙腳脛骨長度不對稱所致',
          en: 'Freezing is caused by tibial length discrepancy',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '這題同時精準串聯 Ch 3（基底核缺損）與 Ch 6（外顯規則過載工作記憶）！',
        en: 'Bridges Ch 3 BG internal-cue failure directly with Ch 6 Explicit working-memory overload.',
      },
      conceptTag: { zh: 'Ch6 個案3：外顯過載歸因', en: 'Ch6 Case 3: Overload Problem' },
    },
    step2Goal: {
      id: 'ch6_c3_s2',
      prompt: {
        zh: 'Step 2 · Goal（聚焦居家環境遷移 Transfer 與安全通過門檻）',
        en: 'Step 2 · Goal (Home Environmental Transfer & Doorway Safety)',
      },
      options: [
        {
          zh: '3 週內於居家臥室門口與客廳轉彎貼設高對比視覺條輔助下，無多步驟口頭提醒即可獨立、無步態凍結完成從臥室走到廁所 4/5 次成功（PSFS ≥ 5/10）',
          en: 'In 3 wks with home high-contrast floor strips, walk bedroom-to-bathroom without freezing in 4/5 trials without verbal prompts (PSFS ≥ 5/10)',
        },
        {
          zh: '能流利背出治療師編寫的 10 條解剖肌動學口訣',
          en: 'Recite all 10 anatomical gait rules from memory',
        },
        {
          zh: '閉著眼睛邊倒數 100 減 7 邊快速轉彎',
          en: 'Perform fast turns with eyes closed while counting backwards by 7s',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '目標鎖定真實居家走廊與門檻遷移（Transfer）與無語言提醒的獨立完成率！',
        en: 'Targets authentic home doorway Transfer without verbal coaching.',
      },
      conceptTag: { zh: 'Ch6 個案3：居家遷移目標', en: 'Ch6 Case 3: Home Transfer Goal' },
    },
    step3Plan: {
      id: 'ch6_c3_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（內隱／少錯學習＋單一形象類比＋外在視覺線索居家設置）',
        en: 'Step 3 · Plan Alignment (Implicit/Errorless + Analogy + Home Cue Transfer)',
      },
      options: [
        {
          zh: '移除 5 步驟外顯背誦；採內隱／少錯學習（Blocked 起步模擬降失誤）＋ 單一形象外在焦點「大步輕鬆踩過地上橘色橫線」配合節拍器提示（PMC/小腦繞道）；並衛教家屬在家中臥室門檻與轉角貼高對比貼條及規劃寬弧 U 形轉彎動線完成居家遷移',
          en: 'Drop 5-step explicit recitation; use Errorless/Implicit Blocked doorway drills + single Analogy cue ("step cleanly over orange strip") with rhythmic cue (PMC/cerebellar bypass); educate caregiver to place high-contrast home doorway strips & wide U-turn paths',
        },
        {
          zh: '要求家屬每次病人停下來時同時大喊四個關節角度提醒並催促快走',
          en: 'Instruct caregiver to shout 4 joint angles simultaneously whenever patient freezes',
        },
        {
          zh: '在無任何視覺貼條下要求病人每天盲目做 50 次急速小圈自轉',
          en: 'Practice 50 rapid tight 360-deg pivot turns without visual cues',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '結合 Errorless 少錯設計、單一形象外在類比、基底核視覺節拍繞道與家屬環境遷移指導，是適合認知受損／PD 的完整處方！',
        en: 'Combines Errorless implicit design, single Analogy cue, visuomotor bypass, and home environmental transfer.',
      },
      conceptTag: { zh: 'Ch6 個案3：內隱與居家處方', en: 'Ch6 Case 3: Implicit Plan' },
    },
    pgyExtension: {
      id: 'ch6_c3_pgy',
      prompt: {
        zh: '⭐ PGY 進階挑戰：比較「一般認知正常者應把治療師提示逐步 Faded 撤除」與「中重度 PD 患者於居家保留門口視覺橫線（External Cue）」在神經動作控制上的本質差異為何？',
        en: '⭐ PGY Challenge: Why must typical learners fade therapist cues (Guidance Hypothesis), whereas moderate PD patients benefit from retaining home doorway visual strips?',
      },
      options: [
        {
          zh: '治療師每步提醒 KP/KR 會取代一般人大腦的本體感覺誤差比對（Guidance 拐杖效應），故須 Faded 遞減；但對 H&Y III 期 PD＋工作記憶退化者，門口視覺線條並非語言偵錯拐杖，而是作為結構性外在啟動線索，透過完整之 PMC／小腦視動路徑繞道已退化之 SMA–基底核迴路，維持安全自動化步行',
          en: 'Therapist verbal KP/KR replaces intrinsic error detection in typical learners and must be faded; for PD + working-memory decline, doorway strips act as structural External Bypass Cues engaging intact PMC/cerebellar pathways around impaired SMA–BG initiation',
        },
        {
          zh: '因為膠帶貼紙是免費的，跟神經迴路繞道或工作記憶無關',
          en: 'Floor tape is purely decorative and unrelated to neural bypass circuits',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '徹底釐清「替大腦偵錯的回饋（要撤）」vs.「繞道結構性神經啟動缺損的環境線索（可留）」，這正是 PGY 臨床推理的關鍵區辨能力！',
        en: 'Distinguishes guidance-feedback dependency from structural visuomotor bypass in basal ganglia pathology.',
      },
      conceptTag: { zh: 'PGY：回饋撤除 vs 結構繞道區辨', en: 'PGY: Fading vs Structural Cue' },
    },
  },
];
