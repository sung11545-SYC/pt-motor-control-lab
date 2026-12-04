import type { PathologyId, PathologyPreset } from '../types/lab';

export const PATHOLOGY_PRESETS: Record<PathologyId, PathologyPreset> = {
  stroke: {
    id: 'stroke',
    name: { zh: '亞急性中風偏癱', en: 'Subacute Stroke (Hemiparesis)' },
    lesionSite: { zh: '左側皮質脊髓束 / 大腦中動脈區域（右側偏癱）', en: 'Left Corticospinal Tract / MCA Territory (Right Hemiparesis)' },
    primarySubsystem: { zh: 'APA 延遲與患側遠端動作策略缺損', en: 'Delayed APA & Paretic Ankle Strategy Deficit' },
    viewPlane: 'sagittal',
    weightDistribution: { left: 72, right: 28 },
    sensoryWeights: { somato: 42, vestibular: 22, visual: 36 },
    spvTiltDeg: 2,
    svvTiltDeg: 0,
    apaDelayMs: 55,
    oscillationGain: 1.4,
    dualTaskCostPct: 26,
    clinicalHallmarks: [
      { zh: '承重高度偏重健側（健側左腳 72% / 患側右腳 28%）', en: 'Asymmetric weight-bearing (72% sound left / 28% paretic right)' },
      { zh: '主動抬手時 APA 延遲至 +55 ms（軀幹易前扯）', en: 'Delayed APA (+55 ms after arm onset)' },
      { zh: '患側蹠屈/背屈力矩不足，過度依賴健側與視覺', en: 'Weak paretic ankle torque; visual dependency' },
    ],
    whatHappensOnTest: {
      baseline: {
        zh: '站立呈現明顯重心左偏（健側），右腳（患側）僅負擔 28% 體重。',
        en: 'Static stance shifts CoM toward sound left leg; paretic right leg accepts only 28% load.',
      },
      mctsib4: {
        zh: '軟墊閉眼時因高度依賴視覺補償且患側體感覺弱，擺動明顯放大。',
        en: 'Removing vision on foam significantly increases sway due to visual reliance.',
      },
      pull: {
        zh: '向後干擾時健側率先跨步代償，患側踝策略徵召延遲。',
        en: 'Sound leg dominates stepping response; paretic ankle firing lags.',
      },
      dualtask: {
        zh: '加上連續減 7 後，患側承重進一步退縮，DTC 達 +26%。',
        en: 'Cognitive load further reduces paretic loading; DTC climbs to +26%.',
      },
      passive_correct: {
        zh: '引導重心移向患側時無主動抵抗，但患側膝髖容易出現屈曲或過度伸直鎖死。',
        en: 'No active pushing resistance, though paretic knee shows buckling or hyperextension.',
      },
    },
    ptIntervention: {
      title: { zh: '患側承重轉移＋外在目標導向伸手（APA 再訓練）', en: 'Forced Paretic Weight-Shift & Goal-Directed Reaching' },
      strategy: {
        zh: '利用墊高健側或限制性承重訓練強迫患側載重至 50%，並搭配可預測的快速伸手目標誘發提前 APA 啟動。',
        en: 'Use constrained weight-shift onto paretic limb and predictable fast reaching targets to rebuild feedforward APA.',
      },
      effectSummary: {
        zh: '患側（右側）承重提升至 46%（左 54% / 右 46%），APA 提前量恢復至 -35 ms！',
        en: 'Paretic right loading improves to 46% (54% L / 46% R) and APA shifts earlier toward -35 ms.',
      },
    },
  },
  pusher: {
    id: 'pusher',
    name: { zh: '推擠症候群 (Pusher)', en: 'Pusher Syndrome (Lateropulsion)' },
    lesionSite: { zh: '後外側視丘 / 島葉皮質（體位感知中樞）', en: 'Posterolateral Thalamus / Insular Cortex' },
    primarySubsystem: { zh: '體位垂直感（SPV）歪斜但視覺垂直感（SVV）完好', en: 'SPV-SVV Dissociation (SPV Tilted ~18°, SVV 0°)' },
    viewPlane: 'coronal',
    weightDistribution: { left: 82, right: 18 },
    sensoryWeights: { somato: 65, vestibular: 20, visual: 15 },
    spvTiltDeg: 18,
    svvTiltDeg: 0,
    apaDelayMs: 45,
    oscillationGain: 1.6,
    dualTaskCostPct: 24,
    clinicalHallmarks: [
      { zh: '健側肢體「主動推向患側」（並非單純癱瘓倒下）', en: 'Active pushing with non-paretic limbs toward paretic side' },
      { zh: 'SPV 往病灶同側（即健側）傾斜 ~18°：坐直時大腦卻覺得自己快倒向健側！', en: 'SPV tilted ~18° ipsilesionally (toward sound side); true vertical feels like falling to sound side' },
      { zh: 'SVV 維持 0°：視覺仍能正確分辨門框、牆角是不是垂直的', en: 'SVV intact (~0°): visual judgment of true vertical remains accurate' },
    ],
    whatHappensOnTest: {
      baseline: {
        zh: '冠狀面可見個案健側手腳用力蹬撐，把軀幹主動推向患側（左側傾斜 ~18°）。',
        en: 'Coronal view shows strong non-paretic extension actively pushing trunk ~18° toward paretic side.',
      },
      mctsib4: {
        zh: '閉眼移除唯一正確的視覺垂直參考（SVV）後，體位歪斜更惡化。',
        en: 'Closing eyes eliminates intact visual vertical reference, worsening lateropulsion.',
      },
      pull: {
        zh: '往健側輕拉會立刻誘發強烈反射性頂抗，難以平順轉移重心。',
        en: 'Pulling toward sound side triggers abrupt extensor resistance.',
      },
      dualtask: {
        zh: '分心談話時，因無法意識性運用視覺對齊，推擠角度再度惡化。',
        en: 'Distraction prevents conscious visual alignment, increasing push angle.',
      },
      passive_correct: {
        zh: '⚠️ 治療師硬推回 0° 時出現強烈抗拒（SCP Scale 陽性）！大腦誤判自己正倒向健側而更猛力推。',
        en: '⚠️ Passive correction to 0° triggers intense resistance! Brain perceives falling toward sound side and pushes harder.',
      },
    },
    ptIntervention: {
      title: { zh: '視覺垂直線索主動對齊（SVV Cueing）', en: 'Visual Vertical Cueing & Active Self-Alignment' },
      strategy: {
        zh: '停止硬推！讓個案看著門框、垂線或鏡中垂直標記，用健側手主動伸向健側目標物並對齊垂直線。',
        en: 'Stop passive pushing. Cue patient to compare posture against a doorframe/mirror vertical line and actively reach toward sound side.',
      },
      effectSummary: {
        zh: '個案透過完整 SVV 主動調回 3° 內垂直線，健側推擠抗力大幅下降！',
        en: 'Intact SVV guides active realignment within 3° of true vertical with minimal resistance.',
      },
      avoidWarning: {
        zh: '禁忌：切勿兩人合力硬把個案壓回中線或單純口頭喊「坐直」，只會加劇抗拒！',
        en: 'Avoid: Forceful passive correction to midline or verbal-only commands without visual reference.',
      },
    },
  },
  parkinson: {
    id: 'parkinson',
    name: { zh: '巴金森氏症 (PD)', en: "Parkinson's Disease" },
    lesionSite: { zh: '黑質紋狀體多巴胺路徑（基底核）', en: 'Substantia Nigra / Basal Ganglia' },
    primarySubsystem: { zh: '自動化步幅縮小、LOS 縮減與反應性跨步不足', en: 'Hypometric Stepping, Reduced LOS & Dual-Task Loss' },
    viewPlane: 'sagittal',
    weightDistribution: { left: 50, right: 50 },
    sensoryWeights: { somato: 55, vestibular: 20, visual: 25 },
    spvTiltDeg: 0,
    svvTiltDeg: 0,
    apaDelayMs: 40,
    oscillationGain: 1.2,
    dualTaskCostPct: 38,
    clinicalHallmarks: [
      { zh: '屈曲駝背姿勢（Stooped）使起始 CoM 偏前、可用 LOS 嚴重縮小', en: 'Stooped posture shifts resting CoM anteriorly, shrinking LOS' },
      { zh: 'Pull Test 出現多步小碎步後退（Retropulsion）甚至需要抱接', en: 'Pull Test produces hypometric retropulsion / inability to arrest fall' },
      { zh: '自動化控制喪失，雙重任務成本（DTC%）極高', en: 'Severe Dual-Task interference (+38%) due to loss of automaticity' },
    ],
    whatHappensOnTest: {
      baseline: {
        zh: '軀幹微前屈，膝微彎，靜態擺動看似不高，但向後方向穩定極限極窄。',
        en: 'Flexed posture shifts resting CoM forward; posterior LOS margin is critically small.',
      },
      mctsib4: {
        zh: '因中樞本體覺處理閾值變鈍，在軟墊閉眼時需要更大幅度才感覺到偏移。',
        en: 'Blunted kinesthetic scaling delays corrective responses on foam EC.',
      },
      pull: {
        zh: 'Pull Test 向後一拉即出現連續 4–5 小碎步後退（Retropulsion），無法一步煞住！',
        en: 'Pull Test triggers festinating/hypometric backward steps (retropulsion) failing to catch CoM.',
      },
      dualtask: {
        zh: '🚨 加上 100 減 7 時步伐／姿勢立刻卡頓或明顯退化（DTC +38%），典型 Stops Walking When Talking。',
        en: '🚨 Adding Serial 7s severely degrades stability (DTC +38%)—classic executive overload.',
      },
      passive_correct: {
        zh: '軀幹呈齒輪樣／鉛管樣僵直（Axial rigidity），髖策略彈性極低。',
        en: 'Axial rigidity restricts hip counter-rotation during rapid perturbations.',
      },
    },
    ptIntervention: {
      title: { zh: '外在視覺／聽覺提示（External Cueing）＋大跨步反應訓練', en: 'External Visual/Auditory Cueing & High-Amplitude Stepping' },
      strategy: {
        zh: '地板貼高對比橫線或使用節拍器，繞過受損的基底核改走「外在感覺 → 運動前皮質」替代路徑，並練習大幅度反應性跨步。',
        en: 'Floor tape lines or rhythmic auditory cues bypass basal ganglia via premotor cortex, paired with high-amplitude stepping drills.',
      },
      effectSummary: {
        zh: '外在提示啟動皮質替代路徑，跨步幅度擴大 +65%，Pull Test 一至兩步內穩住！',
        en: 'External cueing expands step amplitude by +65%, arresting Pull Test within 1–2 steps.',
      },
    },
  },
  ataxia: {
    id: 'ataxia',
    name: { zh: '小腦失調 (Ataxia)', en: 'Cerebellar Ataxia' },
    lesionSite: { zh: '小腦蚓部 / 小腦半球（前饋誤差比較器）', en: 'Cerebellar Vermis / Hemispheres' },
    primarySubsystem: { zh: '姿勢修正增益過高（Hypermetric Overshoot）與協同失調', en: 'Hypermetric Postural Gain & Truncal Titubation' },
    viewPlane: 'dual',
    weightDistribution: { left: 48, right: 52 },
    sensoryWeights: { somato: 45, vestibular: 30, visual: 25 },
    spvTiltDeg: 0,
    svvTiltDeg: 0,
    apaDelayMs: 30,
    oscillationGain: 2.8,
    dualTaskCostPct: 22,
    clinicalHallmarks: [
      { zh: '寬底站姿（Wide-based stance）仍出現「全方向高振幅 CoP 震盪」（Truncal titubation）', en: 'Wide-based stance yet high-amplitude omnidirectional CoP oscillation' },
      { zh: '關鍵鑑別：「張眼站在平地」就劇烈晃動！閉眼後僅微幅或不成比例惡化（非典型 Romberg+）', en: 'Key contrast: Marked instability EVEN WITH EYES OPEN on firm ground (unlike sensory ataxia)' },
      { zh: '姿勢修正煞不住車，每次拉回都過度矯正（Hypermetric overshoot）導致來回擺盪', en: 'Hypermetric gain overshoots target midline, creating sustained sinusoidal wobble' },
    ],
    whatHappensOnTest: {
      baseline: {
        zh: '🚨 即使在平地張開眼睛，CoP 軌跡依然呈大範圍、多方向來回衝過頭的震盪線（Gain 2.8x）！',
        en: '🚨 Even on firm ground with Eyes Open, CoP traces wide omnidirectional overshoot loops (Gain 2.8x)!',
      },
      mctsib4: {
        zh: '軟墊閉眼時原本已經過大的震盪更加失控，但因為「條件 1 就很晃」，不能歸因於單純 Romberg 陽性。',
        en: 'Foam EC amplifies instability further, but baseline EO sway distinguishes it from pure Romberg.',
      },
      pull: {
        zh: '受到推力後反應過猛，往往往反方向「矯枉過正」晃得更大力（Overshoot）。',
        en: 'Perturbation induces violent over-correction in the opposite direction (hypermetric overshoot).',
      },
      dualtask: {
        zh: '雙重任務增加中樞負荷，協同動作時間誤差擴大（DTC +22%）。',
        en: 'Cognitive load degrades temporal coordination further (DTC +22%).',
      },
      passive_correct: {
        zh: '無固定單側抗拒，但軀幹呈現持續低頻震顫（Titubation），難以平順定點。',
        en: 'No directional push, but continuous truncal titubation resists smooth damping.',
      },
    },
    ptIntervention: {
      title: { zh: '密集協調與動態平衡訓練＋低重心近端穩定（降低自由度）', en: 'Intensive Coordinative & Balance Training + Low-CoM Proximal Stabilization' },
      strategy: {
        zh: '從低重心／四足跪或坐姿近端軀幹穩定（簡化自由度 DoF）切入，搭配視覺定點目標、密集主動協調與受控終點煞停；AAN 指引不建議常規肢體負重（Weighting），Frenkel 運動亦主要針對感覺性失調而非小腦第一線。',
        en: 'Prioritize intensive active coordinative & balance training starting from low-CoM proximal stabilization (DoF reduction) with visual deceleration targets; AAN guidelines do not endorse routine limb weighting (and Frenkel drills primarily target sensory ataxia).',
      },
      effectSummary: {
        zh: '近端自由度簡化與主動協調訓練將修正過衝增益自 2.8x 降至 1.5x，CoP 震盪縮小！',
        en: 'Proximal DoF reduction and intensive coordinative training tame overshoot gain from 2.8x to 1.5x.',
      },
    },
  },
  neuropathy: {
    id: 'neuropathy',
    name: { zh: '周邊神經病變', en: 'Peripheral Neuropathy' },
    lesionSite: { zh: '遠端大直徑感覺神經纖維（Ia / II 傳入）', en: 'Distal Large-Fiber Sensory Afferents' },
    primarySubsystem: { zh: '足踝體感覺喪失（感覺性失調與視覺高度依賴）', en: 'Distal Somatosensory Loss (Sensory Ataxia)' },
    viewPlane: 'sagittal',
    weightDistribution: { left: 50, right: 50 },
    sensoryWeights: { somato: 15, vestibular: 25, visual: 60 },
    spvTiltDeg: 0,
    svvTiltDeg: 0,
    apaDelayMs: -50,
    oscillationGain: 1.5,
    dualTaskCostPct: 20,
    clinicalHallmarks: [
      { zh: '平地張眼靠視覺代償尚穩（視覺權重高達 60%）', en: 'Relatively stable Eyes Open via heavy visual compensation (60%)' },
      { zh: 'mCTSIB 條件 2（平地閉眼）立刻明顯搖晃——典型 Romberg 陽性！', en: 'Dramatic destabilization on Firm Eyes Closed (Cond 2) — Classic Romberg+' },
      { zh: '足踝策略延遲，易過早改採髖策略或寬步幅代償', en: 'Delayed ankle feedback forces premature hip strategy' },
    ],
    whatHappensOnTest: {
      baseline: {
        zh: '張眼時視線常緊盯地板，靠視覺將 CoP 勉強控制在安全範圍（1.5x）。',
        en: 'Patient visually anchors to floor; Eyes-Open sway stays moderately controlled.',
      },
      mctsib4: {
        zh: '不僅條件 4，其實早在「條件 2（平地閉眼）」失去視覺保護傘時就已大幅晃動！',
        en: 'Instability already erupts in Condition 2 (Firm EC) as soon as vision is removed.',
      },
      pull: {
        zh: '因腳踝牽張傳入減慢，RPA 反應時間往後延至 ~140 ms，改以髖關節急拉。',
        en: 'Slowed afferent conduction delays RPA to ~140 ms, forcing abrupt hip compensation.',
      },
      dualtask: {
        zh: '視覺若被認知/閱讀任務佔用，站立穩定度迅速惡化。',
        en: 'Tasks occupying visual attention rapidly destabilize stance.',
      },
      passive_correct: {
        zh: '無特定方向推力抗拒，但主觀抱怨「腳底像踩棉花」。',
        en: 'No directional resistance; reports numbness ("walking on cotton").',
      },
    },
    ptIntervention: {
      title: { zh: '強化近端髖／前庭代償重權重＋環境安全策略', en: 'Proximal Hip/Vestibular Reweighting & Lighting Safety' },
      strategy: {
        zh: '無法短期再生遠端感覺時，訓練安全切換為髖策略與強化前庭＋近端本體覺線索，並衛教夜間開小夜燈與輔具使用。',
        en: 'Train reliable proximal hip strategy, up-weight vestibular/proximal cues, and prescribe night lighting & tactile cane cues.',
      },
      effectSummary: {
        zh: '成功建立近端／前庭重權重策略，黑暗環境下擺動風險下降 40%！',
        en: 'Up-weighted vestibular and proximal control lowers low-light sway risk by 40%.',
      },
    },
  },
  vestibular: {
    id: 'vestibular',
    name: { zh: '前庭功能低下', en: 'Vestibular Hypofunction' },
    lesionSite: { zh: '內耳半規管 / 耳石器或第八對腦神經', en: 'Peripheral Vestibular Apparatus / CN VIII' },
    primarySubsystem: { zh: '頭部空間定向與條件 4 感覺重權重失敗', en: 'Vestibulospinal Reflex & mCTSIB Cond 4 Failure' },
    viewPlane: 'sagittal',
    weightDistribution: { left: 49, right: 51 },
    sensoryWeights: { somato: 74, vestibular: 4, visual: 22 },
    spvTiltDeg: 0,
    svvTiltDeg: 0,
    apaDelayMs: -65,
    oscillationGain: 1.3,
    dualTaskCostPct: 18,
    clinicalHallmarks: [
      { zh: 'mCTSIB 條件 1、2、3 皆正常，唯獨「條件 4（軟墊閉眼）」瞬間傾倒', en: 'Passes mCTSIB Cond 1–3, then fails abruptly on Cond 4 (Foam + EC)' },
      { zh: '在軟墊、草地、昏暗走廊或快速轉頭時極度不穩', en: 'High instability on compliant grass, dim hallways, or rapid head turns' },
      { zh: '常伴隨視覺依賴（Visual vertigo，在超市貨架走廊頭暈）', en: 'Frequent visual dependency (dizziness in busy visual environments)' },
    ],
    whatHappensOnTest: {
      baseline: {
        zh: '平地張眼完全仰賴正常體感覺（74%）與視覺（22%），看起來幾乎正常人無異！',
        en: 'Firm EO looks almost normal thanks to 74% somatosensory and 22% visual weight.',
      },
      mctsib4: {
        zh: '🚨 軟墊（假本體覺）＋閉眼（無視覺）雙重封鎖下，僅剩 4% 的前庭輸入瞬間崩盤！',
        en: '🚨 With foam invalidating ankle cues and eyes closed, 4% vestibular input collapses immediately!',
      },
      pull: {
        zh: '若軀幹不動只推肩膀，因下肢體感覺正常仍能執行不錯的跨步策略。',
        en: 'Stepping response remains fairly preserved if firm ground cues are intact.',
      },
      dualtask: {
        zh: '在平地雙重任務影響中等（+18%），但若加入轉頭任務會明顯晃動。',
        en: 'Moderate cognitive DTC (+18%), but head-turn tasks trigger sharp destabilization.',
      },
      passive_correct: {
        zh: '對齊中線無困難，但頭部快速移動會誘發頭暈與保護性僵硬。',
        en: 'No midline resistance, though rapid head motion elicits dizziness and guarding.',
      },
    },
    ptIntervention: {
      title: { zh: '前庭復健（Vestibular Adaptation）＋漸進軟墊／閉眼重權重訓練', en: 'Vestibular Habituation / Adaptation & Progressive Foam-EC Training' },
      strategy: {
        zh: '在安全保護下進行漸進式軟墊練習、閉眼練習與凝視穩定（VOR x1），逼迫神經系統重新校準前庭增益與感覺重權重。',
        en: 'Graded compliant-surface, eyes-closed, and VOR gaze-stabilization drills to recalibrate central vestibular gain.',
      },
      effectSummary: {
        zh: '前庭權重可用度提升，軟墊閉眼維持時間從 3 秒延長至 >25 秒！',
        en: 'Vestibular reliance increases, extending Condition 4 stance time from 3s to >25s.',
      },
    },
  },
};

export const PATHOLOGY_ORDER: PathologyId[] = [
  'stroke',
  'pusher',
  'parkinson',
  'ataxia',
  'neuropathy',
  'vestibular',
];
