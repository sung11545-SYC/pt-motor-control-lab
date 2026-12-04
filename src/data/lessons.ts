import type { LessonDefinition } from '../types/lab';

export const LESSONS: LessonDefinition[] = [
  {
    id: 1,
    code: '01',
    shortTitle: { zh: '平衡力學基礎', en: 'BALANCE MECHANICS' },
    title: {
      zh: '平衡的力學基礎：CoM · CoP · BoS · LOS',
      en: 'Postural Mechanics: CoM, CoP, BoS & LOS',
    },
    subtitle: {
      zh: '人體是一個倒單擺，站得穩不是「不動」，而是 CoP 主動把 CoM 推回來。',
      en: 'Quiet stance is an inverted pendulum actively stabilized when CoP outpaces CoM.',
    },
    overview: {
      summary: {
        zh: '姿勢控制包含姿勢定向（Orientation）與姿勢穩定（Stability，將質量中心 CoM 控制在支撐底面 BoS 內）。在靜態站立時，足底壓力中心（CoP）必須主動超前移動到 CoM 投影點之外，才能產生逆向恢復力矩；寫病歷時不可只寫「站立不穩」，應具體指出是 BoS 縮小、重心轉移障礙還是可用 LOS 受限。',
        en: 'Postural control integrates orientation and stability—keeping CoM within BoS. To arrest forward sway, CoP must shift ahead of CoM to create restoring torque. Document specific BoS/CoM/LOS constraints rather than generic "poor balance."',
      },
      keyPoints: [
        {
          zh: 'CoM（質量中心）：全身質量的集中點（約位於 S2 椎體前方），坐站轉換（5xSTS）需先將 CoM 前移至足底 BoS 上方。',
          en: 'CoM: Weighted center of mass (~anterior to S2); sit-to-stand (5xSTS) requires shifting CoM forward over the foot BoS.',
        },
        {
          zh: 'CoP（壓力中心）：地面反作用力在足底的作用點，由踝關節肌肉收縮即時調控並領先 CoM。',
          en: 'CoP: Center of ground reaction force modulated by ankle torque to lead CoM.',
        },
        {
          zh: 'LOS（穩定極限）：不需跨步前，CoM 能安全傾斜的最大角度錐體（健康成人前後總範圍約 12°–12.5°，其中前傾約 +8°、後傾約 −4.5°；左右約 ±8°）。',
          en: 'LOS: Cone of stability within which CoM can lean without stepping (~12–12.5° total A-P: ~+8° anterior / −4.5° posterior; ~±8° M-L).',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（KPT 必學）：評估坐姿與起坐時，結合 TIS 與 5xSTS 觀察個案是否「敢把 CoM 往前／往患側移進 BoS」，直接決定 Goal 要訂承重比例還是動作速度。',
        en: 'KPT Pearl: Pair TIS and 5xSTS to document whether the patient can shift CoM forward/paretic into BoS before writing weight-shift Goals.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（ICF 個人因素）：當個案主訴不敢外出但肌力與 BBS 尚可時，加上 ABC Scale（<67%）。跌倒畏懼會讓大腦主動收縮「功能性 LOS」至遠小於機械極限，A 欄應點出心理信心限制，Plan 則需納入漸進曝露訓練。',
        en: 'PGY Insight (ICF Personal Factor): Fear of falling (ABC < 67%) shrinks functional LOS well below mechanical limits—document this in Assessment and build graded-exposure Goals.',
      },
    },
    assessmentToolIds: ['tis', 'sts', 'abc'],
    references: [
      {
        citation: 'Winter DA (1995). Human balance and posture control during standing and walking. Gait & Posture, 3(4), 193–214.',
        note: { zh: '提出倒單擺力學模型與 CoP 超前 CoM 產生恢復力矩之數學基礎。', en: 'Defines inverted pendulum mechanics and CoP-CoM restoring torque.' },
      },
      {
        citation: 'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice (Ch. 7).',
        note: { zh: '定義正常前後穩定極限（A-P LOS 總範圍約 12°–12.5°，前傾約 +8°／後傾約 −4.5°）與個體-任務-環境交互框架。', en: 'Establishes normal asymmetric A-P LOS (~12–12.5° total: +8° ant / −4.5° post) and systems framework.' },
      },
    ],
    simulationNote: {
      zh: '實證依據：CoP 超前 CoM 力矩原則與正常非對稱前後穩定極限（前 +8°／後 −4.5°，總計 12.5°）源自 Winter (1995) 與 Shumway-Cook & Woollacott；單拐擴張前傾至 +12° 及動畫扭矩數值為教學概念模型，臨床仍依病人手杖支撐距離與重心控制為準。',
      en: 'Evidence: CoP-CoM inverted pendulum mechanics & asymmetric A-P LOS (+8° ant / −4.5° post) follow Winter (1995) & Shumway-Cook/Woollacott. Cane +12° limit & live torque readouts are illustrative pedagogical models.',
    },
    tryItActions: [
      {
        id: 'normal_stance',
        label: { zh: '恢復標準雙腳站姿', en: 'Reset Normal Stance' },
        badge: 'BASELINE',
        description: {
          zh: '標準肩寬站姿提供充足的左右與前後 BoS，CoM 投影穩居中央。',
          en: 'Shoulder-width stance provides wide BoS; minimal ankle torque is needed.',
        },
      },
      {
        id: 'tandem_stance',
        label: { zh: '縮窄站姿（前後腳 Tandem）', en: 'Narrow BoS (Tandem Stance)' },
        badge: 'BoS ↓',
        description: {
          zh: '前後腳站立大幅壓縮左右（M-L）支撐底面與穩定極限，些微側傾就逼近邊緣！',
          en: 'Tandem stance narrows mediolateral BoS and LOS, amplifying lateral instability.',
        },
      },
      {
        id: 'cane_assist',
        label: { zh: '加上單拐擴大 BoS', en: 'Add Single-Point Cane (BoS ↑)' },
        badge: 'ASSIST',
        description: {
          zh: '手杖落地點成為 BoS 的延伸邊界，允許 CoM 往前方安全移動至 +12° 而不需跨步。',
          en: 'A single-point cane extends functional BoS perimeter, expanding safe anterior lean up to +12°.',
        },
      },
      {
        id: 'exceed_los',
        label: { zh: '模擬前傾超過穩定極限（LOS）', en: 'Lean Beyond Limits of Stability' },
        badge: 'TRIP',
        description: {
          zh: 'CoM 垂直投影衝出足尖 BoS 邊緣（> +8°）！單靠踝力矩已無法拉回，系統被迫啟動跨步或面臨跌倒。',
          en: 'CoM exits BoS perimeter (> +8°)! Ankle torque saturates—stepping or falling follows.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'q1_lab',
        prompt: {
          zh: '【互動操作題】請在左側模擬器開啟「加上單拐擴大 BoS」，並拖曳身體傾斜角度到 +9° 至 +11.5° 之間（證明原本在 +8° 就可能失衡的前傾角度，現在仍穩居延伸後 LOS 內），完成後按下驗證！',
          en: '[Interactive Lab Task] Enable "Add Single-Point Cane" on the left and drag lean between +9° and +11.5° (safe within extended LOS), then verify!',
        },
        targetHint: {
          zh: '目標條件：① 點選 TRY IT「加上單拐擴大 BoS」 ② 傾斜滑桿介於 +9.0° ～ +11.5°',
          en: 'Target: ① Select "Add Single-Point Cane" ② Lean slider between +9.0° and +11.5°',
        },
        checkKey: 'unit1_cane_los',
        rationale: {
          zh: '太棒了！原本無拐前傾超過 +8° 就已超出正常前側 LOS；加上單拐擴大前方 BoS 後，安全穩定極限擴張至 +12°，這正是病歷上開立輔具並訂定「持單拐安全伸手取物」目標的力學依據。',
          en: 'Verified! Without a cane, leaning > +8° breaches anterior LOS; cane extension expands anterior LOS to +12°, justifying assistive-device prescription in your Plan.',
        },
        conceptTag: { zh: '單拐擴大 BoS 與 LOS 力學', en: 'Cane BoS & LOS Mechanics' },
      },
      {
        type: 'mcq',
        id: 'q1_1',
        prompt: {
          zh: '當個案站立時身體不小心「往前傾」，足底壓力中心（CoP）必須如何移動才能把身體拉回直立？',
          en: 'When a standing patient sways forward, how must CoP move to restore upright balance?',
        },
        options: [
          {
            zh: 'CoP 移向足跟（CoM 後方），讓重力自然垂降',
            en: 'Shift CoP toward the heels (behind CoM)',
          },
          {
            zh: 'CoP 必須「超前」移向足尖（比 CoM 更靠前），藉由小腿後側肌群產生向後恢復力矩',
            en: 'Shift CoP ahead of CoM toward toes via plantarflexor torque',
          },
          {
            zh: 'CoP 必須完全靜止不動，只靠頸部維持水平',
            en: 'Keep CoP strictly motionless',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '若 CoM 向前偏移，必須由蹠屈肌出力將 CoP 推到 CoM 更前方，地面反作用力才會產生向後推回的恢復力矩。',
          en: 'Plantarflexors drive CoP anterior to CoM so the ground reaction force produces a posterior restoring torque.',
        },
        conceptTag: { zh: 'CoM 與 CoP 相對關係', en: 'CoM-CoP Torque Mechanics' },
      },
    ],
  },
  {
    id: 2,
    code: '02',
    shortTitle: { zh: '三大動作策略', en: 'MOVEMENT STRATEGIES' },
    title: {
      zh: '三大平衡動作策略：Ankle · Hip · Stepping',
      en: 'Postural Movement Strategies: Ankle, Hip & Stepping',
    },
    subtitle: {
      zh: '干擾的大小、速度與支撐面寬度，決定肌肉「從腳往上」還是「從髖啟動」或「跨步」。',
      en: 'Perturbation magnitude, velocity, and surface geometry dictate distal-to-proximal vs. proximal-to-distal vs. stepping.',
    },
    overview: {
      summary: {
        zh: '面對外部干擾時，中樞神經系統依序徵召三大策略（Ankle / Hip / Stepping）。寫評估病歷時，使用 Mini-BESTest 可精準測到反應性跨步（RPA）與策略切換，進而避免 BBS 常見的天花板效應。',
        en: 'The CNS selects Ankle, Hip, or Stepping synergies based on perturbation and surface constraints. Using Mini-BESTest exposes reactive stepping deficits missed by BBS.',
      },
      keyPoints: [
        {
          zh: '踝策略（Ankle）：小幅、慢速干擾＋堅硬寬廣平面。肌肉「遠端→近端」啟動（Gastroc 90ms → Ham → Paraspinal）。',
          en: 'Ankle Strategy: Small/slow perturbation on firm wide ground; distal-to-proximal EMG firing.',
        },
        {
          zh: '髖策略（Hip）：大幅、快速干擾或窄木條／軟墊（無法產生足夠踝力矩）。肌肉「近端→遠端」啟動（Abs 85ms → Quad）。',
          en: 'Hip Strategy: Large/fast perturbation or narrow surface; proximal-to-distal EMG firing.',
        },
        {
          zh: '跨步策略（Stepping）：干擾使 CoM 超出原本 BoS / LOS 時，快速跨步重建全新 BoS。',
          en: 'Stepping Strategy: Triggered when CoM exceeds LOS to establish a new BoS.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（KPT 必學）：BBS 滿分 56 分但沒有測「突發推力跨步（RPA）」！若個案怕跌倒或總是在平地小晃就彎腰用髖策略，請記錄於 O 欄並推論遠端踝控制或本體覺問題。',
        en: 'KPT Pearl: BBS omits reactive stepping! Documenting premature hip strategy on firm ground points directly to distal ankle weakness or sensory deficit.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（連結 FMA-LE）：當亞急性中風個案在站立受干擾時總是急拉髖關節卻不動腳踝，對照 FMA-LE 若見遠端選擇性動作為 0 分（仍綁在協同動作），Problem List 應寫明「患側遠端選擇性不足限制踝策略徵召」，Plan 則先強化髖代償安全化與承重下遠端誘發。',
        en: 'PGY Insight (FMA-LE Link): Poor FMA-LE distal selectivity explains absent paretic ankle strategy; prioritize safe hip compensation alongside weight-bearing distal activation.',
      },
    },
    assessmentToolIds: ['bbs', 'minibest', 'fma_le'],
    references: [
      {
        citation: 'Horak FB, Nashner LM (1986). Central programming of postural movements: adaptation to altered support-surface configurations. J Neurophysiol, 55(6), 1369–1381.',
        note: { zh: '奠定 Ankle（遠端→近端）與窄支撐面切換 Hip（近端→遠端）策略的經典 EMG 實證。', en: 'Classic study proving distal-to-proximal Ankle vs. proximal-to-distal Hip EMG synergies.' },
      },
      {
        citation: 'Maki BE, McIlroy WE (1997). The role of limb movements in maintaining upright stance: the "change-in-support" strategy. Phys Ther, 77(5), 488–507.',
        note: { zh: '闡述反應性跨步（Stepping / Change-in-support）在跌倒預防中的關鍵時序。', en: 'Details change-in-support stepping strategies for fall arrest.' },
      },
    ],
    simulationNote: {
      zh: '實證依據：遠端→近端與近端→遠端之活化順序源自 Horak & Nashner (1986)；畫面中之固定毫秒值（如 90 / 108 / 124 ms）為教學代表性時序，實際潛伏期依干擾速度與身高而異。',
      en: 'Evidence: Recruitment orders follow Horak & Nashner (1986). Exact ms numbers (e.g., 90/108 ms) are representative teaching timings.',
    },
    tryItActions: [
      {
        id: 'ankle_strategy',
        label: { zh: '施予小幅平緩前推（誘發 Ankle）', en: 'Small Slow Push (Ankle Strategy)' },
        badge: 'D → P',
        description: {
          zh: '下肢與軀幹如單一剛體以踝為軸擺回；EMG 顯示 Gastroc (90ms) → Ham (108ms) → Paraspinal (124ms)。',
          en: 'Single inverted-pendulum swing around ankles; distal-to-proximal EMG (Gastroc → Ham → Paraspinal).',
        },
      },
      {
        id: 'hip_strategy',
        label: { zh: '站在窄橫樑＋快速干擾（誘發 Hip）', en: 'Narrow Beam / Fast Push (Hip Strategy)' },
        badge: 'P → D',
        description: {
          zh: '腳底無法產生足夠踝力矩，改以髖關節反向剪切拉回 CoM；EMG 為 Abs (85ms) → Quad (102ms)。',
          en: 'Narrow beam limits ankle torque; hip counter-rotation restores CoM with proximal-to-distal EMG (Abs → Quad).',
        },
      },
      {
        id: 'stepping_strategy',
        label: { zh: '大力推離穩定極限（誘發 Stepping）', en: 'Large Perturbation Beyond LOS (Stepping)' },
        badge: 'NEW BoS',
        description: {
          zh: 'CoM 衝出原有足底邊界，大腦迅速啟動屈髖跨步，將新 BoS 重新包圍住 CoM。',
          en: 'CoM breaches original BoS; rapid hip flexion stepping creates a new BoS underneath CoM.',
        },
      },
    ],
    quizItems: [
      {
        type: 'matching',
        id: 'q2_match',
        prompt: {
          zh: '【情境 ↔ 策略與 EMG 配對題】先點左側「臨床情境」，再點右側對應的「策略與肌肉啟動順序」，完成三組正確配對！',
          en: '[Pair Matching] Tap a clinical context on the left, then tap its matching strategy & EMG sequence on the right.',
        },
        pairs: [
          {
            id: 'p_ankle',
            left: { zh: '堅硬平地＋小幅慢速前推', en: 'Firm wide floor + small slow push' },
            right: { zh: '踝策略：遠端 → 近端（Gastroc 90ms 先啟動）', en: 'Ankle Strategy: Distal → Proximal (Gastroc 90ms)' },
          },
          {
            id: 'p_hip',
            left: { zh: '窄平衡木＋快速較大干擾', en: 'Narrow beam + fast perturbation' },
            right: { zh: '髖策略：近端 → 遠端（Abs 85ms 先啟動）', en: 'Hip Strategy: Proximal → Distal (Abs 85ms)' },
          },
          {
            id: 'p_step',
            left: { zh: '強推力使 CoM 衝出穩定極限', en: 'Large push forcing CoM beyond LOS' },
            right: { zh: '跨步策略：屈髖抬腳建立全新 BoS', en: 'Stepping Strategy: Swing leg creates new BoS' },
          },
        ],
        rationale: {
          zh: '掌握「環境條件（支撐面寬度與硬度）＋干擾強度」如何決定策略切換，就能在 Mini-BESTest 評估時精準定位病人卡在哪一種策略。',
          en: 'Matching surface geometry and perturbation size to EMG sequences lets you pinpoint strategy breakdowns during Mini-BESTest.',
        },
        conceptTag: { zh: '三大策略條件與 EMG 配對', en: 'Strategy Conditions & EMG Matching' },
      },
    ],
  },
  {
    id: 3,
    code: '03',
    shortTitle: { zh: 'APA vs. RPA', en: 'APA & RPA TIMING' },
    title: {
      zh: '預測性（APA）vs. 反應性（RPA）姿勢調整',
      en: 'Feedforward (APA) vs. Feedback (RPA) Timing',
    },
    subtitle: {
      zh: '自主動作前 50–100 ms 姿勢肌早已啟動；中風與巴金森病人常遺失這段「提前量」。',
      en: 'Anticipatory postural muscles fire 50–100 ms BEFORE voluntary movement; this feedforward window is often delayed in stroke and PD.',
    },
    overview: {
      summary: {
        zh: '平衡控制分成兩種時間機制：預期性姿勢調整（APA，前饋 Feedforward）在自主伸手／抬腳前先預先穩定核心；反應性姿勢調整（RPA，回饋 Feedback）則是在意外受推後 85–120 ms 才緊急補救。',
        en: 'APAs pre-stabilize the trunk via feedforward planning before self-initiated motion, while RPAs react via feedback loops ~85–120 ms after unexpected perturbations.',
      },
      keyPoints: [
        {
          zh: '正常 APA：快速舉手前 ~80 ms（t = -80 ms），腹橫肌、股二頭肌與腓腸肌先活化，抵銷手臂甩出產生的反作用力矩。',
          en: 'Normal APA: Postural stabilizers activate ~80 ms BEFORE anterior deltoid onset (t = 0 ms).',
        },
        {
          zh: '正常 RPA：背後突發推力（t = 0 ms）後，因感測與神經傳導延遲，肌肉在 +95 ms 才出現矯正波峰。',
          en: 'Normal RPA: Unexpected push at t = 0 ms drives reactive bursts at +85–110 ms.',
        },
        {
          zh: '病態 APA 延遲：中風者姿勢肌延後至動作開始後（+55 ms）才收縮，造成一伸手就整個人被往前扯偏。',
          en: 'Delayed APA: Postural firing lags behind arm onset (+55 ms), causing trunk lurch during reaching.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（KPT 必學）：把 Mini-BESTest「預期性項目（單腳站／踮腳）」與「反應性項目（Push & Release）」分開記錄！兩者訓練法完全不同：前者練主動伸手預測，後者練隨機輕推反應。',
        en: 'KPT Pearl: Separate Mini-BESTest Anticipatory vs. Reactive scores in O/Problem—self-paced reaching trains APA while unpredictable nudges train RPA.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（連結 TIS 與功能轉換）：在坐姿或站姿伸手取物前，若 TIS 動態協調分低落，代表胸腰椎與骨盆無法預先解離穩定；Plan 可設計「健側墊高微強迫承重＋多方向自主快速伸手」來重建負毫秒 APA。',
        en: 'PGY Insight (TIS Link): Poor TIS coordination reflects lost feedforward trunk-pelvis stabilization; combine forced paretic loading with rapid goal-directed reaching.',
      },
    },
    assessmentToolIds: ['tis', 'minibest'],
    references: [
      {
        citation: "Belen'kii VE, Gurfinkel VS, Pal'tsev EI (1967); Bouisset S, Zattara M (1981). Biomechanics of anticipatory postural adjustments.",
        note: { zh: '證實快速抬手前約 50–100 ms 姿勢肌即啟動前饋（APA）穩定。', en: 'Demonstrated 50–100 ms feedforward APA prior to voluntary arm raise.' },
      },
      {
        citation: 'Aruin AS, Latash ML (1995); Slijper H et al. (2002). Anticipatory postural adjustments in neurological deficits.',
        note: { zh: '描述中樞損傷後 APA 延遲至動作啟動之後及相關復健訓練依據。', en: 'Documents delayed APAs after stroke/CNS lesions and task-specific retraining.' },
      },
    ],
    simulationNote: {
      zh: '實證依據：APA 負毫秒前饋窗（-50~-100 ms）與 RPA 回饋延遲（~85–120 ms）符合經典 EMG 文獻；示波器上 -80 / +95 / +55 ms 為單純化教學代表波形。',
      en: 'Evidence: Pre-onset APA (-50 to -100 ms) and post-push RPA (~85–120 ms) windows follow EMG literature; plotted traces are simplified pedagogical waveforms.',
    },
    tryItActions: [
      {
        id: 'apa_normal',
        label: { zh: '正常快速抬手（檢視 APA 前饋）', en: 'Rapid Arm Raise (Normal APA)' },
        badge: '-80 ms',
        description: {
          zh: '注意 t = 0 ms 虛線左側！小腿與核心穩定肌在三角肌啟動前 80 ms 就已就位。',
          en: 'Left of t = 0 ms: Gastroc/Hamstrings & TrA activate 80 ms BEFORE deltoid onset.',
        },
      },
      {
        id: 'rpa_push',
        label: { zh: '突發背後推力（檢視 RPA 回饋）', en: 'Unexpected Push (Normal RPA)' },
        badge: '+95 ms',
        description: {
          zh: '沒有預警的推力無負毫秒準備期；感測牽張後於 +95 ms 產生矯正波峰。',
          en: 'Without prediction, zero pre-activation precedes t = 0 ms; sensory feedback bursts at +95 ms.',
        },
      },
      {
        id: 'apa_delayed',
        label: { zh: '模擬中風 APA 延遲（+55 ms）', en: 'Simulated Delayed APA (+55 ms)' },
        badge: 'IMPAIRED',
        description: {
          zh: '失去負毫秒保護窗，直到手臂已經甩出後才反應，造成軀幹明顯前晃與 CoM 失穩。',
          en: 'Feedforward timing collapses (+55 ms lag), causing immediate trunk lurch.',
        },
      },
    ],
    quizItems: [
      {
        type: 'mcq',
        id: 'q3_1',
        prompt: {
          zh: 'EMG 紀錄顯示：當個案自主快速向前舉手時，大腿後側肌與核心肌在「前三角肌開始收縮前 75 ms」就出現電位。這代表什麼機制？',
          en: 'During a rapid arm raise, hamstrings and core muscles fire 75 ms BEFORE anterior deltoid onset. What mechanism is this?',
        },
        options: [
          {
            zh: '反應性姿勢調整（RPA），屬於脊髓單突觸牽張反射',
            en: 'Reactive Postural Adjustment (RPA) via stretch reflex',
          },
          {
            zh: '預期性姿勢調整（APA），屬於大腦前饋（Feedforward）控制',
            en: 'Anticipatory Postural Adjustment (APA) via feedforward CNS planning',
          },
          {
            zh: '前庭脊髓反射（VSR）被視覺關閉後觸發',
            en: 'Vestibulospinal reflex triggered after eye closure',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '早於自主動作肌（t < 0 ms）出現的姿勢穩定活動，屬於大腦依內部模型預先發出的「前饋 APA」指令；中風延遲時應透過自主快速目標伸手訓練來重建。',
          en: 'Activation preceding prime mover onset (t < 0 ms) reflects central feedforward APA planning.',
        },
        conceptTag: { zh: 'APA 前饋 vs. RPA 回饋判讀', en: 'APA vs. RPA Latency' },
      },
    ],
  },
  {
    id: 4,
    code: '04',
    shortTitle: { zh: '感覺重權重', en: 'SENSORY & mCTSIB' },
    title: {
      zh: '感覺重權重實驗室：mCTSIB 與三大感官',
      en: 'Sensory Reweighting Lab & mCTSIB',
    },
    subtitle: {
      zh: '平地站立 70% 靠本體覺；閉眼又踩軟墊時，只能看前庭覺撐不撐得住。',
      en: 'Quiet firm stance relies 70% on somatosensation; eyes-closed on foam isolates the vestibular system.',
    },
    overview: {
      summary: {
        zh: '中樞神經系統依環境可靠度動態調整體感覺、視覺與前庭覺權重（Sensory Reweighting）。臨床用 mCTSIB 4 個條件精準定位受損的感覺通道，再把精準結果寫進 Problem List 與介入處方。',
        en: 'The CNS dynamically reweights Somatosensory, Visual, and Vestibular inputs. mCTSIB isolates which channel fails so your Problem List and Plan match precisely.',
      },
      keyPoints: [
        {
          zh: '基準權重（平地開眼）：體感覺 70% ＋ 前庭覺 20% ＋ 視覺 10%。',
          en: 'Baseline firm EO weights: 70% Somatosensory, 20% Vestibular, 10% Visual.',
        },
        {
          zh: '條件 2（平地閉眼）：視覺歸零，若本體覺受損（周邊神經病變 Romberg+）會在此關明顯晃動。',
          en: 'Cond 2 (Firm EC): Removes vision; instability points to somatosensory/proprioceptive loss (Romberg+).',
        },
        {
          zh: '條件 3（軟墊開眼）：軟墊使腳踝本體覺失真，迫使大腦重壓視覺（45%）與前庭（35%）。',
          en: 'Cond 3 (Foam EO): Foam degrades ankle proprioception, up-weighting vision (45%) & vestibular (35%).',
        },
        {
          zh: '條件 4（軟墊閉眼）：同時剝奪視覺與正確本體覺，是「純前庭系統」的壓力測試！',
          en: 'Cond 4 (Foam EC): Both vision and ankle cues are unreliable—pure vestibular stress test.',
        },
      ],
      clinicalPearl: {
        zh: '病歷禁忌誤區（KPT 必學）：「條件 4 閉眼踩軟墊站不穩」千萬別寫成「本體覺差」！若條件 1–3 都穩、唯獨條件 4 失敗，A 欄應寫「前庭感覺重權重受損」，Plan 才是安全軟墊閉眼與 VOR 訓練。',
        en: 'KPT Pearl: Never write "poor proprioception" when Cond 1–3 pass and only Cond 4 fails—that isolates vestibular reweighting!',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（連結 FGA）：許多前庭或輕度感統失能個案在診間亮燈平地正常，卻在超市貨架（視覺衝突）或夜間走廊易跌。補測 FGA 的「轉頭步行（項 3/4）」與「閉眼步行（項 8）」更能對齊社區參與目標。',
        en: 'PGY Insight (FGA Link): Complement mCTSIB with FGA head-turn and eyes-closed gait items to document real-world dizziness and visual vertigo.',
      },
    },
    assessmentToolIds: ['mctsib', 'minibest', 'fga'],
    references: [
      {
        citation: 'Peterka RJ (2002). Sensorimotor integration in human postural control. J Neurophysiol, 88(3), 1097–1118.',
        note: { zh: '建立正常平地站立感覺權重（本體 ~70% / 前庭 ~20% / 視覺 ~10%）與動態重權重模型。', en: 'Quantified baseline sensory weights (~70% somatosensory, 20% vestibular, 10% visual) and reweighting.' },
      },
      {
        citation: 'Shumway-Cook A, Horak FB (1986); Cohen H et al. (1993). Clinical Test of Sensory Interaction on Balance (CTSIB / mCTSIB).',
        note: { zh: '確立 4 條件床邊感覺隔離測試法，條件 4 用於隔離前庭功能。', en: 'Established the 4-condition mCTSIB isolating vestibular control in Condition 4.' },
      },
    ],
    simulationNote: {
      zh: '實證依據：平地 70/20/10 基準與 mCTSIB 4 條件隔離邏輯源自 Peterka (2002) 及 Shumway-Cook & Horak (1986)；條件 2–4 的具體百分比變化（如 20/35/45）與 CoP 擺動半徑為示意趨勢模型。',
      en: 'Evidence: Baseline 70/20/10 weights & mCTSIB logic follow Peterka (2002) & Shumway-Cook/Horak (1986). Condition 2–4 weight shifts & sway radii are illustrative.',
    },
    tryItActions: [
      {
        id: 'cond1',
        label: { zh: '① 平地＋張眼（Firm · EO）', en: '① Firm Surface · Eyes Open' },
        badge: '70/20/10',
        description: {
          zh: '所有感覺通道暢通，本體覺提供最精準的腳踝回饋（70%），CoP 擺動極小。',
          en: 'All 3 inputs accurate; somatosensation dominates (70%) with minimal sway.',
        },
      },
      {
        id: 'cond2',
        label: { zh: '② 平地＋閉眼（Firm · EC）', en: '② Firm Surface · Eyes Closed' },
        badge: 'ROMBERG',
        description: {
          zh: '視覺降至 0%，健康者轉給本體覺（78%）與前庭（22%）。周邊神經病變者在此關即不穩！',
          en: 'Vision removed (0%); healthy adults up-weight somatosensation (78%). Neuropathy fails here.',
        },
      },
      {
        id: 'cond3',
        label: { zh: '③ 軟墊＋張眼（Foam · EO）', en: '③ Foam Surface · Eyes Open' },
        badge: 'VISUAL ↑',
        description: {
          zh: '軟墊讓足底壓力失真（體感覺降至 20%），健康者迅速將視覺拉高至 45%、前庭 35%。',
          en: 'Foam distorts ankle cues (20%); CNS leans heavily on vision (45%) & vestibular (35%).',
        },
      },
      {
        id: 'cond4',
        label: { zh: '④ 軟墊＋閉眼（Foam · EC）', en: '④ Foam Surface · Eyes Closed' },
        badge: 'VESTIBULAR',
        description: {
          zh: '無視覺＋假本體覺！前庭權重被迫拉高到 80%，唯有前庭功能正常才能穩站。',
          en: 'Vision absent + ankle cues unreliable! Vestibular weight spikes to 80%.',
        },
      },
    ],
    quizItems: [
      {
        type: 'mcq',
        id: 'q4_1',
        prompt: {
          zh: '某位個案在 mCTSIB 測試中：條件 1、2、3 皆能穩站 30 秒，但一進入「條件 4（踩軟墊＋閉眼）」3 秒內就嚴重失衡。寫在 Problem List 最精準的歸因為何？',
          en: 'A patient stands 30s on mCTSIB Cond 1–3, then loses balance within 3s on Cond 4 (Foam + EC). What belongs in the Problem List?',
        },
        options: [
          {
            zh: '下肢深層本體覺完全喪失，需要練腳踝肌力',
            en: 'Complete lower-limb proprioceptive loss requiring ankle strengthening',
          },
          {
            zh: '前庭覺（Vestibular）或中樞前庭感覺重權重功能受損',
            en: 'Vestibular hypofunction or impaired vestibular sensory reweighting',
          },
          {
            zh: '單純視力模糊需要配戴老花眼鏡',
            en: 'Isolated visual acuity deficit',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '條件 2（平地閉眼）很穩已排除嚴重本體覺喪失；條件 3（軟墊開眼）很穩代表可用視覺代償；唯有條件 4 單獨崩潰，明確指向前庭系統。',
          en: 'Passing Cond 2 rules out severe proprioceptive loss; isolated failure in Cond 4 isolates vestibular dysfunction.',
        },
        conceptTag: { zh: 'mCTSIB 條件判讀與前庭隔離', en: 'mCTSIB Condition 4 Interpretation' },
      },
    ],
  },
  {
    id: 5,
    code: '05',
    shortTitle: { zh: '雙重任務控制', en: 'DUAL-TASK CONTROL' },
    title: {
      zh: '雙重任務干擾（Dual-Task）與注意力分配',
      en: 'Dual-Task Interference & Attentional Allocation',
    },
    subtitle: {
      zh: '姿勢控制不是純反射！當認知負荷擠壓動作注意力資源，隱藏的跌倒風險就會現形。',
      en: 'Postural control demands attentional capacity; cognitive or secondary motor loads unmask latent fall risk.',
    },
    overview: {
      summary: {
        zh: '神經個案單純走路或站立常表現尚可，但一旦邊走邊算數（TUG-Cog / 10mWT-DT）或端水杯（TUG-Manual），注意力超載便導致 Dual-Task Cost（DTC%）暴增或「說話即停步（SWWT）」。這正是社區外出跌倒卻常在病歷上漏寫的關鍵！',
        en: 'Adding a secondary cognitive (TUG-Cog) or motor task (TUG-Manual) competes for finite executive capacity, exposing elevated Dual-Task Cost (DTC%) and Stops Walking When Talking (SWWT).',
      },
      keyPoints: [
        {
          zh: 'Dual-Task Cost（DTC%）：|DT − ST| / ST × 100%，超過 10–20% 即具臨床跌倒警戒意義。',
          en: 'DTC% = |DT − ST| / ST × 100%; > 10–20% signals elevated fall risk.',
        },
        {
          zh: 'Posture-First（安全優先）vs. Posture-Second（危險策略）：高跌倒風險者常顧著回答問題而犧牲姿勢安全。',
          en: 'Posture-First vs. Posture-Second: High-risk patients sacrifice balance to maintain cognitive output.',
        },
        {
          zh: '介入處方（寫進 Plan）：實證建議採用 Variable-Priority（變動優先順序：輪流專注步態與認知任務）優於固定優先訓練。',
          en: 'Plan Rx: Variable-priority training yields superior dual-task transfer over fixed-priority practice.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（KPT 必學）：一定要並排記錄單一與雙重任務秒數！例如「TUG 11s → TUG-Cog 16s（DTC +45%，伴隨 SWWT）」，讓 Goal 與 Plan 自然帶出雙重任務訓練。',
        en: 'KPT Pearl: Always pair ST and DT scores (e.g., TUG 11s vs. TUG-Cog 16s, DTC +45%) to justify dual-task goals and Variable-Priority plans.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（10mWT 分級目標）：社區安全過馬路不僅看步速是否達 0.8 m/s，還要看「雙重任務下是否仍維持 ≥ 0.8 m/s」。將 10mWT-DT 步速與 FGA 納入長期目標，才是真正符合 ICF 社區參與層級的病歷。',
        en: 'PGY Insight (10mWT-DT): Community safety requires maintaining ≥0.8 m/s under dual-task load—use 10mWT-DT velocity to anchor participation-level Goals.',
      },
    },
    assessmentToolIds: ['tug_dt', 'walk10m', 'fga'],
    references: [
      {
        citation: 'Lundin-Olsson L, Nyberg L, Gustafson Y (1997). "Stops walking when talking" as a predictor of falls in elderly people. Lancet, 349, 617.',
        note: { zh: '提出 SWWT（說話即停步）做為高跌倒風險之經典床邊預測指標。', en: 'Landmark Lancet letter establishing SWWT as a bedside fall predictor.' },
      },
      {
        citation: 'Silsupadol P et al. (2009). Effects of single-task vs. dual-task training on balance performance in older adults (Variable vs. Fixed Priority). Arch Phys Med Rehabil, 90(3), 381–387.',
        note: { zh: '實證比較證明 Variable-Priority 雙重任務訓練比 Fixed-Priority 具更佳遷移成效。', en: 'RCT showing Variable-Priority dual-task training outperforms Fixed-Priority for transfer.' },
      },
      {
        citation: 'Yogev-Seligmann G, Hausdorff JM, Giladi N (2012). Do we always prioritize balance when walking? Toward an integrated model of task prioritization. Mov Disord, 27(6), 765–770.',
        note: { zh: '闡述 Posture-First 與 Posture-Second 策略選擇及神經退化造成的風險轉移。', en: 'Defines Posture-First vs. Posture-Second prioritization models.' },
      },
    ],
    simulationNote: {
      zh: '實證依據：SWWT、Posture-First/Second 與 Variable-Priority 優越性源自上述文獻；右側 Attention Tank 百分比（如 48% / 44%）為幫助理解容量競爭的教學隱喻模型。',
      en: 'Evidence: SWWT, prioritization & Variable-Priority training derive from cited trials. Attention Tank % values are conceptual capacity metaphors.',
    },
    tryItActions: [
      {
        id: 'single_task',
        label: { zh: '單一任務（Single-Task 安靜站立）', en: 'Single-Task Baseline' },
        badge: 'DTC 0%',
        description: {
          zh: '注意力 100% 保留給姿勢控制，資源槽尚有充裕緩衝（Motor Reserve），CoP 擺動極小。',
          en: 'Full attentional capacity stays on posture; ample reserve keeps CoP sway compact.',
        },
      },
      {
        id: 'cognitive_dt',
        label: { zh: '加入認知任務（100 連續減 7）', en: 'Cognitive Dual-Task (Serial 7s)' },
        badge: 'COG DT',
        description: {
          zh: '額葉執行網路與平衡控制搶資源！CoP 擺動瞬間放大、步速由 1.15 降至 0.71 m/s（DTC +38%）。',
          en: 'Serial subtraction competes for executive capacity, dropping gait speed to 0.71 m/s (DTC +38%).',
        },
      },
      {
        id: 'motor_dt',
        label: { zh: '加入動作任務（端滿水杯平衡）', en: 'Motor Dual-Task (Carrying Cup)' },
        badge: 'MOTOR DT',
        description: {
          zh: '必須同時穩定上肢水平與下肢 CoM，增加雙重動作協調與前饋負荷（DTC +28%）。',
          en: 'Stabilizing a full water cup adds upper-limb precision constraints alongside posture (DTC +28%).',
        },
      },
      {
        id: 'posture_second',
        label: { zh: '切換：Posture-Second 危險優先順序', en: 'Simulate Posture-Second Strategy' },
        badge: 'FALL RISK',
        description: {
          zh: '模擬個案把所有注意力鎖在「算對數學」而放棄姿勢監控——CoP 急速逼近 LOS 邊緣且出現 SWWT！',
          en: 'Patient prioritizes cognitive output over balance—CoP surges toward LOS boundary with SWWT.',
        },
      },
    ],
    quizItems: [
      {
        type: 'mcq',
        id: 'q5_1',
        prompt: {
          zh: '一位 PD 個案 10mWT 單純走步速 1.00 m/s，邊走邊從 100 減 3 時步速降至 0.62 m/s（DTC +38%）。哪一組 Problem → Plan 寫法最前後呼應？',
          en: 'A PD patient walks 1.00 m/s (ST) and drops to 0.62 m/s during Serial 3s (DTC +38%). Which Problem → Plan pair aligns best?',
        },
        options: [
          {
            zh: 'Problem: 股四頭肌單一肌力不足 → Plan: 坐姿踢沙包肌力訓練 15 分鐘',
            en: 'Problem: Isolated quad weakness → Plan: Seated knee extension with ankle weights',
          },
          {
            zh: 'Problem: 基底核自動化受損致雙重任務成本過高（DTC +38%），社區步行跌倒風險高 → Plan: Variable-Priority 雙重任務步行訓練＋Posture-First 安全衛教',
            en: 'Problem: High dual-task cost (+38%) from lost automaticity → Plan: Variable-Priority dual-task gait training + Posture-First cueing',
          },
          {
            zh: 'Problem: 屬於正常老化 → Plan: 無需介入雙重任務',
            en: 'Problem: Normal aging → Plan: No dual-task intervention needed',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '1.00 降至 0.62 m/s 代表雙重任務下已退回「有限社區步行」並有極高 DTC (+38%)。Plan 必須明確寫出 Variable-Priority 與安全優先原則才算呼應。',
          en: 'Dropping from 1.00 to 0.62 m/s (DTC +38%) drops community safety; Variable-Priority training directly targets attentional allocation.',
        },
        conceptTag: { zh: '雙重任務成本（DTC%）與前後呼應', en: 'Dual-Task Cost & Plan Alignment' },
      },
    ],
  },
  {
    id: 6,
    code: '06',
    shortTitle: { zh: '六大病灶與病歷除錯', en: 'LESIONS & SOAP AUDIT' },
    title: {
      zh: 'What Can Go Wrong：六大病灶模擬 ＋ 病歷除錯',
      en: '6 Neurological Lesions & Clinical Reasoning Audit',
    },
    subtitle: {
      zh: '實測 Pusher Syndrome 與小腦失調模擬器，並找出兩份病歷裡「前後不呼應」的斷鏈！',
      en: 'Test Pusher Syndrome & Cerebellar Ataxia simulations, then spot the broken reasoning link in two clinical notes!',
    },
    overview: {
      summary: {
        zh: '本單元將所有子系統整合成 6 位神經個案（Stroke / Pusher / PD / Cerebellar Ataxia / Neuropathy / Vestibular）。切記：寫出優質病歷的秘訣，就是讓 O 欄數據、Problem 機轉、SMART Goal 與 Plan 彼此鎖死不脫鉤。',
        en: 'Integrates all subsystems across 6 clinical presets. High-quality documentation locks Objective scores, Problem mechanism, Goal, and Plan into one unbroken causal chain.',
      },
      keyPoints: [
        {
          zh: 'Pusher Syndrome（SCP 量表）：SPV 往病灶同側（即健側）傾斜 ~18°、SVV 保持 0°。硬推只會引發更強抗拒，Plan 必須使用門框／鏡子視覺垂直線索（SVV）。',
          en: 'Pusher Syndrome (SCP): Tilted SPV (~18° ipsilesionally/toward sound side) vs. intact SVV (0°). Passive pushing worsens resistance—use visual vertical cues.',
        },
        {
          zh: 'Cerebellar Ataxia（小腦失調）：修正增益過高（Gain 2.8x），「張眼平地」就出現多方向 CoP 震盪（區別於閉眼才劇烈惡化的感覺性失調 Romberg+）。',
          en: 'Cerebellar Ataxia: Hypermetric gain (2.8x) causes omnidirectional sway even with Eyes Open on firm ground (contrast with Romberg+ sensory ataxia).',
        },
        {
          zh: '切換「套用 PT 介入策略」按鈕，立即觀察各種症候群在正確處方下的即時穩定化效果！',
          en: 'Toggle "Apply PT Intervention" to compare baseline deficit against targeted motor-control training.',
        },
      ],
      clinicalPearl: {
        zh: '病歷除錯口訣：讀完一份病歷自問「如果只看他的 Problem，能推出這個 Plan 嗎？」只要出現「O 測前庭、P 卻只練肌力」或「O 是 Pusher、P 卻寫壓回中線」，就是典型斷鏈！',
        en: 'Audit Rule: Ask "Does this Plan logically follow from the Problem & Objective findings?" Catch disconnects before signing notes!',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（鑑別小腦 vs. 周邊神經）：兩者都會被病人描述成「走路像喝醉酒」，但病歷 A 欄必須寫出關鍵鑑別：mCTSIB Cond 1（張眼）即明顯多方向震盪 → 小腦失調；Cond 1 尚穩、Cond 2（平地閉眼）劇烈搖晃 → 感覺性失調。',
        en: 'PGY Insight (Ataxia Differential): Differentiate wide EO firm-stance oscillation (Cerebellar) from Firm-EC collapse (Sensory Ataxia) explicitly in Assessment.',
      },
    },
    assessmentToolIds: ['scp', 'fma_le', 'mctsib', 'minibest', 'walk10m'],
    references: [
      {
        citation: 'Karnath HO, Ferber S, Dichgans J (2000). The origin of contraversive pushing: Evidence for a second graviceptive system in humans. Neurology, 55(9), 1298–1304.',
        note: { zh: '首次證實 Pusher Syndrome 為 SPV（體位垂直）歪斜 ~18° 但 SVV（視覺垂直）完好的感知解離。', en: 'Demonstrated SPV (~18°) vs. intact SVV dissociation in contraversive pushing.' },
      },
      {
        citation: 'Karnath HO, Broetz D (2003). Understanding and treating "Pusher Syndrome". Phys Ther, 83(12), 1119–1125.',
        note: { zh: '建立禁用被動硬推、改以門框/鏡子視覺垂直線索主動對齊的 PT 黃金準則。', en: 'Established visual vertical cueing PT guidelines and contraindication of passive pushing.' },
      },
      {
        citation: 'Horak FB, Diener HC (1994). Cerebellar control of postural scaling and central set in stance. J Neurophysiol, 72(2), 479–493.',
        note: { zh: '證實小腦損傷導致前饋姿勢增益過高（Hypermetric overshoot）且張眼即不穩。', en: 'Proved cerebellar hypermetric postural scaling and eyes-open instability.' },
      },
      {
        citation: 'Rochester L et al. (2005); Nieuwboer A et al. (2007). Cueing training in the home improves gait-related mobility in Parkinson disease (RESCUE trial). J Neurol Neurosurg Psychiatry.',
        note: { zh: '支持外在視覺/聽覺提示繞道基底核以改善 PD 步幅與凍結的實證依據。', en: 'RESCUE trial supporting external visual/auditory cueing in PD.' },
      },
    ],
    simulationNote: {
      zh: '實證依據：Pusher SPV/SVV 解離、小腦過度增益與 PD 外在提示皆有文獻實證；模擬器內「套用 PT 介入」後的具體降幅（如 Gain 2.8x→1.5x、3°）為教學概念示意值。',
      en: 'Evidence: Lesion mechanisms follow cited studies. Post-intervention numbers (e.g., 2.8x→1.5x, 3°) are illustrative teaching deltas.',
    },
    tryItActions: [
      {
        id: 'pusher_compare',
        label: { zh: '對比 Pusher：被動拉正 vs. 視覺線索', en: 'Compare Pusher: Passive Push vs. Visual Cue' },
        badge: 'SPV 18°',
        description: {
          zh: '已切換至 Pusher 冠狀面視角！先按「被動拉正測試」觀察抗拒暴增至 24°，再開啟「套用 PT 介入策略」看 SVV 線索如何導回 3°！',
          en: 'Coronal view active! Trigger Passive Correction (resistance surges to 24°), then toggle PT Intervention for SVV alignment.',
        },
      },
      {
        id: 'ataxia_compare',
        label: { zh: '檢視小腦失調：過度矯正震盪（Overshoot）', en: 'Inspect Cerebellar Hypermetric Overshoot' },
        badge: 'GAIN 2.8x',
        description: {
          zh: '注意張眼平地就畫出星芒狀過衝軌跡（Gain 2.8x）！開啟「套用 PT 介入策略」可見密集協調與近端穩定（降低自由度）讓增益降至 1.5x。',
          en: 'Notice wide starburst overshoot even EO on firm ground (2.8x)! PT coordinative & proximal stabilization lowers gain to 1.5x.',
        },
      },
      {
        id: 'pd_cueing',
        label: { zh: '檢視 PD Pull Test 與外在提示繞道', en: 'Test PD Pull Test & External Cueing' },
        badge: 'CUEING',
        description: {
          zh: 'Pull Test 誘發小碎步後退（Retropulsion），開啟 PT 外在提示地板橫線可繞過基底核擴大跨步！',
          en: 'Pull Test triggers retropulsion; external floor lines bypass basal ganglia via premotor cortex.',
        },
      },
    ],
    quizItems: [
      {
        type: 'audit',
        id: 'q6_audit_pusher',
        caseTitle: {
          zh: '【病歷除錯 1】右視丘中風個案（Pusher Syndrome）',
          en: '[SOAP Audit 1] Right Thalamic Stroke (Pusher Syndrome)',
        },
        noteRows: {
          O: {
            zh: 'SCP 5.25/6；健側右手主動向左側（患側）推擠，被動拉回 0° 時出現強烈伸肌抗拒；SVV 視覺垂直測試正常 (0°)。',
            en: 'SCP 5.25/6; active pushing with right arm toward left paretic side, strong resistance on passive correction; SVV intact (0°).',
          },
          Problem: {
            zh: '體位垂直感（SPV）往病灶同側（即健側）傾斜約 18° 但視覺垂直感完好，造成主動推擠與坐姿中線維持困難。',
            en: 'SPV tilted ~18° ipsilesionally (toward sound side) with preserved SVV, causing active pushing and impaired midline sitting.',
          },
          Goal: {
            zh: '2 週內在垂直視覺參考線下能坐姿維持中線 ±5° 達 30 秒且抗拒減少（SCP ≤ 2）。',
            en: 'Maintain upright sitting within ±5° for 30s with visual vertical cue in 2 weeks (SCP ≤ 2).',
          },
          Plan: {
            zh: '由兩位治療師合力將個案身體強行壓回 0° 中線維持 5 分鐘，以習慣正確垂直位置。',
            en: 'Two therapists forcefully hold the trunk at 0° midline for 5 minutes to habituate vertical posture.',
          },
        },
        brokenRow: 'Plan',
        fixOptions: [
          {
            zh: '停止硬推！改用門框／鏡子等視覺垂直線索（SVV），引導個案主動用健側手伸向健側目標並自行對齊',
            en: 'Stop passive pushing; use doorframe/mirror visual vertical cues (SVV) for active self-alignment toward sound side',
          },
          {
            zh: '改為蒙住眼睛進行軟墊坐姿平衡訓練',
            en: 'Blindfold the patient on foam during sitting balance',
          },
          {
            zh: '只做單側大腿股四頭肌等速訓練',
            en: 'Perform seated isokinetic knee extension only',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: 'O 與 Problem 都已指出 SVV 完好但被動推擠會誘發抗拒，Plan 卻寫「合力強行壓回中線」，完全背離機轉！應改為運用完好視覺線索的主動對齊訓練。',
          en: 'Forceful midline correction directly contradicts the SCP/SPV mechanism; intact SVV cues allow resistance-free active realignment.',
        },
        conceptTag: { zh: '病歷除錯：Pusher Plan 前後矛盾', en: 'SOAP Audit: Pusher Plan Disconnect' },
      },
      {
        type: 'audit',
        id: 'q6_audit_ataxia',
        caseTitle: {
          zh: '【病歷除錯 2】小腦梗塞個案（Cerebellar Ataxia）',
          en: '[SOAP Audit 2] Post-Cerebellar Infarct (Ataxia)',
        },
        noteRows: {
          O: {
            zh: 'mCTSIB Cond 1（平地張眼）即呈寬底站姿與多方向大幅度 CoP 震盪（2.8x），Cond 2（平地閉眼）僅微幅增加；指鼻測試具意向性震顫。',
            en: 'mCTSIB Cond 1 (Firm EO) already shows wide-based omnidirectional CoP overshoot (2.8x); Cond 2 (Firm EC) adds minimal extra sway; dysmetria on FNF.',
          },
          Problem: {
            zh: '下肢遠端周邊感覺神經受損導致本體覺喪失（典型 Romberg 陽性感覺性失調）。',
            en: 'Distal peripheral sensory neuropathy causing proprioceptive loss (classic Romberg-positive sensory ataxia).',
          },
          Goal: {
            zh: '3 週內於近端穩定與視覺定點輔助下，張眼平地站立 CoP 擺動縮小且 5xSTS 可穩妥完成 ≤14 秒。',
            en: 'Within 3 weeks, reduce EO standing sway with proximal stabilization & visual targets and complete 5xSTS safely in ≤14s.',
          },
          Plan: {
            zh: '以密集協調與動態平衡訓練為主，自低重心坐姿近端穩定（降低自由度）與視覺目標切入，訓練受控終點煞停（避免常規肢體沙袋負重）。',
            en: 'Prioritize intensive coordinative & dynamic balance training starting with low-CoM proximal stabilization (DoF reduction) and visual deceleration targets (avoid routine limb weighting).',
          },
        },
        brokenRow: 'Problem',
        fixOptions: [
          {
            zh: '小腦誤差校正增益過高（Hypermetric overshoot）造成張眼平地即出現全方向動態失穩，非 Romberg 陽性感覺性失調',
            en: 'Cerebellar hypermetric gain causes EO omnidirectional instability (not Romberg+ sensory ataxia)',
          },
          {
            zh: '右側前庭耳石脫落引起良性陣發性位置性眩暈',
            en: 'Right posterior canal BPPV causing positional vertigo',
          },
          {
            zh: '巴金森氏症多巴胺不足引發小碎步凍結',
            en: 'Parkinsonian basal ganglia hypometria causing freezing',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: 'O 欄明明顯示「張眼平地就很晃（閉眼無劇烈差異）」，Problem 卻誤診成「本體覺喪失 / Romberg 陽性」！必須先修正 Problem 機轉，整份病歷才會前後呼應。',
          en: 'Objective data clearly show wide EO sway (ruling out pure sensory Romberg+); correcting the Problem aligns O, Goal, and Plan.',
        },
        conceptTag: { zh: '病歷除錯：小腦 vs. 感覺失調歸因', en: 'SOAP Audit: Cerebellar Differential' },
      },
    ],
  },
  {
    id: 7,
    code: '07',
    shortTitle: { zh: '推理挑戰與提問單', en: 'CLINICAL REASONING' },
    title: {
      zh: '病房個案 Clinical Reasoning 拼裝挑戰 ＋ 課前提問單',
      en: 'Ward Clinical Reasoning Challenge & Pre-Class Question Sheet',
    },
    subtitle: {
      zh: '依據 11 項平衡客觀評估 (O) 結果，完成 5 位個案的問題分析 (A) → 治療目標 (G) → 處方計畫 (P) 前後呼應拼裝，再送出課前提問單！',
      en: 'Align Problem List, SMART Goal, and Plan from objective findings across 5 cases, then submit your anonymized Question Sheet.',
    },
    overview: {
      summary: {
        zh: '本單元模擬病房交班情境：左側保留床邊測試台與精選評估數據，右側依序完成 Problem 分析 → Goal 設定 → Plan 處方（外加 PGY 進階題），最後使用 KPT***/PGY** 去識別化代號送出課前提問單。',
        en: 'Combines bedside assessment findings with 3-step Problem → Goal → Plan alignment and anonymized KPT/PGY question sheet submission.',
      },
      keyPoints: [
        {
          zh: '每個個案皆須完成 Problem / Goal / Plan 三步驟前後呼應拼裝。',
          en: 'Each case requires aligning Problem, SMART Goal, and Plan.',
        },
        {
          zh: '課前提問單強制使用 KPT*** 或 PGY** 去識別化代號，絕不收集真實姓名與病人個資。',
          en: 'Question sheet enforces anonymized KPT***/PGY** codes with strict PHI protection.',
        },
      ],
      clinicalPearl: {
        zh: '實體課銜接：老師將於 60 分鐘課程前 15 分鐘，投影由大家課前提問單自動彙整的《本梯次 Q&A 講義》！',
        en: 'Flipped Link: Your instructor projects the compiled Q&A Handout during the first 15 minutes of the 60-min class.',
      },
    },
    assessmentToolIds: [
      'tis',
      'sts',
      'bbs',
      'minibest',
      'mctsib',
      'tug_dt',
      'walk10m',
      'fga',
      'scp',
      'fma_le',
      'abc',
    ],
    references: [
      {
        citation: 'Horak FB (2006). Postural orientation and equilibrium: what do we need to know about neural control of balance to prevent falls? Age Ageing, 35(Suppl 2), ii7–ii11.',
        note: { zh: '系統性平衡控制 6 子系統理論架構（BESTest / Mini-BESTest 推理骨幹）。', en: 'Systems framework for balance control guiding Problem → Plan alignment.' },
      },
      {
        citation: 'APTA Guide to Physical Therapist Practice & ANPT Core Outcome Measures CPG (Moore et al., 2018).',
        note: { zh: '建議神經物理治療核心評估工具組合（BBS, Mini-BESTest, FGA, 10mWT, 5xSTS, ABC）與病歷實證決策。', en: 'ANPT CPG core outcome measures guiding clinical reasoning.' },
      },
    ],
    simulationNote: {
      zh: '個案性質聲明：本單元 5 位病房個案（Case A–E）為綜合實證病灶特徵編寫之「虛擬教學示範個案」（Synthetic Teaching Vignettes），非真實病人病歷。',
      en: 'Case Disclaimer: Cases A–E are synthetic teaching vignettes modeled on published pathology patterns, not real patient records.',
    },
    tryItActions: [],
    quizItems: [],
  },
];
