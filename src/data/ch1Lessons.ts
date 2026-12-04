import type { LessonDefinition } from '../types/lab';

export const CH1_LESSONS: LessonDefinition[] = [
  {
    id: 1,
    code: '01',
    shortTitle: { zh: '制約模型與三層級評估', en: 'CONSTRAINTS MODEL' },
    title: {
      zh: '制約模型（個體 × 任務 × 環境）與三層級任務導向評估',
      en: 'Constraints Model (Individual × Task × Environment) & 3-Level Exam',
    },
    subtitle: {
      zh: '動作不是只由單一肌肉或反射決定！而是從「個體 × 任務 × 環境」交集湧現，並直接對應病歷的三層級評估架構。',
      en: 'Movement emerges from Individual, Task, and Environment constraints—operationalized via Functional, Strategy, and Impairment + Resources levels.',
    },
    overview: {
      summary: {
        zh: 'Shumway-Cook 與 Newell 的動作控制核心框架指出：任何臨床觀察到的動作表現，皆由三大制約交互作用湧現——① 個體（Action 動作系統、Perception 感覺系統、Cognition 認知系統）、② 任務（穩定／移位／操作物件）、③ 環境（Regulatory 條件與干擾）。臨床檢查的三層級評估正是把這套模型落實到病歷：Functional（BI/FIM 量化協助）、Strategy（動作如何完成）、Impairment + Resources（受損與保留子系統）。',
        en: 'Movement emerges from three interacting constraints: Individual (Action, Perception, Cognition), Task (stability/transport/manipulation), and Environment (regulatory & non-regulatory context). The 3-level task-oriented exam translates these constraints into Functional, Strategy, and Impairment + Resources documentation.',
      },
      keyPoints: [
        {
          zh: '個體三支柱（Individual）：Action（骨骼肌肉與神經執行）＋ Perception（體感覺／視覺／前庭）＋ Cognition（注意力、計畫、安全判斷）。',
          en: 'Individual triad: Action (neuromuscular/MSK), Perception (sensory integration), and Cognition (attention, planning, safety).',
        },
        {
          zh: '為何治療室走得好，大廳端水杯卻會跌？因為任務（Manipulation 雙重負荷）與環境（Open 動態行人）改變了系統餘裕，使原本代償勉強平衡的策略瞬間超載！',
          en: 'Changing Task (adding cup manipulation) or Environment (crowded open corridor) exposes hidden motor control overload missed in quiet gyms.',
        },
        {
          zh: '病歷三層級銜接：Functional（BI/FIM 量化協助量）→ Strategy（觀察時序、方向與幅度）→ Impairment（多系統 Postural control 與單系統）＋ Resources（完整優勢系統）。',
          en: 'Exam-to-Chart Link: Functional (BI/FIM assistance) → Strategy (movement quality) → Impairment (multi/single system) + intact Resources.',
        },
      ],
      clinicalPearl: {
        zh: '病歷寫作黃金檢查點：Postural Control（姿勢與平衡）屬於「Multi-system Impairment（多系統損傷）」，因為它同時仰賴 Action、Perception 與 Cognition 三大支柱，寫 Assessment 時不能簡化為「單純腳沒力」！',
          en: 'Clinical Pearl: Postural control is a Multi-system Impairment integrating Action, Perception, and Cognition—never reduce it to isolated strength alone.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（Levin 2009 Recovery vs. Compensation）：當改變任務或環境線索即可誘導出較對稱、少軀幹前傾的動作時，優先追求動作恢復（Recovery）；若神經傳導永久缺損（如完全性 SCI），則善用完好 Resources 開發替代策略（Alternative Strategy for reserve capacity）。',
        en: 'PGY Insight (Levin et al., 2009): Distinguish true Recovery (restoring pre-lesion movement patterns) vs. Compensation/Alternative Strategy (leveraging intact Resources when neural recovery plateaus).',
      },
    },
    assessmentToolIds: ['bi_fim', 'fbg', 'walk6m', 'jomac_rlas'],
    references: [
      {
        citation:
          'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice (Constraints Model & Task-Oriented Examination).',
        note: {
          zh: '提出動作由個體（Action/Perception/Cognition）× 任務 × 環境共同湧現，並建立 Functional / Strategy / Impairment 三層級評估。',
          en: 'Defines emergent movement across Individual, Task, Environment and the 3-level task-oriented exam.',
        },
      },
      {
        citation:
          'Newell KM (1986). Constraints on the development of coordination. In Motor Development in Children: Aspects of Coordination and Control.',
        note: {
          zh: '奠定生物體、環境與任務三元制約（Triad of Constraints）交互限制並塑造協調動作的理論基礎。',
          en: 'Foundational constraints framework shaping coordination dynamics.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：個體×任務×環境制約模型與三層級檢查源自 Newell (1986) 與 Shumway-Cook & Woollacott；左側沙盒之策略推演與風險分級為幫助建立臨床因果直覺的教學模型。',
      en: 'Evidence: Constraints model follows Newell (1986) & Shumway-Cook; sandbox risk levels and strategy text are pedagogical simulations.',
    },
    tryItActions: [
      {
        id: 'normal_baseline',
        label: { zh: '情境 ①：健康基線（安靜室＋起坐）', en: 'Scenario ①: Intact Baseline' },
        badge: 'OPTIMAL',
        description: {
          zh: 'Action / Perception / Cognition 皆完整，在封閉環境下具充裕動作策略切換空間。',
          en: 'All individual systems intact under low environmental/task demand.',
        },
      },
      {
        id: 'overload_cva',
        label: { zh: '情境 ②：中風偏癱＋端水杯＋人潮大廳', en: 'Scenario ②: Stroke Overload' },
        badge: 'OVERLOAD',
        description: {
          zh: '觀察「中風右側偏癱」一旦從安靜平地升級到「端水杯＋人潮大廳」，如何瞬間暴露雙重任務與動態控制極限！',
          en: 'Tests how adding cup manipulation + crowded open lobby pushes compensated stroke gait into overload.',
        },
      },
      {
        id: 'neuropathy_uneven',
        label: { zh: '情境 ③：周邊神經病變＋昏暗軟墊', en: 'Scenario ③: Perception ↓' },
        badge: 'PERCEPTION',
        description: {
          zh: '模擬足底本體覺受損（Perception↓）在昏暗軟地喪失視覺代償時，如何被迫棄用踝策略改為僵硬寬底步態。',
          en: 'Demonstrates sensory overload when distal proprioception loss meets dim uneven surfaces.',
        },
      },
      {
        id: 'neglect_crowded',
        label: { zh: '情境 ④：右腦單側忽略＋人潮走廊', en: 'Scenario ④: Cognition ↓' },
        badge: 'COGNITION',
        description: {
          zh: '即使肌力有 4/5，單側空間忽略與注意力受損（Cognition↓）在動態人潮環境仍會造成高碰撞風險！',
          en: 'Shows how left neglect & attentional limits undermine safe mobility despite 4/5 limb strength.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch1v2_q1_lab',
        prompt: {
          zh: '【隨堂互動題】請在左側制約沙盒調出「中風右側偏癱 (Action↓) ＋ 端水杯行走 (Manipulation) ＋ 人潮走廊 (Open)」，觀察系統超載並點驗證！',
          en: '[Sandbox Lab] Set constraints to Stroke (Action↓) + Walk Carrying Cup + Crowded Hallway (Open), inspect overload, and verify!',
        },
        targetHint: {
          zh: '目標條件：中風右側偏癱 ＋ 端水杯行走 ＋ 人潮走廊/醫院大廳',
          en: 'Target: Stroke Hemiparesis + Walk Carrying Cup + Crowded Hallway',
        },
        checkKey: 'ch1_unit1_constraints',
        rationale: {
          zh: '驗證成功！這正是臨床最常遇見的盲區：病人在治療室單任務平地走看似沒事，一加上手部物件操作與開放人潮環境就立刻失穩，病歷上必須註明該環境/任務限制！',
          en: 'Verified! Compensated clinic gait breaks down under open-environment + manipulation load—key context for documentation.',
        },
        conceptTag: { zh: 'Ch1：制約模型交互超載判讀', en: 'Ch1: Constraints Overload Analysis' },
      },
      {
        type: 'mcq',
        id: 'ch1v2_q1_mcq',
        prompt: {
          zh: '一位亞急性中風個案在安靜治療室平地能監督行走（BI 步行尚可），但回到吵雜病房走廊端水杯時卻險象環生。依制約模型與三層級評估，病歷紀錄應如何拆解才正確？',
          en: 'A subacute stroke patient walks supervised in a quiet gym but stumbles carrying a cup in a busy ward hallway. How should this be documented?',
        },
        options: [
          {
            zh: '直接寫「病人走路已完全獨立，跌倒只是不小心」',
            en: 'Document "independent ambulation; stumbling is accidental"',
          },
          {
            zh: '依制約模型區分：在靜止單任務（Functional）可監督行走，但因任務增加操作負荷（Manipulation）與開放環境認知/平衡需求，導致 Strategy 劃圈代償與步速驟降，並保留「認知完好」作為 Resources',
            en: 'Specify task/environment dependence across Functional (quiet vs. loaded), Strategy (circumduction/SWWT under load), Multi-system Balance Impairment, and intact Cognitive Resources',
          },
          {
            zh: '只測量臥床股四頭肌 MMT，忽略環境與雙重任務影響',
            en: 'Measure supine quadriceps MMT only and omit environmental context',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '精準點出功能表現高度依賴 Task 與 Environment 條件！把三層級評估（Functional / Strategy / Impairment + Resources）接上制約模型，才能推導出有效的進階 Plan。',
          en: 'Tying Functional limits to Task & Environmental constraints plus intact Resources bridges examination directly into intervention.',
        },
        conceptTag: { zh: 'Ch1：制約模型對應三層級病歷', en: 'Ch1: Constraints to 3-Level Note' },
      },
    ],
  },
  {
    id: 2,
    code: '02',
    shortTitle: { zh: 'Gentile 16 格任務矩陣', en: "GENTILE'S 16 CELLS" },
    title: {
      zh: "動作任務分類學：Gentile's 16-Cell Taxonomy 與治療階梯設計",
      en: "Gentile's Taxonomy of Tasks: Regulatory Conditions & Clinical Progression",
    },
    subtitle: {
      zh: '告別在 Plan 欄只寫「練習走路 15 分鐘」！用 4×4 任務矩陣精準設定治療難度階梯（Progression）與 Goal 環境條件。',
      en: 'Stop writing generic "gait training"! Use the 16-cell matrix to grade regulatory conditions, object manipulation, and Goal parameters.',
    },
    overview: {
      summary: {
        zh: 'Gentile 提出雙面向 16 格任務分類法，幫助治療師系統性剖析任何動作難度：① 環境背景（Regulatory conditions 是否靜止 vs. 移動、跨次嘗試是否變動 Intertrial variability）；② 動作功能（身體穩定 Stability vs. 身體移位 Transport、有無物件操作 Manipulation）。由 1A（封閉靜止）逐步推進至 4D（開放動態＋物件操作），就是最科學的 Plan Progression 設計！',
        en: "Gentile's two-dimensional taxonomy classifies motor tasks by Environmental Context (Stationary vs. In Motion; Intertrial Variability absent vs. present) and Action Function (Body Stability vs. Body Transport; No Object vs. Object Manipulation), creating a 1A-to-4D clinical progression ladder.",
      },
      keyPoints: [
        {
          zh: 'Closed（封閉任務 1A–1D）：環境固定可預期（例：安靜平地治療室練習起坐或直線步行），適合早期建立基礎動作策略。',
          en: 'Closed tasks (1A–1D): Predictable stationary environment—ideal early for rebuilding basic movement strategies.',
        },
        {
          zh: 'Variability（靜止變異 2A–2D）：環境不會主動撞你，但高度/路面每次改變（不同椅高、地毯→軟墊），逼出感覺重權重與策略調適！',
          en: 'Intertrial Variability (2A–2D): Stationary yet changing heights or surfaces force sensory reweighting and adaptive scaling.',
        },
        {
          zh: 'Open（開放任務 3A–4D）：環境本身移動且無法預測（人潮大廳、晃動公車），特別是 4D「人潮中端咖啡走」，需要前饋閃避與高階認知分配！',
          en: 'Open tasks (3A–4D): Moving, unpredictable regulatory context (e.g., crowded lobby carrying coffee in 4D) demanding feedforward scanning and dual-task control.',
        },
      ],
      clinicalPearl: {
        zh: '病歷寫作大躍進：Goal 不能只寫「改善平衡」，要寫出 Gentile 條件（例：3 週內於「多變地面 2C」獨立走 20m）；Plan 的 Progression 則寫明「從 1C 平坦空手走 → 2C 變換軟硬墊 → 4C 人潮閃避」！',
        en: 'Charting Upgrade: Embed Gentile cell criteria inside Goals (surface, crowd, object) and specify clear Progression rules inside Plan.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（破解 BBS 天花板效應）：許多中風或輕度前庭個案在「1A–1C 封閉環境」測 BBS 已經拿 52/56 分，卻不敢搭捷運（4A/4D 開放環境）。PGY 必須補測 FGA 或 10mWT 雙重任務，並將訓練明確推向 Row 2 與 Row 4！',
        en: 'PGY Insight (Beating Ceiling Effects): High BBS scores (52/56) mostly reflect Row 1 closed tasks. Add FGA or dual-task tests and train across Rows 2 & 4 for community reintegration.',
      },
    },
    assessmentToolIds: ['fbg', 'walk6m', 'bi_fim', 'mmt_prom'],
    references: [
      {
        citation:
          'Gentile AM (2000). Skill acquisition: action, movement, and neuromotor processes. In Movement Science: Foundations for Physical Therapy in Rehabilitation.',
        note: {
          zh: '建立 16 格動作任務分類架構（Regulatory Conditions、Intertrial Variability、Body Stability/Transport、Object Manipulation）。',
          en: 'Original 16-cell taxonomy grading environmental regulation and action demands.',
        },
      },
      {
        citation:
          'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice (Clinical Application of Taxonomy).',
        note: {
          zh: '示範如何運用 Gentile 矩陣進行神經復健評估標準化與漸進式治療設計。',
          en: 'Demonstrates clinical progression using Gentile taxonomy in neurorehabilitation.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：4×4 分類面向與封閉/開放任務定義源自 Gentile (2000)；各格所附之神經物理治療情境與 SOAP 轉換句型為教學示範模板。',
      en: 'Evidence: 4×4 taxonomy dimensions originate from Gentile (2000); cell vignettes and SOAP conversions are instructional templates.',
    },
    tryItActions: [
      {
        id: 'cell_1a',
        label: { zh: '切換 1A：封閉靜坐基線', en: 'Inspect 1A: Closed Sitting' },
        badge: '1A EASY',
        description: {
          zh: '環境靜止無變化＋身體穩定無物件：急性／亞急性早期建立基礎骨盆承重與正中坐姿的起點。',
          en: 'Closed stationary environment + stability without object: early baseline control.',
        },
      },
      {
        id: 'cell_2c',
        label: { zh: '切換 2C：變換地墊空手走', en: 'Inspect 2C: Varied Surfaces' },
        badge: '2C ADAPT',
        description: {
          zh: '加入「跨次嘗試變化（Variability）」與移位，考驗體感覺適應與步態調整，是進入社區前的必經橋樑。',
          en: 'Adds intertrial surface variability + body transport to train gait adaptation.',
        },
      },
      {
        id: 'cell_4d',
        label: { zh: '切換 4D：人潮大廳端咖啡走', en: 'Inspect 4D: Open Dual-Task' },
        badge: '4D PEAK',
        description: {
          zh: '最複雜的開放式環境＋移位＋操作物件：同步考驗前饋視覺閃避、平衡與雙重任務分配。',
          en: 'Highest complexity: unpredictable moving crowd + walking + object manipulation.',
        },
      },
      {
        id: 'show_ladder',
        label: { zh: '點亮 1A→2B→3C→4D 治療階梯', en: 'Highlight 1A→4D Progression' },
        badge: 'LADDER',
        description: {
          zh: '在 16 格矩陣上高亮對角線進階路徑，直接轉譯為病歷 Plan 的分週 Progression！',
          en: 'Highlights the diagonal progression ladder for clear weekly Plan grading.',
        },
      },
    ],
    quizItems: [
      {
        type: 'matching',
        id: 'ch1v2_q2_match',
        prompt: {
          zh: '【Gentile 任務分類配對題】將左側三種臨床訓練情境，配對至右側正確的 Gentile 象限編碼！',
          en: '[Taxonomy Matching] Match each clinical task on the left to its exact Gentile code on the right.',
        },
        pairs: [
          {
            id: 'g_1a',
            left: { zh: '安靜治療室固定床緣・無支撐靜坐', en: 'Quiet room sitting on fixed mat' },
            right: { zh: '1A（封閉靜止 · 穩定 · 無操作物）', en: '1A (Closed · Stability · No Object)' },
          },
          {
            id: 'g_2c',
            left: { zh: '空手依序走過磁磚、地毯與斜坡', en: 'Unloaded walk across tile, carpet & ramp' },
            right: { zh: '2C（靜止變異 · 移位 · 無操作物）', en: '2C (Stationary Variable · Transport)' },
          },
          {
            id: 'g_4d',
            left: { zh: '人來人往醫院大廳・邊端水杯邊走', en: 'Crowded lobby walking while holding cup' },
            right: { zh: '4D（開放變異 · 移位 · 操作物體）', en: '4D (Open Variable · Transport + Object)' },
          },
        ],
        rationale: {
          zh: '先分環境（靜止不變 1、靜止會變 2、移動不變 3、移動多變 4），再看動作（穩定不拿物 A、穩定拿物 B、移位不拿物 C、移位拿物 D），就能秒判任何訓練任務的複雜度！',
          en: 'Classify regulatory conditions (Rows 1–4) then action function (Cols A–D) to grade task difficulty systematically.',
        },
        conceptTag: { zh: 'Ch1：Gentile 16 格任務編碼判斷', en: 'Ch1: Gentile Taxonomy Coding' },
      },
      {
        type: 'mcq',
        id: 'ch1v2_q2_mcq',
        prompt: {
          zh: '個案已在安靜平坦走廊空手走得極穩（通過 Cell 1C），但主訴「出門買菜怕人群撞到、手提東西就會不穩」。下列哪組 Plan 進階設計最精準？',
          en: 'A patient mastered quiet hallway walking (1C) but feels unstable grocery shopping while carrying bags. Which Plan progression fits best?',
        },
        options: [
          {
            zh: '繼續永久停留於 1A 床上橋式與固定床緣靜坐',
            en: 'Remain permanently in 1A supine bridging & static mat sitting',
          },
          {
            zh: '依 Gentile 階梯推進：先練 2C/2D（變換地墊拿輕物走）→ 再進階至 4C/4D（有人走動干擾＋手持購物袋閃避轉向）',
            en: 'Progress systematically via 2C/2D (varied surfaces + holding object) toward 4C/4D (moving pedestrians + carrying load)',
          },
          {
            zh: '只測量握力計數值，不練習動態步行環境調適',
            en: 'Test grip dynamometry only without dynamic gait practice',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: 'Plan 的價值在於「從現況安全階梯（1C）精準推進到目標生活缺口（4D）」！逐步引入表面變異、物件負載與動態行人閃避才不會讓病人過度挫折或停滯不前。',
          en: 'Bridging systematically from 1C through 2C/2D to 4C/4D targets real community demands without overwhelming the patient.',
        },
        conceptTag: { zh: 'Ch1：Gentile 治療進階設計', en: 'Ch1: Task Progression Planning' },
      },
    ],
  },
  {
    id: 3,
    code: '03',
    shortTitle: { zh: '5 大理論與自由度', en: 'THEORIES & DOF' },
    title: {
      zh: '動作控制五大理論演進 × Bernstein 自由度問題',
      en: "5 Motor Control Theories & Bernstein's Degrees of Freedom",
    },
    subtitle: {
      zh: '從「反射/階層觀點」進化到「系統/生態觀點」：看懂為何同一位中風個案在不同理論下會寫出截然不同的病歷與處方！',
      en: 'Compare Reflex, Hierarchical, Motor Program, Systems, and Ecological views—plus how Freezing → Releasing → Exploiting DoF shapes recovery.',
    },
    overview: {
      summary: {
        zh: '神經復健的臨床決策隨動作控制理論不斷進化：早期 Reflex（反射鏈）與 Hierarchical（由上而下階層、Brunnstrom 協同）雖解釋張力與原始反射釋放，卻忽略骨骼肌肉力學與環境對動作的主導力；現代 PT 採納 Systems Theory（系統／任務導向理論）與 Ecological Theory（生態環境線索），搭配 Bernstein 自由度三階段（凍結→釋放→善用慣性），指導真實功能練習與病歷推理。',
        en: 'Modern neuro-PT evolved from Reflex and Hierarchical models toward Systems (Task-Oriented) and Ecological frameworks. Integrating Bernstein’s Degrees of Freedom stages (Freezing → Releasing → Exploiting) explains why early patients co-contract stiffly and how therapy gradually unlocks multi-joint coordination.',
      },
      keyPoints: [
        {
          zh: '5 大理論演進：Reflex（反射驅動）→ Hierarchical（高階抑制低階/Brunnstrom）→ Motor Program（CPG 程式模板）→ Systems（多系統＋力學＋任務環境湧現）→ Ecological（環境 Affordances 直接感知行動）。',
          en: '5 Theories: Reflex → Hierarchical → Motor Program (GMP/CPG) → Systems (heterarchical emergence) → Ecological (affordances).',
        },
        {
          zh: 'Bernstein 自由度問題（Degrees of Freedom, DoF）：人體上百條肌肉與關節組合太多怎麼管？大腦一開始會「Stage 1 凍結（關節共收縮鎖死）」，熟練後才「Stage 2 釋放解耦」，最後「Stage 3 善用重力與慣性」！',
          en: "Bernstein's DoF: Beginners simplify redundant joints by Freezing (stiff co-contraction), then Releasing selective joint motion, and finally Exploiting passive inertia.",
        },
        {
          zh: '對照病歷寫法的典範轉移：不再只寫「張力 2 分 / Brunnstrom III」，而是把它們當成影響多系統策略的 Impairment 要素，設計真實環境任務！',
          en: 'Documentation Shift: Treat reflex/synergy metrics as contributing Impairments within a broader Task-Oriented Systems Plan.',
        },
      ],
      clinicalPearl: {
        zh: '關鍵臨床洞察：中風後常見的「肩膀高舉＋手肘僵硬＋軀幹前傾抓杯」，常反映個案仍在「Freezing DoF」或試圖限制自由度來換取穩定！若一味當成純壞習慣硬拉鬆卻沒給軀幹/近端穩定支持，病人反而更慌亂。',
        en: 'Clinical Pearl: Stiff co-contraction and trunk lean during reaching often reflect protective DoF freezing—provide proximal stability before expecting distal release.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（避免病態代償固化）：在亞急性復健黃金期，若過早放任個案大量使用「軀幹前傾鎖死手肘（Freezing 策略）」完成取物，可能抑制真實上肢 Releasing DoF 的神經可塑性恢復（Levin et al., 2009），需適時限制軀幹代償！',
        en: 'PGY Insight (Levin et al., 2009): Allowing prolonged trunk-lean Freezing during subacute recovery reinforces compensation and limits selective arm DoF release.',
      },
    },
    assessmentToolIds: ['brunnstrom_mas', 'mmt_prom', 'nudge_romberg', 'fbg'],
    references: [
      {
        citation:
          'Bernstein NA (1967). The Co-ordination and Regulation of Movements. Pergamon Press.',
        note: {
          zh: '提出動作控制核心難題「自由度問題（Degrees of Freedom）」與凍結→釋放→善用被動力之發展進程。',
          en: 'Defines the Degrees of Freedom problem and Freezing-to-Exploiting stages.',
        },
      },
      {
        citation:
          'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice; Gibson JJ (1979) The Ecological Approach to Visual Perception.',
        note: {
          zh: '系統性比較反射、階層、動作程式、系統與生態五大動作控制理論及環境 Affordances 臨床意義。',
          en: 'Synthesizes the 5 major motor control theories and ecological affordances.',
        },
      },
      {
        citation:
          'Levin MF, Kleim JA, Wolf SL (2009). What do motor "recovery" and "compensation" mean in patients following stroke? Neurorehabil Neural Repair, 23(4), 313–319.',
        note: {
          zh: '銜接自由度解耦恢復（Recovery）與軀幹鎖定代償（Compensation）之治療時機判斷。',
          en: 'Connects DoF release recovery vs. trunk-compensation decisions post-stroke.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：五大理論分類與 Bernstein DoF 階段源自上述經典著作與綜論；左側模式切換圖與關節角度示意為幫助辨識理論差異的教學示意模型。',
      en: 'Evidence: Theories & DoF progression cite cited classics; schematic angles and cards are illustrative teaching models.',
    },
    tryItActions: [
      {
        id: 'theory_hierarchical',
        label: { zh: '對比 ①：階層理論（Brunnstrom 視角）', en: 'View ①: Hierarchical Theory' },
        badge: 'HIERARCHY',
        description: {
          zh: '看懂傳統神經發展療法如何解讀「協同動作解放」，以及為何還需要補上環境與力學考量。',
          en: 'See how Hierarchical theory explains released synergies alongside its clinical limitations.',
        },
      },
      {
        id: 'theory_systems',
        label: { zh: '對比 ②：系統理論（現代 PT 核心）', en: 'View ②: Systems Theory (Modern)' },
        badge: 'SYSTEMS',
        description: {
          zh: '現代復健主流：多系統異質互動＋任務與環境制約，直接對應本書寫架構與任務導向處方！',
          en: 'Modern heterarchical PT framework aligning multi-system constraints with task-oriented Plans.',
        },
      },
      {
        id: 'theory_ecological',
        label: { zh: '對比 ③：生態理論（Affordances 線索）', en: 'View ③: Ecological Affordances' },
        badge: 'ECOLOGY',
        description: {
          zh: '解釋為何用真實門把、餐具或高對比貼條比抽象口頭指令更能引導 Neglect/Apraxia 個案。',
          en: 'Explains why real environmental affordances outperform abstract verbal cues in Neglect/Apraxia.',
        },
      },
      {
        id: 'bernstein_dof',
        label: { zh: '切換 ④：Bernstein 自由度三階段動畫', en: 'View ④: Bernstein DoF Stages' },
        badge: 'DOF LAB',
        description: {
          zh: '親自切換 Stage 1 Freezing（鎖肘共收縮）→ Stage 2 Releasing → Stage 3 Exploiting，看懂伸手代償！',
          en: 'Toggle Freezing → Releasing → Exploiting DoF and see trunk-compensation mechanics.',
        },
      },
    ],
    quizItems: [
      {
        type: 'matching',
        id: 'ch1v2_q3_match',
        prompt: {
          zh: '【理論觀點配對題】將左側三種臨床觀察或治療原則，配對至右側最精確對應的動作控制理論！',
          en: '[Theory Matching] Match each clinical principle on the left to its primary motor control theory on the right.',
        },
        pairs: [
          {
            id: 't_hier',
            left: { zh: '用 Brunnstrom Stage 紀錄原始協同動作釋放', en: 'Tracking released primitive synergies (Brunnstrom)' },
            right: { zh: '階層理論 (Hierarchical Theory)', en: 'Hierarchical Theory' },
          },
          {
            id: 't_sys',
            left: { zh: '整合神經/肌肉/認知並操弄任務環境達成目標', en: 'Integrating systems + task/environment for goals' },
            right: { zh: '系統／任務導向理論 (Systems Theory)', en: 'Systems / Task-Oriented Theory' },
          },
          {
            id: 't_dof',
            left: { zh: '初學者共收縮鎖死遠端關節減少控制變數', en: 'Co-contracting joints to reduce control variables' },
            right: { zh: 'Bernstein 凍結自由度 (Freezing DoF)', en: "Bernstein's Freezing Degrees of Freedom" },
          },
        ],
        rationale: {
          zh: '理解每套理論回答了什麼問題（階層看協同、生態看環境 Affordance、Bernstein 看多關節降維、系統理論則是把它們整合成完整臨床方案）！',
          en: 'Each theory illuminates a different facet, unified clinically by the Systems (Task-Oriented) framework.',
        },
        conceptTag: { zh: 'Ch1：五大理論與自由度辨識', en: 'Ch1: Motor Control Theories & DoF' },
      },
      {
        type: 'mcq',
        id: 'ch1v2_q3_mcq',
        prompt: {
          zh: '依「現代系統理論 (Systems Theory)」與「Bernstein 自由度」觀點，針對一位手腳皆呈現僵硬共收縮（Stage 1 Freezing）的亞急性中風個案，哪項病歷 Plan 寫法最正確？',
          en: 'Under Systems Theory and Bernstein’s DoF, which Plan is best for a subacute stroke patient stuck in stiff Freezing co-contraction?',
        },
        options: [
          {
            zh: '認定張力沒降到 0 分前絕對不能坐起與伸手拿物品',
            en: 'Forbid sitting or reaching until tone reaches 0/4',
          },
          {
            zh: '先提供穩定近端姿勢支持（減輕平衡 DoF 負荷），再於有意義真實物品任務中逐步引導肩肘解耦（Releasing DoF）',
            en: 'Stabilize proximal posture to reduce balance DoF load, then practice meaningful real-object reaching to progressively Release distal DoF',
          },
          {
            zh: '強迫個案同時在晃動軟墊上單腳站、拋球並背九九乘法',
            en: 'Immediately train single-leg foam ball tossing with mental math',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '當病人把全身鎖起來（Freezing）是為了對抗不穩時，給予適當近端支持能讓他安心「解鎖（Releasing）」肩肘與遠端控制——這就是懂 Motor Control 的處方設計！',
          en: 'Reducing proximal stability load frees the CNS to safely release distal joint degrees of freedom during functional tasks.',
        },
        conceptTag: { zh: 'Ch1：系統理論與自由度解耦應用', en: 'Ch1: Systems Theory & Releasing DoF' },
      },
    ],
  },
  {
    id: 4,
    code: '04',
    shortTitle: { zh: '機轉轉譯：因果與病歷', en: 'MOTOR → SOAP' },
    title: {
      zh: '從動作控制機轉到病歷書寫：階層式 Problems List · due to / related to · HOAC II 原則',
      en: 'From Motor Control to SOAP: Layered Problems List, "due to / related to" & HOAC II',
    },
    subtitle: {
      zh: '建立「Functional → due to → Postural control → due to → 單系統損傷」階層下鑽，並用「related to」連結 Body function ↔ Body structure 與潛在風險！',
      en: 'Use cascading "due to" (Functional → Postural control → Single-system) and reserve "related to" for Body Function ↔ Body Structure & potential risks per HOAC II.',
    },
    overview: {
      summary: {
        zh: '寫進病歷的 Problems List 包含「Functional limitation（含 ability 協助量與 quality 動作模式偏差）」與「Impairments（多系統／單系統損傷與 potential future problems）」。依階層式臨床推理與 HOAC II（Rothstein 2003）：① 先用 `due to` 將功能限制歸因於 `Postural control (multisystem)`（及少數不經姿勢控制的直接任務障礙）；② 下一層再用 `due to` 拆解 `Postural control` 背後的單系統可改善損傷（不提前重複羅列）；③ 將 `related to` 專留給同在損傷層級的 `Body function ↔ Body structure`（如 `ROM limitation related to 次發性腓腸肌短縮緊繃`）與 `Potential future problems`。Pathology（腦病灶）與 SCI 節位以下去支配肌群放診斷預後背景，不列為待改善之 Problem。',
        en: 'Problems Lists follow a 4-layer clinical cascade: (1) Functional limitation (ability & quality) "due to" Postural control (multisystem) [+ direct non-postural limiters], (2) Postural control "due to" underlying modifiable Single-system impairments, (3) Body function "related to" Body structure/secondary mechanical factors (e.g., ROM limitation related to secondary gastroc tightness), and (4) Potential future problems—keeping fixed Pathology and SCI denervation in Diagnosis/Prognosis context (HOAC II).',
      },
      keyPoints: [
        {
          zh: '階層一＆二（跨層因果下鑽用 `due to`）：先寫 Functional limitation `due to` Postural control (multisystem)；下一層再拆解 Postural control `due to` 單系統損傷（避免重複羅列）。',
          en: 'Layers 1 & 2 (Cascading "due to"): Link Functional limitation → due to → Postural control (multisystem), then unpack Postural control → due to → Single-system impairments without duplication.',
        },
        {
          zh: '階層三＆四（結構／次發與預防用 `related to`）：如 `右踝背屈角度受限（ROM limitation, body function） related to 次發性腓腸肌短縮緊繃（body structure）`，並列出 Potential future problems（肩痛、壓傷、排痰）。',
          en: 'Layers 3 & 4 ("related to" & Prevention): Reserve "related to" for Body function ↔ Body structure (e.g., limited DF ROM related to secondary calf tightness) and Potential future problems.',
        },
        {
          zh: 'HOAC II 可改善篩選 ＋ 目標三層次：不寫病理診斷或 SCI 無支配 0/5 肌群為治療問題；目標分為 ① Impairment/Prevention → ② Task-specific strategy → ③ Gentile 環境適應。',
          en: 'HOAC II Rule & 3 Goal Tiers: Focus on modifiable/compensable/preventive problems; set ① Impairment/Prevention, ② Task Strategy, and ③ Environmental Adaptation Goals.',
        },
      ],
      clinicalPearl: {
        zh: '病歷自我健檢 10 秒法則：檢查三件事——① 有沒有把「腦梗塞／基底核病變／C8 以下無支配」當成治療目標？② 與平衡有關的功能限制，是否先列 `Postural control` 再於下一層用 `due to` 拆解單系統原因，而不在第一層重複堆疊？③ `related to` 是否精準寫在如 `ROM limitation related to 次發性腓腸肌短縮緊繃` 與潛在風險處？',
        en: '10-Second Chart Check: (1) Exclude fixed pathology/denervation; (2) Cascade Functional → due to → Postural control → due to → Single-system without overlap; (3) Reserve "related to" for Body function ↔ structure & future risks.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（教科書分類 vs. ICF 階層寫法 + HOAC II）：Shumway-Cook 課本將 Postural control 歸為多系統損傷（multisystem impairment），故部分講義於第 2 層也會寫 `related to`；然而依 ICF（`d415` 維持身體姿勢屬活動層級）與臨床階層下鑽邏輯，第 1 層與第 2 層皆採 `due to` 呈現單向因果、並將 `related to` 專留給「ROM 受限 ↔ 軟組織短縮」等 Body function／structure 關聯，邏輯更乾淨且完全呼應 HOAC II 假說驗證（如 MMT/PROM 正常時改測 Nudge Test 抓出反應 Timing 異常）。',
        en: 'PGY Insight (Textbook vs. ICF Layering + HOAC II): While Shumway-Cook labels postural control a multisystem impairment (so some slides write "related to" in Layer 2), treating postural tasks per ICF (d415 Activity) and cascading "due to" across Layers 1–2 while reserving "related to" for Body function ↔ Body structure (e.g., ROM limitation ↔ tightness) makes clinical reasoning cleaner and complements HOAC II hypothesis testing.',
      },
    },
    assessmentToolIds: ['bi_fim', 'asia', 'brunnstrom_mas', 'mmt_prom', 'jomac_rlas'],
    references: [
      {
        citation:
          'Quinn L, Gordon J. Documentation for Rehabilitation: A Guide to Clinical Decision Making in Physical Therapy; Shumway-Cook A, Woollacott MH (Motor Control Problems List Framework).',
        note: {
          zh: '確立 Functional limitation (ability & quality) due to impairment（含 Postural control 分層下鑽）、Body function ↔ structure（related to）、預防項目及任務導向目標原則。',
          en: 'Formalizes layered Functional → Postural control → Single-system causality (due to), function-structure links (related to), and task-oriented goals.',
        },
      },
      {
        citation:
          'Rothstein JM, Echternach JL, Riddle DL (2003). HOAC II. Phys Ther, 83(5), 455–470; Schenkman M et al. (2006) Phys Ther, 86(12), 1681–1702.',
        note: {
          zh: '區分病理背景與 PT 可改善／可預防之損傷問題，建立假說驗證臨床決策流程。',
          en: 'Distinguishes medical pathology from modifiable/preventive impairments in hypothesis-oriented decision making.',
        },
      },
    ],
    simulationNote: {
      zh: '實證與教學註記：可改善損傷篩選源自 HOAC II (2003)、Schenkman (2006) 及 Quinn & Gordon；相較於部分講義在多系統損傷使用 `related to`，本站採對齊 ICF 的階層下鑽約定（第 1–2 層功能與姿勢控制使用 `due to`，第 3 層結構／功能關聯如 ROM 受限 ↔ 次發性緊繃使用 `related to`），使因果與處方推導更清晰。',
      en: 'Teaching Note: Modifiable-problem screening cites HOAC II (2003), Schenkman (2006), and Quinn & Gordon; aligning with ICF, Layers 1–2 use cascading "due to" through Postural control, while Layer 3 Body function ↔ Body structure links use "related to".',
    },
    tryItActions: [
      {
        id: 'causal_cva',
        label: { zh: '轉譯 ①：中風偏癱（階層下鑽＋肩痛預防）', en: 'Bridge ①: Stroke Layered SOAP' },
        badge: 'CVA',
        description: {
          zh: '看 Functional `due to` Postural control → `due to` 單系統損傷、ROM `related to` 腓腸肌短縮與右肩預防項如何拆寫。',
          en: 'Maps Functional → due to → Postural control → due to → Single-system, plus ROM related to tightness & shoulder prevention.',
        },
      },
      {
        id: 'causal_sci',
        label: { zh: '轉譯 ②：C6 SCI（排除無支配＋代償資源）', en: 'Bridge ②: C6 SCI Modifiable' },
        badge: 'SCI C6',
        description: {
          zh: '示範將 C7 以下去支配歸入診斷預後背景，Problems List 專注於代償技巧、可用 C6 肌群與壓傷/呼吸預防。',
          en: 'Keeps below-level denervation in prognosis context while focusing Problems List on trainable C6 resources & prevention.',
        },
      },
      {
        id: 'goal_tiers',
        label: { zh: '切換 ③：Task-Oriented 三層級目標對照', en: 'Bridge ③: 3-Tier Task Goals' },
        badge: '3 TIERS',
        description: {
          zh: '從 Impairment/Prevention → Task Strategy → Gentile 變動環境 Adaptation，完整對齊單元 01–03！',
          en: 'Connects Impairment, Task Strategy, and Gentile Environmental Adaptation Goals.',
        },
      },
    ],
    quizItems: [
      {
        type: 'audit',
        id: 'ch1v2_q4_audit_causal',
        caseTitle: {
          zh: '【病歷除錯 ①】把次發性攣縮誤當原發肌力，且遺漏肩半脫位預防',
          en: '[SOAP Audit ①] Confusing secondary tightness with weakness & omitting prevention',
        },
        noteRows: {
          O: {
            zh: 'BI 45/100；右踝主動背屈僅能微動至 -15°（AROM -15°）、慢拉 PROM -5°（堅實終末感覺）；右腓腸肌 MAS 2；右上肢 Brunnstrom II 伴肩峰下 1.5 指寬凹陷。',
            en: 'BI 45/100; right ankle AROM reaches only -15°, slow PROM -5° (firm end-feel); MAS 2; right UE Stage II with 1.5-finger subacromial sulcus.',
          },
          Problem: {
            zh: '無法獨立步行（BI 45）due to 右踝背屈 PROM -5° 均為純粹肌力無力所致，且無其他潛在未來風險。',
            en: 'Unable to walk independently due to ankle PROM -5° caused purely by weakness; no potential future problems.',
          },
          Goal: {
            zh: '3 週內將右踝 PROM 恢復至 ≥0°、承重下功能轉移降至 Min A，並維持右肩無痛。',
            en: 'In 3 wks, restore ankle PROM ≥0°, transfers to Min A, and keep right shoulder pain-free.',
          },
          Plan: {
            zh: '慢速持續擺位／副木輔助處理次發緊繃＋承重下坐站與步態練習＋轉位與坐姿時給予肩關節擺位保護。',
            en: 'Slow sustained positioning/splinting as an adjunct for tightness + weight-bearing STS/gait training + shoulder positioning protection.',
          },
        },
        brokenRow: 'Problem',
        fixOptions: [
          {
            zh: '應區分原發性無力／高張力（MAS 2）合併「次發性腓腸肌緊繃（PROM -5°）」，並列入「右肩半脫位疼痛預防」為潛在未來問題',
            en: 'Distinguish primary paresis/spasticity (MAS 2) + secondary calf tightness (PROM -5°), and list shoulder subluxation/pain prevention',
          },
          {
            zh: '將問題改寫為單純前庭半規管結石',
            en: 'Reclassify the entire case as benign positional vertigo',
          },
          {
            zh: '直接刪除 O 欄裡的 PROM 與肩部檢查數據',
            en: 'Delete PROM and shoulder sulcus findings from Objective',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: 'O 欄明明量到 PROM -5°（次發結構改變）與 1.5 指寬肩半脫位（潛在疼痛風險），Problem 卻推給「純肌力無力且無未來風險」，造成與 Goal/Plan 脫鉤！',
          en: 'Objective data clearly show secondary PROM -5° tightness and shoulder subluxation risk—Problem must capture both plus prevention.',
        },
        conceptTag: { zh: 'Ch1：原發/次發/潛在風險區分', en: 'Ch1: Primary vs Secondary & Prevention' },
      },
      {
        type: 'audit',
        id: 'ch1v2_q4_audit_syntax',
        caseTitle: {
          zh: '【病歷除錯 ②】平行流水帳 Problems List 改寫挑戰',
          en: '[SOAP Audit ②] Fixing a Fragmented Parallel Problems List',
        },
        noteRows: {
          O: {
            zh: 'BI 50/100（室內步行需一人旁扶 Min A）；Strategy：左側擺盪期出現劃圈步態；Impairment：左踝背屈 MMT 1/5、Brunnstrom III、左腓腸肌 MAS 2、慢拉左踝背屈 PROM -5°（堅實終末感覺）。',
            en: 'BI 50/100 (Min A gait); Strategy: left circumduction in swing; Impairment: left DF MMT 1/5, Brunnstrom III, MAS 2, slow left ankle DF PROM -5° (firm end-feel).',
          },
          Problem: {
            zh: '1. 左腳走路怪怪的。 2. 左腳踝背屈 1 分。 3. 左小腿張力 2 分。 4. 巴氏量表 50 分。',
            en: '1. Funny left gait. 2. Left DF 1/5. 3. Left calf MAS 2. 4. BI 50/100.',
          },
          Goal: {
            zh: '3 週內於抑制高張力並誘發主動背屈後，能在減少劃圈代償下以單拐監督步行 30 公尺（Gentile 1C→2C）。',
            en: 'In 3 wks, ambulate 30m with cane supervision and reduced circumduction (Gentile 1C→2C).',
          },
          Plan: {
            zh: '小腿牽拉＋承重與擺盪期屈髖／踝背屈誘發＋逐步從平地 1C 進階至變換路面 2C 步態練習。',
            en: 'Calf stretch + swing hip/DF facilitation + gait retraining progressing from 1C to 2C.',
          },
        },
        brokenRow: 'Problem',
        fixOptions: [
          {
            zh: '① 功能受限：步行需 Min A 且伴隨左側劃圈步態（BI 50/100）due to 動態姿勢控制不足（multisystem）與左下肢擺盪離地控制不足；② 姿勢控制分析：動態姿勢控制不足 due to 左下肢伸直協同（Brunnstrom III）、踝背屈無力（1/5）與腓腸肌高張力（MAS 2）；③ 損傷關聯：左踝背屈角度受限（ROM limitation, PROM -5°） related to 次發性腓腸肌短縮緊繃',
            en: '① Functional limitation: Min A ambulation with left circumduction (BI 50/100) due to poor dynamic postural control (multisystem) & impaired swing clearance; ② Postural control: poor dynamic postural control due to left extensor synergy (Brunnstrom III), ankle DF weakness (1/5) & calf spasticity (MAS 2); ③ Impairment link: limited left ankle DF ROM (PROM -5°) related to secondary gastroc shortening/tightness',
          },
          {
            zh: '只保留「巴氏量表 50 分」一行即可，其他全部刪掉',
            en: 'Keep only "BI 50/100" and delete all other lines',
          },
          {
            zh: '改寫成「病人不配合練習走路」',
            en: 'Rewrite as "Patient refuses to cooperate with walking"',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: '先將動作偏差（劃圈步態）與 BI 協助量歸因於動態姿勢控制不足（due to），再往下層拆解單系統原因（due to），最後以 related to 連結左踝 ROM 受限與次發性腓腸肌短縮緊繃，因果層次乾淨不重複！',
          en: 'Cascading "due to" (Functional → Postural control → Single-system impairments) avoids duplication and reserves "related to" for left DF ROM limitation ↔ secondary gastroc shortening.',
        },
        conceptTag: { zh: 'Ch1：階層式 due to / related to 連線', en: 'Ch1: Layered Causal Statement' },
      },
    ],
  },
  {
    id: 5,
    code: '05',
    shortTitle: { zh: '綜合實戰拼裝', en: 'CASE CHALLENGE' },
    title: {
      zh: 'Ch 1 綜合實戰：制約模型 × Gentile 階梯 × 跨診斷推理 ＋ 課前提問單',
      en: 'Ch 1 Ward Challenge: Constraints × Gentile × SOAP & Question Sheet',
    },
    subtitle: {
      zh: '整合制約模型、自由度／理論觀點與三層級客觀評估 (O)，完成 3 位個案（CVA · C6 SCI · Neglect）的問題分析 (A) → 治療目標 (G) → 處方計畫 (P) 前後呼應拼裝！',
      en: 'Synthesize Constraints, Gentile progression, and 3-level findings into aligned Problem → Goal → Plan chains for 3 cases.',
    },
    overview: {
      summary: {
        zh: '精選臨床最核心的三類神經個案：亞急性 CVA（Systems + 原發/次發緊繃 + 肩痛預防）、C6 SCI ASIA B（Alternative Strategy 開發與壓傷預防）、右大腦半球傷合併 Neglect ＋ 空間結構／穿衣失用症（Ecological 環境線索與認知制約），完成後於下方送出預習狀態與 Problem Analysis 反思 Q2！',
        en: 'Covers 3 core cases (CVA, C6 SCI, Neglect/Apraxia) uniting motor control theory with causal SOAP charting, followed by your anonymized Question Sheet.',
      },
      keyPoints: [
        {
          zh: '左側整合 Functional / Strategy / Impairment / Resources 四欄摘要，直接對照制約模型與 BI/FIM 數據。',
          en: 'Left panel presents 4-part Functional, Strategy, Impairment, and Resources summaries.',
        },
        {
          zh: 'Q2 邀請你分享 1–2 句自己病歷 Problems List 最滿意或最卡關的分析，作為 60 分鐘實體課同儕回饋素材！',
          en: 'Q2 invites 1–2 de-identified sentences of your best or hardest Problem Analysis for live peer feedback.',
        },
      ],
      clinicalPearl: {
        zh: '實體課銜接：我們將在 60 分鐘課程中，結合本單元 Q2 分享的匿名病歷句子，演練如何把 Motor Control 機轉精準寫進 `due to / related to`！',
        en: 'Flipped Link: Q2 Problem Analysis snippets anchor the live 60-min Motor Control to SOAP alignment workshop.',
      },
    },
    assessmentToolIds: [
      'bi_fim',
      'fbg',
      'walk6m',
      'jomac_rlas',
      'asia',
      'mmt_prom',
      'brunnstrom_mas',
      'nudge_romberg',
    ],
    references: [
      {
        citation:
          'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice & Gentile AM (2000) Movement Science.',
        note: {
          zh: '整合制約模型、Gentile 任務難度階梯、五大理論與任務導向臨床推理於跨診斷神經個案書寫。',
          en: 'Integrates constraints model, Gentile taxonomy, and task-oriented clinical reasoning.',
        },
      },
      {
        citation:
          'ASIA & ISCoS (2019) / Kirshblum SC et al. (2011, 2020) ISNCSCI; Mahoney & Barthel (1965) BI; Keith et al. (1987) FIM.',
        note: {
          zh: '支撐 SCI 替代策略與 ADL 量化分級之核心評估標準。',
          en: 'Core standards supporting SCI alternative strategy and ADL scoring.',
        },
      },
    ],
    simulationNote: {
      zh: '個案性質聲明：本單元 3 位跨診斷個案（CVA / C6 SCI / Neglect-Apraxia）為綜合臨床文獻與教學架構編寫之「虛擬教學示範個案」（Synthetic Teaching Vignettes），非真實病人病歷。',
      en: 'Case Disclaimer: These 3 cases are synthetic teaching vignettes modeled on clinical frameworks, not real patient records.',
    },
    tryItActions: [],
    quizItems: [],
  },
];
