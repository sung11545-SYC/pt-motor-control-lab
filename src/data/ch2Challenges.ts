import type { ChallengeCase } from '../types/lab';

export const CH2_CHALLENGES: ChallengeCase[] = [
  {
    id: 'ch2_case_1',
    caseNumber: 1,
    patientLabel: {
      zh: '個案 1 · 63 歲 亞急性腦中風右側偏癱（混合型 MAS 2 ＋ PROM DF -5°）',
      en: 'Case 1 · 63yo Subacute Stroke (Mixed MAS 2 + Slow PROM DF -5°)',
    },
    vignette: {
      zh: '左側梗塞第 5 週，站起與監督步行時右腳跟踩不平、腳尖偶爾拖地。快拉小腿出現明顯卡頓，但治療師再放慢速度持續拉到底，發現角度依然到不了正中 0°。',
      en: '5 weeks post-stroke. Right heel stays off floor during stance with occasional swing toe drag. Fast stretch catches sharply, and slow sustained stretch still stops short of neutral 0°.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BI 55/100；室內短距步行需單手旁扶（Min A）與腳踝護具防絆倒。',
        en: 'BI 55/100; indoor ambulation requires Min A with ankle support to prevent tripping.',
      },
      strategy: {
        zh: '站立期右腳跟懸空約 2 cm 合併輕微膝過度伸直（Recurvatum），擺盪期右側劃圈離地。',
        en: 'Right heel-off (~2 cm) with mild knee recurvatum in stance and swing circumduction.',
      },
      impairment: {
        zh: '右腓腸肌快拉 MAS 2、右跟腱 DTR 3+；極慢速測右踝背屈 PROM -5°（堅實終末感覺）；右踝主動背屈 MMT 1+/5（Brunnstrom III）。',
        en: 'Right gastroc fast MAS 2, Achilles DTR 3+; slow DF PROM -5° (firm end-feel); active DF MMT 1+/5 (Brunnstrom III).',
      },
      resources: {
        zh: '認知功能完整，左側肌力 5/5，可於指導下練習慢速小腿牽拉與主動承重覺察。',
        en: 'Intact cognition and 5/5 left limbs; able to practice prolonged calf stretching and active weight-shift.',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'Brunnstrom / MAS',
        result: {
          zh: '右腓腸肌快拉 MAS 2；右下肢 Brunnstrom Stage III',
          en: 'Right gastroc fast MAS 2; LE Brunnstrom Stage III',
        },
      },
      {
        toolCode: 'DTR (0–4+)',
        result: {
          zh: '右跟腱 DTR 3+（亢進）；無持續性陣攣',
          en: 'Right Achilles DTR 3+ (hyperreflexic); no sustained clonus',
        },
      },
      {
        toolCode: 'MMT / PROM',
        result: {
          zh: '慢速測量右踝背屈 PROM -5°；主動背屈 MMT 1+/5',
          en: 'Slow sustained ankle DF PROM -5°; active DF MMT 1+/5',
        },
      },
    ],
    step1Problem: {
      id: 'ch2_c1_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（整合快拉 MAS 2、DTR 3+ 與慢拉 PROM -5°）',
        en: 'Step 1 · Problem Analysis (Integrating fast MAS 2, DTR 3+ & slow PROM -5°)',
      },
      options: [
        {
          zh: '① 功能受限：步行需 Min A 且伴隨右腳跟懸空與劃圈（BI 55/100）due to 動態姿勢控制不足（multisystem）與右踝背屈控制受限；② 姿勢控制分析：動態姿勢控制不足 due to 右下肢神經高張（MAS 2, DTR 3+）、背屈無力（1+/5）與右踝背屈角度受限；③ 損傷關聯：右踝背屈角度受限（ROM limitation, body function） related to 次發性腓腸肌短縮緊繃（慢拉 PROM -5°, body structure）',
          en: '① Functional: Min A gait with heel-off & circumduction (BI 55) due to impaired dynamic postural control (multisystem) & ankle DF control; ② Postural control: impaired dynamic postural control due to primary spasticity (MAS 2, DTR 3+), DF weakness (1+/5) & limited DF ROM; ③ Impairment link: limited DF ROM (body function) related to secondary gastroc shortening/tightness (slow PROM -5°, body structure)',
        },
        {
          zh: '全數歸因於鉛管狀僵直（Lead-pipe Rigidity），與中風或 PROM 無關',
          en: 'Attributed solely to Lead-pipe Rigidity unrelated to stroke or PROM',
        },
        {
          zh: '僅寫「右腳力量 100% 正常，只是懶得踩平」',
          en: 'Document "100% normal leg strength; simply lazy"',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '把「快拉 MAS 2 / DTR 3+（原發脊髓迴路去抑制）」與「慢拉 PROM -5°（次發肌肉骨骼縮短）」同時寫清，才能推導出雙軌並進的 Goal 與 Plan！',
        en: 'Combining fast MAS 2/DTR 3+ (primary neural) and slow PROM -5° (secondary structural) defines a complete dual-track Problem.',
      },
      conceptTag: { zh: 'Ch2 個案1：混合型 MAS+PROM 問題分析', en: 'Ch2 Case 1: Mixed MAS+PROM Problem' },
    },
    step2Goal: {
      id: 'ch2_c1_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（兼顧次發角度恢復與動態功能承重）',
        en: 'Step 2 · Task-Oriented Goal (Structural PROM + functional weight-bearing)',
      },
      options: [
        {
          zh: '3 週內將慢速右踝背屈 PROM 恢復至 ≥0°–+5°，並在足跟平貼承重與低劃圈代償下於室內監督走 20 公尺（Gentile 1C）',
          en: 'In 3 wks, restore slow DF PROM to ≥0–5° and walk 20m indoors with supervision, flat heel contact, and reduced circumduction (1C)',
        },
        {
          zh: '1 週內消除所有 DTR 至 0 分並能閉眼單腳跳 50 公尺',
          en: 'Abolish DTR to 0 and hop 50m eyes closed in 1 week',
        },
        {
          zh: '僅在床上維持固定踝蹠屈 -15° 不用下床',
          en: 'Maintain fixed -15° plantarflexion in bed permanently',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '同時涵蓋結構目標（PROM ≥0°）與任務導向策略目標（足跟平貼監督走 20m），完全呼應 Step 1 的混合型雙重病因！',
        en: 'Directly targets both structural PROM restoration and flat-heel functional ambulation.',
      },
      conceptTag: { zh: 'Ch2 個案1：混合型雙軌目標', en: 'Ch2 Case 1: Dual-Track Goal' },
    },
    step3Plan: {
      id: 'ch2_c1_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（如何針對混合型張力正確介入而不激發 Ia 反射？）',
        en: 'Step 3 · Plan Alignment (Treating mixed stiffness without triggering Ia catch)',
      },
      options: [
        {
          zh: '擺位／副木作次發緊繃輔助（不依賴單純短時被動拉筋；必要時評估 AFO／BoNT-A 或短期系列石膏）＋ 分級承重控制站立與輕柔誘導主動背屈步態練習',
          en: 'Slow sustained positioning/splinting as an adjunct for tightness (avoiding fast stretch rather than relying on standalone passive stretch) + progressive stance weight-bearing & gentle active DF gait training',
        },
        {
          zh: '以極快速度用力反覆彈振拉扯腳踝 50 下來震開張力',
          en: 'Perform 50 rapid ballistic ankle bounces to break tone',
        },
        {
          zh: '放棄牽拉也不練習患側踩地承重',
          en: 'Omit both stretching and paretic weight-bearing',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '快速度彈振只會觸發 Ia 單突觸反射讓張力越彈越強！慢速擺位／副木作次發緊繃輔助（不單靠短時被動拉筋），搭配漸進承重與柔順主動誘發才是完整策略。',
        en: 'Fast ballistic bouncing triggers Ia hyperreflexia! Slow positioning/splinting as an adjunct paired with progressive weight-bearing and gentle active DF gait training completes the dual-track plan.',
      },
      conceptTag: { zh: 'Ch2 個案1：次發緊繃輔助＋分級承重控制計畫', en: 'Ch2 Case 1: Tightness Adjunct + Graded Weight-Bearing' },
    },
    pgyExtension: {
      id: 'ch2_c1_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：訓練該個案勾腳踝（主動背屈）時，為何提醒他「放慢、輕柔用最小必要力氣啟動」比「拼命使盡吃奶力氣硬勾」效果往往更好？',
        en: '⭐ PGY Extension: Why does gentle submaximal effort outperform maximal straining when retraining active dorsiflexion?',
      },
      options: [
        {
          zh: '中風後交互抑制失衡且異常協同強，拼命最大用力易透過溢出效應同時點燃拮抗肌腓腸肌與伸直協同；降低費力並先在微承重下調整速度較易保留選擇性背屈',
          en: 'Maximal straining triggers overflow co-contraction in the disinhibited antagonist gastrocnemius; submaximal graded effort reduces antagonist spill-over',
        },
        {
          zh: '因為脛前肌完全不能用力',
          en: 'Because TA must never contract',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '這是神經動作控制上極實用的技巧：減低過高努力度（Effort）能抑制對側／拮抗肌異常溢流（Overflow），幫中樞重新區分主動與拮抗控制。',
        en: 'Controlling effort dampens spastic overflow and helps restore selective agonist recruitment.',
      },
      conceptTag: { zh: 'PGY：避免努力溢流共收縮', en: 'PGY: Controlling Spastic Overflow' },
    },
  },
  {
    id: 'ch2_case_2',
    caseNumber: 2,
    patientLabel: {
      zh: '個案 2 · 34 歲 T6 脊髓損傷 ASIA A（DTR 4+ 陣攣突發暴衝 ＋ 紅旗警示）',
      en: 'Case 2 · 34yo T6 SCI AIS A (Sudden DTR 4+ Clonus Spike + Red Flag)',
    },
    vignette: {
      zh: 'T6 完全損傷（AIS A）第 4 個月，原本雙下肢 MAS 1+、可獨立輪椅轉位；但今天早上進入治療室時雙腳突然狂跳、持續陣攣停不住，個案自述突發搏動性頭痛且額頭冒汗、臉部潮紅（T6 以下感覺完全喪失）。',
      en: '4 months post-T6 complete SCI (AIS A; normally MAS 1+, independent transfers). Today arrives with severe unstoppable leg spasms & clonus, throbbing headache, forehead sweating, and facial flushing (complete sensory loss below T6).',
    },
    threeLevelSummary: {
      functional: {
        zh: 'FIM 轉位由原本 6/7（修正獨立）今日暫時退化為無法安全獨立轉位（雙腳亂彈易滑落）。',
        en: 'FIM transfer temporarily drops from 6/7 to unsafe due to violent leg spasms.',
      },
      strategy: {
        zh: '一碰觸床沿或腳底踏板即誘發雙側強烈伸肌／屈肌陣攣，無法穩定擺放足部。',
        en: 'Minimal contact or footrest placement triggers uncontrollable bilateral clonus.',
      },
      impairment: {
        zh: 'ASIA T6 A（T6 以下感覺與運動全失）；今日雙下肢 MAS 驟升至 3–4、DTR 4+（持續性陣攣）；病灶以上頭痛／額汗／臉潮紅 ＋ 治療師檢視見導尿管折堵及下腹觸診鼓脹（AD 紅旗！）。',
        en: 'AIS T6 A (complete loss below T6); sudden LE MAS 3–4 & DTR 4+ clonus; headache/sweating/flushing above lesion + visibly kinked catheter & distended lower abdomen on palpation (AD Red Flag!).',
      },
      resources: {
        zh: '上肢肌力 5/5、認知完全清醒、平時轉位技巧成熟（待排除誘因即可快速回復）。',
        en: '5/5 UE strength, intact cognition, and established transfer skills once trigger is resolved.',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'ASIA (ISNCSCI)',
        result: {
          zh: 'T6 AIS A；上肢肌力 5/5，T6 以下感覺與運動全失',
          en: 'T6 AIS A; UE 5/5, complete sensory/motor loss below T6',
        },
      },
      {
        toolCode: 'Brunnstrom / MAS',
        result: {
          zh: '雙下肢 MAS 由基準 1+ 今日突暴衝至 3–4（觸碰即陣攣）',
          en: 'Bilateral LE MAS spiked from 1+ baseline to 3–4 today',
        },
      },
      {
        toolCode: 'DTR (0–4+)',
        result: {
          zh: '雙跟腱與膝腱反射 DTR 4+（持續陣攣）；伴額汗頭痛 ＋ 檢視見導尿管折堵',
          en: 'Bilateral DTR 4+ (sustained clonus) with headache/sweating & kinked catheter on exam',
        },
      },
    ],
    step1Problem: {
      id: 'ch2_c2_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（為何今日轉位突退步？如何整合紅旗徵兆？）',
        en: 'Step 1 · Problem Analysis (Why sudden transfer decline & red-flag triage?)',
      },
      options: [
        {
          zh: '① 功能受限：今日無法安全獨立轉位（FIM 暫降，雙腳彈跳難以踩穩）due to 雙下肢突發強烈痙攣與持續陣攣（MAS 3–4, DTR 4+）；② 損傷與誘因關聯：今日急性高張力暴衝 related to 可移除之急性傷害性刺激（檢視見導尿管折堵／疑似尿滯留並伴 AD 頭痛額汗紅旗，須優先醫療處置；T6 AIS A 原損傷背景不列為待改善問題）',
          en: '① Functional: unsafe transfers today due to sudden bilateral spasticity/clonus spike (MAS 3–4, DTR 4+); ② Impairment link: acute tone spike related to removable noxious afferent trigger (kinked catheter/urinary retention on exam with AD headache/sweating; baseline T6 AIS A stays in background)',
        },
        {
          zh: '單純因個案昨晚肌肉突然一夜之間短縮 20 公分',
          en: 'Muscles shortened structurally by 20 cm overnight',
        },
        {
          zh: '上肢三角肌突然失去神經支配',
          en: 'Sudden upper-limb deltoid denervation',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '與前日基準（MAS 1+）明顯落差且伴隨病灶以上頭痛額汗、檢視見管路折堵，代表「急性傷害性感覺傳入引爆脊髓反射」（雖無下腹痛覺仍可誘發脊髓與 AD 反應），在 Problem 明確指出需排除膀胱/皮膚紅旗是最關鍵的臨床推理！',
        en: 'Sudden spike over baseline + headache/sweating above T6 + kinked catheter signals noxious spinal afferent bombardment—document red-flag suspicion clearly.',
      },
      conceptTag: { zh: 'Ch2 個案2：突發陣攣與傷害性誘因歸因', en: 'Ch2 Case 2: Acute Clonus Trigger Problem' },
    },
    step2Goal: {
      id: 'ch2_c2_s2',
      prompt: {
        zh: 'Step 2 · Clinical Priority Goal（當下最優先的安全目標）',
        en: 'Step 2 · Clinical Priority Goal (Immediate safety stabilization)',
      },
      options: [
        {
          zh: '當日優先協助醫療團隊排除導尿管或皮膚壓傷等傷害性刺激，待張力與陣攣回復基準值（MAS ≤1+）後，恢復安全獨立輪椅轉位（FIM 6/7）',
          en: 'Immediately collaborate to clear noxious triggers (catheter/skin) so tone returns to baseline (MAS ≤1+), restoring safe FIM 6/7 transfers',
        },
        {
          zh: '今日內無論血壓多高都必須強行完成 100 次站立深蹲',
          en: 'Force 100 standing squats today regardless of blood pressure',
        },
        {
          zh: '把所有下肢關節用彈繃綁死永遠不拆開',
          en: 'Immobilize all leg joints permanently with tight wraps',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '紅旗優先原則：未解決內臟膀胱脹痛或壓傷前，任何轉位與牽拉都會反覆誘發陣攣與安全危機，Goal 必須對齊「回復基準安全狀態」。',
        en: 'Safety-first goal restores baseline tone via trigger resolution before resuming high-level transfer goals.',
      },
      conceptTag: { zh: 'Ch2 個案2：紅旗排除安全目標', en: 'Ch2 Case 2: Red-Flag Resolution Goal' },
    },
    step3Plan: {
      id: 'ch2_c2_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（即時處置順序＋團隊通報）',
        en: 'Step 3 · Plan Alignment (Immediate safety protocol + escalation)',
      },
      options: [
        {
          zh: '① 立即停止牽拉與轉位、維持坐起頭高位（避免平躺加劇 AD 高血壓）；② 鬆開緊身衣物／腹帶與綁帶並每 2–5 分鐘監測血壓心跳；③ 快速檢視導尿管折堵與皮膚壓紅並馬上通報護理師／醫師處理；④ 待誘因排除後再重啟擺位與慢速溫和 ROM',
          en: '① Halt stretching/transfers and keep upright; ② loosen tight clothing/binders/straps & monitor BP/HR every 2–5 min; ③ inspect catheter patency/skin integrity & escalate immediately to RN/MD; ④ resume gentle ROM only after trigger clears',
        },
        {
          zh: '將個案平躺並強壓雙膝做高速被動伸屈直到抽搐停止',
          en: 'Lay patient supine and apply high-speed forceful knee pumping',
        },
        {
          zh: '不通報醫療團隊，直接請家屬推去浴室沖冰水',
          en: 'Skip medical escalation and apply ice water directly',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '完全符合 T6 及以上 SCI 突發痙攣與潛在自主神經反射異常（AD）標準處置：坐直降壓 → 查管路／皮膚 → 立即回報團隊！',
        en: 'Follows exact SCI AD/spasticity-spike safety order: upright posture, check catheter/skin, and immediate RN/MD escalation.',
      },
      conceptTag: { zh: 'Ch2 個案2：SCI 突發張力安全 SOP', en: 'Ch2 Case 2: Acute Spasticity Safety Plan' },
    },
    pgyExtension: {
      id: 'ch2_c2_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：日後若該個案誘因已全數排除，但平常在輪椅上仍因踝陣攣（DTR 4+）影響腳擺在踏板上，PT 在輪椅擺位與日常技巧上可以做哪些小調整來降敏？',
        en: '⭐ PGY Extension: Once medical triggers are cleared, how can wheelchair setup minimize annoying ankle clonus triggered by footrests?',
      },
      options: [
        {
          zh: '調整踏板高度確保足跟完整平貼支撐（避免只有前足懸空點地持續拉扯跟腱誘發 Ia 放電），加上足跟綁帶與慢速牽拉預熱後再轉位',
          en: 'Adjust footrest height for full-heel contact (preventing toe-tip forefoot stretch on Achilles), add heel loops, and pre-stretch slowly before transfers',
        },
        {
          zh: '把踏板拆掉讓雙腳永遠懸空垂吊在半空中',
          en: 'Remove footrests completely so feet dangle unsupported',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '前足點地懸空會讓小腿後肌持續處於微幅牽張與振動下反覆引爆 Ia 陣攣！調整踏板高度讓全足底實踩受力，是神經治療師極實用的擺位細節。',
        en: 'Full-foot weight support stops rhythmic forefoot stretch bouncing that repeatedly fires Ia clonus.',
      },
      conceptTag: { zh: 'PGY：輪椅踏板抗陣攣擺位', en: 'PGY: Anti-Clonus Footrest Setup' },
    },
  },
  {
    id: 'ch2_case_3',
    caseNumber: 3,
    patientLabel: {
      zh: '個案 3 · 71 歲 巴金森氏症（Cogwheel / Lead-pipe Rigidity vs. Spasticity）',
      en: 'Case 3 · 71yo Parkinson’s Disease (Cogwheel & Lead-pipe Rigidity)',
    },
    vignette: {
      zh: '診斷 PD 第 4 年，主訴在床上翻身僵硬困難、起床起身變慢、拿水杯手腕有輕微震顫頓挫。被動檢查雙側手腕呈現一格一格頓挫感、頸與軀幹全程均勻硬實，無論拉快或拉慢阻力感都完全一樣！',
      en: '4-year PD history with stiff bed rolling, slow transfers, and wrist ratchet feel. Both fast and slow passive movements yield identical uniform trunk/neck stiffness and wrist cogwheeling.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BI 70/100（床上翻身、坐起與穿衣耗時長且偶需部分協助）；獨立短距小碎步走。',
        en: 'BI 70/100 (prolonged bed rolling, supine-to-sit, and dressing; independent shuffling gait).',
      },
      strategy: {
        zh: '翻身與起身呈「整塊圓木式轉動（En-bloc movement）」，缺乏節段性軀幹旋轉與手臂擺動。',
        en: 'En-bloc trunk rolling and rising without segmental rotation or arm swing.',
      },
      impairment: {
        zh: '雙側上肢呈「Cogwheel Rigidity（齒輪狀僵直）」、頸部與軀幹呈「Lead-pipe Rigidity（鉛管狀僵直）」（皆非速度相依、雙向阻力）；四肢 DTR 2+ 正常；伴動作緩慢（Bradykinesia）。',
        en: 'Bilateral UE Cogwheel Rigidity & axial Lead-pipe Rigidity (non-velocity-dependent, bidirectional); normal 2+ DTR; bradykinesia.',
      },
      resources: {
        zh: '四肢實測 MMT 尚達 4+–5/5、無關節固定攣縮（PROM 完整）、認知清楚配合度高！',
        en: 'Preserved 4+–5/5 strength, full PROM, and intact cognition responsive to external cueing.',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'Rigidity (Lead-pipe / Cogwheel)',
        result: {
          zh: '雙上肢 Cogwheel Rigidity；頸/軀幹 Lead-pipe Rigidity（快慢拉相同）',
          en: 'Bilateral UE Cogwheel Rigidity; axial Lead-pipe Rigidity (velocity-independent)',
        },
      },
      {
        toolCode: 'DTR (0–4+)',
        result: {
          zh: '雙側上肢與下肢 DTR 2+（完全正常，無亢進或陣攣）',
          en: 'Bilateral UE/LE DTR 2+ (normal, no hyperreflexia or clonus)',
        },
      },
      {
        toolCode: 'MMT / PROM',
        result: {
          zh: '主要大肌群肌力 4+–5/5；被動緩慢伸展全關節 PROM 完整',
          en: 'Major muscle groups 4+–5/5; full passive ROM on slow stretch',
        },
      },
    ],
    step1Problem: {
      id: 'ch2_c3_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（精準寫出僵直類型並避免錯寫 MAS）',
        en: 'Step 1 · Problem Analysis (Differentiating Rigidity from Spasticity)',
      },
      options: [
        {
          zh: '① 功能受限：床上翻身與起身困難且呈整塊式移動（BI 70/100）due to 動態姿勢轉換與軀幹節段旋轉控制不足（multisystem）；② 姿勢控制分析：動態姿勢轉換與旋轉控制不足 due to 軀幹鉛管樣僵直（Lead-pipe Rigidity）、上肢齒輪樣僵直（Cogwheel Rigidity）與動作緩慢（Bradykinesia，非速度相依，DTR 2+ 正常）',
          en: '① Functional: slow en-bloc rolling & supine-to-sit (BI 70) due to impaired dynamic postural transitions & axial rotation control (multisystem); ② Postural control: impaired dynamic axial control due to trunk Lead-pipe Rigidity, UE Cogwheel Rigidity & bradykinesia (velocity-independent, normal 2+ DTR)',
        },
        {
          zh: '無法翻身 due to 雙手 MAS 3 痙攣與 DTR 4+ 陣攣，與巴金森僵直無關',
          en: 'Due to bilateral MAS 3 spasticity and DTR 4+ clonus',
        },
        {
          zh: '因四肢肌肉萎縮 MMT 0/5 導致無法翻身',
          en: 'Due to 0/5 quadriparesis',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '精準點出 Lead-pipe（鉛管）與 Cogwheel（齒輪）Rigidity 合併 DTR 2+ 正常，完全把基底核僵直跟 UMN MAS 痙攣區隔開來！',
        en: 'Correctly charts Lead-pipe and Cogwheel Rigidity with normal 2+ DTR rather than misapplying MAS.',
      },
      conceptTag: { zh: 'Ch2 個案3：Rigidity 病歷精準歸因', en: 'Ch2 Case 3: PD Rigidity Problem' },
    },
    step2Goal: {
      id: 'ch2_c3_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（針對軀幹僵直與圓木式移動設計目標）',
        en: 'Step 2 · Task-Oriented Goal (Addressing axial rigidity & en-bloc rolling)',
      },
      options: [
        {
          zh: '3 週內善用完整肌力資源，配合節段性頭—肩—骨盆旋轉與視覺／節拍提示，能於 10 秒內獨立流暢完成床上左右翻身與坐起',
          en: 'In 3 wks, leverage intact strength with segmental head-shoulder-pelvis rotation and external cues to roll & sit up independently within 10s',
        },
        {
          zh: '2 週內讓 DTR 從 2+ 降為 0 分',
          en: 'Reduce DTR from 2+ to 0 in 2 weeks',
        },
        {
          zh: '每天躺在床上不動以防止震顫',
          en: 'Remain immobile in bed to avoid tremor',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '針對 PD 軸向鉛管狀僵直造成的 En-bloc 問題，目標直接聚焦在「節段旋轉＋啟動時間＋運用完整 4+ 肌力與認知線索」！',
        en: 'Targets segmental axial mobility and initiation speed by harnessing preserved strength and external cueing.',
      },
      conceptTag: { zh: 'Ch2 個案3：軸向僵直功能目標', en: 'Ch2 Case 3: Axial Mobility Goal' },
    },
    step3Plan: {
      id: 'ch2_c3_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（最適合 PD Rigidity 的物理治療處方）',
        en: 'Step 3 · Plan Alignment (Evidence-based intervention for PD Rigidity)',
      },
      options: [
        {
          zh: '在服藥開期（ON state）進行：節律性旋轉放鬆軀幹（打破 Lead-pipe 僵直）＋ 大幅度動作訓練（LSVT BIG 概念）＋ 聽覺/視覺提示啟動床上翻身與步態擺臂，優於單純死板被動拉筋',
          en: 'Train during medication ON-state: rhythmic axial rotation to unwind Lead-pipe rigidity + large-amplitude cueing (LSVT BIG principles) for rolling & arm swing rather than static stretching alone',
        },
        {
          zh: '當作上運動神經元痙攣每天只綁足部硬性副木固定 12 小時',
          en: 'Apply rigid spasticity casting for 12 hours daily',
        },
        {
          zh: '教導病人把所有動作縮得越小越慢越好',
          en: 'Instruct patient to make every movement as small and slow as possible',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: 'PD 僵直不像攣縮需要死綁副木！搭配「ON-state 黃金時段＋軀幹節律旋轉＋大幅度與外在線索提示」，能繞過基底核內部啟動缺損，顯著改善僵硬與移動速率！',
        en: 'ON-state rhythmic rotation plus large-amplitude external cues bypasses basal ganglia internal cueing deficits effectively.',
      },
      conceptTag: { zh: 'Ch2 個案3：PD 僵直 ON-state 大幅度訓練', en: 'Ch2 Case 3: PD ON-State Cueing Plan' },
    },
    pgyExtension: {
      id: 'ch2_c3_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：為何評估與寫作 PD 個案病歷時，O 欄應順便註記測試是在「服藥 ON 期還是 OFF 期」進行？',
        en: '⭐ PGY Extension: Why note medication ON-state vs. OFF-state when charting PD Rigidity and BI/mobility scores?',
      },
      options: [
        {
          zh: '左旋多巴（Levodopa）藥效波動會劇烈影響 Rigidity 程度與啟動速度；若未標註 ON/OFF 期，治療前後分數比較容易失真（把藥效退潮誤判成治療沒效）',
          en: 'Levodopa fluctuations markedly alter rigidity & bradykinesia; omitting ON/OFF timing confounds pre/post outcome comparisons',
        },
        {
          zh: '只是為了計算醫院門診人數',
          en: 'Purely for outpatient headcount',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '掌握 ON/OFF 期時間軸是 PGY 照顧 PD 個案時讓 Objective 數據具前後可比性的核心專業！',
        en: 'Tracking ON/OFF state timing ensures reliable longitudinal comparisons in PD documentation.',
      },
      conceptTag: { zh: 'PGY：PD 藥效 ON/OFF 期病歷標註', en: 'PGY: Charting PD ON/OFF State' },
    },
  },
];
