import type { ChallengeCase } from '../types/lab';

export const CH1_CHALLENGES: ChallengeCase[] = [
  {
    id: 'ch1_case_1',
    caseNumber: 1,
    patientLabel: {
      zh: '個案 1 · 65 歲 亞急性左側大腦中風（原發＋次發緊繃）',
      en: 'Case 1 · 65yo Subacute Left MCA Stroke (Primary + Secondary)',
    },
    vignette: {
      zh: '左側 MCA 梗塞第 3 週，目前坐到站與床椅轉位需治療師中度協助（Mod A），且治療師發現右肩有輕度半脫位、右腳跟在承重時踩不太平。',
      en: '3 weeks post-left MCA stroke. Needs Mod A for sit-to-stand and transfers; mild right shoulder subluxation and right heel stays slightly off floor.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BI 45/100；起坐與床椅轉位需 Mod A；目前尚無法獨立步行。',
        en: 'BI 45/100; Mod A for sit-to-stand & transfers; non-ambulatory independently.',
      },
      strategy: {
        zh: '起坐時軀幹明顯往左側（健側）歪斜代償、右側髖伸推進不足，右腳跟無法平貼地面承重。',
        en: 'Trunk leans left during STS with weak right hip extension; right heel fails to plant flat.',
      },
      impairment: {
        zh: '右側膝伸 MMT 3-/5、踝背屈 1/5；下肢 Brunnstrom III；右腓腸肌 MAS 2 且 PROM DF -5°；右上肢 Stage II 伴肩峰下 1.5 指半脫位。',
        en: 'Right knee ext MMT 3-/5, DF 1/5; LE Stage III; MAS 2 + PROM DF -5°; UE Stage II with 1.5-finger shoulder sulcus.',
      },
      resources: {
        zh: '認知 JOMAC 完好、左側肢體肌力 5/5、對自我復健動機高。',
        en: 'Intact JOMAC cognition, 5/5 left limbs, high rehabilitation motivation.',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'BI / FIM',
        result: {
          zh: 'Barthel Index 45/100（起坐與轉位需 Mod A）',
          en: 'BI 45/100 (Mod A for STS & transfers)',
        },
      },
      {
        toolCode: 'Brunnstrom / MAS',
        result: {
          zh: '右下肢 Stage III、腓腸肌 MAS 2；右上肢 Stage II',
          en: 'Right LE Stage III, Gastroc MAS 2; UE Stage II',
        },
      },
      {
        toolCode: 'MMT / PROM',
        result: {
          zh: '右膝伸 3-/5、DF 1/5；右踝背屈 PROM -5°（次發緊繃）',
          en: 'Right knee ext 3-/5, DF 1/5; PROM DF -5° (secondary tightness)',
        },
      },
    ],
    step1Problem: {
      id: 'ch1_c1_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（運用階層式 due to / related to ＋ 潛在問題，哪項最精準？）',
        en: 'Step 1 · Problem Analysis (Which statement best uses layered due to / related to + potential future problems?)',
      },
      options: [
        {
          zh: '① 功能受限：起坐與轉位需 Mod A（BI 45/100）且起身時明顯向左偏斜代償 due to 動態姿勢控制不足（multisystem）；② 姿勢控制分析：動態姿勢控制不足（multisystem） due to 右下肢無力（3-/5）、伸直協同（Brunnstrom III）、高張力（MAS 2）與右踝背屈角度受限（PROM -5°）；③ 結構關聯與潛在問題：右踝背屈角度受限（ROM limitation） related to 次發性腓腸肌短縮緊繃（body structure），潛在問題：右肩半脫位疼痛風險',
          en: '① Functional: Mod A STS/transfers (BI 45) with leftward lean due to impaired dynamic postural control (multisystem); ② Postural control: impaired dynamic postural control due to R LE paresis (3-/5), extensor synergy (Stage III), spasticity (MAS 2) & limited ankle DF ROM (PROM -5°); ③ Body function/structure & future risk: limited ankle DF ROM related to secondary gastroc shortening/tightness, plus potential R shoulder subluxation pain risk',
        },
        {
          zh: '1. 巴氏量表 45 分 2. 腳踝無力 3. 緊繃 4. 手不會動（無因果連結與預防）',
          en: '1. BI 45. 2. Weak ankle. 3. Tight calf. 4. Weak arm (no causal links or prevention)',
        },
        {
          zh: '因認知功能完全喪失導致無法配合起坐',
          en: 'Unable to stand due to complete cognitive loss',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '此寫法採標準階層下鑽：先寫 Functional limitation due to 動態姿勢控制不足，下一層再寫姿勢控制不足 due to 單系統損傷（不重複羅列），並以 related to 連結 ROM 受限 ↔ 次發性腓腸肌短縮緊繃，最後補上右肩半脫位潛在問題！',
        en: 'Follows the layered cascade: Functional limitation → due to → Postural control → due to → Single-system impairments (no duplication), reserving "related to" for DF ROM limitation ↔ secondary calf tightness plus potential shoulder pain risk.',
      },
      conceptTag: { zh: 'Ch1 個案1：階層式 due to/related to 與肩痛預防', en: 'Ch1 Case 1: Layered Causal Chain & Prevention' },
    },
    step2Goal: {
      id: 'ch1_c1_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（呼應上述 Problem 與任務導向目標原則）',
        en: 'Step 2 · Task-Oriented Goal (Echoing Problem & task-oriented principles)',
      },
      options: [
        {
          zh: '3 週內右踝 DF PROM 恢復至 ≥0°（Impairment），並在患側對稱承重下，從 Gentile 固定椅面封閉環境（1A/1C）進階至變換椅高靜止變異環境（2A/2C），將起坐轉位協助降至 Min A、BI ≥65（Task-specific strategy），且全程維持右肩無痛',
          en: 'In 3 wks, restore ankle PROM ≥0°, achieve Min A symmetrical STS/transfers (BI ≥65) progressing from closed fixed-seat (Gentile 1A/1C) to varied-height stationary settings (2A/2C), and keep right shoulder pain-free',
        },
        {
          zh: '3 週內能閉眼走過窄平衡木 20 公尺',
          en: 'Walk 20m on narrow balance beam eyes closed in 3 weeks',
        },
        {
          zh: '4 週內僅練習仰臥直膝抬腿達 5/5',
          en: 'Perform supine SLR 5/5 only in 4 weeks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '同時涵蓋 Impairment 改善（PROM ≥0°＋無肩痛預防）與 Functional/Strategy 目標（對稱承重起坐降至 Min A），前後緊密呼應！',
        en: 'Covers both impairment/prevention (PROM ≥0°, pain-free shoulder) and functional strategy (Min A symmetrical STS).',
      },
      conceptTag: { zh: 'Ch1 個案1：任務導向目標呼應', en: 'Ch1 Case 1: Task-Oriented Goal' },
    },
    step3Plan: {
      id: 'ch1_c1_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（如何同時處理次發緊繃、任務訓練與善用優勢資源？）',
        en: 'Step 3 · Plan Alignment (Addressing secondary tightness, task training & Resources)',
      },
      options: [
        {
          zh: '慢速持續擺位／副木輔助處理次發緊繃（避免快拉激發 Ia，不單靠短時被動拉筋）＋ 健側微墊高強迫患側承重之起坐任務練習（運用完整 JOMAC 認知給予回饋）＋ 轉位肩關節擺位／護具預防肩痛',
          en: 'Slow sustained positioning/splinting as an adjunct for tightness + forced paretic weight-shift STS practice (using intact JOMAC cognition for feedback) + shoulder protection during transfers',
        },
        {
          zh: '只做健側單手推牆與患側被動搖晃',
          en: 'Sound-arm wall pushups & passive limb shaking only',
        },
        {
          zh: '教導病人完全不要用右腳踩地，永遠用左腳單腳跳轉位',
          en: 'Teach single-leg hopping transfers on left leg permanently',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '針對次發緊繃用牽拉、針對承重偏差用任務導向練習、善用完整認知當 Resources，且落實肩痛預防——每一筆檢查數據都有對應到 Plan！',
        en: 'Every Objective finding—tightness, loading asymmetry, intact cognition, and shoulder risk—maps directly to an element of the Plan.',
      },
      conceptTag: { zh: 'Ch1 個案1：全鏈條介入對應', en: 'Ch1 Case 1: Aligned Plan' },
    },
    pgyExtension: {
      id: 'ch1_c1_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：為何病歷上必須分開交代「MAS 2（神經性張力）」與「PROM -5°（次發性緊繃）」，而不是混寫成「小腿很緊」？',
        en: '⭐ PGY Extension: Why explicitly separate "MAS 2 (neural spasticity)" from "PROM -5° (secondary contracture)"?',
      },
      options: [
        {
          zh: 'MAS 屬原發性神經反射亢進（需動態承重與抑制控制），PROM -5° 屬次發性結締組織縮短（需低強度持續牽拉/副木）；兩者處置機轉與預後時間不同',
          en: 'Neural spasticity (MAS) responds to weight-bearing/inhibition, whereas structural shortening (PROM -5°) requires prolonged stretch/splinting with distinct timelines',
        },
        {
          zh: '只是英文簡寫比較好看',
          en: 'Purely for stylistic abbreviation',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '精準區分原發與次發損傷是 PGY 決定「該伸展擺位、副木還是配合抗張力藥」的核心依據。',
        en: 'Differentiating neural hypertonia from structural shortening directly governs stretching, splinting, and medical co-management.',
      },
      conceptTag: { zh: 'PGY：原發張力 vs 次發攣縮鑑別', en: 'PGY: Spasticity vs Contracture' },
    },
  },
  {
    id: 'ch1_case_2',
    caseNumber: 2,
    patientLabel: {
      zh: '個案 2 · 28 歲 C6 脊髓損傷（SCI ASIA B — 替代策略與預防）',
      en: 'Case 2 · 28yo C6 SCI (AIS B — Alternative Strategy & Prevention)',
    },
    vignette: {
      zh: '車禍後 C6 頸髓損傷亞急性期，目前床椅轉位需兩人或 Max A，無法站立，久坐後臀部略紅且咳嗽力道偏弱。',
      en: 'Subacute C6 SCI. Transfers require Max A, non-ambulatory, mild sacral redness after prolonged sitting, and weak cough.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'FIM 轉位 2 分（Max A）、輪椅室內推進 3 分（需輔助推圈）；無法獨立步行。',
        en: 'FIM Transfers 2/7 (Max A), Wheelchair propulsion 3/7; non-ambulatory.',
      },
      strategy: {
        zh: '尚未建立 C6 替代性策略：試圖拉扯但缺乏抓握與三角肌前鎖骨盆騰空技巧。',
        en: 'Has not yet acquired C6 alternative strategies (tenodesis grasp or anterior deltoid locking for push-ups).',
      },
      impairment: {
        zh: 'ASIA C6 B（C7 肱三頭肌 1/5、C8 以下運動 0/5，保留 S4–S5 薦髓感覺與深層感覺）；胸廓擴張受限（咳痰弱）＋坐骨壓傷高風險。',
        en: 'AIS C6 B (C7 triceps 1/5, motor 0/5 below C7, S4–S5 sacral & deep sensory-incomplete); reduced chest expansion & high pressure-injury risk.',
      },
      resources: {
        zh: '⭐ 雙側 C6 腕伸肌（4/5）與三角肌（5/5）保留完整，具極佳訓練 Tenodesis 與替代策略潛力！',
        en: '⭐ Intact bilateral C6 wrist extensors (4/5) & deltoids (5/5)—prime Resources for tenodesis & alternative transfers!',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'ASIA (ISNCSCI)',
        result: {
          zh: 'C6 感覺不完全損傷（AIS B）；C6 腕伸肌 4/5、C7 三頭肌 1/5',
          en: 'C6 AIS B; C6 wrist extensors 4/5, C7 triceps 1/5',
        },
      },
      {
        toolCode: 'BI / FIM',
        result: {
          zh: 'FIM 轉位 2/7（Max A）、輪椅推進 3/7；久坐後薦骨壓紅警示',
          en: 'FIM Transfer 2/7, Wheelchair 3/7; sacral erythema warning',
        },
      },
    ],
    step1Problem: {
      id: 'ch1_c2_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（依 HOAC II 聚焦可代償技巧、可用上肢資源與潛在問題）',
        en: 'Step 1 · Problem Analysis (HOAC II modifiable/compensable factors & potential problems)',
      },
      options: [
        {
          zh: '① 功能受限：床椅轉位與輪椅推進高度依賴（FIM 2–3/7）且缺乏騰空轉位與推輪技巧 due to 坐姿動態姿勢控制不足（multisystem）與尚未建立 Tenodesis 抓握／三角肌鎖肘轉位代償技巧；② 姿勢控制分析：坐姿動態姿勢控制不足 due to 尚未建立高節位代償平衡策略（頭頸—肩帶反向配重與肩外轉鎖肘撐床 prop-sitting），以及具神經支配之肩帶／上肢肌群（三角肌、肩胛穩定肌、胸大肌鎖骨部）支撐耐力不足；③ 潛在未來問題：坐骨壓傷風險（related to 減壓技巧未建立與坐姿感覺缺損）及排痰效率下降風險（related to 輔助咳痰與肺容積擴張技巧未建立；C7 以下與 T1–L5 軀幹肌去支配屬背景預後，不列為待改善問題）',
          en: '① Functional: dependent transfers/WC mobility (FIM 2–3/7) with unlearned lift-off & propulsion due to impaired dynamic sitting postural control (multisystem) & unlearned Tenodesis/deltoid-lock transfer strategies; ② Postural control: impaired dynamic sitting postural control due to unlearned compensatory balance strategies (head-shoulder counterbalance & ER-locked prop-sitting) and modifiable endurance deficits in innervated shoulder girdle/UE muscles (deltoids, scapular stabilizers, clavicular pec major); ③ Potential future problems: pressure injury risk (related to unlearned pressure relief & sensory loss) & airway clearance risk (related to unlearned assisted cough & lung volume recruitment; below-level C7/T1–L5 trunk denervation stays in prognosis context)',
        },
        {
          zh: '完全是因為病人故意不出力伸直手肘',
          en: 'Patient simply refuses to extend the elbows',
        },
        {
          zh: '問題僅在腳踝扭傷，下週即可正常跑步',
          en: 'Isolated ankle sprain; expected to run next week',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '依 HOAC II 原則，SCI 損傷節位以下去支配（C7/C8 0/5）屬於不可逆預後背景，Problem List 應聚焦「尚未習得之替代策略、具支配之上肢可用肌力耐力」與「壓傷／排痰預防」等 PT 真正可介入的項目！',
        en: 'Per HOAC II, below-level denervation stays in prognosis context while Problems List targets trainable C6 resources, alternative techniques, and ulcer/airway prevention.',
      },
      conceptTag: { zh: 'Ch1 個案2：SCI 可改善問題與預防項目', en: 'Ch1 Case 2: SCI Modifiable Problems' },
    },
    step2Goal: {
      id: 'ch1_c2_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（基於 ASIA C6 優勢資源訂定切合實際的 Goal）',
        en: 'Step 2 · Task-Oriented Goal (Realistic goal leveraging C6 Resources)',
      },
      options: [
        {
          zh: '4 週內善用完整 C6 腕伸肌與三角肌資源，習得 Tenodesis 推進與轉位板替代策略使 FIM 轉位達 ≥5/7（Supervision），並維持皮膚無壓傷及有效咳痰',
          en: 'In 4 wks, leverage intact C6 wrist extensors/deltoids for tenodesis WC propulsion & sliding-board transfers (FIM ≥5/7) with intact skin & airway clearance',
        },
        {
          zh: '2 週內讓 T1 以下肌力恢復至 5/5 並完全不用輪椅',
          en: 'Restore 5/5 LE strength below T1 and discard wheelchair in 2 weeks',
        },
        {
          zh: '4 週內只練習單腳站立 60 秒',
          en: 'Practice 60s single-leg standing in 4 weeks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '根據神經生理預後考量，C6 AIS B 的目標核心是將保留肌群轉化為功能獨立度（FIM ≥5）並落實零壓傷！',
        en: 'Prognosis-aligned goals maximize independence via preserved C6 myotomes while preventing secondary ulcers.',
      },
      conceptTag: { zh: 'Ch1 個案2：SCI 預後導向目標', en: 'Ch1 Case 2: SCI Prognostic Goal' },
    },
    step3Plan: {
      id: 'ch1_c2_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（Alternative Strategy 替代策略處方）',
        en: 'Step 3 · Plan Alignment (Alternative Strategy Plan)',
      },
      options: [
        {
          zh: '採替代策略開發（Alternative strategy）：訓練利用三角肌鎖肘搭配轉位板轉位、Tenodesis 抓握推輪椅（配合指屈肌適度緊繃保留），並納入每 20 分鐘輪椅減壓與呼吸擴張/輔助咳痰衛教',
          en: 'Alternative strategy training: anterior deltoid elbow-locking sliding-board transfers, tenodesis WC propulsion, plus q20min pressure-relief & assisted coughing drills',
        },
        {
          zh: '強力把手指屈肌拉到極度鬆弛使 Tenodesis 完全消失',
          en: 'Aggressively stretch finger flexors into full laxity, abolishing tenodesis',
        },
        {
          zh: '只做下肢被動腳踏車，不教轉位與減壓',
          en: 'Passive leg cycling only; omit transfers and pressure relief',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: 'C6 病人需要保留適度手指屈肌緊繃來完成 Tenodesis 抓握！這是結合「Alternative strategy + Resources」與「Prevention」的絕佳臨床實踐。',
        en: 'Preserving controlled finger-flexor tightness enables tenodesis—an exact clinical application of Resources & Alternative Strategy.',
      },
      conceptTag: { zh: 'Ch1 個案2：SCI 替代策略處方', en: 'Ch1 Case 2: SCI Alternative Strategy' },
    },
    pgyExtension: {
      id: 'ch1_c2_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：為何幫 C6 SCI 牽拉手部時，不能像對待一般肌腱緊繃一樣把「腕伸＋指伸」同時拉到底？',
        en: '⭐ PGY Extension: Why avoid simultaneously stretching wrist extension + finger extension (over-stretching long finger flexors) in C6 SCI?',
      },
      options: [
        {
          zh: '過度拉鬆長指屈肌會破壞自然「Tenodesis（腕背屈帶動手指被動抓握）」替代功能，反而使病人失去拿水杯與推進能力',
          en: 'Over-stretching long finger flexors destroys passive tenodesis grasp powered by active C6 wrist extension',
        },
        {
          zh: '因為手部沒有神經不會有變化',
          en: 'Because hand tissues never change length',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '理解「哪些肌肉緊繃是有用的結構資源」，是區分初階與進階神經物理治療師的關鍵臨床思維！',
        en: 'Knowing when selective tightness serves as a functional resource separates advanced neuro-PT reasoning.',
      },
      conceptTag: { zh: 'PGY：Tenodesis 結構資源保護', en: 'PGY: Preserving Tenodesis' },
    },
  },
  {
    id: 'ch1_case_3',
    caseNumber: 3,
    patientLabel: {
      zh: '個案 3 · 70 歲 右腦半球中風合併感知與認知障礙（左側忽略 ＋ 結構性失用）',
      en: 'Case 3 · 70yo Right Hemisphere Stroke (Left Neglect & Constructional/Dressing Apraxia)',
    },
    vignette: {
      zh: '右腦梗塞後，手腳力氣其實不差（4/5），但推輪椅老是撞到左側門框、不會對準操作左側輪椅煞車與空間排列，且無法聽懂複雜的多步驟指令。',
      en: 'Post-right hemisphere stroke. Limb strength is 4/5, yet bumps wheelchair into left doorframes, struggles with spatial/visuoconstructional alignment of left wheel locks, and misses multi-step commands.',
    },
    threeLevelSummary: {
      functional: {
        zh: 'BI 35/100；輪椅移動與轉位均需持續安全監督或中度協助（Mod A），屢次撞左側門框。',
        en: 'BI 35/100; Mod A/supervision for transfers & WC mobility with repeated left-side collisions.',
      },
      strategy: {
        zh: '擺位與操作煞車時空間順序錯亂，且完全未向左側空間轉頭掃視環境線索。',
        en: 'Spatial/visuoconstructional breakdown on brakes/positioning and absent leftward visual scanning.',
      },
      impairment: {
        zh: 'JOMAC 安全判斷與抽象思考受損（併見注意力易分散）；臨床借用 RLAS-R V 描述其混亂分心行為；左側單側空間忽略（Unilateral Neglect）＋空間結構／穿衣失用症（Constructional / Dressing Apraxia）；坐姿平衡 Fair。',
        en: 'Impaired JOMAC judgment/abstraction (with distractibility); RLAS-R V behavioral level; Left Unilateral Neglect & Constructional/Dressing Apraxia; sitting Functional Balance Grade Fair.',
      },
      resources: {
        zh: '雙側肌力皆保留 4/5，且在單一步驟視覺示範／觸覺導引下能完成模仿。',
        en: 'Preserved 4/5 limb strength and capacity to imitate brief single-step visual/tactile cues.',
      },
    },
    objectiveFindings: [
      {
        toolCode: 'JOMAC / RLAS',
        result: {
          zh: 'JOMAC 安全判斷與抽象思考（問題解決）缺損；行為分級相當 RLAS-R Level V',
          en: 'JOMAC judgment/abstraction & problem-solving impaired; RLAS-R Level V behavior',
        },
      },
      {
        toolCode: 'BI / FIM',
        result: {
          zh: 'BI 35/100（安全監督與空間／動作順序障礙導致高協助量）',
          en: 'BI 35/100 (high assistance driven by safety & spatial/sequencing deficits)',
        },
      },
      {
        toolCode: 'Functional Balance Grades',
        result: {
          zh: '坐姿動態平衡 Fair（易因忽略左側而重心偏移未察覺）',
          en: 'Sitting dynamic balance Fair (unaware of leftward drift)',
        },
      },
    ],
    step1Problem: {
      id: 'ch1_c3_s1',
      prompt: {
        zh: 'Step 1 · Problem Analysis（為何肌力有 4/5 卻 BI 只有 35 分？）',
        en: 'Step 1 · Problem Analysis (Why is BI 35 despite 4/5 limb strength?)',
      },
      options: [
        {
          zh: '① 功能受限：輪椅移動與轉位不安全且需 Mod A（BI 35/100）due to 坐姿動態姿勢控制不足（Fair）、左側單側忽略與空間結構失用症（Perceptual）合併安全判斷及注意力缺損（JOMAC / RLAS-R V）；② 姿勢控制分析：坐姿動態姿勢控制不足 due to 左側空間忽略致重心偏斜未察覺（而非單純肌力不足）',
          en: '① Functional: unsafe transfers/WC mobility (BI 35) due to impaired dynamic sitting postural control (Fair), left Unilateral Neglect & Constructional Apraxia (Perceptual), and impaired safety judgment/attention (JOMAC / RLAS-R V); ② Postural control: impaired dynamic sitting balance due to unaware leftward drift from left neglect (rather than weakness)',
        },
        {
          zh: '因為雙腳肌力只有 0 分導致完全不能動',
          en: 'Because bilateral leg strength is 0/5',
        },
        {
          zh: '只是視力近視沒有戴眼鏡',
          en: 'Purely uncorrected myopia',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '精準把認知（JOMAC/RLAS）與感知障礙（Neglect/Apraxia）連結到 Functional 安全風險，避免誤當成「懶惰或肌力差」。',
        en: 'Links cognitive/perceptual deficits directly to functional safety rather than assuming weakness.',
      },
      conceptTag: { zh: 'Ch1 個案3：認知感知限制安全獨立', en: 'Ch1 Case 3: Cognitive-Perceptual Problem' },
    },
    step2Goal: {
      id: 'ch1_c3_s2',
      prompt: {
        zh: 'Step 2 · Task-Oriented Goal（環境與監督調適目標）',
        en: 'Step 2 · Task-Oriented Goal (Environmental & cueing adaptation)',
      },
      options: [
        {
          zh: '2 週內在固定單步驟口頭／視覺線索導引下，能主動向左掃視並在 Min A 下依序完成輪椅鎖煞車與床椅轉位，室內推進無左側碰撞',
          en: 'In 2 wks, with structured single-step visual/verbal cues, scan leftward to lock brakes and transfer at Min A without left-side collisions',
        },
        {
          zh: '1 週內背誦完 20 頁交通法規並獨自開車外出',
          en: 'Memorize 20-page traffic manual and drive alone in 1 week',
        },
        {
          zh: '2 週內在吵雜大廳邊背詩邊快跑',
          en: 'Recite poetry while sprinting in a noisy lobby in 2 weeks',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '符合 RLAS V 認知特性（需要結構化引導與環境簡化）以及解決實際碰撞風險的可量化目標。',
        en: 'Matches RLAS V structural needs while quantifying safe leftward scanning and sequencing.',
      },
      conceptTag: { zh: 'Ch1 個案3：認知感知安全目標', en: 'Ch1 Case 3: Safety & Cueing Goal' },
    },
    step3Plan: {
      id: 'ch1_c3_s3',
      prompt: {
        zh: 'Step 3 · Plan Alignment（溝通與治療環境調整）',
        en: 'Step 3 · Plan Alignment (Communication & environment modification)',
      },
      options: [
        {
          zh: '依制約模型（Environment 簡化）＋生態理論線索：安靜空間於左側門框／煞車貼高對比色標引導主動左視掃描（Neglect）＋單步驟徒手引導（手覆手觸覺示範）練習真實情境順序（Apraxia），善用 4/5 肌力資源',
          en: 'Constraints & Ecological cueing: quiet room + high-contrast left visual anchors (Neglect) + single-step hand-over-hand real-object sequencing (Apraxia) leveraging 4/5 strength',
        },
        {
          zh: '一次下達五個複雜口頭指令，並把治療床擺在極度吵雜的走道中央',
          en: 'Deliver five-step verbal instructions rapidly in a chaotic hallway',
        },
        {
          zh: '只做雙腳 20 公斤沙包阻力訓練',
          en: '20-kg leg-press resistance only',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '呼應「History & System Review 決定溝通互動與調整檢查/治療步驟」！對 RLAS V 與 Apraxia，簡短單步驟＋高對比左線索才有效。',
        en: 'Mental status dictates communication style and procedural simplification.',
      },
      conceptTag: { zh: 'Ch1 個案3：認知感知調整計畫', en: 'Ch1 Case 3: Adapted Plan' },
    },
    pgyExtension: {
      id: 'ch1_c3_pgy',
      prompt: {
        zh: '⭐ PGY 進階思考：無論左腦優勢半球常見的意念運動性失用症或右腦頂葉相關的空間結構／穿衣失用症，為何「長篇大論解釋動作原理」常使表現更差，反而該改用「真實情境導引」？',
        en: '⭐ PGY Extension: Across left-dominant ideomotor apraxia or right-parietal constructional/dressing apraxia, why does lengthy verbal talk worsen performance, favoring contextual task guidance?',
      },
      options: [
        {
          zh: '失用症（Apraxia）患者常因語言—動作轉換或空間身體基模編碼受損，過多口頭抽象描述會加重混亂；在真實工具情境中給予單一步驟「徒手觸覺示範」更能誘發程序性動作',
          en: 'Verbal-motor or visuospatial body-schema translation fails under abstract talk; contextual real-object cues with single-step tactile guidance tap procedural motor circuits',
        },
        {
          zh: '因為 4/5 肌力太弱不能說話',
          en: 'Because 4/5 strength prevents speech',
        },
      ],
      correctIndex: 0,
      rationale: {
        zh: '這正是神經動作控制與實務衛教結合的深度推理：減少口語負荷、善用環境線索與真實物件操作（Ecological context）。',
        en: 'Minimizing verbal load while using real-world ecological affordances unlocks procedural execution.',
      },
      conceptTag: { zh: 'PGY：Apraxia 指導原則', en: 'PGY: Apraxia Coaching Strategy' },
    },
  },
];
