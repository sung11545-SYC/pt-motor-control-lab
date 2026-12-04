import type { ChallengeCase } from '../types/lab';

export const CH3_CHALLENGES: ChallengeCase[] = [
  {
    id: 'ch3_case_1',
    caseNumber: 1,
    patientLabel: {
      zh: '個案 1 · 61 歲 左側皮質脊髓＋運動前區中風（遠端選擇性喪失＋準備啟動障礙）',
      en: 'Case 1 · 61yo Left M1/PMC Stroke (Distal Selectivity + Readiness Deficit)',
    },
    vignette: {
      zh: '左側 MCA 皮質梗塞第 4 週，近端肩髖已漸能帶動起坐，但右手抓水杯時仍陷入協同動作且伸手前軀幹肩胛未見提前穩定準備，右腳踝無法單獨背屈而使擺盪期微劃圈。',
      en: '4 weeks post-left MCA cortical stroke. Proximal trunk assists STS, yet right arm enters flexor synergy during reach without anticipatory scapular readiness, and ankle lacks isolated dorsiflexion.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BI 60/100；室內步行 10mWT 0.48 m/s（需 Min A 防右足尖絆倒）；端杯飲水需協助固定。',
        en: 'BI 60/100; indoor 10mWT 0.48 m/s (Min A); needs assist stabilizing cup.',
      },
      strategy: {
        zh: '伸手前近端肩胛未先固定即伴隨軀幹前傾與腕指協同彎曲；步行右擺盪期輕度骨盆上提劃圈。',
        en: 'Trunk leans forward with flexor synergy & absent scapular readiness during reach; mild right hip-hiking in swing.',
      },
      impairment: {
        zh: '右上肢 Brunnstrom III、遠端伸腕與手指個別釋放差；右下肢 Brunnstrom III–IV、踝背屈 MMT 2-/5（整體近端 3+/5）、MAS 1+；FTN 因肌力限制但無小腦震顫；認知 JOMAC 完整。',
        en: 'Right UE Stage III (poor wrist/finger fractionation); LE Stage III–IV, DF MMT 2-/5 (proximal 3+/5), MAS 1+; intact cognition.',
      },
      resources: {
        zh: '⭐ 近端軀幹／髖膝控制恢復佳（腹內側雙側徑路保留支援）、JOMAC 認知清晰且左側肢體 5/5！',
        en: '⭐ Good proximal trunk/hip recovery (bilateral ventromedial support), intact JOMAC cognition, and 5/5 left limbs!',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'Brunnstrom / MAS',
        result: {
          zh: '右上肢 Stage III、下肢 Stage III–IV；腓腸肌 MAS 1+',
          en: 'Right UE Stage III, LE Stage III–IV; gastroc MAS 1+',
        },
      },
      {
        toolCode: 'MMT / PROM',
        result: {
          zh: '右近端髖屈 3+/5、遠端踝背屈 2-/5；四肢 PROM 完整無攣縮',
          en: 'Right proximal hip flex 3+/5, distal DF 2-/5; full PROM',
        },
      },
      {
        toolCode: '10mWT (ST/DT)',
        result: {
          zh: '單一任務步速 0.48 m/s（有限社區下緣，Min A）',
          en: 'Single-task speed 0.48 m/s (Min A)',
        },
      },
    ],
    step1Problem: {
      id: 'ch3_c1_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（點出 M1/CST 遠端分化喪失與 PMC 近端準備缺損）',
        en: 'Step 1 · Problem Analysis (Linking M1/CST & PMC deficits)',
      },
      options: [
        {
          zh: '① 功能受限：步行需 Min A 伴右腳劃圈，且端杯取物時伴過度軀幹代償（BI 60, 10mWT 0.48 m/s）due to 動態姿勢控制與伸手前近端穩定準備（APA）不足（multisystem），以及遠端踝背屈／手部選擇性控制不足；② 姿勢控制分析：動態姿勢與 APA 準備不足 due to 右側協同動作（Brunnstrom III）、遠端無力（DF 2-/5）與動作時序延遲',
          en: '① Functional: Min A circumducted gait & compensated cup reach (BI 60, 0.48 m/s) due to impaired dynamic postural control & pre-reach proximal readiness (multisystem), plus impaired distal ankle/hand selectivity; ② Postural control: impaired dynamic control & APA readiness due to extensor/flexor synergy (Stage III), distal weakness (DF 2-/5) & timing delay',
        },
        {
          zh: '完全因為右側小腦梗塞引起同側手腳辨距不良',
          en: 'Solely due to right cerebellar stroke causing ipsilateral dysmetria',
        },
        {
          zh: '單純因為巴金森氏症缺乏多巴胺導致齒輪狀僵直',
          en: 'Solely due to PD dopamine loss and cogwheel rigidity',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '精準解釋為何「近端不錯（3+/5），遠端卻卡死在協同且缺少近端準備」——直指左側 M1/CST 與 PMC 病灶！',
        en: 'Accurately links proximal-vs-distal discrepancy and poor cue readiness to left CST & PMC lesions.',
      },
      conceptTag: { zh: 'Ch3 個案1：皮質/CST 遠端與近端歸因', en: 'Ch3 Case 1: CST & PMC Problem' },
    },
    step2Goal: {
      id: 'ch3_c1_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（結合遠端選擇性恢復與步行速度提升）',
        en: 'Step 2 · Task-Oriented Goal (Distal selectivity + walking speed)',
      },
      options: [
        {
          zh: '3 週內於抑制軀幹前傾與近端肩胛穩定線索下獨立伸手取放桌杯，且減少右側劃圈使 10mWT 進步至 ≥0.65 m/s（Supervision）',
          en: 'In 3 wks, reach/grasp cup with proximal stability & restrained trunk lean, and boost 10mWT to ≥0.65 m/s (Supervision) with reduced circumduction',
        },
        {
          zh: '1 週內只追求仰臥靜止測出四肢 MMT 5/5 但不練習走路與拿杯',
          en: 'Achieve supine MMT 5/5 in 1 week without walking or cup tasks',
        },
        {
          zh: '永遠禁止使用右手改用嘴巴叼水杯',
          en: 'Forbid right-arm use permanently',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '同時涵蓋近端準備＋抑制軀幹代償（防 Bernstein Freezing 固化）與具 MCID 意義的 10mWT 速度進步目標！',
        en: 'Targets trunk-restraint reach quality plus clinically meaningful 10mWT gait improvement.',
      },
      conceptTag: { zh: 'Ch3 個案1：任務導向遠端與步速目標', en: 'Ch3 Case 1: Distal & Velocity Goal' },
    },
    step3Plan: {
      id: 'ch3_c1_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（如何同時針對 CST 遠端恢復與 PMC 準備設計訓練？）',
        en: 'Step 3 · Plan Alignment (Retraining CST fractionation & PMC readiness)',
      },
      options: [
        {
          zh: '高重複任務導向練習：先給視覺目標線索誘導肩胛／軀幹準備並適度限制軀幹前傾代償（逼出主動伸肘抓握）＋ 承重與擺盪期踝背屈個別誘發＋逐步抽離協助推進至變換環境步行',
          en: 'High-rep task training: visual target cueing for scapular readiness + mild trunk restraint to compel selective elbow/hand reach + swing-phase DF activation + graded gait',
        },
        {
          zh: '只做健側左手單手負重 20 公斤，完全不碰右手右腳',
          en: '20-kg left-arm strengthening only; ignore right limbs',
        },
        {
          zh: '只給被動關節活動度搖晃 30 分鐘',
          en: '30 min of passive ROM shaking only',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '利用 PMC 喜歡的外在視覺線索啟動近端準備、適度約束軀幹促進 CST 遠端動作恢復（避免習得廢用），完美緊扣皮質網路神經復健原則！',
        en: 'Pairs visual cue priming (PMC) with trunk-restrained selective distal practice (CST) to drive genuine motor recovery.',
      },
      conceptTag: { zh: 'Ch3 個案1：PMC 線索＋遠端恢復處方', en: 'Ch3 Case 1: PMC Cue & CST Recovery Plan' },
    },
    pgyExtension: {
      id: 'ch3_c1_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：為何對仍有恢復潛力的亞急性左 MCA 中風個案，治療師在練右手伸手拿杯時要給予「輕度軀幹約束或靠背提示」？',
        en: '⭐ PGY Extension: Why apply gentle trunk restraint when retraining reaching in a subacute stroke patient with emerging distal potential?',
      },
      options: [
        {
          zh: '若允許他每次都靠腹內側徑路主導的「軀幹大幅前傾代償」去摸杯子，大腦會減少徵召受損但仍具可塑性的外側 CST，長期反而不利真實上肢伸展恢復（Levin 2009）',
          en: 'Allowing easy trunk-lean compensation deprives the recovering lateral CST of practice-dependent plasticity, entrenching learned non-use (Levin et al., 2009)',
        },
        {
          zh: '只是為了怕病人腰痠背痛',
          en: 'Purely to prevent minor backache',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '這正是 PGY 決定「該練真實恢復（限制軀幹）還是直接給替代代償」的經典實證應用！',
        en: 'Trunk restraint during subacute recovery shifts neural drive back toward true lateral CST motor recovery.',
      },
      conceptTag: { zh: 'PGY：限制軀幹代償促進 CST 恢復', en: 'PGY: Trunk Restraint & CST Recovery' },
    },
  },
  {
    id: 'ch3_case_2',
    caseNumber: 2,
    patientLabel: {
      zh: '個案 2 · 74 歲 巴金森氏症 H&Y Stage 3 合併步態凍結 FOG（基底核外在線索繞道）',
      en: 'Case 2 · 74yo PD H&Y Stage 3 with Freezing of Gait (External Cue Bypass)',
    },
    vignette: {
      zh: 'PD 第 7 年，最近半年走路時開始出現「過門檻與狹窄轉角時腳像被膠水黏住（FOG）」，一旦一邊講電話一邊走更是立刻僵停險摔。但在服藥 ON 期且治療師喊口令打拍子時，仍能大步走出！',
      en: '7-year PD history. Feet glue to floor at doorways/turns (FOG) and during phone dual-tasking, yet rhythmic verbal cues during ON-state immediately unlock big steps.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BI 75/100；TUG 16.5 秒（警戒）、TUG-Cog 24 秒（DTC% 45% 嚴重退步）；過門檻及轉彎需監護防跌。',
        en: 'BI 75/100; TUG 16.5s, TUG-Cog 24s (DTC 45%); doorway/turn supervision required.',
      },
      strategy: {
        zh: '開步啟動前原地碎步顫抖（FOG），轉彎採軸心急轉易失衡，雙手擺臂幅度極小。',
        en: 'Shuffling hesitation before step onset (FOG), narrow pivot turns causing imbalance, reduced arm swing.',
      },
      impairment: {
        zh: 'H&Y Stage 3（ON 期 Pull Test 陽性：向後拉無法自行穩住、若未保護將後倒）；雙上肢 Cogwheel Rigidity、軀幹 Lead-pipe Rigidity；DTR 2+；FTN/HTS 正常；MMT 4+/5；伴明顯動作緩慢（Bradykinesia）。',
        en: 'H&Y Stage 3 (ON Pull Test positive—would fall if not caught); UE Cogwheel & axial Lead-pipe Rigidity; DTR 2+; FTN intact; MMT 4+/5; bradykinesia.',
      },
      resources: {
        zh: '⭐ 認知清楚、MMT 4+/5 肌力佳、對視覺地板線條與聽覺節拍提示反應極好（PMC 與小腦繞道路徑完整）！',
        en: '⭐ Intact cognition, 4+/5 strength, and strong responsiveness to visual stripes & auditory cues (intact PMC/cerebellar bypass)!',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'Hoehn & Yahr (H&Y 1–5)',
        result: {
          zh: 'Stage 3（已出現姿勢反應不穩，於服藥 ON 期評估）',
          en: 'Stage 3 (postural instability present; tested in ON-state)',
        },
      },
      {
        toolCode: 'Rigidity (Lead-pipe / Cogwheel)',
        result: {
          zh: '上肢 Cogwheel Rigidity；軀幹 Lead-pipe Rigidity（DTR 2+ 正常）',
          en: 'UE Cogwheel & axial Lead-pipe Rigidity (normal 2+ DTR)',
        },
      },
      {
        toolCode: 'TUG / TUG-Cog',
        result: {
          zh: 'TUG 16.5s → TUG-Cog 24.0s（DTC% = 45%，雙重任務誘發顯著步態凍結）',
          en: 'TUG 16.5s → TUG-Cog 24.0s (DTC% = 45% with FOG)',
        },
      },
    ],
    step1Problem: {
      id: 'ch3_c2_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（精準描述基底核步態凍結機轉與分期狀態）',
        en: 'Step 1 · Problem Analysis (Linking BG loop, H&Y 3 & FOG)',
      },
      options: [
        {
          zh: '① 功能受限：過門檻、急轉與雙重任務步行顯著減速並伴隨步態凍結與跌倒風險（H&Y Stage 3, TUG-Cog 24s, DTC% 45%）due to 動態姿勢啟動與反應性跨步控制不足（multisystem）及雙重任務認知負荷過載；② 姿勢控制分析：動態姿勢啟動與反應控制不足 due to 動作緩慢（Bradykinesia）、Cogwheel/Lead-pipe Rigidity 與反應性跨步縮放受損',
          en: '① Functional: marked doorway/turn/dual-task slowdown with FOG & fall risk (H&Y 3, TUG-Cog 24s, DTC 45%) due to impaired dynamic postural initiation & reactive stepping (multisystem) and attentional overload; ② Postural control: impaired dynamic postural/gait control due to bradykinesia, Cogwheel/Lead-pipe Rigidity & hypometric reactive stride scaling',
        },
        {
          zh: '因雙下肢 MAS 4 分痙攣與 FTN 辨距不良導致走不快',
          en: 'Due to MAS 4 leg spasticity and cerebellar FTN dysmetria',
        },
        {
          zh: '完全因為四肢肌肉癱瘓 MMT 1/5 無法抬腳',
          en: 'Due to 1/5 lower-limb paralysis',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '把 H&Y Stage 3、DTC% 45% 雙重任務負荷、基底核啟動缺損與 Rigidity 串成緊密因果鏈，完全避開 MAS 或小腦的錯誤歸因！',
        en: 'Connects H&Y Stage 3, 45% DTC overload, BG initiation breakdown, and Rigidity cleanly.',
      },
      conceptTag: { zh: 'Ch3 個案2：PD H&Y 3 步態凍結歸因', en: 'Ch3 Case 2: PD FOG Problem' },
    },
    step2Goal: {
      id: 'ch3_c2_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（量化跨過門檻表現與降低步態凍結/跌倒風險）',
        en: 'Step 2 · Task-Oriented Goal (Cue-guided doorway clearance & TUG improvement)',
      },
      options: [
        {
          zh: '4 週內於服藥 ON 期搭配節拍或地面視覺線索及大弧線轉彎策略，能連續平順通過病房門檻與轉彎無步態凍結，且 TUG 進步至 <13.5 秒（並朝 PD 專用防跌門檻 <11.5 秒推進，DTC% <20%）',
          en: 'In 4 wks (ON-state), pass doorways and wide-arc turns smoothly without FOG using external cues, improving TUG <13.5s (progressing toward the PD-specific <11.5s fall-risk cutoff, DTC <20%)',
        },
        {
          zh: '2 週內能邊講手機邊以單腳快速跳躍轉彎 360 度',
          en: 'Hop on one leg while calling someone and spinning 360° in 2 weeks',
        },
        {
          zh: '全天候坐輪椅禁止下車走路',
          en: 'Use wheelchair exclusively and cease all walking',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '明確設定 ON 期、門檻/轉彎任務情境、外在線索條件，以及客觀降跌指標（先降至一般社區門檻 <13.5s，並以 Nocera 2013 之 PD 專用防跌切點 <11.5s 為進一步推進目標，DTC% <20%）！',
        en: 'Anchors ON-state doorway/turn tasks alongside fall-risk cutoffs (<13.5s general community threshold progressing toward the PD-specific <11.5s cutoff per Nocera et al., 2013).',
      },
      conceptTag: { zh: 'Ch3 個案2：PD 步態凍結克服與防跌目標', en: 'Ch3 Case 2: PD Cueing & Fall Goal' },
    },
    step3Plan: {
      id: 'ch3_c2_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（善用 PMC/小腦繞道路徑 ＋ 安全衛教）',
        en: 'Step 3 · Plan Alignment (PMC/Cerebellar cue bypass + safety coaching)',
      },
      options: [
        {
          zh: '① 居家門口貼高對比橫向膠帶＋隨身節拍器／內化 1-2-1-2 口令（繞過基底核啟動）；② 大幅度跨步與擺臂（Amplitude-based / LSVT BIG 概念）；③ U 型寬弧線轉彎（取代原地旋轉）；④ 衛教過門檻時暫停談話（專注步幅避免雙重任務引發步態凍結）',
          en: '① High-contrast doorway floor stripes + cadence/metronome cues (bypassing BG); ② large-amplitude stride & arm-swing drills (Amplitude-based / LSVT BIG principles); ③ wide U-turn arcs; ④ pause talking at doorways to curb dual-task FOG',
        },
        {
          zh: '叫個案走進狹窄黑暗轉角時同時心算減 7 加速通過',
          en: 'Have patient perform serial-7 math while rushing through dark narrow turns',
        },
        {
          zh: '只做床上被動伸展腳踝不做任何步行線索訓練',
          en: 'Supine passive ankle stretching only without gait cueing',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '每一項 O 欄問題（門檻 FOG、急轉、DTC% 45%）在 Plan 都有明確對應解法！這正是臨床推理與動作控制結合的典範處方。',
        en: 'Directly counters doorway FOG, narrow pivots, and dual-task overload using intact PMC/cerebellar bypass pathways.',
      },
      conceptTag: { zh: 'Ch3 個案2：PD 繞道與安全衛教計畫', en: 'Ch3 Case 2: PD Bypass & Safety Plan' },
    },
    pgyExtension: {
      id: 'ch3_c2_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：實務上要幫 PD 步態凍結個案選「地面視覺橫條紋」還是「聽覺節拍器」時，若個案同時有雙重任務超載或低頭看地導致重心過度前傾風險，該如何微調線索設計？',
        en: '⭐ PGY Extension: When choosing visual floor stripes vs. auditory cues in PD, how should you adjust if looking down at tape worsens stooped posture or dual-task load?',
      },
      options: [
        {
          zh: '視覺線條僅策略性貼在固定高風險熱點（如浴室與臥室門檻）；行進中改採「不需低頭、低認知負荷的聽覺節拍器或口令提醒大步（抬頭看前方）」兼顧脊椎直立姿勢',
          en: 'Reserve visual tape for fixed trigger hotspots (doorways/bathrooms) while using upright-friendly auditory cadence cues in open walking to avoid stooped downward gaze',
        },
        {
          zh: '強迫個案永遠低頭死盯著自己腳尖不能看前面',
          en: 'Force patient to stare strictly at toes permanently',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: 'PGY 不只知道「提示有效」，更懂得考量姿勢對齊（避免駝背重心前移引跌倒）與空間情境配置（環境改造）！',
        en: 'Tailors cue modality to context so gait improves without worsening flexed posture.',
      },
      conceptTag: { zh: 'PGY：視覺 vs 聽覺提示情境選擇', en: 'PGY: Selecting Optimal PD Cue Modality' },
    },
  },
  {
    id: 'ch3_case_3',
    caseNumber: 3,
    patientLabel: {
      zh: '個案 3 · 56 歲 右側小腦半球梗塞（同側 FTN 過衝 ＋ 意向性震顫 ＋ 寬底步態）',
      en: 'Case 3 · 56yo Right Cerebellar Stroke (Ipsilateral Dysmetria + Intention Tremor)',
    },
    vignette: {
      zh: '右側小腦上動脈（SCA）支配區之小腦半球梗塞第 3 週，講話略頓挫但意識完全清楚。用左手吃飯完全正常，但換成「右手」指鼻、端碗或右腳踩踏階時明顯過衝搖晃，而且無論睜眼或閉眼站在床邊都一樣不穩。',
      en: '3 weeks post-right superior cerebellar artery (SCA) hemisphere infarct. Left arm is normal, yet right-arm reach and right-leg stepping overshoot with terminal tremor—equally unstable with eyes open or closed.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BI 55/100；右手進食與喝水需協助或灑漏嚴重；監督下可持助行器短距移動（Min A）。',
        en: 'BI 55/100; spills food/water with right hand; indoor ambulation with walker needs Min A.',
      },
      strategy: {
        zh: '右手伸向水杯越靠近目標震盪越厲害並常撞翻水杯；站走採極寬底步態且右跨步落點忽長忽短。',
        en: 'Right hand oscillates harder approaching cup and knocks it over; wide-base gait with erratic right foot placement.',
      },
      impairment: {
        zh: '右 FTN 過衝性辨距不良（Hypermetria）＋末端意向性震顫；右 RAM 輪替不能（Dysdiadochokinesia）；右 Rebound (+)；右 HTS 左右偏斜（睜閉眼無明顯差異）；四肢 MMT 4+/5、張力正常至微低張（無痙攣高張）；站姿 Functional Balance Grade Fair。',
        en: 'Right FTN hypermetria + terminal intention tremor; right RAM dysdiadochokinesia; right Rebound (+); right HTS ataxia unchanged open/closed eyes; MMT 4+/5, normal-to-mildly hypotonic tone (no spasticity); standing Balance Fair.',
      },
      resources: {
        zh: '⭐ 左側大腦皮質認知與視覺空間判斷完整、四肢實測肌力 4+/5、左半側肢體協調完全正常！',
        en: '⭐ Intact cerebral cognition/visuospatial insight, 4+/5 limb strength, and normal left-side coordination!',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'FTN / HTS / RAM / Rebound',
        result: {
          zh: '右 FTN 過衝＋末端意向震顫；右 RAM 輪替不能；右 Rebound (+)（同側陽性）',
          en: 'Right FTN hypermetria + terminal tremor; right RAM impaired; right Rebound (+) (ipsilateral)',
        },
      },
      {
        toolCode: 'Nudge Test / Romberg',
        result: {
          zh: '站立睜眼即寬底搖晃，閉眼沒有顯著更糟（排除純感覺性失調）',
          en: 'Wide sway eyes open without sharp EC drop (rules out pure sensory ataxia)',
        },
      },
      {
        toolCode: 'Functional Balance Grades',
        result: {
          zh: '站姿平衡 Fair（多系統協調誤差）；右側 MMT 4+/5、張力正常至微低張（無痙攣高張）',
          en: 'Standing Balance Fair; MMT 4+/5, normal-to-mildly hypotonic tone (no spasticity)',
        },
      },
    ],
    step1Problem: {
      id: 'ch3_c3_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（禁寫「協調差」— 精準連結同側小腦非平衡測試）',
        en: 'Step 1 · Problem Analysis (Using exact FTN/HTS/RAM/Rebound findings)',
      },
      options: [
        {
          zh: '① 功能受限：右手進食灑漏且持助行器步行需 Min A 並呈寬底不穩步態（BI 55/100）due to 動態平衡控制受損（multisystem，Standing Balance Fair）與多關節取物時序／力量縮放誤差；② 姿勢控制分析：動態平衡控制受損 due to 同側辨距不良（FTN/HTS 過衝）、末端意向性震顫、輪替不能（RAM）與煞車反應異常（Rebound+），睜閉眼皆然（肌力 4+/5）',
          en: '① Functional: right-hand feeding spills & Min A wide-based walker gait (BI 55) due to impaired dynamic postural control (multisystem, Balance Fair) & multi-joint reach timing/scaling errors; ② Postural control: impaired dynamic balance due to ipsilateral dysmetria (FTN/HTS), terminal intention tremor, dysdiadochokinesia (RAM) & Rebound (+) regardless of vision (strength 4+/5)',
        },
        {
          zh: '右手拿不住水杯 due to 肌力 0/5 與對側左側皮質脊髓束受損',
          en: 'Due to 0/5 strength and contralateral CST lesion',
        },
        {
          zh: '僅因腳底感覺喪失導致閉眼才搖晃的周邊神經病變',
          en: 'Purely peripheral sensory neuropathy seen only with eyes closed',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '完全不使用模糊的「協調差」！直接用 FTN 過衝、意向性震顫、RAM 輪替不能、Rebound (+) 加上「同側（Ipsilateral）」與睜閉眼皆顯（鑑別感覺性失調），這才是滿分中樞神經病歷！',
        en: 'Uses exact ipsilateral FTN/HTS/RAM/Rebound markers and rules out paresis and sensory ataxia.',
      },
      conceptTag: { zh: 'Ch3 個案3：同側小腦測試精準寫法', en: 'Ch3 Case 3: Ipsilateral Cerebellar Problem' },
    },
    step2Goal: {
      id: 'ch3_c3_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（運用近端穩定與阻尼控制改善功能安全）',
        en: 'Step 2 · Task-Oriented Goal (Proximal stabilization & damped control)',
      },
      options: [
        {
          zh: '3 週內善用完整肌力與認知，於近端前臂靠桌穩定＋防滑穩定餐具輔助下獨立以右手進食無大幅灑漏，並於助行器輔助下採主動步態協調策略平穩監督步行 25 公尺（Gentile 1C）',
          en: 'In 3 wks, feed independently using forearm support & non-slip stabilized utensils with minimal spills, and walk 25m supervised (1C) using active coordinative gait strategies with walker',
        },
        {
          zh: '1 週內消除所有小腦訊號誤差並參加高速羽球比賽',
          en: 'Eliminate all cerebellar error and play competitive badminton in 1 week',
        },
        {
          zh: '只練習躺在床上握緊拳頭不動',
          en: 'Lie supine squeezing fist without movement',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '結合任務環境調適（前臂靠桌減少自由度、適度阻尼負重）與監督步行目標，既務實又直接對齊小腦力學特性！',
        en: 'Practical task goals pairing proximal forearm support/light damping with safe supervised ambulation.',
      },
      conceptTag: { zh: 'Ch3 個案3：阻尼穩定與實用功能目標', en: 'Ch3 Case 3: Damped Functional Goal' },
    },
    step3Plan: {
      id: 'ch3_c3_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（最適合小腦誤差與互動扭矩失控的處方）',
        en: 'Step 3 · Plan Alignment (Targeting cerebellar interaction torque errors)',
      },
      options: [
        {
          zh: '① 高重複主動協調與平衡訓練（含近端軀幹／骨盆動態穩定與交替等長阻力）；② 右手進食先縮減自由度（前臂靠桌支撐、搭配防滑穩定餐具，不常規綁手腕沙包）；③ 地板定點視覺落腳目標練習漸進取代極寬底步態',
          en: '① High-intensity active coordinative/balance training & proximal trunk/pelvic stabilization; ② reduce distal DoF (forearm-supported reaching + non-slip stabilized utensils rather than routine wrist weights); ③ visually targeted foot-placement stepping',
        },
        {
          zh: '叫個案閉上眼睛極高速狂揮手臂做拋接訓練',
          en: 'Have patient close eyes and swing arms at maximum velocity',
        },
        {
          zh: '把所有四肢用 10 公斤鐵塊徹底綁死不動',
          en: 'Immobilize all limbs completely with 10-kg anchors',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '前臂靠桌支撐縮減自由度可降低失控的互動扭矩與末端震盪；配合高重複主動協調訓練、近端穩定與視覺定點（善用完整大腦皮質認知 Resources！）是目前最具實證的介入組合！',
        en: 'Proximal stability, forearm support DoF reduction, active coordinative training, and visual targets tame overshoot and leverage intact cortical cognition.',
      },
      conceptTag: { zh: 'Ch3 個案3：主動協調與縮減自由度處方', en: 'Ch3 Case 3: Active Coordination & DoF Plan' },
    },
    pgyExtension: {
      id: 'ch3_c3_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：傳統課本曾提及小腦震顫可用「手腕沙包負重（Limb weighting）」來降震盪，但為何 AAN 臨床指引（Zesiewicz 2018）與現代生物力學並不建議常規使用？',
        en: '⭐ PGY Extension: Why do AAN guidelines (Zesiewicz et al., 2018) and modern biomechanical reviews NOT endorse routine limb weighting (wrist weights) for cerebellar ataxia?',
      },
      options: [
        {
          zh: '肢體負重缺乏高品質臨床試驗療效實證，且在多關節日常動作中改變肢段慣性後，小腦反而更難計算互動扭矩（常惡化過衝與疲勞後反彈），故實務應以主動協調平衡訓練與前臂支撐為主',
          en: 'Routine limb weighting lacks Class I/II evidence and alters inertial dynamics during multi-joint tasks—often worsening interaction-torque hypermetria and fatigue rebound; prioritize active coordinative training and forearm support',
        },
        {
          zh: '重量越重（如 15 公斤）小腦長得越快',
          en: 'Heavier weights (15 kg) speed cerebellar tissue regeneration',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '了解 Bastian 與 AAN 指引對肢體負重的實證限制，避免盲目綁沙包反而害病人多關節越揮越偏，這正是進階動作控制的實證深度！',
        en: 'Understanding Bastian and AAN guideline limits prevents counterproductive wrist weighting and focuses care on evidence-based active coordinative training.',
      },
      conceptTag: { zh: 'PGY：小腦肢體負重實證限制', en: 'PGY: Evidence Limits of Limb Weighting' },
    },
  },
];
