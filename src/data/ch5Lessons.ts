import type { LessonDefinition } from '../types/lab';

export const CH5_LESSONS: LessonDefinition[] = [
  {
    id: 1,
    code: '01',
    shortTitle: { zh: 'STS 動量與床邊移動', en: 'STS & BED MOBILITY' },
    title: {
      zh: 'Mobility I：坐到站 (STS) 動量轉換力學 × 翻身坐起床邊移動',
      en: 'Mobility I: Sit-to-Stand Momentum Transfer & Supine-to-Sit Bed Mobility',
    },
    subtitle: {
      zh: '起坐最常失敗在「Seat-off 離座轉換」！從水平動量、足部 BoS 力學到椅高／足位任務退階，同時接軌 ANPT 四階段與 2026 躺到坐分析。',
      en: 'Master STS horizontal-to-vertical momentum transfer, seat-height/foot-tuck Regressions, and Universal MAT Supine-to-Sit bed mobility.',
    },
    overview: {
      summary: {
        zh: '正常坐到站採「動量轉換策略」：起始期雙腳後收縮短力臂、軀幹前傾約 38° 產生水平前衝動量，在離座瞬間（Seat-off）由伸膝伸髖接手轉為垂直起身。中風患者因軀幹前傾幅度不足、排列側傾及踝背屈受限，常在離座瞬間往後跌回椅面；高齡懼跌者則改採緩慢深傾的「零動量策略」。對急性病房尚不能站走的個案，Tyrell 等 (2026 JNPT) 亦強調須從躺到坐（Supine-to-Sit）評估節段旋轉與穩定度。',
        en: 'Normal STS uses a Momentum-Transfer strategy (~38° forward trunk lean generating horizontal momentum converted smoothly at seat-off into vertical extension). Stroke limits lean/dorsiflexion and causes posterior sit-back, while fearful older adults shift to a slow Zero-Momentum strategy. For acute patients, Universal MAT (2026) adds Supine-to-Sit bed mobility.',
      },
      keyPoints: [
        {
          zh: 'STS 關鍵轉折點（Seat-off）：水平動量轉垂直動量要求兩項條件——足夠軀幹前傾幅度（Amplitude）＋ 雙腳後收配合踝背屈把 CoM 帶進足部 BoS。',
          en: 'Seat-off requires adequate trunk forward amplitude + foot placement/ankle DF bringing CoM over the foot BoS.',
        },
        {
          zh: '動量轉換（年輕/正常）vs. 零動量穩定（高齡/懼跌）：零動量策略先極深前傾停穩再慢慢站起，犧牲「速度」換取「穩定度」。',
          en: 'Momentum-transfer trades margin for efficiency, while Zero-momentum prioritizes stability via deeper forward lean and slower ascent.',
        },
        {
          zh: '對齊 ANPT 四階段與 2026 躺到坐：於準備期／起始期／執行期／終止期觀察幅度、排列、垂直度與時序與時機，並能用「調高椅面＋雙腳後收」實施任務退階！',
          en: 'Aligns with ANPT 4 phases and constructs (Amplitude, Alignment, Verticality, Sequencing & Timing) plus chair-height/foot-tuck Regressions.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（5xSTS ＋ 任務退階）：若個案 5xSTS > 15 秒或離座失敗，不要只寫「起坐需要幫忙」，要寫清楚是「起始期軀幹前傾幅度不足與足位過前」所致，並在 Plan 寫出「調高椅面與引導足位後收（任務退階）」！',
        en: 'Clinical Pearl: Pair 5xSTS (>15s) with MAT phase analysis—pinpoint inadequate initial forward lean or anterior foot placement and specify raised seat/tucked feet Regressions in Plan.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（為何雙腳越前越難站？）：雙腳放得越往前，足部 BoS 離骨盆越遠，起始期需要更大的屈髖力矩與前衝動量才能把 CoM 帶過足跟；同時右小腿 PROM 受限或背屈障礙會阻斷脛骨前移，因此「足位擺放＋緩解次發小腿緊繃」往往比拼命練仰臥抬腿更快解鎖獨立起坐！',
        en: 'PGY Insight (Foot-Position Biomechanics): Anterior foot placement increases hip-flexion moment demand and prevents tibial advancement—making foot-tuck & gastrocnemius mobility faster STS unlocks than supine leg raises.',
      },
    },
    assessmentToolIds: ['sts', 'anpt_mat', 'bi_fim'],
    references: [
      {
        citation:
          'Schenkman M et al. (1990) Phys Ther, 70(10):638–648; Hughes MA et al. (1994) Clin Biomech, 9(3):187–192; Scarborough DM et al. (2007) J Rehab Res Dev.',
        note: {
          zh: 'Schenkman (1990) 定義坐到站四分期，Hughes 等 (1994) 提出動量轉換 vs. 零動量穩定策略分類，Scarborough (2007) 擴展高齡起坐亞型之生物力學分析。',
          en: 'Schenkman (1990) defines the 4 STS phases; Hughes et al. (1994) distinguishes Momentum-Transfer vs. Zero-Momentum Stabilization strategies; Scarborough (2007) extends elderly subtype analysis.',
        },
      },
      {
        citation:
          'Tyrell CM, Quinn L et al. (2026). Movement Analysis of Tasks: An Update From the ANPT Taskforce. JNPT, 50(2):96–107; Janssen WGM et al. (2002) Phys Ther.',
        note: {
          zh: '補充臨床椅高／足位任務退階規範，及 2026 通用任務分析納入躺到坐（Supine-to-Sit）案例。',
          en: 'Supports seat-height/foot regressions and adds Supine-to-Sit bed mobility to Universal MAT.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：坐到站分期與動量轉換／零動量穩定策略源自 Schenkman (1990)、Hughes 等 (1994) 與 Scarborough (2007)，38°/24° 傾角與 PT-3D-MAT 常模對齊；左側互動火柴人與 CoM 投影為教學視覺化模型。',
      en: 'Evidence: STS phases and strategies follow Schenkman (1990), Hughes et al. (1994), and Scarborough (2007); sagittal stick-figure shifts are illustrative teaching models.',
    },
    tryItActions: [
      {
        id: 'sts_momentum',
        label: { zh: '策略 ①：正常動量轉換 (前傾 38°)', en: '① Momentum-Transfer (38°)' },
        badge: 'NORMAL',
        description: {
          zh: '雙腳略後收，起始期平順前傾 38° 接續垂直伸直，離座效率最高！',
          en: 'Feet slightly tucked; smooth 38° forward momentum converts cleanly into vertical extension.',
        },
      },
      {
        id: 'sts_zero',
        label: { zh: '策略 ②：高齡零動量穩定 (慢速深傾)', en: '② Zero-Momentum (Slow)' },
        badge: 'STABLE',
        description: {
          zh: '重心先完全停穩進足部 BoS 上方才緩慢抬臀伸直，用速度換取安全穩定。',
          en: 'Places CoM fully inside foot BoS before slowly rising—trading speed for safety.',
        },
      },
      {
        id: 'sts_stroke_fix',
        label: { zh: '情境 ③：中風離座失敗 → 啟用退階', en: '③ Stroke + Regressions' },
        badge: 'REGRESSION',
        description: {
          zh: '切至中風 24° 前傾不足失敗情境，並同時打開「調高椅面＋雙腳後收」觀察 CoM 如何成功落回 BoS！',
          en: 'Activates stroke failed seat-off paired with raised chair height + tucked feet Regressions.',
        },
      },
      {
        id: 'sts_bed',
        label: { zh: '任務 ④：2026 通用躺到坐 (床邊移動)', en: '④ Supine-to-Sit MAT' },
        badge: 'UNIVERSAL',
        description: {
          zh: '展開急診／病房核心任務「Supine-to-Sit」四階段觀察要點，接軌急性期病歷。',
          en: 'Inspects 4-phase Supine-to-Sit sequence from the 2026 Universal MAT update.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch5_q1_lab',
        prompt: {
          zh: '【起坐退階實驗題】一位亞急性中風個案前傾僅 24° 且離座失敗後坐。請在左側切換至「③ 中風離座失敗」，並同時開啟兩項任務退階（「調高椅面」＋「雙腳往後收」）幫助重心落回足部 BoS 後點驗證！',
          en: '[STS Regression Lab] Switch to "③ Stroke Impairment" and enable BOTH Regressions (Raise Seat + Tuck Feet Back) so CoM enters foot BoS, then verify!',
        },
        targetHint: {
          zh: '目標條件：中風離座失敗 ＋ 調高椅面 ON ＋ 雙腳後收 ON',
          en: 'Target: Stroke mode + Raised Seat + Feet Tucked',
        },
        checkKey: 'ch5_unit1_sts_regression',
        rationale: {
          zh: '驗證通過！調高椅面減少所需伸膝屈髖總力矩（環境退階），雙腳後收縮短 CoM 前移距離（調整準備期排列），這是最立竿見影的坐到站臨床教學！',
          en: 'Verified! Raising seat height and tucking feet back reduce torque demand and CoM travel distance, unlocking independent seat-off.',
        },
        conceptTag: { zh: 'Ch5：STS 椅高與足位任務退階', en: 'Ch5: STS Seat & Foot Regressions' },
      },
      {
        type: 'mcq',
        id: 'ch5_q1_mcq',
        prompt: {
          zh: '比較「動量轉換策略」與高齡懼跌者的「零動量穩定策略」時，兩者在動作控制上的最核心差異為何？',
          en: 'What is the fundamental motor control trade-off between the Momentum-Transfer strategy and the Zero-Momentum strategy?',
        },
        options: [
          {
            zh: '零動量策略需要先以較慢速度大幅前傾、確保 CoM 已經完全進入足部 BoS 才垂直抬臀，以降低動態失衡風險',
            en: 'Zero-Momentum leans deeply at slower speed until CoM sits squarely over the foot BoS before lifting, prioritizing stability over speed',
          },
          {
            zh: '零動量策略要求離座瞬間以極高速度向後跳起',
            en: 'Zero-Momentum requires jumping backward rapidly at seat-off',
          },
          {
            zh: '兩者完全沒有差異，只需測量手腕肌力即可區分',
            en: 'They are biomechanically identical and differentiated by wrist strength',
          },
        ],
        correctIndex: 0,
        rationale: {
          zh: '懂得「速度 vs. 穩定度」的策略權衡，就不會把走得慢但安全站起的高齡策略誤當成錯誤動作，也能判斷何時該恢復有效率的前衝動量！',
          en: 'Recognizing the speed-vs-stability trade-off guides clinicians when to preserve cautious control vs. rebuild efficient momentum.',
        },
        conceptTag: { zh: 'Ch5：STS 動量轉換 vs 零動量策略', en: 'Ch5: STS Strategy Trade-Off' },
      },
    ],
  },
  {
    id: 2,
    code: '02',
    shortTitle: { zh: '步態 CPG 與調適階梯', en: 'GAIT & STAIRS' },
    title: {
      zh: 'Mobility II：步態神經控制 (CPG 感覺門控) × 轉彎與階梯 (症狀誘發)',
      en: 'Mobility II: Spinal CPG Swing Gating, 180° Turning & Step Up/Down Adaptation',
    },
    subtitle: {
      zh: '為何練抬腿還是拖著腳走？從脊髓 CPG 雙重感覺門控（髖伸 Ia ＋ 卸載 Ib），串聯步態三大支柱與階梯離心控制！',
      en: 'Unlock why gait stalls without trailing hip extension + unloading (CPG gating), plus 180° turns & 7-inch step adaptation.',
    },
    overview: {
      summary: {
        zh: '步行仰賴多層級神經網協調：腦幹中腦移動區（MLR）啟動脊髓中央模式產生器（CPG 半中心振盪器），大腦皮質提供視覺光流前饋避障；而「站立期何時切換為擺盪期」受兩大脊髓感覺門控嚴格把關——① 終末站立期足夠髖伸展（Ia 牽張屈髖肌）、② 患側足有效卸載重心轉移至對側（解除伸肌 Ib 負重正回饋，停止撐地興奮與擺盪屈肌抑制）。臨床並以步行（含 180° 轉彎）與 7 吋階梯檢視步態三大支柱與症狀誘發。',
        en: 'Bipedal locomotion coordinates brainstem MLR, spinal half-center CPGs, and visual feedforward control. Switching from stance to swing depends on two spinal sensory gates: adequate trailing hip extension (Ia flexor stretch) and limb unloading (withdrawal of extensor Ib positive load feedback, releasing swing flexors). Walking (with 180° turn) and 7-inch step-ups challenge progression, stability, adaptation, and symptom provocation.',
      },
      keyPoints: [
        {
          zh: '脊髓 CPG 擺盪雙門控：缺乏「終末站立期髖伸展（Trailing limb ≥10°）」或缺乏「體重轉移卸載（≥75%）」時，脊髓不會觸發自然屈髖擺盪！',
          en: 'Swing-phase CPG gating requires BOTH trailing hip extension (~≥10°) AND stance-limb unloading (~≥75%).',
        },
        {
          zh: '步態三大支柱（Shumway-Cook）：推進（Progression：10mWT 速度與振幅）、穩定（Stability：單腳站排列無骨盆下垂/鎖膝）、調適（Adaptation：180° 轉彎與 FGA/階梯）。',
          en: '3 Gait Pillars: Progression (10mWT speed/amplitude), Stability (SLS alignment), and Adaptation (180° turns, FGA, stairs).',
        },
        {
          zh: '7 吋階梯與症狀誘發（Symptom Provocation）：上梯靠向心推進與擺盪幅度；下梯重離心減速穩定；心肺/高齡個案必記喘 RPE、心率或 SpO2 變化（結合 6MWT）！',
          en: 'Step Up/Down tests concentric clearance & eccentric lowering while monitoring Symptom Provocation (dyspnea, HR, SpO2, fatigue) via 6MWT.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（解開擺盪拖地）：病人擺盪期總是足尖拖地劃圈時，在 Problem 不要只看脛前肌無力！檢查上一分期（終末站立期）是不是「髖伸不足（Amplitude）」與「重心沒移到健側（Stability/Alignment）」，讓 CPG 根本無法啟動擺盪！',
        en: 'Clinical Pearl: Poor swing clearance often starts in Terminal Stance—insufficient trailing hip extension or failed weight-shift starves the CPG swing trigger.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（為何局部減重跑步機 BWSTT 重視步速與髖伸？）：動物與人體脊髓研究顯示，跑步機在提供安全對稱卸載與維持較佳步速下，能持續輸入「終末站立髖伸＋規律負荷/卸載週期」給脊髓 CPG；相反地，過度依賴助行器駝背雙腳碎步則會剝奪這個感覺門控訊號。',
        en: 'PGY Insight (Task-Specific Sensory CPG Input): Proper speed and trailing hip extension during treadmill or overground stepping deliver rhythmic Ia/Ib cues that drive spinal CPG patterning far better than stooped shuffling.',
      },
    },
    assessmentToolIds: ['walk10m', 'walk6m', 'tug_dt', 'fga', 'anpt_mat'],
    references: [
      {
        citation:
          'Rossignol S, Dubuc R, Gossard JP (2006). Dynamic sensorimotor interactions in locomotion. Physiol Rev, 86, 89–154; Grillner S (1985).',
        note: {
          zh: '證實終末站立期髖伸肌梭（Ia）與下肢伸肌負重感測（Ib）為脊髓 CPG 觸發擺盪期之雙重感覺門控。',
          en: 'Establishes hip-extension (Ia) and limb-unloading (Ib) sensory gating for spinal CPG stance-to-swing transition.',
        },
      },
      {
        citation:
          'Hedman LD et al. (2014) Phys Ther; Tyrell CM, Quinn L et al. (2026) JNPT, 50(2):96–107; Perry J et al. (1995) Stroke.',
        note: {
          zh: '定義步態三大支柱、ANPT 20m 步行轉彎／7 吋階梯測試流程及 10mWT 功能速度分級。',
          en: 'Defines locomotor pillars, ANPT walk/turn & step-up workflows, and 10mWT functional speed tiers.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：CPG 髖伸展與卸載雙門控原理源自 Rossignol 等 (2006)；右側 10° 與 75% 滑桿數值門檻為幫助直覺體驗感覺門控的教學概念設定。',
      en: 'Evidence: CPG sensory gating cites Rossignol et al. (2006); exact 10° and 75% slider thresholds are pedagogical teaching parameters.',
    },
    tryItActions: [
      {
        id: 'cpg_blocked',
        label: { zh: '情境 ①：中風受阻（髖伸不足＋未卸載）', en: '① CPG Blocked (Stalled Swing)' },
        badge: 'BLOCKED',
        description: {
          zh: '終末站立期髖伸只有 2° 且重心仍壓在患側（卸載 45%）：脊髓無法觸發擺盪！',
          en: 'Trailing hip ext 2° & 45% unloading keeps stance extensors locked, blocking swing.',
        },
      },
      {
        id: 'cpg_triggered',
        label: { zh: '情境 ②：解鎖 CPG 擺盪（髖伸 14° ＋ 卸載 85%）', en: '② CPG Swing Triggered' },
        badge: 'TRIGGERED',
        description: {
          zh: '拉開髖伸 ≥10° 並完成重心移轉（卸載 ≥75%），立即點亮脊髓 CPG 擺盪門控！',
          en: 'Reaching ≥10° hip ext + ≥75% unloading fires the spinal stance-to-swing switch.',
        },
      },
      {
        id: 'cpg_stairs',
        label: { zh: '任務 ③：180° 轉彎 & 7 吋階梯與症狀誘發', en: '③ Turns, Stairs & Symptoms' },
        badge: 'ADAPT',
        description: {
          zh: '切換檢視頭→軀幹轉彎順序、下階梯離心穩定與爬梯時心肺喘累紀錄（Symptom Provocation）。',
          en: 'Inspects 180° turning, eccentric step-down stability, and dyspnea/fatigue symptom provocation.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch5_q2_lab',
        prompt: {
          zh: '【CPG 感覺門控實驗題】請在左側調整兩個滑桿，使「終末站立期髖伸展 ≥ 10°」且「患側足卸載轉移 ≥ 75%」以成功點亮脊髓 CPG 擺盪期，然後按下驗證！',
          en: '[CPG Gating Lab] Adjust the sliders so Trailing Hip Extension ≥ 10° AND Unloading ≥ 75% to trigger Swing Phase, then verify!',
        },
        targetHint: {
          zh: '目標條件：終末髖伸 ≥ 10° 且 足卸載比例 ≥ 75%',
          en: 'Target: Hip Extension ≥ 10° and Limb Unloading ≥ 75%',
        },
        checkKey: 'ch5_unit2_cpg_gating',
        rationale: {
          zh: '驗證通過！訓練擺盪期跨步時，先確認終末站立期的「髖伸展幅度（Trailing limb）」與「重心卸載對齊」是否到位，才不會一直靠骨盆上提劃圈硬甩！',
          en: 'Verified! Trailing hip stretch (Ia) plus limb unloading (Ib) cleanly unlock spinal CPG swing initiation.',
        },
        conceptTag: { zh: 'Ch5：CPG 髖伸與卸載擺盪門控', en: 'Ch5: CPG Sensory Swing Gating' },
      },
      {
        type: 'mcq',
        id: 'ch5_q2_mcq',
        prompt: {
          zh: '依據 ANPT 步行＋上下 7 吋階梯分析，一位心肺與膝關節共病長者在連爬 6 階後出現呼吸急喘且右側支撐微軟腳。下列哪項記錄最能抓出完整線索？',
          en: 'During ANPT walking and 7-inch step-ups, a comorbid older adult reports dyspnea after 6 steps with slight right stance buckling. Which documentation captures both key findings?',
        },
        options: [
          {
            zh: '同時紀錄階段動作表現（上/下階梯速度與支撐穩定度不足）及「症狀誘發（Symptom Provocation：爬 6 階出現喘與 RPE↑）」，進而補測 6MWT、SpO2/HR 與下肢離心肌力',
            en: 'Document both execution phase stability/speed deficits AND Symptom Provocation (dyspnea/RPE after 6 steps), triggering 6MWT, vitals & eccentric strength testing',
          },
          {
            zh: '只需要紀錄個案會不會跳高',
            en: 'Record vertical jump height only',
          },
          {
            zh: '忽略呼吸喘主訴，只寫「個案不愛運動」',
            en: 'Ignore dyspnea and write "unmotivated"',
          },
        ],
        correctIndex: 0,
        rationale: {
          zh: 'ANPT 2026 第八大建構「症狀誘發（Symptom Provocation）」就是專門提醒治療師：除了生物力學，疼痛、頭暈、怕跌與喘累同樣是決定跨系統檢查（6MWT / 血氧）的重要線索！',
          en: 'Symptom Provocation ensures pain, dizziness, fear, and cardiopulmonary fatigue guide systems-level testing like 6MWT and vitals.',
        },
        conceptTag: { zh: 'Ch5：階梯離心控制與症狀誘發紀錄', en: 'Ch5: Step Control & Symptom Provocation' },
      },
    ],
  },
  {
    id: 3,
    code: '03',
    shortTitle: { zh: '伸手抓握與操作耦合', en: 'REACH & GRASP' },
    title: {
      zh: '伸手、抓握與物件操作：Transport · Preshaping · 預測性握力耦合',
      en: 'Reach, Grasp & Manipulate: Transport, Preshaping, Grip-Load & ANPT Cup Task',
    },
    subtitle: {
      zh: '整合 ANPT 標準 6 吋取杯倒物任務、BBT 與 FMA-UE：看懂為何中風一拿杯子就軀幹前傾，或手指感覺差就捏爆紙杯！',
      en: 'Link Jeannerod Transport–Preshaping & Johansson Grip-Load coupling with ANPT cup-pour analysis, BBT, and FMA-UE.',
    },
    overview: {
      summary: {
        zh: '伸手抓物絕非先伸手再張手兩段式，而是「運輸（Transport：單峰平順鐘形速度）」與「預塑形（Preshaping：虎口在移動約 60–75% 處預先達最大張開）」同步平行耦合，再透過「Grip-Load 力量耦合」依照物品重量材質預測握力舉起。中風個案常因遠端協同而出現多峰抖動（平順度下降）、軀幹前傾代償（排列偏離），臨床搭配 ANPT 取杯觀察 ＋ BBT ＋ FMA-UE 即可全面定性又定量。',
        en: 'Reaching couples proximal Transport (smooth bell-shaped velocity) with distal Preshaping (peak grip aperture at ~60–75% reach) and predictive Grip-Load force scaling. Post-stroke patients show multi-peak jerkiness, delayed preshaping, and compensatory trunk forward lean—captured clinically via ANPT cup-pour MAT + BBT + FMA-UE.',
      },
      keyPoints: [
        {
          zh: 'Transport（運輸）× Preshaping（預塑形）：正常虎口大小隨杯寬預調且與伸手進度耦合；中風後「虎口遲遲張不開（FMA-UE 伸腕張指分數低）」，拖慢整體時序與時機。',
          en: 'Coupled Transport & Preshaping peak aperture at 60–75%; impaired finger extension delays grasp timing.',
        },
        {
          zh: '軀幹前傾排列代償：當伸肘角度受限時，大腦改用軀幹前傾把整隻手送過去摸杯子（Levin 2004）。適當限制軀幹能逼出真實伸肘恢復！',
          en: 'Forward trunk lean compensates for limited elbow extension/shoulder flexion; targeted trunk restraint restores arm recovery.',
        },
        {
          zh: '上肢評估黃金三角（零重疊）：ANPT MAT 6 吋取杯倒物（看策略品質）＋ BBT 箱塊測試（UGY 核心：60 秒抓握釋放效率）＋ FMA-UE（PGY 進階：協同脫離與選擇性）。',
          en: 'UE Assessment Triad: ANPT MAT cup-pour (strategy quality) + BBT (activity speed) + FMA-UE (synergy/selectivity impairment).',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（BBT ＋ MAT）：寫上肢 Progress Note 時，把定量的「右手 BBT 由 14 塊進步至 21 塊（超過 MDC 5.5 塊）」與定性的「取杯時軀幹前傾排列減少、速度更平順」寫在一起，說服力瞬間倍增！',
        en: 'Clinical Pearl: Pair quantitative BBT gains (e.g., 14→21 blocks, exceeding 5.5-block MDC) with qualitative MAT improvements in trunk alignment and smoothness.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（FMA-UE 分層決策）：當個案 FMA-UE 40+ 分且開始出現遠端伸腕張指萌芽時，應於任務導向中適度限制軀幹前傾以推進真實動作恢復（Recovery）；但若 FMA-UE <15 分且慢性重度協同無手部功能時，過久執著只練單手抓握會讓人挫敗，宜同步納入雙手輔助與環境輔具代償目標！',
        en: 'PGY Insight (FMA-UE Stratified Decision): Moderate FMA-UE (e.g., ≥35–40) favors trunk-restrained recovery of elbow/hand coupling, whereas persistently severe FMA-UE (<15) warrants earlier bimanual/assistive compensation.',
      },
    },
    assessmentToolIds: ['anpt_mat', 'bbt', 'fma_ue', 'brunnstrom_mas'],
    references: [
      {
        citation:
          'Jeannerod M (1984) J Mot Behav; Johansson RS & Westling G (1984) Exp Brain Res; Johansson RS & Edin BB (1993) Biomed Res; Levin MF et al. (2004) Phys Ther; Michaelsen SM & Levin MF (2004) Stroke.',
        note: {
          zh: '建立 Transport–Preshaping 耦合、預測性 Grip-Load 握力控制與中風軀幹代償評定量測依據。',
          en: 'Establishes Transport–Preshaping coupling, predictive grip-load control, and stroke trunk compensation.',
        },
      },
      {
        citation:
          'Mathiowetz V et al. (1985) AJOT (BBT); Chen HM et al. (2009) Arch Phys Med Rehabil; Fugl-Meyer AR et al. (1975); Gladstone DJ et al. (2002) FMA-UE; Quinn et al. (2021) Cup-Pour Protocol.',
        note: {
          zh: '支撐 BBT 粗大靈巧度常模與 MDC（Chen 等 2009 約 5.5 塊/分）、FMA-UE 協同分層及 ANPT 標準超臂長 6 吋取杯倒物流程。',
          en: 'Supports BBT norms/MDC (~5.5 blocks/min, Chen 2009), FMA-UE impairment stratification, and the ANPT cup-pour protocol.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：單峰鐘形速度、60–75% 預塑形峰值及 Grip-Load 平行控制源自 Jeannerod 與 Johansson；左側圖示曲線為幫助對照偏差的教學模擬模型。',
      en: 'Evidence: Bell-shaped velocity, 60–75% aperture peak, and grip-load coupling follow Jeannerod & Johansson; curves are illustrative simulations.',
    },
    tryItActions: [
      {
        id: 'reach_normal',
        label: { zh: '模式 ①：正常運輸＋預塑形耦合', en: '① Normal Transport & Preshape' },
        badge: 'COUPLED',
        description: {
          zh: '觀察單峰鐘形速度曲線與 ~70% 時程的虎口最大張開完美配合。',
          en: 'Single-peak bell velocity synchronized with ~70% grip aperture peak.',
        },
      },
      {
        id: 'reach_stroke',
        label: { zh: '模式 ②：中風軀幹代償（切換限制開關）', en: '② Stroke + Trunk Restraint' },
        badge: 'COMPENSATE',
        description: {
          zh: '見識多波峰不平順曲線，並試著切換「限制軀幹代償」看看遠端伸肘如何被誘發！',
          en: 'Shows multi-peak jerky curve and how trunk restraint compels selective arm extension.',
        },
      },
      {
        id: 'reach_sensory',
        label: { zh: '模式 ③：感覺缺損（握力捏爆／滑落）', en: '③ Sensory Grip-Load Error' },
        badge: 'GRIP-LOAD',
        description: {
          zh: '切換至 Johansson 握力曲線，看懂為何手指麻木者一拿起軟紙杯或放回桌面就失準！',
          en: 'Illustrates predictive grip-load overshoot and jerky release when tactile feedback is lost.',
        },
      },
    ],
    quizItems: [
      {
        type: 'matching',
        id: 'ch5_q3_match',
        prompt: {
          zh: '【伸手抓握機轉 ↔ 臨床觀察配對題】將左側四個動作控制機轉，配對至右側取杯倒物時觀察到的具體表現！',
          en: '[Reach & Grasp Matching] Match each mechanism on the left with its cup-pour clinical observation.',
        },
        pairs: [
          {
            id: 'rg_trans',
            left: { zh: 'Transport（運輸平順度）', en: 'Transport Smoothness' },
            right: { zh: '伸手速度多波峰抖動不順（Smoothness↓）', en: 'Multi-peak jerky velocity toward cup' },
          },
          {
            id: 'rg_pre',
            left: { zh: 'Preshaping（預塑形時序）', en: 'Preshaping Timing' },
            right: { zh: '手還沒張開到杯寬，撞到杯緣才勉強扳開', en: 'Delayed aperture opening bumping cup rim' },
          },
          {
            id: 'rg_grip',
            left: { zh: 'Grip-Load Coupling（握力預測）', en: 'Grip-Load Scaling' },
            right: { zh: '指尖感覺差，一舉起就把軟紙杯捏變形或滑掉', en: 'Crushing paper cup or slipping from poor tactile scaling' },
          },
          {
            id: 'rg_trunk',
            left: { zh: 'Alignment（軀幹排列代償）', en: 'Trunk Alignment Compensation' },
            right: { zh: '伸肘不夠，用整塊軀幹前傾靠過去摸杯子', en: 'Excessive forward trunk lean substituting elbow extension' },
          },
        ],
        rationale: {
          zh: '把伸手倒杯拆成運輸、預塑形、握力縮放與排列代償四個層次，寫上肢病歷就不再只有「手部功能不好」！',
          en: 'Decomposing reach into transport, preshaping, grip-load scaling, and trunk alignment guides exact UE Plans.',
        },
        conceptTag: { zh: 'Ch5：伸手抓握四機轉與取杯觀察', en: 'Ch5: Reach & Grasp Mechanisms' },
      },
      {
        type: 'mcq',
        id: 'ch5_q3_mcq',
        prompt: {
          zh: '在亞急性中風上肢評估中，結合使用 ANPT 取杯倒物觀察、BBT 箱塊測試與 FMA-UE 的最大臨床優勢為何？',
          en: 'What is the key advantage of combining ANPT cup-pour analysis, BBT, and FMA-UE for subacute stroke UE evaluation?',
        },
        options: [
          {
            zh: '三者測的是完全重複的同一種東西，選一個寫就好',
            en: 'All three measure the exact same thing; pick any one',
          },
          {
            zh: '三層互補：ANPT 取杯抓出動作質性策略（軀幹代償與平順度）、BBT 量化粗大抓握操作效率、FMA-UE 定位背後協同與手指選擇性損傷，共組完整推理鏈',
            en: 'Triad synergy: ANPT captures movement quality (Strategy), BBT quantifies gross dexterity (Activity), and FMA-UE pinpoints synergy/selectivity (Impairment)',
          },
          {
            zh: 'BBT 只能用來測下肢腳趾抓物',
            en: 'BBT only measures toe grasping',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '這正是 Tyrell 等 (2026 JNPT) 強調「MAT 動作分析 ＋ 標準化量化量表並用」的最佳臨床示範！',
          en: 'Exemplifies Tyrell et al. (2026) pairing qualitative MAT movement analysis with standardized quantitative outcome measures.',
        },
        conceptTag: { zh: 'Ch5：MAT 與 BBT/FMA-UE 互補推理', en: 'Ch5: Triad UE Assessment' },
      },
    ],
  },
  {
    id: 4,
    code: '04',
    shortTitle: { zh: 'MAT 2026 與 3D 接軌', en: 'ANPT MAT 2026' },
    title: {
      zh: 'ANPT MAT (2026) 臨床整合：8 大建構 × 退階/進階處方 × 3D-MAT 接軌',
      en: 'ANPT MAT (2026) Clinical Synthesis: 8 Constructs, Regressions/Progressions & 3D Lab Bridge',
    },
    subtitle: {
      zh: '將前三單元深挖的 Motor Control 機轉，統一轉譯為與 PT-3D-MAT 完全同步的 8 大標準語言與退階／進階處方！',
      en: 'Translate motor control mechanisms into the 8 standardized ANPT (2026) constructs and Figure 1 Regressions/Progressions.',
    },
    overview: {
      summary: {
        zh: '美國神經物理治療學會（ANPT）於 2021 提出架構、並於 2026 (JNPT) 經過臨床實證回饋更新為通用的 8 大可觀察建構：速度、幅度、排列、垂直度、穩定度、平順度、時序與時機、症狀誘發。本單元把這些詞彙與退階（Regression）／進階（Progression）邏輯完全對齊「PT-3D-MAT」實作系統，讓大家無論寫病歷或進 3D 骨架實驗室都使用同一套專業語言。',
        en: 'Tyrell et al. (2026 JNPT) refined ANPT MAT into 8 observable constructs (Speed, Amplitude, Alignment, Verticality, Stability, Smoothness, Sequencing & Timing, Symptom Provocation) paired with systematic Task/Environmental Regressions and Progressions—aligned identically with the companion PT-3D-MAT 3D Lab.',
      },
      keyPoints: [
        {
          zh: '8 大可觀察建構（100% 對齊 3D-MAT）：速度、幅度、排列、垂直度＋穩定度（合稱姿勢控制）、平順度＋時序與時機（合稱協調）、症狀誘發。',
          en: '8 Constructs: Speed, Amplitude, Alignment, Postural Control (Verticality + Stability), Coordination (Smoothness + Sequencing & Timing), Symptom Provocation.',
        },
        {
          zh: '任務退階／進階與協助順序（2026 Figure 1）：無法完成任務時先給至少 1 項「退階」（順序：① 口頭提示 → ② 觸覺提示 → ③ 實體協助，或調高椅面/放寬 BoS）；輕鬆完成時給「進階」（窄 BoS / 轉頭 / 雙重任務 / 移動環境）。',
          en: 'Apply ≥1 Regression when limited (cueing hierarchy: Verbal → Tactile → Physical assist) and ≥1 Progression when baseline succeeds.',
        },
        {
          zh: '假說與量化量表並行：MAT 負責於 4 階段抓出動作問題來「提出假說」，再去選用 5xSTS / 10mWT / 6MWT / BBT / FMA-UE 來確認並量化追蹤！',
          en: 'MAT generates impairment hypotheses across 4 movement phases, while 5xSTS / 10mWT / 6MWT / BBT / FMA-UE quantify change.',
        },
      ],
      clinicalPearl: {
        zh: '病歷寫作總檢查：寫完 Mobility 或上肢 Strategy 時，檢查是否回答了「在哪一個階段（準備/起始/執行/終止）？出現哪一項 8 大建構偏差？用了什麼退階或進階條件？」——做到這三點，病歷就具備清楚完整的臨床推理結構！',
        en: 'Charting Check: Specify WHICH phase (Prep/Init/Exec/Term), WHICH construct deviated, and WHICH Regression/Progression graded the Plan.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（為何 2026 JNPT 把 11 建構精簡為 8 建構？）：經過 30 位神經 PT 定性共識調查，研究者刪除了易與其他項目重疊的「對稱性 Symmetry」（改為於速度、幅度、排列中分別觀察左右對稱），移除偏向結果而非過程觀察的「準確度 Accuracy」，並因臨床觀察很難硬切「順序 Sequencing vs. 時機 Timing」而將兩者合併為「時序與時機 Sequencing & Timing」——同時開放如「躺到坐」等通用日常任務！',
        en: 'PGY Academic Insight (2021→2026 Evolution): Based on 30 neurologic PTs, Tyrell et al. (2026) removed redundant Symmetry & outcome-like Accuracy, merged Sequencing + Timing, and launched the Universal MAT beyond the original 6 core tasks.',
      },
    },
    assessmentToolIds: ['anpt_mat', 'bbt', 'fma_ue', 'sts', 'walk10m'],
    references: [
      {
        citation:
          'Tyrell CM, Judd D, Riley N, Hedman LD, Kleinschmidt L, Doyle L, Lambert M, Quinn L (2026). Movement Analysis of Tasks: An Update From the Academy of Neurologic Physical Therapy’s Taskforce. JNPT, 50(2):96–107.',
        note: {
          zh: '發表 2026 更新版 8 大建構、Universal MAT 通用分析框架及 Figure 1 任務／環境退階與進階圖譜。',
          en: 'Updates constructs from 11 to 8, introduces Universal MAT, and formalizes Progression/Regression frameworks.',
        },
      },
      {
        citation:
          'Quinn L et al. (2021). A Framework for Movement Analysis of Tasks. Phys Ther, 101(9):pzab154 & Supplementary Worksheets.',
        note: {
          zh: '建立 6 大核心任務標準化指令與「If no, consider evaluating...」系統假說工作表。',
          en: 'Establishes standardized 6-core-task prompts and impairment hypothesis worksheets.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：8 大建構定義、協助順序與退階/進階框架完全依循 Quinn (2021) 與 Tyrell (2026 JNPT)；左側互動速查卡與延伸預覽為教學整理模型。',
      en: 'Evidence: Constructs, cueing order & variations directly match Quinn (2021) & Tyrell (2026 JNPT); interactive explorer is an instructional tool.',
    },
    tryItActions: [
      {
        id: 'mat_constructs',
        label: { zh: '視角 ①：2026 八大可觀察建構速查', en: '① 8 Constructs Explorer' },
        badge: '8 ITEMS',
        description: {
          zh: '點選任一建構詞彙，立刻對照定義、臨床觀察範例與 ANPT 假說檢查方向！',
          en: 'Click any construct for exact definition, clinical observation, and linked impairment hypotheses.',
        },
      },
      {
        id: 'mat_variations',
        label: { zh: '視角 ②：任務退階 vs. 任務進階圖譜', en: '② Regression / Progression' },
        badge: 'FIG. 1',
        description: {
          zh: '切換 Task vs. Environment 軸線，掌握「口頭→觸覺→實體」與從封閉跨向開放環境的處方階梯。',
          en: 'Toggle Task vs. Environmental axes and the Verbal → Tactile → Physical assistance ladder.',
        },
      },
      {
        id: 'mat_bridge_3d',
        label: { zh: '視角 ③：進階選修 PT-3D-MAT 接軌', en: '③ Elective PT-3D-MAT Bridge' },
        badge: '3D LAB',
        description: {
          zh: '說明如何將本章的 4 階段 × 8 建構進一步帶入課後自由選修之 PT-3D-MAT 雙骨架影片分析練習！',
          en: 'Previews how Ch 5 prepares learners who opt into the elective PT-3D-MAT 3D skeleton video practice.',
        },
      },
    ],
    quizItems: [
      {
        type: 'audit',
        id: 'ch5_q4_audit_mat',
        caseTitle: {
          zh: '【病歷除錯 ①】把模糊「走路怪怪、怕階梯」升級為 ANPT 8 建構與進退階處方',
          en: '[SOAP Audit ①] Upgrading vague gait/stair notes using ANPT 8 constructs',
        },
        noteRows: {
          O: {
            zh: '10mWT 0.58 m/s；ANPT 步行執行期右單腳支撐排列出現骨盆下垂且右腳擺盪平順度頓挫，180° 轉彎速度劇降；上下 7 吋階梯需扶雙手且第 5 階主訴喘（RPE 15/20）。',
            en: '10mWT 0.58 m/s; execution phase shows right pelvic drop (alignment), jerky swing (smoothness), marked 180° turn slowdown, and step-up dyspnea (RPE 15/20).',
          },
          Problem: {
            zh: '1. 走路看起來怪怪的。 2. 爬樓梯很慢又怕。 3. 不知道為什麼會喘。（缺乏 ANPT 建構連結、階段定位與症狀誘發分析）',
            en: '1. Walks funny. 2. Slow & scared on stairs. 3. Unknown shortness of breath.',
          },
          Goal: {
            zh: '3 週內於單手扶把退階下穩定上完 8 階無明顯喘累（RPE ≤12），並改善轉彎連貫性使 10mWT 達 ≥0.75 m/s。',
            en: 'In 3 wks, ascend 8 steps with single-rail Regression at RPE ≤12 and improve 10mWT to ≥0.75 m/s.',
          },
          Plan: {
            zh: '以「單手扶把＋降階慢速」先訓練離心/向心控制（任務退階），待耐力與穩定提升後逐步撤除扶把並加入轉頭步行（任務進階），併做 6MWT 與 SpO2 監測。',
            en: 'Single-rail/slower-speed Regression for step control, progressing by removing rail & adding head-turns, paired with 6MWT/SpO2 monitoring.',
          },
        },
        brokenRow: 'Problem',
        fixOptions: [
          {
            zh: '① 功能受限：平地步行減速、180° 轉彎頓挫與爬階梯受限（10mWT 0.58 m/s、爬 5 階喘 RPE 15/20）due to 動態姿勢與步態控制不足（multisystem）及登階症狀誘發；② 姿勢與動作分析：執行期單腳穩定度／排列偏離（骨盆下垂）與擺盪平順度頓挫，須進一步假說驗證右髖外展/離心肌力、終末髖伸（CPG）與 6MWT 心肺耐力',
            en: '① Functional: slow level gait, 180° turn lag & limited stairs (10mWT 0.58 m/s, step dyspnea RPE 15/20) due to impaired dynamic postural/locomotor control (multisystem) & exertional symptom provocation; ② Postural & motor analysis: execution-phase single-limb alignment/stability deficit (pelvic drop) & jerky swing smoothness, warranting hypothesis testing of right hip abductor/eccentric strength, trailing hip ext (CPG) & 6MWT endurance',
          },
          {
            zh: '只保留「走路看起來怪怪的」並刪除心肺 6MWT 與階梯目標',
            en: 'Keep "walks funny" and omit 6MWT/stair goals',
          },
          {
            zh: '寫成「個案故意走得很慢」',
            en: 'Write "patient intentionally walks slowly"',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: '把 O 欄的階段（執行期）、建構（排列、穩定度、平順度、速度、症狀誘發）完整連進 Problem 的因果與假說方向，就跟底下有退階與進階的 Plan 天衣無縫呼應！',
          en: 'Connecting phase, specific ANPT constructs (Alignment, Smoothness, Speed, Symptom Provocation), and targeted tests unites O with Goals & Plan.',
        },
        conceptTag: { zh: 'Ch5：ANPT 8 建構融入 SOAP 除錯', en: 'Ch5: ANPT Constructs in SOAP' },
      },
      {
        type: 'audit',
        id: 'ch5_q4_audit_reach',
        caseTitle: {
          zh: '【病歷除錯 ②】上肢伸手抓握：忽略 BBT/FMA-UE 與放任軀幹代償的 Plan',
          en: '[SOAP Audit ②] UE Reach & Grasp Plan neglecting trunk compensation',
        },
        noteRows: {
          O: {
            zh: 'ANPT 取杯倒物：起始期右肩早聳且執行期以大幅軀幹前傾排列代償完成觸杯，手部預塑形延遲且速度曲線不平順；右手 BBT 14 塊/分、FMA-UE 36/66（屈曲協同綁定、主動手指張開差）。',
            en: 'ANPT cup-pour: early scapular hike, large forward trunk lean compensation (Alignment), delayed preshaping & jerky transport; BBT 14/min, FMA-UE 36/66.',
          },
          Problem: {
            zh: '① 功能受限：右手拿杯與操作效率顯著受限並伴過度軀幹前傾代償（BBT 14 塊）due to 上肢運輸平順度與預塑形不足；② 單系統動作損傷：運輸平順度與伸肘／張指釋放控制受限 due to 上肢屈曲協同綁定與選擇性控制不足（FMA-UE 36/66）。',
            en: '① Functional: impaired UE reach/dexterity with trunk lean compensation (BBT 14) due to poor transport smoothness & delayed preshaping; ② Motor impairments: transport & elbow/finger release deficits due to flexor synergy coupling & poor selectivity (FMA-UE 36/66).',
          },
          Goal: {
            zh: '3 週內於抑制過度軀幹前傾下完成 6 吋取杯倒物，並使右手 BBT 進步至 ≥20 塊/分（超越 MDC ≥6 塊）。',
            en: 'In 3 wks, pour cup cleanly without excessive trunk lean and improve right BBT to ≥20 blocks/min (exceeding 5.5-block MDC).',
          },
          Plan: {
            zh: '完全不要管右手的遠端伸肘與手指張開，只教病人把腰彎得更低、更用力甩肩膀把水杯撞過來就好。',
            en: 'Ignore right elbow/hand training; instruct patient to bend trunk lower and fling shoulder harder to drag cup.',
          },
        },
        brokenRow: 'Plan',
        fixOptions: [
          {
            zh: '適度給予軀幹靠背／輕度限制代償（先退階縮短杯距與放寬口徑），誘發運輸期主動肩前屈＋伸肘平順度及提早手部預塑形張開，並搭配密集功能取物與箱塊操作練習以提升真實動作恢復',
            en: 'Provide mild trunk restraint/support (initially regressing cup distance/diameter) to compel smooth shoulder-elbow transport and earlier hand preshaping, paired with task-oriented cup & BBT practice for recovery',
          },
          {
            zh: '停止所有右手復健，每天只綁 5 公斤沙包在手腕上',
            en: 'Halt right-hand rehab and strap 5-kg wrist weights only',
          },
          {
            zh: '改練下肢深蹲 100 下',
            en: 'Switch exclusively to 100 lower-limb squats',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: 'FMA-UE 尚有 36 分（具中度恢復潛力）！放任大幅軀幹前傾只會把代償固化、扼殺外側皮質脊髓束的遠端恢復機會；透過縮短距離退階＋限制軀幹代償，才是科學的現代上肢處方。',
          en: 'With moderate FMA-UE (36/66), initial distance Regression plus mild trunk restraint promotes true arm recovery rather than entrenched trunk compensation.',
        },
        conceptTag: { zh: 'Ch5：上肢取杯＋BBT＋FMA-UE 處方呼應', en: 'Ch5: Trunk-Restrained Reach Plan' },
      },
    ],
  },
  {
    id: 5,
    code: '05',
    shortTitle: { zh: '移動抓握實戰拼裝', en: 'CASE CHALLENGE' },
    title: {
      zh: 'Ch 5 實戰：STS/床邊 · 步態/階梯 · 取杯/BBT 推理拼裝 ＋ 課前提問單',
      en: 'Ch 5 Ward Challenge: STS · Gait/Stairs · Reach/Grasp & Question Sheet',
    },
    subtitle: {
      zh: '整合 Motor Control 機轉、ANPT 8 大建構與 BBT/FMA-UE/5xSTS/10mWT/6MWT，完成 3 位個案拼裝與去識別化提問單！',
      en: 'Synthesize motor control mechanisms, ANPT 8 constructs, and quantitative outcomes across 3 cases + anonymized Question Sheet.',
    },
    overview: {
      summary: {
        zh: '壓軸演練三大臨床核心任務：① 亞急性中風 STS 動量轉換失敗＋翻身坐起（椅高／足位任務退階）、② 中風／高齡步態與 7 吋階梯（CPG 髖伸卸載不足＋喘累症狀誘發）、③ 中風上肢取杯倒水（Transport/Preshaping 解耦＋軀幹代償＋BBT 14 塊＋FMA-UE 36/66），並於最後對齊選修延伸之 PT-3D-MAT 共通語言！',
        en: 'Synthesizes 3 core vignettes (STS/bed mobility, Gait CPG & 7-inch stairs, Reach/cup-pour with BBT & FMA-UE) aligned with the optional PT-3D-MAT 3D practice site.',
      },
      keyPoints: [
        {
          zh: '每位個案皆練習將「Motor Control 機轉（動量／CPG／預塑形）」與「ANPT 2026 8 大建構＋退階進階」融進病歷。',
          en: 'Unites motor control mechanisms with ANPT 2026 8 constructs and Regression/Progression design.',
        },
        {
          zh: '完成後記得於下方使用相同 KPT*** / PGY** 匿名代號提交課前提問單與自己的 Problems List 分析！',
          en: 'Submit your anonymized KPT***/PGY** Question Sheet and Q2 Problem Analysis reflection below.',
        },
      ],
      clinicalPearl: {
        zh: '雙站串聯提醒：本章學完的「四階段 × 八大建構 × 退階進階」用語，與您課後自由選修 PT-3D-MAT 系統練習 3D 雙骨架比對時看到的詞彙完全一致！',
        en: 'Dual-Site Bridge: All 4 phases and 8 constructs mastered here transfer word-for-word to the optional PT-3D-MAT 3D skeleton practice platform.',
      },
    },
    assessmentToolIds: [
      'anpt_mat',
      'sts',
      'walk10m',
      'walk6m',
      'tug_dt',
      'fga',
      'bbt',
      'fma_ue',
      'bi_fim',
    ],
    references: [
      {
        citation:
          'Tyrell CM, Quinn L et al. (2026) JNPT 50(2):96–107; Quinn L et al. (2021) Phys Ther; Schenkman M et al. (1990) Phys Ther.',
        note: {
          zh: '支撐跨任務 MAT 四階段八大建構觀察與坐到站／階梯／取杯標準臨床推理架構。',
          en: 'Supports cross-task ANPT MAT observation and STS/step/cup-pour reasoning.',
        },
      },
      {
        citation:
          'Rossignol S et al. (2006) Physiol Rev; Jeannerod M (1984); Mathiowetz et al. (1985) BBT; Gladstone et al. (2002) FMA-UE.',
        note: {
          zh: '支撐步態 CPG 門控、伸手運輸預塑形與 BBT / FMA-UE 上肢定量追蹤標準。',
          en: 'Supports gait CPG gating, reach coupling, and BBT/FMA-UE upper-limb outcome tracking.',
        },
      },
    ],
    simulationNote: {
      zh: '個案性質聲明：本單元 3 位跨任務個案（STS/床邊、步態/階梯、伸手倒杯）為綜合臨床文獻編寫之「虛擬教學示範個案」（Synthetic Teaching Vignettes），非真實病人病歷。',
      en: 'Case Disclaimer: These 3 cases are synthetic teaching vignettes modeled on clinical frameworks, not real patient records.',
    },
    tryItActions: [],
    quizItems: [],
  },
];
