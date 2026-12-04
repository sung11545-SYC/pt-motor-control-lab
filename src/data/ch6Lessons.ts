import type { LessonDefinition } from '../types/lab';

export const CH6_LESSONS: LessonDefinition[] = [
  {
    id: 1,
    code: '01',
    shortTitle: { zh: '表現 ≠ 保留與可塑性', en: 'PERFORMANCE vs. RETENTION' },
    title: {
      zh: '學習階段與保留遷移 × 神經可塑性原則',
      en: 'Learning Stages, Retention/Transfer & Neuroplasticity',
    },
    subtitle: {
      zh: '治療室練得很順不等於真正學會！破解「當下表現錯覺」，用適當難度＋神經可塑性劑量把功能帶回日常生活。',
      en: 'Acquisition is not Retention or Transfer! Overcome the Guidance illusion and apply Kleim & Jones neuroplasticity principles.',
    },
    overview: {
      summary: {
        zh: '動作學習的核心指標不是練習期（Acquisition）的當下表現，而是隔日保留（Retention）與新環境遷移（Transfer）。臨床常見陷阱是治療師給予 100% 隨時提醒與單一固定練習，使當下成功率極高，但隔天回家或換了地面便退回原點。Fitts & Posner 三階段（認知→連結→自動）與 Kleim & Jones 神經可塑性原則提醒我們：必須依階段導入適當挑戰（Desirable Difficulty）、特異性、高重複、足夠生理強度與顯著性（PSFS）。',
        en: 'True motor learning is measured by Retention and Transfer rather than immediate Acquisition performance. Constant assistance & blocked drills inflate clinic performance but fail at home. Combining Fitts & Posner stages with Kleim & Jones neuroplasticity principles turns practice into lasting neural reorganization.',
      },
      keyPoints: [
        {
          zh: 'Acquisition ≠ Retention / Transfer：隔日不提醒再測一次仍穩定，或在走廊／社區也能完成，才算真的學會！',
          en: 'Acquisition ≠ Retention/Transfer: true learning requires delayed unassisted Retention and cross-context Transfer.',
        },
        {
          zh: 'Fitts & Posner 三階段對應處方：認知期需安全與概念建立；連結期轉為修整與變異遷移；自動期挑戰雙重任務與開放環境。',
          en: 'Match practice to stage: Cognitive needs clarity & safety; Associative demands refinement & variability; Autonomous adds dual-task/open settings.',
        },
        {
          zh: '神經可塑性四大槓桿（Kleim & Jones）：特異性（練什麼才進步什麼）、高強度（Intensity）、高重複（Repetition）與顯著性（Salience / PSFS）。',
          en: 'Neuroplasticity levers: Specificity, Intensity (e.g., HIGT when cleared), Repetition, and Salience via patient-valued PSFS goals.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（把 Retention 寫進 Goal）：寫短期目標時不要只寫「在治療下完成起坐 10 次」，要寫「無口頭與觸覺提醒下，於不同椅高完成起坐 5 次且 PSFS 達 6/10」——這才是真正的保留與遷移目標！',
        en: 'Clinical Pearl: Write Goals around unassisted Retention & varied-context Transfer (plus PSFS) instead of cued single-session clinic counts.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（高強度神經可塑性劑量與 HIGT 實證）：Hornby 等人（2020 JNPT）臨床指引針對慢性期（> 6 個月）中風、不完全脊髓損傷與腦外傷提出強烈建議：單靠低強度慢步不足以驅動可塑性，在醫療篩檢穩定與安全監測下以高重複跨步達成 60–80% HRR（70–85% HRmax 或 Borg RPE 14–17）及變異步態挑戰，更能實質改善 10mWT 與 6MWT；亞急性期穩定個案則可參酌後續亞急性 HIGT 研究（Hornby 等 2016/2019）審慎推進！',
        en: 'PGY Insight (Neuroplastic Dosing & HIGT): Hornby et al. (2020 JNPT CPG) strongly recommend high-repetition stepping at 60–80% HRR (70–85% HRmax / Borg RPE 14–17) in chronic (>6 mo) stroke/iSCI/TBI, while medically cleared subacute patients follow extended subacute HIGT evidence (Hornby 2016/2019) under strict monitoring.',
      },
    },
    assessmentToolIds: ['psfs', 'rpe_higt', 'walk10m', 'sts'],
    references: [
      {
        citation:
          'Kleim JA & Jones TA (2008). Principles of experience-dependent neural plasticity: implications for rehabilitation after brain damage. J Speech Lang Hear Res, 51(1), S225–S239.',
        note: {
          zh: '建立臨床神經復健十大經驗相依可塑性原則（特異性、重複、強度、時間、顯著性、遷移等）。',
          en: 'Defines the 10 principles of experience-dependent neural plasticity in neurorehabilitation.',
        },
      },
      {
        citation:
          'Hornby TG et al. (2020). Clinical Practice Guideline to Improve Locomotor Function Following Chronic Stroke, Incomplete SCI, and Brain Injury. JNPT, 44(1), 49–100; Fitts PM & Posner MI (1967).',
        note: {
          zh: '建立高強度任務特異步態訓練（HIGT）強烈建議與動作學習三階段經典架構。',
          en: 'Establishes HIGT guideline intensity/repetition recommendations alongside Fitts & Posner stages.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：保留／遷移與練習期交叉效應及神經可塑性原則源自 Schmidt & Lee、Kleim & Jones (2008) 與 Hornby (2020)；左側曲線斜率為教學示意模型。',
      en: 'Evidence: Retention crossover and plasticity rules cite Schmidt & Lee, Kleim & Jones (2008), and Hornby (2020); curve coordinates are illustrative.',
    },
    tryItActions: [
      {
        id: 'ml_crutch',
        label: { zh: '情境 ①：100% 隨時提醒＋固定練習', en: '① Crutch & Blocked Illusion' },
        badge: 'ILLUSION',
        description: {
          zh: '練習當下分數衝很快，但一拿掉治療師提示便在 24 小時保留與遷移測驗大幅跌落！',
          en: 'Rapid clinic performance collapses once cues are removed on retention & transfer.',
        },
      },
      {
        id: 'ml_optimal',
        label: { zh: '情境 ②：雙開關開啟（解鎖黃金交叉）', en: '② Unlock Retention Crossover' },
        badge: 'OPTIMAL',
        description: {
          zh: '同時導入「隨機/變異練習」與「遞減回饋＋外在焦點」，體會適當難度如何創造保留反超。',
          en: 'Enables Random/Variable practice + Faded/External feedback to drive Retention superiority.',
        },
      },
      {
        id: 'ml_stages',
        label: { zh: '模式 ③：學習三階段 × 可塑性四原則', en: '③ 3 Stages × Plasticity' },
        badge: 'THEORY',
        description: {
          zh: '總覽認知／連結／自動三階段與 Kleim & Jones 四大處方槓桿，快速對齊個案階段。',
          en: 'Reviews Cognitive/Associative/Autonomous stages mapped to neuroplasticity prescription levers.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch6_q1_lab',
        prompt: {
          zh: '【保留黃金交叉實驗題】請在左側同時開啟「① 導入隨機／變異練習」與「② 遞減回饋＋外在焦點」，讓 24h 保留與社區遷移曲線反超成功後按下驗證！',
          en: '[Retention Lab] Turn ON both Random/Variable Practice and Faded/External Feedback to unlock the retention crossover, then verify!',
        },
        targetHint: {
          zh: '目標條件：雙挑戰開關同時為 ON (RETENTION CROSSOVER UNLOCKED)',
          en: 'Target: Both Random Practice & Faded Feedback toggles ON',
        },
        checkKey: 'ch6_unit1_retention_crossover',
        rationale: {
          zh: '驗證通過！適度的挑戰（Contextual Interference＋Faded Feedback）會逼使大腦在每次嘗試前主動提取並校正動作計畫，這正是隔日保留與社區遷移反超的關鍵。',
          en: 'Verified! Desirable difficulty forces active motor-plan retrieval and error correction, driving superior Retention and Transfer.',
        },
        conceptTag: { zh: '表現 vs. 保留與遷移', en: 'Acquisition vs Retention' },
      },
      {
        type: 'mcq',
        id: 'ch6_q1_mcq',
        prompt: {
          zh: '【實證判讀】治療師在治療室全程扶腰、每一步都大聲喊「抬高腳」，讓中風個案連走 3 趟都沒拖地；但隔天回到病房由家屬陪伴走兩步就腳尖拖地卡住。最核心的原因為何？',
          en: 'A stroke patient walks smoothly during therapy with continuous waist support and every-step verbal cues, yet drags toes the next day on the ward. What is the primary motor learning explanation?',
        },
        options: [
          {
            zh: '過度即時提醒與代勞只製造了「當下練習期表現 (Acquisition)」，個案未能建立獨立的保留 (Retention) 與情境遷移 (Transfer)',
            en: 'Constant cues inflated clinic Acquisition without independent error detection, failing Retention and Transfer',
          },
          {
            zh: '表示個案的肌力在 24 小時內發生了永久性萎縮',
            en: 'Muscle fibers atrophied permanently within 24 hours',
          },
          {
            zh: '應該再把口頭指令次數增加到每一步提醒 3 次，直到記熟為止',
            en: 'Increase verbal cueing frequency to 3 cues per step until memorized',
          },
          {
            zh: '動作學習與大腦無關，純粹是因為病房地面顏色不同',
            en: 'Motor learning plays no role; floor color alone caused the drag',
          },
        ],
        correctIndex: 0,
        rationale: {
          zh: '完全正確！「練習當下做得順」常是治療師提供的外在鷹架撐出來的；必須及早規劃回饋遞減與跨情境練習，並檢驗 24 小時無提示保留表現。',
          en: 'Correct! Therapist scaffolding boosts Acquisition but prevents internal motor calibration unless faded across contexts.',
        },
        conceptTag: { zh: '保留與遷移測驗', en: 'Retention & Transfer' },
      },
    ],
  },
  {
    id: 2,
    code: '02',
    shortTitle: { zh: '練習結構四大面向配置', en: 'PRACTICE STRUCTURE' },
    title: {
      zh: '練習結構四大面向：Blocked / Random・Constant / Variable・Whole / Part',
      en: '4 Practice Dimensions: Blocked/Random, Constant/Variable, Spacing & Whole/Part',
    },
    subtitle: {
      zh: '別再對每個病人都只練單一椅高 15 分鐘！學會依病人階段與任務耦合特性，精準調配四組開關。',
      en: 'Stop running uniform 15-min blocked drills—tailor scheduling, variability, rest spacing & whole/part design to each stage.',
    },
    overview: {
      summary: {
        zh: '設計治療處方時須考量四個實務面向：① 排程（Blocked 區段適合認知期安全上手；Random 隨機產生高脈絡干擾促進長期保留）、② 條件（Constant 封閉熟悉 vs. Variable 多椅高多路面促進 Schema 遷移）、③ 休息比（Distributed 分散防急性疲勞歪斜 vs. Massed 訓練耐力）、④ 任務拆解（高耦合動量任務如坐到站／步行應採「調高椅面等簡化整體 Simplified Whole」，切勿硬拆單關節破壞動量！）。',
        en: 'Prescription depends on 4 choices: (1) Blocked (cognitive safety) vs. Random (high contextual interference for retention); (2) Constant vs. Variable (schema transfer); (3) Distributed (fatigue protection) vs. Massed (endurance); (4) Simplified Whole vs. Part (preserve coupling in momentum tasks like STS/gait).',
      },
      keyPoints: [
        {
          zh: 'Blocked vs. Random（脈絡干擾效應）：認知期或高度懼跌先 Blocked 抓到感覺；進入連結期改 Random（穿插不同任務順序），逼大腦每次重新編碼！',
          en: 'Blocked builds early confidence in cognitive learners; Random creates high contextual interference for deeper retrieval in associative learners.',
        },
        {
          zh: '高耦合任務採「簡化整體」而非硬拆：Ch 5 的坐到站靠「前傾動量轉換成站起」，拆成只練仰臥直膝抬腿無法遷移到離座瞬間！',
          en: 'High-coupling tasks (STS, gait) fail if split into isolated supine drills—regress chair height/foot position to keep whole-task momentum intact.',
        },
        {
          zh: '疲勞管理選 Distributed：高張力、高疲勞或急性期採分散休息（組間歇 45–60s），避免練到後來全靠代償錯誤動作固化！',
          en: 'Use Distributed spacing for fatigued/acute patients so compensatory habits do not consolidate mid-session.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（把練習結構寫進 Plan）：若病人目標是獨立去公園散步，在 Plan 寫出「由治療室平地 Blocked 轉為 Random＋Variable 變異練習（交替不同鋪面、障礙物與 180° 轉彎）」，馬上展現專業動作學習邏輯！',
        en: 'Clinical Pearl: Specify transitions in Plan—e.g., progressing from Blocked flat walking to Random + Variable terrain/obstacle/turn drills for community goals.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（挑戰點架構 Challenge Point Framework, Guadagnoli & Lee 2004）：難度太低（無足夠資訊、過度退階）沒刺激不會進步；難度過高超出認知／體能負荷（例如叫急性期昏沉中風者馬上 Random＋雙重任務）反而因認知過載而學不到東西。治療師的藝術在於隨著能力進步動態把「Functional Task Difficulty」維持在最適挑戰點！',
        en: 'PGY Insight (Challenge Point Framework): Optimal learning sits where functional task difficulty matches patient skill—too easy starves information, while premature Random/dual-task in acute stroke overwhelms capacity.',
      },
    },
    assessmentToolIds: ['anpt_mat', 'walk10m', 'walk6m', 'sts'],
    references: [
      {
        citation:
          'Guadagnoli MA & Lee TD (2004). Challenge Point: A framework for conceptualizing the effects of various practice conditions in motor learning. J Mot Behav, 36(2), 212–224.',
        note: {
          zh: '提出挑戰點理論，整合學習者能力與練習脈絡干擾（Blocked vs. Random）之最佳難度調控。',
          en: 'Integrates learner skill and contextual interference into the Challenge Point Framework.',
        },
      },
      {
        citation:
          'Schmidt RA & Lee TD (2019). Motor Control and Learning (6th ed.); Carr JH & Shepherd RB (2010) Neurological Rehabilitation.',
        note: {
          zh: '詳述 Variable/Constant、Distributed/Massed 與連續／高耦合任務採簡化整體（Simplified Whole）而非孤立單關節分段之實證。',
          en: 'Details practice scheduling, variability, spacing, and whole-task simplification for coupled skills.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：脈絡干擾、挑戰點理論與整體／分段規則源自 Guadagnoli & Lee (2004) 與 Schmidt & Lee；右側安全與遷移百分比條為臨床傾向推估模型。',
      en: 'Evidence: Contextual interference & challenge point follow Guadagnoli & Lee (2004); telemetry bars represent instructional decision tendencies.',
    },
    tryItActions: [
      {
        id: 'ps_acute',
        label: { zh: '情境 A：急性認知期處方（Blocked + 分散 + 簡化整體）', en: 'A: Acute Cognitive Preset' },
        badge: 'ACUTE',
        description: {
          zh: '替高疲勞急性個案配置安全且保留起坐動量連續性的初階處方。',
          en: 'Configures safe, fatigue-sparing Blocked + Distributed + Simplified Whole practice for acute cognitive stage.',
        },
      },
      {
        id: 'ps_subacute_match',
        label: { zh: '情境 B：亞急性社區遷移處方（Random + Variable）', en: 'B: Community Transfer Preset' },
        badge: 'TRANSFER',
        description: {
          zh: '將情境切至亞急性社區個案並搭配 Random ＋ Variable ＋ 整體整合，強化社區適應！',
          en: 'Switches to Subacute Community preset with Random + Variable + Whole-task integration.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch6_q2_lab',
        prompt: {
          zh: '【處方配置實驗題】請在左側先選「個案情境 B｜亞急性中風（目標社區）」，並配置「Random 隨機」＋「Variable 變異椅高/路面」＋「簡化整體/整體整合」後，按下驗證！',
          en: '[Practice Config Lab] Select Subacute Community preset with Random + Variable + Whole/Simplified Whole practice, then verify!',
        },
        targetHint: {
          zh: '目標：情境 B + Random 隨機 + Variable 變異 + 簡化整體',
          en: 'Target: Subacute Community + Random + Variable + Whole Task',
        },
        checkKey: 'ch6_unit2_practice_match',
        rationale: {
          zh: '驗證通過！亞急性期要跨出治療室去公園散步，最需要的正是 Random 交替提取與 Variable 變異環境（不同鋪面與高度），搭配整體任務連結，才能把步態與起坐遷移到多變社區！',
          en: 'Verified! Random + Variable + Whole practice prepares subacute patients for unpredictable community terrains.',
        },
        conceptTag: { zh: '練習結構配置', en: 'Practice Structure' },
      },
      {
        type: 'mcq',
        id: 'ch6_q2_mcq',
        prompt: {
          zh: '【任務拆解決策】一位急性中風個案坐到站總是在「離座瞬間（Seat-off）」失敗。根據 Ch 5 動量轉換與 Ch 6 Whole/Part 原則，下列哪一種處方最利於動量學習？',
          en: 'An acute stroke patient fails at STS seat-off. Combining Ch 5 momentum mechanics and Ch 6 Whole/Part principles, which prescription best builds STS momentum transfer?',
        },
        options: [
          {
            zh: '維持起坐「簡化整體（Simplified Whole）」：先調高椅面並引導雙腳後收 10 cm，完整練習前傾接離座站起',
            en: 'Use Simplified Whole practice: raise chair height and tuck feet 10 cm to preserve full forward-to-vertical momentum coupling',
          },
          {
            zh: '拆成獨立三堂課：前兩週只練仰臥直膝抬腿，完全禁止站起來練習',
            en: 'Practice only supine straight-leg raises for 2 weeks before attempting standing',
          },
          {
            zh: '請個案在離座瞬間刻意完全停住 5 秒再慢慢動，把水平與垂直動作徹底切斷',
            en: 'Pause 5 seconds completely at seat-off to separate horizontal and vertical phases',
          },
          {
            zh: '直接用最低 35 cm 矮凳並採 Massed 連續練 50 次不休息，練到力竭為止',
            en: 'Use a 35 cm low stool for 50 massed non-stop repetitions until exhaustion',
          },
        ],
        correctIndex: 0,
        rationale: {
          zh: '完全正確！坐到站靠「起始期前傾的水平動量」轉換成離座伸直，若拆成仰臥單關節或切斷動作便失去耦合時機；調高椅面退階正是最標準的「簡化整體」練習。',
          en: 'Correct! Raising seat height & tucking feet simplifies task demand while preserving the momentum transfer timing of whole STS.',
        },
        conceptTag: { zh: '簡化整體練習', en: 'Simplified Whole Practice' },
      },
    ],
  },
  {
    id: 3,
    code: '03',
    shortTitle: { zh: '回饋遞減與外在焦點', en: 'FEEDBACK & OPTIMAL FOCUS' },
    title: {
      zh: '回饋時程調控 × Wulf OPTIMAL 外在注意力焦點',
      en: 'Guidance Hypothesis (Faded/Bandwidth) & Wulf OPTIMAL External Focus',
    },
    subtitle: {
      zh: '別成為病人的「人形拐杖」！把口令從肌肉關節轉成環境目標，並學會寫明回饋何時撤除。',
      en: 'Avoid Guidance dependency—shift verbal cues from body mechanics (Internal) to movement effects (External Focus) with fade-out plans.',
    },
    overview: {
      summary: {
        zh: '外在回饋（KP 表現知識／KR 結果知識）雖然在認知期幫助導正方向，但若 100% 隨時提醒，會引發「引導假說（Guidance Hypothesis）」——大腦不再比對本體感覺誤差，導致提示一拿掉就崩潰。實務須及早轉為「遞減回饋（Faded）」、「摘要回饋（Summary）」或「頻寬回饋（Bandwidth，超出誤差容許才提醒）」。此外，Wulf 的 OPTIMAL 理論證明：把焦點放於環境效果（External Focus）、給予自主選擇（Autonomy）與正向成功預期（Enhanced Expectancies），能顯著提升動作流暢度與自動化！',
        en: 'Continuous 100% feedback creates Guidance dependency, suppressing intrinsic error detection. Clinicians should transition to Faded, Summary, Bandwidth, or Self-Controlled schedules. Meanwhile, Wulf’s OPTIMAL theory shows External Focus, Autonomy support, and Enhanced Expectancies promote effortless automaticity.',
      },
      keyPoints: [
        {
          zh: 'Guidance Hypothesis（引導假說）：隨時盯著喊「腳尖勾起來」當下有效，卻剝奪大腦自我偵錯機會；採 Faded 遞減或 Bandwidth（僅誤差 >20% 提醒）保留成效最好。',
          en: 'Guidance Hypothesis: constant concurrent cues block intrinsic error calibration; transition early to Faded, Summary, or Bandwidth feedback.',
        },
        {
          zh: 'OPTIMAL 三支柱：外在焦點（External Focus：踩進標線／把手伸向水杯）＋ 自主權（Autonomy：PSFS 與自控回饋）＋ 正向預期（Enhanced Expectancies）。',
          en: 'OPTIMAL triad: External Focus (effect on environment) + Autonomy (PSFS / self-controlled feedback) + Enhanced Expectancies.',
        },
        {
          zh: '例外提醒（感覺喪失與高跌倒風險）：嚴重本體感覺缺損或 Pusher 初期仍需較多外在安全引導與 KR，但病歷須同時規劃「退場機制」！',
          en: 'Clinical exception: severe sensory loss or Pusher syndrome justifies denser early KP/KR for safety, paired with a planned fade-out.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（寫出好口令與回饋排程）：不要只寫「under verbal cueing」，改寫「給予外在焦點口令（腳跟踩向地上標記），且回饋採 Bandwidth 頻寬式（僅步長偏差 >20% 才給予提示），逐步轉由個案自我檢核」！',
        en: 'Clinical Pearl: Replace generic "under verbal cueing" with exact External Focus wording + Faded/Bandwidth scheduling in Plan.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（為何內在焦點會讓中風病人卡住？— Constrained Action Hypothesis）：要求病人「專心收縮脛前肌＋控制股四頭肌不鎖死」會迫使前額葉採有意識的微控制（Micro-control），打斷脊髓 CPG 與基底核自動協同，造成肌肉共同收縮與動作頓挫；改用外在目標或形象類比（如「輕輕踩破前方泡泡紙」），能立刻還原流暢度！',
        en: 'PGY Insight (Constrained Action Hypothesis): Internal body cues force conscious micro-control that disrupts automated CPG/subcortical synergies; External Focus restores fluid automaticity.',
      },
    },
    assessmentToolIds: ['psfs', 'anpt_mat', 'bbt', 'fga'],
    references: [
      {
        citation:
          'Wulf G, McNevin N, Shea CH (2001) Q J Exp Psychol; Wulf G & Lewthwaite R (2016). Optimizing performance through intrinsic motivation and attention for learning: The OPTIMAL theory of motor learning. Psychon Bull Rev, 23, 1382–1414.',
        note: {
          zh: '系統性證實外在焦點、自主支持與正向預期三者協同強化動作表現與神經保留遷移。',
          en: 'Formalizes the OPTIMAL triad (External Focus, Autonomy, Enhanced Expectancies).',
        },
      },
      {
        citation:
          'Salmoni AW, Schmidt RA, Walter CB (1984). Knowledge of results and motor learning; Winstein CJ & Schmidt RA (1990) J Exp Psychol (Faded KR).',
        note: {
          zh: '奠定引導假說（Guidance Hypothesis）與遞減／頻寬／摘要回饋之實證基礎。',
          en: 'Establishes the Guidance Hypothesis and reduced-frequency / faded / bandwidth feedback benefits.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：回饋依賴曲線與 Constrained Action 理論源自 Salmoni/Winstein、Wulf 等 (2001) 與 Wulf & Lewthwaite (2016)；左側儀表百分比為教學關係模型。',
      en: 'Evidence: Feedback dependency and Constrained Action follow Winstein/Schmidt, Wulf et al. (2001), and Wulf & Lewthwaite (2016); meter percentages are teaching models.',
    },
    tryItActions: [
      {
        id: 'fb_100',
        label: { zh: '模式 ①：100% 隨時提醒（引導依賴陷阱）', en: '① 100% Guidance Trap' },
        badge: 'DEPENDENCY',
        description: {
          zh: '觀察回饋頻率拉到 100% 時，治療師依賴風險飆高而大腦自我偵錯歸底！',
          en: 'Setting feedback to 100% maximizes therapist dependency and suppresses self-error detection.',
        },
      },
      {
        id: 'fb_faded',
        label: { zh: '模式 ②：Faded 遞減 / Bandwidth 30% 回饋', en: '② 30% Faded Feedback' },
        badge: 'FADED',
        description: {
          zh: '把回饋頻率降至 30%，釋放空間讓個案學習自己抓回重心與步長誤差！',
          en: 'Lowers external feedback to 30%, empowering intrinsic error detection and retention.',
        },
      },
      {
        id: 'fb_cue',
        label: { zh: '模式 ③：OPTIMAL 內在→外在口令轉換器', en: '③ OPTIMAL Cue Translator' },
        badge: 'EXTERNAL',
        description: {
          zh: '對比 STS、步行與 ANPT 取杯的「肌肉口令」vs.「環境效果口令」。',
          en: 'Translates body-focused internal cues into high-flow External Focus cues across STS, gait & cup reach.',
        },
      },
    ],
    quizItems: [
      {
        type: 'matching',
        id: 'ch6_q3_match',
        prompt: {
          zh: '【回饋調控 & OPTIMAL 配對題】將左側四個動作學習概念，配對至右側正確的臨床治療應用！',
          en: '[Feedback & OPTIMAL Matching] Match each motor learning concept with its clinical application.',
        },
        pairs: [
          {
            id: 'ml_guid',
            left: { zh: 'Guidance Hypothesis（引導假說）', en: 'Guidance Hypothesis' },
            right: { zh: '治療師每步提醒雖當下走得順，拿掉提醒卻馬上退步', en: '100% cueing inflates clinic score but collapses unassisted' },
          },
          {
            id: 'ml_bw',
            left: { zh: 'Bandwidth（頻寬回饋）', en: 'Bandwidth Feedback' },
            right: { zh: '步長誤差落在合格範圍不講話，超標時才給提示', en: 'Stay silent inside tolerance; cue only when error exceeds threshold' },
          },
          {
            id: 'ml_ext',
            left: { zh: 'External Focus（外在焦點）', en: 'External Focus' },
            right: { zh: '引導「把地板往下踩實／把手伸去拿杯子」而非用力肌肉', en: 'Cue pushing the floor or reaching the cup rather than contracting muscles' },
          },
          {
            id: 'ml_auto',
            left: { zh: 'Autonomy（自主與自控回饋）', en: 'Autonomy & Self-Control' },
            right: { zh: '請個案依 PSFS 挑重視目標，並主動舉手詢問需要看回饋嗎', en: 'Let patient pick PSFS priorities & request feedback timing' },
          },
        ],
        rationale: {
          zh: '把這四個概念寫進 Plan 欄，你的治療處方就會從「一直提醒病人」躍升為真正的動作學習設計師！',
          en: 'Mastering these four principles upgrades Plan notes from constant cueing to true motor learning engineering.',
        },
        conceptTag: { zh: '回饋與焦點策略', en: 'Feedback & Focus' },
      },
      {
        type: 'mcq',
        id: 'ch6_q3_mcq',
        prompt: {
          zh: '【口令改寫題】帶中風個案練習 Ch 5 的「6 吋取杯倒水」時，哪一句指導語最符合 Wulf 的 External Focus（外在焦點）以提升運輸平順度？',
          en: 'During the ANPT 6-inch cup-pour task, which instruction best applies External Focus?',
        },
        options: [
          {
            zh: '「背輕貼好椅子，眼睛看著水杯，穩穩去握住杯身把水倒進旁邊那只空杯！」',
            en: '"Keep your back light against the chair, aim for the cup, grasp it, and pour smoothly into the empty cup!"',
          },
          {
            zh: '「現在用力收縮前三角肌，把肱二頭肌放鬆，然後伸直肱三頭肌！」',
            en: '"Contract your anterior deltoid, relax biceps, and fire your triceps!"',
          },
          {
            zh: '「注意你現在手腕伸展 15 度、肩關節外展不要超過 30 度！」',
            en: '"Keep your wrist at 15 degrees extension and shoulder abduction under 30 degrees!"',
          },
          {
            zh: '全程閉眼由治療師抓著手肘完成，完全不需要視覺與任務目標',
            en: 'Keep eyes closed while the therapist passively moves the arm without a target',
          },
        ],
        correctIndex: 0,
        rationale: {
          zh: '把注意焦點導向「水杯與倒水結果」，能讓大腦自動協調肩肘腕自由度並提升 Transport 平順度，同時輕貼椅背防止軀幹前傾代償！',
          en: 'Correct! Focusing on the cup and pouring outcome lets the nervous system coordinate multi-joint transport smoothly.',
        },
        conceptTag: { zh: 'OPTIMAL 外在焦點', en: 'External Focus' },
      },
    ],
  },
  {
    id: 4,
    code: '04',
    shortTitle: { zh: '五要素處方與內隱學習', en: 'SOAP PLAN & IMPLICIT' },
    title: {
      zh: '結構化處方計畫 (P) 五要素 × 認知受損之內隱／少錯學習',
      en: '5-Element SOAP Plan Blueprint, Implicit Learning & HIGT Integration',
    },
    subtitle: {
      zh: '寫完好診斷卻把 Plan 寫成「Walking 15 min」太可惜！學會五要素處方模板，並針對失語／失智／PD 切換內隱學習。',
      en: 'Replace vague "Walking 15 min" notes with the 5-Element SOAP Plan Blueprint, Implicit/Errorless adaptations & HIGT dosing.',
    },
    overview: {
      summary: {
        zh: '前五章幫我們看懂制約、張力、中樞病灶、平衡與 ANPT 八大建構，而 Ch 6 把這一切落地為結構化的「處方計畫 (P) 五要素」：① 任務特異與環境、② 劑量與生理強度（FITT / Reps / RPE 安全停損）、③ 練習結構（Blocked/Random 等）、④ 回饋遞減與外在焦點、⑤ 具體進階／退階切換門檻。此外，面對伴隨認知退化、失語症或 PD 的個案，應善用「內隱／少錯學習（Implicit / Errorless）」與視覺類比線索取代繁複規則講解！',
        en: 'Ch 6 consolidates Ch 1–5 into a 5-Element SOAP Plan: (1) Specific task & environment, (2) Dose/Intensity (FITT, RPE & stop flags), (3) Practice structure, (4) Faded feedback & External Focus, and (5) Objective Progression/Regression criteria. For dementia, aphasia, or PD, replace multi-step explicit rules with Implicit/Errorless & Analogy learning.',
      },
      keyPoints: [
        {
          zh: '處方計畫 (P) 五要素檢核：① 任務/環境（Closed→Open）＋ ② 劑量強度（次數/RPE）＋ ③ 練習結構 ＋ ④ 回饋/外在焦點 ＋ ⑤ 進退階條件（Progression/Regression Criteria）。',
          en: '5-Element Plan Check: Task/Env + Dose/Intensity + Practice Structure + Faded/External Cue + Objective Progression/Regression Criteria.',
        },
        {
          zh: 'Explicit（外顯規則）vs. Implicit / Errorless（內隱／少錯學習）：工作記憶受損、失智、失語或 PD 個案記不住 6 步驟口令，改用「退階少錯 ＋ 形象類比 ＋ 地上外在視覺線索」保留更好！',
          en: 'Explicit rules fail when working memory is impaired (stroke cognitive deficits, dementia, PD)—use Errorless grading, Analogy & visual cues.',
        },
        {
          zh: '全系列六章總串接：Ch 1 制約因果 → Ch 2/3 張力與病灶鑑別 → Ch 4/5 平衡與 ANPT 八建構評估 → Ch 6 變成寫得出來、帶得走的高品質治療處方！',
          en: 'Curriculum Synthesis: Ch 1 constraints + Ch 2/3 circuits + Ch 4/5 balance & ANPT MAT converge into Ch 6 precision prescriptions.',
        },
      ],
      clinicalPearl: {
        zh: '病歷寫作最後一關：檢查你的處方計畫 (P) 有沒有出現「as tolerated」或只有「15 min」？只要補齊五要素中的「練習結構、回饋如何遞減、以及達標後如何進階／症狀誘發時如何退階」，就能寫出清楚嚴謹的臨床處方！',
        en: 'Clinical Pearl: Never stop at "15 min as tolerated"—always name practice structure, feedback fading, and Progression/Regression rules.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（Orrell 等 2006 中風內隱學習 ＋ HIGT 安全界線）：中風後內隱動作學習網絡相對保留時，減少高認知負荷的口頭規則反能提升雙重任務下的穩定度；同時在推動 PGY 級 HIGT（60–80% HRR / Borg RPE 14–17；Hornby 2020 CPG 適用於慢性期，亞急性期須嚴格篩檢）前，必先排除不穩定心絞痛、急性心律不整與靜息低血氧，並於處方載明停損指標！',
        en: 'PGY Insight: Orrell et al. (2006) highlight spared implicit learning post-stroke under low explicit load; for HIGT (60–80% HRR / RPE 14–17; chronic CPG extended to screened subacute cases), exclude cardiopulmonary contraindications and write stop limits explicitly.',
      },
    },
    assessmentToolIds: ['rpe_higt', 'psfs', 'anpt_mat', 'tug_dt'],
    references: [
      {
        citation:
          'Orrell AJ, Eves FF, Masters RSW (2006). Motor learning of a dynamic balancing task after stroke: implicit implications for stroke rehabilitation. Phys Ther, 86(3), 369–380.',
        note: {
          zh: '證實腦中風後採少錯（Errorless）內隱學習於雙重認知負荷下具較佳動態平衡表現保留優勢。',
          en: 'Demonstrates preserved dynamic balance performance under secondary cognitive load with Errorless implicit stroke learning.',
        },
      },
      {
        citation:
          'Hornby TG et al. (2020) JNPT Locomotor CPG; Kleim & Jones (2008); Tyrell et al. (2026) JNPT.',
        note: {
          zh: '結合 HIGT 劑量指引與 ANPT 任務退階/進階結構完成五要素 SOAP Plan 模板。',
          en: 'Integrates HIGT CPG dosing and ANPT Progression/Regression into the 5-Element SOAP Plan.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：五要素整合 Schmidt & Lee、OPTIMAL、ANPT (2026) 與 Hornby (2020 CPG)；內隱學習臨床比較源自 Orrell 等 (2006)。',
      en: 'Evidence: Blueprint synthesizes Schmidt & Lee, OPTIMAL, ANPT (2026) & Hornby (2020); Implicit vs. Explicit cites Orrell et al. (2006).',
    },
    tryItActions: [
      {
        id: 'bp_five',
        label: { zh: '視角 ①：處方計畫 (P) 五要素對照', en: '① 5-Element Plan Blueprint' },
        badge: '5 ELEMENTS',
        description: {
          zh: '逐一點擊五要素檢視標準範例，並對照「NG 流水帳 vs. 完整五要素處方」。',
          en: 'Explore all 5 SOAP Plan elements and compare vague vs. clinical-grade notes.',
        },
      },
      {
        id: 'bp_implicit',
        label: { zh: '視角 ②：認知/PD/失語 內隱vs外顯', en: '② Implicit vs. Explicit' },
        badge: 'COGNITION',
        description: {
          zh: '切換檢視為何失語症、輕中度認知退化或 PD 應少用繁複規則、改採少錯/類比/視覺線索。',
          en: 'Compares explicit rules vs. errorless/analogy/cue-based learning for cognitive or PD deficits.',
        },
      },
      {
        id: 'bp_higt',
        label: { zh: '視角 ③：PGY HIGT 高強度步態劑量', en: '③ PGY HIGT Dose Guide' },
        badge: 'HIGT CPG',
        description: {
          zh: '檢視 60–80% HRR、Borg RPE 14–17 高強度步態指引（慢性期 2020 CPG / 亞急性篩檢延伸）與心血管症狀誘發安全停損原則。',
          en: 'Inspects Hornby (2020) chronic HIGT CPG targets (60–80% HRR / RPE 14–17) and safety stop criteria.',
        },
      },
    ],
    quizItems: [
      {
        type: 'audit',
        id: 'ch6_q4_audit_plan',
        caseTitle: {
          zh: '【病歷除錯 ①】把空白水帳「Walking 15 min, as tolerated」升級為五要素處方計畫 (P)',
          en: '[SOAP Audit ①] Upgrading vague "Walking 15 min, as tolerated" into a 5-Element Plan',
        },
        noteRows: {
          O: {
            zh: '亞急性右腦中風第 10 週；10mWT 0.68 m/s，終末站立期左髖伸 4°（執行期排列微偏與擺盪頓挫），PSFS「獨立走到社區便利商店」3/10；生命徵象穩定無心血管禁忌。',
            en: '10 wks post R CVA; 10mWT 0.68 m/s, 4 deg L trailing hip ext, PSFS "walk to convenience store" 3/10; vitals stable.',
          },
          Problem: {
            zh: '① 功能受限：社區步行速度與環境遷移受限（10mWT 0.68 m/s、PSFS 3/10）due to 動態步態控制與開放環境適應不足（multisystem）；② 姿勢與動作分析：動態步態控制不足 due to 左終末站立期髖伸不足（4°）延遲 CPG 擺盪與單腳排列微偏。',
            en: '① Functional: limited community gait speed & transfer (10mWT 0.68 m/s, PSFS 3/10) due to impaired dynamic gait control & open-env adaptation (multisystem); ② Postural & motor analysis: impaired dynamic gait control due to inadequate L trailing hip ext (4°) delaying CPG swing & mild single-limb alignment deviation.',
          },
          Goal: {
            zh: '4 週內無口頭提醒下 10mWT 達 ≥0.85 m/s（跨入社區步行門檻），且 PSFS 達 ≥6/10。',
            en: 'In 4 wks without cues, 10mWT ≥0.85 m/s and PSFS ≥6/10.',
          },
          Plan: {
            zh: 'Ambulation training 15 min, as tolerated under verbal cueing.（嚴重缺乏五要素：沒寫任務變異、劑量強度、回饋遞減、焦點與進退階條件）',
            en: 'Ambulation training 15 min, as tolerated under verbal cueing.',
          },
        },
        brokenRow: 'Plan',
        fixOptions: [
          {
            zh: '走廊轉開放障礙步行 Random＋Variable（交替不同步距目標與 180° 轉彎）；維持 RPE 14–15／60–75% HRR（若 SpO2 < 90% 或頭暈立即休息退階）；外在焦點「將左腳跟輕踩過地上標線」，KP 由 50% 轉為 Bandwidth 頻寬回饋（僅偏差 >20% 提醒）；若連續 2 回穩定無拖地則進階加入轉頭與手提輕物雙重任務',
            en: 'Random + Variable overground/obstacle & 180-deg turn stepping at RPE 14–15 / 60–75% HRR (stop/regress if SpO2 < 90% or dizzy); External Focus cue ("step heel onto floor marker") with Faded-to-Bandwidth feedback; progress to head-turns/carrying bag after 2 error-free sessions',
          },
          {
            zh: '改為「Walking 20 min, as tolerated」，一樣維持治療師每一步大聲提醒「用力抬腳」即可',
            en: 'Simply change duration to 20 min as tolerated with continuous every-step internal cueing',
          },
          {
            zh: '全面取消走路訓練，改練躺床直膝抬腿 30 分鐘避免個案流汗',
            en: 'Cancel all walking and switch to 30 min supine leg lifts to prevent sweating',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: '這正是五要素齊全的處方計畫 (P)！寫清了 Random＋Variable 練習結構、HIGT 強度與安全界線、外在焦點＋Bandwidth 遞減回饋，以及明確的進階條件。',
          en: 'Spot on! All 5 Plan elements—task/env, intensity+safety, practice structure, faded external cueing, and progression criteria—are integrated.',
        },
        conceptTag: { zh: '處方計畫 (P) 五要素', en: '5-Element Plan' },
      },
      {
        type: 'audit',
        id: 'ch6_q4_audit_implicit',
        caseTitle: {
          zh: '【病歷除錯 ②】PD H&Y III 期＋輕度工作記憶缺損：修正過載的外顯教學處方',
          en: '[SOAP Audit ②] Fixing explicit instruction overload in PD with working-memory deficit',
        },
        noteRows: {
          O: {
            zh: 'PD H&Y III 期（ON 期）；5xSTS 18s，起走常出現步態凍結（FOG）且對多步驟記憶測驗僅能複誦 2 項指令；平地步行需轉彎或通過窄門時停頓。',
            en: 'PD H&Y III (ON); 5xSTS 18s, freezing at initiation/doorways, recalls max 2-step verbal instructions.',
          },
          Problem: {
            zh: '① 功能受限：起走步態凍結與門檻通過受阻 due to 動作啟動與跨步維持控制受限；② 損傷與負荷關聯：步態凍結惡化 related to 工作記憶容量下降與多步驟外顯口訣負荷過高。',
            en: '① Functional: initiation/doorway freezing due to impaired gait initiation & stride maintenance; ② Impairments: worsening FOG related to reduced working memory and explicit multi-step cue overload.',
          },
          Goal: {
            zh: '3 週內於居家門口貼設高對比視覺貼條後，獨立無步態凍結通過臥室門檻成功率達 4/5 次。',
            en: 'In 3 wks, cross bedroom threshold independently 4/5 trials using high-contrast visual floor strips.',
          },
          Plan: {
            zh: '請個案在起身與走路前先背誦並默念 6 個關節控制口訣（「1 收腹、2 膝彎、3 重心右移、4 脛前肌勾起、5 臀中肌穩住、6 伸髖跨步」），每步都讓家屬同時檢查是否背對。（外顯規則嚴重過載，反而誘發步態凍結！）',
            en: 'Have patient memorize and recite 6 internal joint-angle steps aloud before every stride while caregiver checks recall.',
          },
        },
        brokenRow: 'Plan',
        fixOptions: [
          {
            zh: '改採內隱／少錯與外在線索繞道處方：移除 6 步驟外顯背誦，於地面與門口貼高對比橫線，採單一形象外在焦點「想像輕鬆跨過面前這條橘線」搭配 100 BPM 節拍提示（PMC/小腦繞道），並以 Blocked 安全退階逐步演練居家動線遷移',
            en: 'Switch to Implicit/Errorless + External-Cue Bypass: remove 6-step explicit memorization; place high-contrast floor strips at doorways with one simple External cue ("step across the orange line") + 100 BPM auditory beat, practiced Blocked-to-home-route',
          },
          {
            zh: '把 6 個關節口訣擴充成 10 個步驟並要求病人邊走路邊倒數 100 減 7',
            en: 'Expand the explicit rules to 10 steps and add serial-7 subtraction while walking',
          },
          {
            zh: '改在完全黑暗的房間閉眼走路以訓練空間記憶力',
            en: 'Walk in a dark room with eyes closed to force spatial memory recall',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: '完全正確！PD 合併工作記憶受損時，繁瑣外顯口訣會耗盡認知資源反而加重步態凍結；改用外在視覺／聽覺線索與單一形象焦點，同時串聯 Ch 3 基底核繞道與 Ch 6 內隱學習！',
          en: 'Correct! Removing explicit memorization overload and pairing simple External visual/auditory cues aligns Ch 3 BG bypass with Ch 6 implicit learning.',
        },
        conceptTag: { zh: '內隱學習與 PD 繞道', en: 'Implicit Learning & Cues' },
      },
    ],
  },
  {
    id: 5,
    code: '05',
    shortTitle: { zh: 'Case Challenge 處方實戰', en: 'CASE CHALLENGE' },
    title: {
      zh: 'Case Challenge：三大階段動作學習與治療處方實戰（含 PGY 挑戰）',
      en: 'Clinical Reasoning Case Challenge: Motor Learning & Prescription',
    },
    subtitle: {
      zh: '整合前 5 章成果，針對急性認知期、亞急性社區 HIGT 遷移與認知/PD 內隱學習，寫出可直接臨床執行的完整 SOAP！',
      en: 'Synthesize Ch 1–6 by writing full SOAP prescriptions across acute cognitive, subacute HIGT transfer, and implicit PD/cognitive cases.',
    },
    overview: {
      summary: {
        zh: '本單元包含 3 個不同學習階段與臨床情境之合成個案。UGY 實習生（KPT）須完成「客觀評估 (O) → 問題分析 (A) → 治療目標 (G) → 處方計畫 (P)」整合並運用練習結構、外在焦點與回饋遞減原則；PGY 治療師則進一步挑戰計算挑戰點（Challenge Point）、制定 HIGT 劑量（60–80% HRR / Borg RPE 14–17）與安全停損、以及區分外顯／內隱學習機制。',
        en: 'Contains 3 synthetic cases across learning stages. KPT learners align Objective (O) → Assessment/Problem (A) → Goal → Plan (P) with practice design & external focus; PGY learners also tackle Challenge Point titration, HIGT dosing with stop flags, and Implicit vs. Explicit justification.',
      },
      keyPoints: [
        {
          zh: 'Case 1（急性缺血性左腦中風・認知期 STS）：練安全與動量連續性（Blocked + Distributed + 簡化整體＋預計遞減）。',
          en: 'Case 1 (Acute stroke, cognitive STS): Blocked + Distributed + Simplified Whole + planned feedback fade-out.',
        },
        {
          zh: 'Case 2（亞急性右腦中風・社區步行與 HIGT）：練長期遷移與神經可塑性劑量（Random + Variable + External Focus + 60–75% HRR + 進退階條件）。',
          en: 'Case 2 (Subacute stroke, community gait): Random + Variable + External Focus + HIGT 60–75% HRR + Progression criteria.',
        },
        {
          zh: 'Case 3（PD H&Y III 期合併輕度工作記憶缺損）：練內隱／少錯學習、外在視覺聽覺線索繞道與居家遷移配置。',
          en: 'Case 3 (PD + working-memory deficit): Implicit/Errorless + visual/auditory cue bypass + home-transfer setup.',
        },
      ],
      clinicalPearl: {
        zh: '病歷品質檢核：一份嚴謹的 PT SOAP，從客觀評估 (O) 數據與 ANPT 觀察出發，經問題分析 (A) 鎖定動作控制機轉，到治療目標 (G) 納入保留／遷移與 PSFS，最後在處方計畫 (P) 寫齊五要素——頭尾完整呼應！',
        en: 'Final Quality Check: Ensure Objective (O) → Problem (A) → Goal (Retention/Transfer + PSFS) → Plan (P, 5 elements) form one unbroken chain.',
      },
    },
    assessmentToolIds: ['psfs', 'rpe_higt', 'walk10m', 'sts', 'anpt_mat'],
    references: [
      {
        citation:
          'Kleim & Jones (2008); Guadagnoli & Lee (2004); Wulf & Lewthwaite (2016); Hornby et al. (2020) JNPT; Orrell et al. (2006).',
        note: {
          zh: '三大合成實戰案例之處方寫作標準均以上述實證與 CPG 指引為共同判讀依據。',
          en: 'All 3 synthetic prescription challenges align with these foundational studies and CPG criteria.',
        },
      },
    ],
    simulationNote: {
      zh: '案例屬性聲明：以下 3 個個案皆為合成教學病歷（無真實個資），用於訓練動作學習處方與病歷連貫撰寫。',
      en: 'Disclaimer: All 3 cases are synthetic educational vignettes created exclusively for clinical reasoning training.',
    },
    tryItActions: [],
    quizItems: [],
  },
];
