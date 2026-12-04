import type { ChallengeCase } from '../types/lab';

export const CLINICAL_CHALLENGES: ChallengeCase[] = [
  {
    id: 'case_1',
    caseNumber: 1,
    patientLabel: {
      zh: '個案 A · 68 歲 門診頭暈長者（前庭功能低下）',
      en: 'Case A · 68yo Outpatient Dizziness (Vestibular)',
    },
    vignette: {
      zh: '主訴「亮光平地走很穩，但晚上去浴室踩到軟腳踏墊或邊走邊轉頭就差點跌倒」，因此不太敢獨自出門。',
      en: 'Steady in bright hallways, yet nearly falls on soft bathroom mats in dim light or while turning head; avoids going out alone.',
    },
    pathologyId: 'vestibular',
    recommendedTests: ['baseline', 'mctsib4'],
    objectiveFindings: [
      {
        toolCode: 'mCTSIB',
        result: {
          zh: 'Cond 1–3 皆 30s 穩站；Cond 4（軟墊閉眼）3 秒內嚴重搖晃失衡',
          en: 'Cond 1–3 pass 30s; Cond 4 (Foam+EC) fails within 3s',
        },
      },
      {
        toolCode: 'FGA',
        result: {
          zh: '19/30 分（項 3/4 轉頭步行明顯偏斜，項 8 閉眼步行不穩）',
          en: '19/30 (head-turn & eyes-closed gait items impaired)',
        },
      },
      {
        toolCode: 'ABC Scale',
        result: {
          zh: '54%（高度跌倒畏懼，夜間浴室與人群行走信心極低）',
          en: '54% (high fear of falling on dim/compliant surfaces)',
        },
      },
    ],
    step1Problem: {
      id: 'c1_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（依評估結果，哪一項問題分析最精準？）',
        en: 'Step 1 · Problem Analysis (Which statement best reflects the objective data?)',
      },
      options: [
        {
          zh: '① 功能受限：夜間微光浴室軟地墊與轉頭步行失衡且不敢獨自外出（FGA 19/30）due to 動態姿勢控制不足（multisystem）與高度跌倒畏懼（ICF 個人因素，ABC 54%）；② 姿勢控制分析：動態姿勢控制不足 due to 前庭覺感覺重權重受損（mCTSIB Cond 4 失敗）與轉頭動態凝視穩定不足',
          en: '① Functional: dim-light compliant-surface & head-turn gait instability avoiding solo outings (FGA 19/30) due to impaired dynamic postural control (multisystem) & fear of falling (ICF personal factor, ABC 54%); ② Postural control: impaired dynamic postural control due to vestibular sensory reweighting deficit (mCTSIB Cond 4 fail) & impaired dynamic gaze stability',
        },
        {
          zh: '雙下肢深層本體覺完全喪失，導致平衡差',
          en: 'Complete bilateral lower-limb proprioceptive loss causing poor balance',
        },
        {
          zh: '站立平衡能力差，肌力不足',
          en: 'Poor standing balance and generalized muscle weakness',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: 'Cond 1–3 通過已排除嚴重本體覺問題；寫出「前庭重權重＋FGA 轉頭動態穩定＋ABC 個人信心因素」才能直接導出後續 Goal 與 Plan。',
        en: 'Passing Cond 1–3 rules out severe proprioceptive loss; naming vestibular reweighting, FGA deficits, and ABC confidence anchors the entire note.',
      },
      conceptTag: { zh: '個案 A：Problem 分析（前庭與 ICF）', en: 'Case A: Vestibular Problem Analysis' },
    },
    step2Goal: {
      id: 'c1_s2',
      prompt: {
        zh: 'Step 2 · SMART Goal（哪個短期目標最能前後呼應 Step 1？）',
        en: 'Step 2 · SMART Goal (Which STG aligns directly with Step 1?)',
      },
      options: [
        {
          zh: '3 週內 mCTSIB Cond 4（軟墊閉眼）站立時間由 3s 增至 ≥20s，且 FGA 達 ≥24/30 以安全於微光與轉頭時步行',
          en: 'In 3 wks, increase mCTSIB Cond 4 stance from 3s to ≥20s and FGA to ≥24/30 for safe dim/head-turn ambulation',
        },
        {
          zh: '4 週內在治療室平地張眼可站立 30 秒',
          en: 'Stand 30s on firm floor with eyes open in 4 weeks',
        },
        {
          zh: '2 週內仰臥抬腿肌力進步至 5 分',
          en: 'Achieve 5/5 supine SLR strength in 2 weeks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '個案平地張眼原本就站滿 30 秒了！Goal 必須針對失分的 Cond 4、FGA（含臨床切點 >22）及功能情境設定才有效度。',
        en: 'Firm EO was already 30s! Goals must target the impaired Cond 4, FGA cutoff (>22), and functional head-turn walking.',
      },
      conceptTag: { zh: '個案 A：Goal 設定前後呼應', en: 'Case A: SMART Goal Alignment' },
    },
    step3Plan: {
      id: 'c1_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（對應上述 Problem 與 Goal，Plan 應優先納入？）',
        en: 'Step 3 · Plan Alignment (Which intervention directly addresses Problem & Goal?)',
      },
      options: [
        {
          zh: '安全保護下進行漸進式軟墊／閉眼重權重訓練 ＋ VOR x1 凝視穩定與轉頭步行練習（並搭配居家浴室照明建議）',
          en: 'Graded foam/eyes-closed sensory reweighting + VOR x1 gaze & head-turn gait drills under safe guarding',
        },
        {
          zh: '僅執行平地張眼雙腳與單腳靜態站立',
          en: 'Firm-surface eyes-open static stance only',
        },
        {
          zh: '全時使用輪椅代步避免踩到任何軟墊',
          en: 'Full-time wheelchair use to avoid compliant surfaces',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '只有刻意降低視覺與地板線索（軟墊＋閉眼＋轉頭 VOR），才能強迫中樞重權重至前庭並改善 FGA 轉頭步行與信心。',
        en: 'Only graded reduction of visual/surface reliability plus VOR head-turn drills drives vestibular reweighting and FGA gains.',
      },
      conceptTag: { zh: '個案 A：Plan 前庭重權重處方', en: 'Case A: Vestibular Plan Alignment' },
    },
    pgyExtension: {
      id: 'c1_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：若實習生只測了 BBS（拿到 52/56 分）就下結論「平衡正常不需介入」，你會在病歷討論怎麼提醒他？',
        en: '⭐ PGY Extension: An intern tested only BBS (52/56) and wrote "normal balance." What clinical critique applies?',
      },
      options: [
        {
          zh: 'BBS 有天花板效應且未測軟墊閉眼（mCTSIB Cond 4）與轉頭步行（FGA），高功能頭暈個案須補測才不會漏診',
          en: 'BBS suffers a ceiling effect and omits compliant/EC sensory & head-turn gait items captured by mCTSIB & FGA',
        },
        {
          zh: 'BBS 52 分代表絕對不會跌倒，不需加測其他工具',
          en: 'BBS 52 rules out all fall risk; no further testing is needed',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '標準化量表選用本身就是 Clinical Reasoning！遇到主訴頭暈但 BBS 高分者，必須說明為何補測 mCTSIB 與 FGA。',
        en: 'Tool selection is part of clinical reasoning—justify adding mCTSIB & FGA whenever BBS hits a ceiling.',
      },
      conceptTag: { zh: 'PGY：BBS 天花板效應與 FGA 選用', en: 'PGY: BBS Ceiling vs. FGA' },
    },
  },
  {
    id: 'case_2',
    caseNumber: 2,
    patientLabel: {
      zh: '個案 B · 62 歲 右視丘出血第 10 天（Pusher Syndrome）',
      en: 'Case B · 62yo Day-10 Right Thalamic ICH (Pusher)',
    },
    vignette: {
      zh: '左側肢體無力。坐床邊時不斷用健全右手把軀幹推向左側（患側），從左側輕推想幫他坐直時，抗拒力道瞬間飆升！（試試左側「被動拉正測試」）',
      en: 'Left hemiparesis. In sitting, forcefully pushes with right arm toward left paretic side and resists passive straightening.',
    },
    pathologyId: 'pusher',
    recommendedTests: ['baseline', 'passive_correct'],
    objectiveFindings: [
      {
        toolCode: 'SCP / BLS',
        result: {
          zh: 'SCP 5.25/6（自發左傾、健側外展推撐、被動矯正強烈抗拒）；SVV 視覺垂直測試正常 0°',
          en: 'SCP 5.25/6 (spontaneous tilt, active abduction push, strong resistance); SVV intact 0°',
        },
      },
      {
        toolCode: 'TIS',
        result: {
          zh: '4/23 分（無法獨立維持坐姿中線，主動側移受推擠行為干擾）',
          en: '4/23 (unable to hold midline sitting due to pushing behavior)',
        },
      },
    ],
    step1Problem: {
      id: 'c2_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（哪項問題分析準確解釋了評估現象？）',
        en: 'Step 1 · Problem Analysis (Which analysis captures the underlying mechanism?)',
      },
      options: [
        {
          zh: '① 功能受限：坐姿中線維持與轉位獨立困難（TIS 4/23）due to 姿勢定向與中線穩定障礙（multisystem）；② 姿勢控制分析：姿勢定向障礙 due to 體位垂直感（SPV）往病灶同側（即健側）歪斜約 18° 但視覺垂直感（SVV）完好，造成健側肢體主動向患側推擠並抗拒被動矯正（SCP 5.25/6）',
          en: '① Functional: impaired midline sitting & dependent transfers (TIS 4/23) due to postural orientation & midline stability deficit (multisystem); ② Postural control: impaired postural orientation due to SPV tilted ~18° ipsilesionally (toward sound side) with intact SVV, driving active contraversive pushing & resistance to passive correction (SCP 5.25/6)',
        },
        {
          zh: '單純左側腹肌無力導致身體自然往患側軟倒',
          en: 'Pure left trunk weakness causing passive collapse toward paretic side',
        },
        {
          zh: '右腦受傷後出現雙側小腦意向性震顫',
          en: 'Bilateral cerebellar intention tremor post-stroke',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '必須明確區分「無力軟倒」與「健側主動推擠＋被動抗拒（Pusher）」！SPV/SVV 解離是整份病歷安全與療效的關鍵前提。',
        en: 'Distinguishing passive collapse from active contraversive pushing (SPV-SVV dissociation) prevents harmful passive handling.',
      },
      conceptTag: { zh: '個案 B：Pusher SPV/SVV 問題分析', en: 'Case B: Pusher Problem Analysis' },
    },
    step2Goal: {
      id: 'c2_s2',
      prompt: {
        zh: 'Step 2 · SMART Goal（哪個短期目標呼應 SCP 與 TIS 問題？）',
        en: 'Step 2 · SMART Goal (Which STG aligns with SCP & TIS findings?)',
      },
      options: [
        {
          zh: '2 週內個案能運用門框或垂直鏡視覺線索，在僅口頭提醒下主動維持坐姿中線 ±5° 達 30 秒且 SCP 降至 ≤2 分',
          en: 'In 2 wks, use doorframe/mirror visual vertical cues to actively hold sitting midline ±5° for 30s with SCP ≤ 2',
        },
        {
          zh: '1 週內治療師可獨自用力將病人壓回中線而不費力',
          en: 'Therapist can manually force patient upright within 1 week',
        },
        {
          zh: '3 週內能閉眼完成單腳站立 20 秒',
          en: 'Stand on one leg eyes closed for 20s in 3 weeks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: 'Goal 應聚焦於「利用視覺線索主動對齊中線」與「SCP 分數下降」，而非靠治療師硬推。',
        en: 'Goals must emphasize patient-initiated visual alignment and measurable SCP reduction.',
      },
      conceptTag: { zh: '個案 B：Pusher 目標設定', en: 'Case B: Pusher Goal Alignment' },
    },
    step3Plan: {
      id: 'c2_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（對應上述機轉與 Goal 的黃金治療計畫是？）',
        en: 'Step 3 · Plan Alignment (What is the aligned first-line PT Plan?)',
      },
      options: [
        {
          zh: '禁止被動硬推！利用門框／直立鏡提供完好 SVV 線索，引導個案看垂直線並用健側手主動伸向健側目標（如靠牆拿物），再配合低抗拒轉位',
          en: 'Avoid passive pushing! Pair doorframe/mirror SVV cues with active sound-side reaching & low-resistance functional transfers',
        },
        {
          zh: '每堂課由兩位治療師從左側合力將軀幹推回 0° 維持 5 分鐘',
          en: 'Two therapists forcefully hold trunk at 0° from paretic side for 5 min',
        },
        {
          zh: '蒙住眼睛坐軟墊練習以刺激本體覺',
          en: 'Blindfolded sitting on soft foam',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: 'Pusher 的視覺垂直感（SVV）是完好的，唯有停止硬推並讓病人自己「看見門框並主動往健側伸手」，才會放下抗拒重校垂直參考系。',
        en: 'Intact SVV allows voluntary realignment when passive pushing stops and sound-side visual targets are provided.',
      },
      conceptTag: { zh: '個案 B：Pusher SVV 介入計畫', en: 'Case B: Pusher SVV Plan' },
    },
    pgyExtension: {
      id: 'c2_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：交班給下一位治療師時，為何在病歷上明確寫出「被動矯正誘發伸肌抗拒（Avoid passive correction）」至關重要？',
        en: '⭐ PGY Extension: Why is documenting "Avoid passive correction" critical during team handoff?',
      },
      options: [
        {
          zh: '若僅寫「坐姿偏左」，接手人員常誤以為無力軟倒而伸手硬拉，反而誘發劇烈推擠惡化甚至造成轉位跌倒',
          en: 'Generic "poor sitting balance" leads staff to pull upright, triggering panic pushing and transfer falls',
        },
        {
          zh: '只是為了湊足病歷字數規定',
          en: 'Purely to meet documentation word-count quotas',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '清楚記載禁忌與機轉能保護跨專業團隊（護理、家屬、接班治療師）在轉位與坐姿擺位時用對線索。',
        en: 'Clear contraindication documentation protects nurses, families, and colleagues during daily transfers.',
      },
      conceptTag: { zh: 'PGY：跨團隊交班安全記述', en: 'PGY: Handoff Safety Documentation' },
    },
  },
  {
    id: 'case_3',
    caseNumber: 3,
    patientLabel: {
      zh: '個案 C · 55 歲 小腦梗塞後（Cerebellar Ataxia）',
      en: 'Case C · 55yo Post-Cerebellar Infarct (Ataxia)',
    },
    vignette: {
      zh: '站立時雙腳自然張很寬，但「張開眼睛站在堅硬平地」就已經出現四面八方、煞不住車的大幅度來回晃動（請觀察左側 CoP Overshoot 軌跡與 Gain 2.8x）。',
      en: 'Wide-based stance yet shows large omnidirectional CoP overshoot even with Eyes Open on firm ground (Gain 2.8x).',
    },
    pathologyId: 'ataxia',
    recommendedTests: ['baseline', 'pull'],
    objectiveFindings: [
      {
        toolCode: 'mCTSIB',
        result: {
          zh: 'Cond 1（平地張眼）即寬底明顯多方向震盪；Cond 2（閉眼）僅微幅增加（非典型 Romberg+）',
          en: 'Marked EO omnidirectional sway in Cond 1; minimal disproportionate jump in Cond 2',
        },
      },
      {
        toolCode: 'Mini-BESTest',
        result: {
          zh: '13/28 分（各面向均有大幅修正過衝與不規律晃動）',
          en: '13/28 (hypermetric over-correction across subscores)',
        },
      },
      {
        toolCode: '5xSTS / 30s CST',
        result: {
          zh: '5xSTS 19 秒（起身最後站直瞬間出現軀幹前後大晃過衝）',
          en: '5xSTS 19s (prominent terminal trunk overshoot on stand-up)',
        },
      },
    ],
    step1Problem: {
      id: 'c3_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（依評估數據，問題核心為何？）',
        en: 'Step 1 · Problem Analysis (What best explains the findings?)',
      },
      options: [
        {
          zh: '① 功能受限：張眼平地站立不穩與起身終點晃動失衡（Mini-BESTest 13/28、5xSTS 19s）due to 動態姿勢控制不足（multisystem）；② 姿勢控制分析：動態姿勢控制不足 due to 姿勢修正增益過高（Hypermetric overshoot）、多方向修正過衝與軀幹震顫（非 Romberg+ 感覺性失調）',
          en: '① Functional: EO firm-ground instability & terminal stand-up overshoot (Mini-BESTest 13/28, 5xSTS 19s) due to impaired dynamic postural control (multisystem); ② Postural control: impaired dynamic postural control due to hypermetric postural scaling, omnidirectional overshoot & truncal titubation (not Romberg+ sensory ataxia)',
        },
        {
          zh: '周邊神經病變導致閉眼時才突然失衡（Romberg 陽性）',
          en: 'Peripheral neuropathy causing isolated eyes-closed collapse (Romberg+)',
        },
        {
          zh: '單純下肢關節活動度受限',
          en: 'Isolated lower-limb joint stiffness',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '「張眼平地就大晃」明確排除單純依賴視覺的感覺性失調（Romberg+），並連結起起身終點煞不住車的過衝現象。',
        en: 'Eyes-open firm-ground oscillation separates cerebellar hypermetria from visual-compensated sensory ataxia.',
      },
      conceptTag: { zh: '個案 C：小腦過度矯正問題分析', en: 'Case C: Cerebellar Problem Analysis' },
    },
    step2Goal: {
      id: 'c3_s2',
      prompt: {
        zh: 'Step 2 · SMART Goal（哪個目標具體呼應 Step 1？）',
        en: 'Step 2 · SMART Goal (Which STG aligns with Step 1?)',
      },
      options: [
        {
          zh: '3 週內於近端穩定與視覺定點輔助下，寬底站立張眼過衝幅降低且 5xSTS 縮短至 ≤14 秒（起身終點無失衡），Mini-BESTest 進步 ≥4 分',
          en: 'In 3 wks, stabilize EO standing overshoot with proximal stabilization & visual targets, cut 5xSTS to ≤14s without terminal loss, and gain ≥4 pts on Mini-BESTest',
        },
        {
          zh: '2 週內在全暗房踩最軟記憶枕單腳閉眼站 30 秒',
          en: 'Single-leg stance eyes closed on thick pillow for 30s in 2 weeks',
        },
        {
          zh: '1 週內消除全部中樞病灶',
          en: 'Resolve cerebellar infarct completely within 1 week',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: 'Goal 設定在可追蹤的 5xSTS 秒數、終點煞停控制及 Mini-BESTest 分數進展，切合臨床現實與 MCID。',
        en: 'Quantifiable 5xSTS terminal control and Mini-BESTest gains provide realistic, trackable clinical milestones.',
      },
      conceptTag: { zh: '個案 C：小腦目標設定', en: 'Case C: Cerebellar Goal Alignment' },
    },
    step3Plan: {
      id: 'c3_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（對應過衝震盪與終點穩定的介入處方？）',
        en: 'Step 3 · Plan Alignment (Which Plan best tames hypermetric overshoot?)',
      },
      options: [
        {
          zh: '以密集主動協調與動態平衡訓練為主軸，從低重心坐姿／四足跪近端軀幹穩定（降低自由度）與視覺定點目標切入，訓練受控坐站煞停（避免常規肢體沙袋負重）',
          en: 'Prioritize intensive active coordinative & balance training from low-CoM proximal trunk stabilization (DoF reduction) with visual targets, progressing to controlled sit-to-stand deceleration (avoid routine limb weighting)',
        },
        {
          zh: '直接要求單腳跳躍與無保護閉眼軟墊訓練',
          en: 'Immediate single-leg hopping and blindfolded foam balance',
        },
        {
          zh: '完全臥床靜養避免任何姿勢挑戰',
          en: 'Strict bed rest avoiding postural tasks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '依 AAN 實證指引（Zesiewicz 2018），小腦失調應以密集主動協調與平衡訓練為核心，搭配低重心近端穩定（降低自由度）與視覺目標受控煞停；常規肢體負重（Weighting）缺乏實證且可能加劇多關節互動扭矩過衝。',
        en: 'Per AAN guidelines (Zesiewicz 2018), intensive active coordinative & balance training with DoF reduction and visual deceleration targets are core—routine limb weighting lacks evidence and may worsen multi-joint overshoot.',
      },
      conceptTag: { zh: '個案 C：密集協調與近端穩定計畫', en: 'Case C: Ataxia Coordinative Plan' },
    },
    pgyExtension: {
      id: 'c3_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：若這位個案同時合併糖尿病周邊神經病變，你在 Plan 的順序上會注意什麼？',
        en: '⭐ PGY Extension: If this patient also had diabetic peripheral neuropathy, how would you adapt the Plan?',
      },
      options: [
        {
          zh: '因缺乏遠端精準感覺且小腦又無法平順阻尼，更須保留清晰「視覺定點參考」與近端骨盆／軀幹觸覺提示，切勿過早遮眼',
          en: 'Preserve clear visual anchors and proximal pelvic/trunk tactile cues rather than early eyes-closed training',
        },
        {
          zh: '優先要求全黑環境練赤腳平衡',
          en: 'Prioritize barefoot training in total darkness',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '雙重損傷時失去本體覺保護，保留視覺錨點與近端阻尼提示才能兼顧安全與協調進步。',
        en: 'With combined sensory + cerebellar deficits, visual anchors and proximal damping preserve safety during motor learning.',
      },
      conceptTag: { zh: 'PGY：雙重損傷（小腦＋周邊神經）策略', en: 'PGY: Dual Ataxia Management' },
    },
  },
  {
    id: 'case_4',
    caseNumber: 4,
    patientLabel: {
      zh: '個案 D · 71 歲 巴金森氏症（雙重任務與 Pull Test 退步）',
      en: "Case D · 71yo Parkinson's (Dual-Task & Retropulsion)",
    },
    vignette: {
      zh: '安靜走廊走起來看似穩，但一開口對話就停步（SWWT），且 Pull Test 往後連退 5 小碎步無法自停！（點左側 Pull Test 與 Dual-Task 觀察）',
      en: 'Walks fairly smoothly alone, yet stops walking when talking (SWWT) and takes 5 festinating steps backward on Pull Test.',
    },
    pathologyId: 'parkinson',
    recommendedTests: ['pull', 'dualtask'],
    objectiveFindings: [
      {
        toolCode: 'Mini-BESTest',
        result: {
          zh: '15/28 分（Reactive Stepping 0/6：Pull Test 連退 5 小步需治療師抱接）',
          en: '15/28 (Reactive Stepping 0/6: 5-step retropulsion requiring catch)',
        },
      },
      {
        toolCode: '10mWT (ST/DT)',
        result: {
          zh: 'ST 1.00 m/s → DT(減 3) 0.62 m/s（DTC +38%！退回有限社區步行）',
          en: 'ST 1.00 m/s → DT 0.62 m/s (DTC +38%, dropping below 0.8 m/s community cutoff)',
        },
      },
      {
        toolCode: 'TUG / TUG-Cog',
        result: {
          zh: 'TUG 13 秒（已超過 PD 跌倒切點 >11.5s）→ TUG-Cog 19 秒（出現明顯 SWWT 停步現象）',
          en: 'TUG 13s (already >11.5s PD fall cutoff) → TUG-Cog 19s with overt SWWT',
        },
      },
      {
        toolCode: 'FGA',
        result: {
          zh: '16/30 分（窄步、快速步行與轉身項目失分）',
          en: '16/30 (narrow BoS, fast gait & pivot turns impaired)',
        },
      },
    ],
    step1Problem: {
      id: 'c4_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（依上述 4 項評估，最完整的臨床推理是？）',
        en: 'Step 1 · Problem Analysis (Which analysis integrates all 4 tools?)',
      },
      options: [
        {
          zh: '① 功能受限：社區步行安全退步並於對話時停步（FGA 16/30、10mWT-DT 0.62 m/s, DTC +38%、TUG-Cog SWWT）due to 動態姿勢控制不足（multisystem，Mini-BESTest 反應項 0/6）與雙重任務注意力分配負荷過高；② 姿勢控制分析：動態姿勢控制不足 due to 反應性跨步幅度縮放受損與動作自動化減退',
          en: '① Functional: unsafe community gait & SWWT (FGA 16/30, 10mWT-DT 0.62 m/s, DTC +38%) due to impaired dynamic postural control (multisystem, reactive stepping 0/6) & dual-task attentional overload; ② Postural control: impaired reactive/dual-task postural control due to hypometric stride scaling & reduced automaticity',
        },
        {
          zh: '單純膝關節退化造成不敢走太快',
          en: 'Isolated knee osteoarthritis limiting gait speed',
        },
        {
          zh: '只有靜態平衡差，社區多工行走沒問題',
          en: 'Only static balance is impaired; community multitasking is safe',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '同時點出「反應性跨步縮水（RPA）」與「自動化喪失導致 DTC +38%」，就能完美銜接外在提示與雙重任務兩大核心介入。',
        en: 'Combining hypometric reactive stepping with +38% DTC links directly to cueing and dual-task interventions.',
      },
      conceptTag: { zh: '個案 D：PD 雙重任務與跨步問題分析', en: 'Case D: PD Problem Analysis' },
    },
    step2Goal: {
      id: 'c4_s2',
      prompt: {
        zh: 'Step 2 · SMART Goal（哪項 Goal 緊密呼應 Step 1 指標？）',
        en: 'Step 2 · SMART Goal (Which STG echoes Step 1 metrics?)',
      },
      options: [
        {
          zh: '4 週內 10mWT-DT 步速由 0.62 提升至 ≥0.80 m/s（DTC 降至 ≤18%），Pull Test 能於 ≤2 大步內自行煞停並使 FGA 達 ≥22/30',
          en: 'In 4 wks, raise 10mWT-DT speed from 0.62 to ≥0.80 m/s (DTC ≤18%), arrest Pull Test in ≤2 large steps, and reach FGA ≥22/30',
        },
        {
          zh: '4 週內在安靜病房坐輪椅安全移動',
          en: 'Propel wheelchair safely in quiet ward in 4 weeks',
        },
        {
          zh: '2 週內閉眼雙腳並攏站 10 秒',
          en: 'Stand feet together eyes closed for 10s in 2 weeks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '將 0.80 m/s 社區門檻、DTC% 下降、Pull Test 大跨步煞停與 FGA ≥22 納入，是極高水準的病歷目標寫法。',
        en: 'Incorporating the 0.80 m/s community threshold, DTC reduction, Pull Test recovery, and FGA ≥22 builds an exemplary SMART Goal.',
      },
      conceptTag: { zh: '個案 D：PD 社區雙重任務目標', en: 'Case D: PD Dual-Task Goal' },
    },
    step3Plan: {
      id: 'c4_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（最適合的動作控制介入計畫為？）',
        en: 'Step 3 · Plan Alignment (Which Plan directly targets both deficits?)',
      },
      options: [
        {
          zh: '外在視覺／聽覺提示（地板橫線／節拍器）擴大跨步幅度 ＋ 反應性大跨步訓練 ＋ Variable-Priority 雙重任務步行與 Posture-First 衛教',
          en: 'External visual/auditory cueing for large steps + high-amplitude reactive stepping + Variable-Priority dual-task gait & Posture-First safety',
        },
        {
          zh: '永久禁止病人走路時說話，只在床上做被動牽拉',
          en: 'Forbid speaking while walking permanently and perform bedside stretching only',
        },
        {
          zh: '練習越來越小、越來越快的碎步',
          en: 'Practice progressively smaller, faster steps',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '外在提示繞道基底核解決幅度縮水，搭配 Variable-Priority 訓練改善注意力切換資源，完全對齊 Problem 與 Goal。',
        en: 'External cues bypass basal ganglia while Variable-Priority training improves attentional switching.',
      },
      conceptTag: { zh: '個案 D：外在提示與變動優先計畫', en: 'Case D: PD Cueing & Dual-Task Plan' },
    },
    pgyExtension: {
      id: 'c4_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：為何這位個案 10mWT-ST 有 1.00 m/s（看似很棒），卻仍被歸類在社區跌倒高風險？',
        en: '⭐ PGY Extension: Why is 1.00 m/s single-task speed misleading for community fall risk here?',
      },
      options: [
        {
          zh: '1.00 m/s 是靠全神貫注於走路的「額葉注意力代償」撐出來的；一遇到對話或路況干擾（DT），步速立刻跌破 0.8 m/s 社區門檻',
          en: 'ST speed relies on fragile frontal compensation; dual-task load collapses speed below the 0.8 m/s community cutoff',
        },
        {
          zh: '因為 1.00 m/s 代表過動風險',
          en: 'Because 1.00 m/s indicates excessive hyperactivity',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '看穿「單一任務下的額葉代償假象」，正是 PGY 在評估與病歷分析超越初學者的關鍵洞察。',
        en: 'Exposing fragile frontal compensation under single-task testing is a hallmark of advanced clinical reasoning.',
      },
      conceptTag: { zh: 'PGY：雙重任務揭露額葉代償', en: 'PGY: Unmasking Frontal Compensation' },
    },
  },
  {
    id: 'case_5',
    caseNumber: 5,
    patientLabel: {
      zh: '個案 E · 64 歲 亞急性左側大腦中風（APA 延遲與偏癱承重）',
      en: 'Case E · 64yo Subacute Left MCA Stroke (APA Delay)',
    },
    vignette: {
      zh: '右側偏癱（僅承重 28%），每次坐站起身或站立伸手拿杯子時軀幹就往前扯晃，EMG 顯示姿勢肌直到手臂動起來後 +55 ms 才活化。',
      en: 'Right hemiparesis (28% paretic loading); trunk lurches during sit-to-stand and reaching; stabilizers fire +55 ms after arm onset.',
    },
    pathologyId: 'stroke',
    recommendedTests: ['baseline', 'dualtask'],
    objectiveFindings: [
      {
        toolCode: 'FMA-LE',
        result: {
          zh: '18/34 分（髖膝仍以伸直協同為主，遠端踝背屈選擇性控制幾乎缺如）',
          en: '18/34 (extensor synergy dominant; minimal isolated ankle dorsiflexion)',
        },
      },
      {
        toolCode: 'TIS',
        result: {
          zh: '11/23 分（坐姿動態軀幹側移與旋轉協調失分，影響伸手穩定基底）',
          en: '11/23 (impaired dynamic sitting shift & trunk coordination)',
        },
      },
      {
        toolCode: 'BBS',
        result: {
          zh: '37/56 分（向前伸手取物、轉身與交替踏階失分）',
          en: '37/56 (functional reach, turning, and alternate stepping impaired)',
        },
      },
      {
        toolCode: '5xSTS / 30s CST',
        result: {
          zh: '17 秒（明顯仰賴健側左側承重，右側患肢僅分擔 ~28% 體重）',
          en: '17s (marked asymmetry; right paretic limb accepts only ~28% load)',
        },
      },
    ],
    step1Problem: {
      id: 'c5_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（整合 FMA-LE、TIS、BBS 與 5xSTS 的問題分析？）',
        en: 'Step 1 · Problem Analysis (Integrating FMA-LE, TIS, BBS & 5xSTS)',
      },
      options: [
        {
          zh: '① 功能受限：坐站起身與站立伸手取物前傾失穩、患側僅承重 28%（5xSTS 17s、BBS 37/56）due to 動態姿勢控制不足（multisystem）；② 姿勢控制分析：動態姿勢控制不足 due to 預期性姿勢調整（APA）延遲（+55 ms）、軀幹動態協調不足（TIS 11/23）與右側下肢遠端選擇性動作控制缺損（FMA-LE 18/34）',
          en: '① Functional: sit-to-stand & reaching instability with 28% paretic loading (5xSTS 17s, BBS 37/56) due to impaired dynamic postural control (multisystem); ② Postural control: impaired dynamic postural control due to delayed APA (+55 ms), impaired trunk coordination (TIS 11/23) & poor right distal selectivity (FMA-LE 18/34)',
        },
        {
          zh: '單純前庭耳石移位導致右側無力',
          en: 'Isolated BPPV causing right-sided weakness',
        },
        {
          zh: '坐姿與站立平衡完全正常，僅需訓練手腕屈曲',
          en: 'Balance is normal; only wrist flexion needs training',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '將遠端選擇性（FMA-LE）、軀幹準備（TIS/APA）與功能承重不對稱（5xSTS/BBS）串在一起，形成極強的因果問題分析。',
        en: 'Linking distal selectivity, trunk APA preparation, and asymmetric functional loading forms a cohesive causal Problem statement.',
      },
      conceptTag: { zh: '個案 E：中風 APA 與承重問題分析', en: 'Case E: Stroke Problem Analysis' },
    },
    step2Goal: {
      id: 'c5_s2',
      prompt: {
        zh: 'Step 2 · SMART Goal（哪個 Goal 直接呼應上述指標？）',
        en: 'Step 2 · SMART Goal (Which STG matches these deficits?)',
      },
      options: [
        {
          zh: '3 週內起坐與站立時右側患肢承重比例由 28% 提升至 ≥42%，5xSTS 縮短至 ≤13 秒且 BBS 進步至 ≥45/56 分',
          en: 'In 3 wks, raise right paretic loading from 28% to ≥42%, cut 5xSTS to ≤13s, and increase BBS to ≥45/56',
        },
        {
          zh: '1 週內即可雙腳跳繩 50 下',
          en: 'Jump rope 50 times in 1 week',
        },
        {
          zh: '4 週內維持健側承重 80% 即可',
          en: 'Maintain 80% sound-limb loading for 4 weeks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '把承重比例、5xSTS 秒數與 BBS 跌倒切點（45 分）一起訂入目標，治療前後評估時完全可量化比對。',
        en: 'Combining weight-bearing %, 5xSTS time, and the BBS 45-pt fall threshold makes progress directly measurable.',
      },
      conceptTag: { zh: '個案 E：中風承重與 BBS 目標', en: 'Case E: Stroke Loading Goal' },
    },
    step3Plan: {
      id: 'c5_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（最能同時誘發患側承重與重建 APA 前饋的 Plan？）',
        en: 'Step 3 · Plan Alignment (Which Plan targets paretic loading & APA?)',
      },
      options: [
        {
          zh: '健側踩低階梯強迫重心轉移至右側患肢 ＋ 坐／站姿多方向自主快速伸手取物訓練（重建負毫秒 APA）＋ 承重下患側髖／踝控制練習',
          en: 'Sound-foot step block for forced paretic weight-shift + multi-directional rapid reaching (APA retraining) + closed-chain hip/ankle control',
        },
        {
          zh: '把所有水杯改放到健側旁邊避免身體移動',
          en: 'Keep all objects on the sound side to prevent weight shifting',
        },
        {
          zh: '僅執行健側單手握力球訓練',
          en: 'Sound-hand grip ball squeezing only',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '健側微墊高強迫患肢吃重，再透過主動伸手任務讓中樞重新學會提早啟動核心與下肢 APA，完全呼應 Problem 與 Goal！',
        en: 'Forced paretic weight-shift plus goal-directed reaching recalibrates feedforward APA timing.',
      },
      conceptTag: { zh: '個案 E：強制承重與 APA 計畫', en: 'Case E: Stroke APA & Loading Plan' },
    },
    pgyExtension: {
      id: 'c5_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：考量 FMA-LE 18/34 顯示遠端踝選擇性極低，為何短期內不建議單純靠「坐在床邊懸空勾腳板」來期望他恢復站立踝策略？',
        en: '⭐ PGY Extension: Given FMA-LE 18/34 (poor ankle selectivity), why is open-chain ankle pumping alone insufficient for standing balance?',
      },
      options: [
        {
          zh: '懸空開放鏈難以遷移至閉鎖鏈姿勢控制；應在「部分承重站姿」練近端髖策安全代償＋預先核心啟動，同時於功能承重角度誘發遠端',
          en: 'Open-chain drills poorly transfer to closed-chain balance; train safe proximal hip strategies & APA under paretic loading while eliciting distal control functionally',
        },
        {
          zh: '因為中風病人完全不能練腳踝',
          en: 'Because stroke patients must never move the ankle',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '任務特異性（Task-specificity）與協同解離限制決定了 Plan 必須貼近站立承重生物力學！',
        en: 'Task-specificity dictates closed-chain functional training rather than isolated open-chain pumping.',
      },
      conceptTag: { zh: 'PGY：任務特異性與閉鎖鏈策略', en: 'PGY: Closed-Chain Specificity' },
    },
  },
];
