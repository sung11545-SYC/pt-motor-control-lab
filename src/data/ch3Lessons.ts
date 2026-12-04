import type { LessonDefinition } from '../types/lab';

export const CH3_LESSONS: LessonDefinition[] = [
  {
    id: 1,
    code: '01',
    shortTitle: { zh: '皮質分區與下行徑路', en: 'CORTICAL NETWORKS' },
    title: {
      zh: '大腦皮質運動規劃區（SMA · PMC · PPC）與皮質脊髓束執行徑路',
      en: 'Cortical Planning (SMA, PMC, PPC) vs. Execution (M1 & Corticospinal Tract)',
    },
    subtitle: {
      zh: '別以為中風病灶都只會沒力！區分「動不了（M1/CST）」vs.「有力量卻不會啟動或不會用工具（SMA/PMC/PPC）」，才不會開錯處方。',
      en: 'Separate distal execution loss (M1/CST) from intact-strength deficits in internal initiation (SMA), cue readiness (PMC), and praxis/space (PPC).',
    },
    overview: {
      summary: {
        zh: '大腦皮質動作控制由規劃區與執行區分工合作：後頂葉（PPC）整合視覺與身體空間基模；輔助運動區（SMA）主導內在自發啟動與雙手序列；運動前皮質（PMC）負責依外在感覺線索準備近端姿勢；最後由初級運動皮質（M1）經外側皮質脊髓束（Lateral CST）精準執行遠端個別關節動作。不同腦區病灶在客觀肌力與 Plan 設計上截然不同。',
        en: 'Cortical motor control splits planning and execution: PPC maps visuospatial praxis, SMA governs internal sequencing/bimanual timing, PMC primes proximal stability from external cues, and M1 executes distal fractionated control via the lateral corticospinal tract.',
      },
      keyPoints: [
        {
          zh: 'M1 / 外側皮質脊髓束（CST）：主控對側遠端精細分化控制（指/踝）；受損則肌力喪失、協同綁定（Brunnstrom II–III）。',
          en: 'M1 / Lateral CST governs contralateral distal fractionation; lesions produce weakness and synergy coupling.',
        },
        {
          zh: 'SMA（輔助運動區）vs. PMC（運動前皮質）：SMA 傷及「沒有外力提示就啟動不了」與雙手協調；PMC 傷及「近端穩定與感覺線索轉動作」準備。',
          en: 'SMA governs internal initiation & bimanual sequencing; PMC links external sensory cues to proximal stabilization.',
        },
        {
          zh: 'PPC（後頂葉皮質）：傷及會出現「肌力 4–5/5 卻不會正確使用物品（Apraxia）與單側忽略（Neglect）」，須避免長篇口頭抽象指令！',
          en: 'PPC lesions yield Apraxia and Unilateral Neglect despite 4–5/5 strength—avoid lengthy abstract verbal instruction.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（肌力夠卻失能）：遇到「手腳 MMT 4/5，但推輪椅老撞左邊或不會鎖煞車」時，Problem List 不能只寫肌力！應連結至皮質整合與感知計畫缺損（Apraxia / Neglect），Plan 改用高對比色標＋單步驟觸覺示範。',
        en: 'Clinical Pearl: When 4/5 strength coexists with brake sequencing failure or left collisions, attribute Problems to Apraxia/Neglect and shift Plan to tactile/visual cues.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（雙側下行系統互補）：外側皮質脊髓束（CST）傷後遠端精細控制極易受創，但支配軀幹與近端帶的腹內側徑路（Ventromedial / Reticulospinal tracts）具雙側皮質投射，因此近端平衡與起坐通常比手指精細抓握恢復得更快；若早期忽略遠端誘發，恐使患側過度依賴近端網狀脊髓代償！',
        en: 'PGY Insight (Lateral vs. Ventromedial Systems): Bilaterally innervated ventromedial tracts aid earlier proximal trunk recovery, whereas unilateral lateral CST demands targeted distal task training to avoid learned non-use.',
      },
    },
    assessmentToolIds: ['brunnstrom_mas', 'mmt_prom', 'jomac_rlas'],
    references: [
      {
        citation:
          'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice (Cortical Motor Systems & Descending Pathways).',
        note: {
          zh: '解析 M1、SMA、PMC、PPC 分工以及外側 vs. 腹內側下行運動路徑對動作恢復之影響。',
          en: 'Details cortical planning vs. execution hubs and lateral vs. ventromedial descending tracts.',
        },
      },
      {
        citation:
          'Lawrence DG & Kuypers HGJM (1968). The functional organization of the motor system in the monkey. Brain; Goldenberg G (2009) Apraxia.',
        note: {
          zh: '奠定外側皮質脊髓束主導遠端分化控制與頂葉實作（Praxis）障礙之神經學基礎。',
          en: 'Establishes lateral CST distal fractionation and parietal apraxia mechanisms.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：四大皮質功能定位與下行徑路分工源自神經解剖與動作控制經典研究；左側大腦圖互動切換與範例病歷為教學示範模型。',
      en: 'Evidence: Cortical localization follows classic neuroanatomy; interactive region cards and charting snippets are teaching models.',
    },
    tryItActions: [
      {
        id: 'cortex_m1',
        label: { zh: '檢視 ①：M1 / 皮質脊髓束 (執行與協同)', en: 'View ①: M1 / CST' },
        badge: 'EXECUTE',
        description: {
          zh: '遠端分化控制消失，表現為單側肢體無力、Brunnstrom 協同綁定與速度相依高張力。',
          en: 'Loss of distal fractionation with hemiparesis, synergy coupling, and velocity-dependent hypertonia.',
        },
      },
      {
        id: 'cortex_sma',
        label: { zh: '檢視 ②：SMA 輔助運動區 (內在啟動)', en: 'View ②: SMA Initiation' },
        badge: 'INITIATE',
        description: {
          zh: '缺乏外在線索時難以自發邁出第一步，且雙手順序交替動作容易卡住。',
          en: 'Difficulty self-initiating movement without cues and impaired bimanual sequencing.',
        },
      },
      {
        id: 'cortex_pmc',
        label: { zh: '檢視 ③：PMC 運動前皮質 (外在線索/近端)', en: 'View ③: PMC Readiness' },
        badge: 'READY',
        description: {
          zh: '無法依據視覺或環境線索預先組織近端肩胛與軀幹預期性姿勢準備。',
          en: 'Impaired sensory-to-motor cue priming and proximal postural readiness.',
        },
      },
      {
        id: 'cortex_ppc',
        label: { zh: '檢視 ④：PPC 後頂葉 (Apraxia & Neglect)', en: 'View ④: PPC Praxis' },
        badge: 'PRAXIS',
        description: {
          zh: '肌力尚可卻出現工具順序錯亂（Apraxia）與單側空間忽略，須改用單步驟實物與高對比色標！',
          en: 'Apraxia and Neglect despite preserved strength—requires real-object tactile cues & high-contrast anchors.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch3_q1_lab',
        prompt: {
          zh: '【互動腦區題】某患者四肢 MMT 皆 4/5，卻屢次碰撞左側門框且鎖輪椅煞車順序混亂。請在左側大腦互動圖點選對應最符合的皮質病灶區並按下驗證！',
          en: '[Cortical Map Lab] A patient with 4/5 limb strength repeatedly bumps left doorframes and mis-sequences wheelchair brakes. Select the matching cortex region and verify!',
        },
        targetHint: {
          zh: '目標條件：於左側腦圖或 TRY IT 切換至「PPC 後頂葉皮質 (空間/運用)」',
          en: 'Target: Select PPC (Posterior Parietal Cortex) on the left brain map',
        },
        checkKey: 'ch3_unit1_ppc_apraxia',
        rationale: {
          zh: '正確！PPC 後頂葉聯結感覺空間與動作運用基模，損傷時即使 M1 肌力有 4/5，仍會出現單側忽略（Neglect）與失用症（Apraxia）。',
          en: 'Verified! PPC lesions disrupt spatial attention and praxis despite preserved M1 motor strength.',
        },
        conceptTag: { zh: 'Ch3：PPC 後頂葉 Apraxia/Neglect 定位', en: 'Ch3: PPC Praxis & Spatial Mapping' },
      },
      {
        type: 'matching',
        id: 'ch3_q1_match',
        prompt: {
          zh: '【皮質分區 ↔ 臨床動作特徵配對題】將左側四個大腦分區，配對至右側最精準的損傷特徵！',
          en: '[Cortical Matching] Match each cortical motor region on the left with its primary deficit on the right.',
        },
        pairs: [
          {
            id: 'c_m1',
            left: { zh: 'M1 / 外側皮質脊髓束', en: 'M1 / Lateral CST' },
            right: { zh: '遠端個別關節分化控制喪失與無力', en: 'Distal fractionated control loss & paresis' },
          },
          {
            id: 'c_sma',
            left: { zh: 'SMA（輔助運動區）', en: 'SMA (Supplementary Motor Area)' },
            right: { zh: '無外在線索時內在啟動卡頓與雙手序列障礙', en: 'Deficit in internal initiation & bimanual sequencing' },
          },
          {
            id: 'c_pmc',
            left: { zh: 'PMC（運動前皮質）', en: 'PMC (Premotor Cortex)' },
            right: { zh: '依線索預先準備近端穩定與動作定向受損', en: 'Impaired sensory-cued proximal readiness' },
          },
          {
            id: 'c_ppc',
            left: { zh: 'PPC（後頂葉皮質）', en: 'PPC (Posterior Parietal Cortex)' },
            right: { zh: '肌力足夠卻不會用工具（Apraxia）或空間忽略', en: 'Apraxia & spatial neglect despite 4/5 strength' },
          },
        ],
        rationale: {
          zh: '記住「規劃（PPC/SMA/PMC）vs. 執行（M1/CST）」的區別，才不會看見肌力 4/5 卻解不出病人為何做不好生活任務！',
          en: 'Separating cortical planning from CST execution explains why strong limbs can still fail functional tasks.',
        },
        conceptTag: { zh: 'Ch3：四大皮質動作區功能分工', en: 'Ch3: Cortical Region Localization' },
      },
    ],
  },
  {
    id: 2,
    code: '02',
    shortTitle: { zh: '基底核雙路徑與繞道', en: 'BASAL GANGLIA' },
    title: {
      zh: '基底核 Direct / Indirect 雙路徑 × 巴金森步態凍結與外在線索繞道',
      en: 'Basal Ganglia Go/No-Go Loops & External Cue Bypassing in Parkinson’s Disease',
    },
    subtitle: {
      zh: '為何腳貼在地上邁不開步（FOG），一貼地板線條或打節拍卻能跨出大步？從基底核油門煞車模型與神經繞道徹底看懂！',
      en: 'Why do floor stripes and metronomes break Freezing of Gait instantly? Explore Direct/Indirect loops and PMC/Cerebellar bypassing.',
    },
    overview: {
      summary: {
        zh: '基底核透過「Direct 直接路徑（油門：放大選定動作）」與「Indirect 間接路徑（煞車：抑制多餘干擾）」調節視丘對 SMA 的驅動。巴金森氏症（PD）因黑質多巴胺不足，使油門太小、煞車鎖死，切斷內在自發啟動訊號（導致動作緩慢、小碎步與步態凍結 FOG）。物理治療利用「外在視覺條紋或聽覺節拍」，能改由視覺／聽覺皮質 → PMC 與小腦路徑直接繞過受損基底核，立即放大步幅！',
        en: 'The basal ganglia balance Direct (Go) excitation and Indirect (No-Go) suppression onto thalamus–SMA loops. Dopamine depletion in PD locks internal initiation, yielding bradykinesia and Freezing of Gait (FOG). External visual/auditory cues route through PMC and the cerebellum to bypass the basal ganglia and restore stride length.',
      },
      keyPoints: [
        {
          zh: 'Direct（油門）vs. Indirect（煞車）：多巴胺同時踩下油門（D1）並微鬆煞車（D2）；缺乏多巴胺＝踩死煞車（PD 低動力／步態凍結）；煞車壞掉＝舞蹈症／異動症。',
          en: 'Low dopamine stalls Direct Go & locks Indirect No-Go (PD hypokinesia/FOG); Indirect failure causes hyperkinetic dyskinesia.',
        },
        {
          zh: 'Hoehn & Yahr（H&Y 1–5 分期）：Stage 3（出現姿勢不穩、Pull Test+）是防跌轉折點，病歷需與 Rigidity 及服藥 ON/OFF 期並列記錄。',
          en: 'H&Y Stage 3 marks postural instability (Pull Test+) and elevated fall risk—always log alongside medication ON/OFF state.',
        },
        {
          zh: '外在線索神經繞道（External Cue Bypass）：地上高對比條紋（視覺）、節拍器／口令 1-2-1-2（聽覺）不經由受損的 BG–SMA 內在迴路，而是透過 PMC ＋ 小腦直接觸發 M1 跨出大步！',
          en: 'External visual/auditory cues engage PMC–cerebellar circuits, bypassing impaired BG–SMA internal cueing.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（步態凍結 FOG 的安全寫法）：遇到 H&Y Stage 3 合併過門檻／轉彎步態凍結個案，Plan 一定要明確寫出「外在提示種類（地上視覺條紋或聽覺節拍）與轉彎大弧線策略」，並加註預防雙重任務誘發跌倒！',
        en: 'Clinical Pearl: For PD with FOG (H&Y ≥3), specify the exact external cue modality (visual stripes / metronome) and wide-arc turning strategy in Plan.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（為何雙重任務會引發步態凍結？）：當 PD 個案靠大腦前額葉「專心想著邁大步」來代償基底核自動化缺損時，一旦邊走邊講話或端水（佔用有限注意力資源），前額葉代償一撤離就立刻步態凍結跌倒！因此必須配合 TUG / 10mWT 評估認知雙重任務成本。',
        en: 'PGY Insight (Cognitive Compensation & FOG): PD patients compensate for automaticity loss using prefrontal attention; dual-tasking steals those attentional resources and precipitates acute FOG.',
      },
    },
    assessmentToolIds: ['hoehn_yahr', 'rigidity', 'tug_dt', 'walk10m'],
    references: [
      {
        citation:
          'Hoehn MM & Yahr MD (1967) Neurology; Goetz CG et al. (2004). Movement Disorder Society Task Force Report on the Hoehn and Yahr staging scale. Mov Disord.',
        note: {
          zh: '建立巴金森氏症 1–5 臨床分期標準與 Stage 3 姿勢不穩轉折意義。',
          en: 'Standardizes PD Stages 1–5 and Stage 3 postural instability threshold.',
        },
      },
      {
        citation:
          'Nieuwboer A et al. (2007). Cueing training in the home improves gait-related mobility in Parkinson’s disease (RESCUE trial). J Neurol Neurosurg Psychiatry; Alexander GE & Crutcher MD (1990).',
        note: {
          zh: '闡明基底核 Direct/Indirect 平行迴路，及外在視覺／聽覺線索於 PD 改善步幅與步態凍結之實證療效。',
          en: 'Demonstrates BG parallel loop organization and randomized clinical benefits of external cueing in PD.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：油門/煞車迴路架構與外在提示繞道機轉源自神經生理與 RESCUE 臨床試驗；左側多巴胺狀態與步幅百分比長條圖為教學概念示意模型。',
      en: 'Evidence: BG loop architecture and external cueing cite cited literature; stride amplitude percentages are illustrative simulations.',
    },
    tryItActions: [
      {
        id: 'bg_normal',
        label: { zh: '狀態 ①：正常油門/煞車平衡', en: 'State ①: Normal Balance' },
        badge: 'BALANCED',
        description: {
          zh: 'Direct 與 Indirect 協調運作，視丘順利驅動 SMA 產生流暢自發跨步。',
          en: 'Direct and Indirect loops balance thalamic drive to SMA for smooth self-initiated gait.',
        },
      },
      {
        id: 'bg_pd_fog',
        label: { zh: '狀態 ②：PD 多巴胺不足（步態凍結 FOG）', en: 'State ②: PD Freezing (FOG)' },
        badge: 'HYPOKINETIC',
        description: {
          zh: '煞車鎖死視丘使內在起始訊號中斷，跨步幅度驟縮至 28%（小碎步與步態凍結）！',
          en: 'Overactive Indirect braking locks thalamus–SMA drive, collapsing stride amplitude to 28%.',
        },
      },
      {
        id: 'bg_cue_bypass',
        label: { zh: '介入 ③：PD ＋ 開啟外在視覺／節拍繞道', en: 'Fix ③: PD + Cue Bypass' },
        badge: 'BYPASS ON',
        description: {
          zh: '保持在 PD 狀態並點亮地上視覺線索／節拍器：訊號走 PMC＋小腦繞過基底核，步幅立刻回升至 82%！',
          en: 'External stripes/metronome engage PMC & cerebellum, bypassing BG to restore 82% stride amplitude!',
        },
      },
      {
        id: 'bg_hyper',
        label: { zh: '狀態 ④：間接煞車失靈（異動症）', en: 'State ④: Hyperkinetic' },
        badge: 'DYSKINESIA',
        description: {
          zh: '煞車失靈使多餘不自主動作溢流（如舞蹈症或左旋多巴藥效高峰異動症）。',
          en: 'Lost Indirect filtering allows unwanted involuntary hyperkinetic movements.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch3_q2_lab',
        prompt: {
          zh: '【互動繞道實驗】請在左側模擬器選取「PD 低動力/步態凍結」，並點擊開啟「外在線索繞道開關（地上貼條＋節拍器 ON）」觀察跨步幅度恢復後按下驗證！',
          en: '[BG Bypass Lab] Select "PD Hypokinetic/FOG" and turn ON the External Cue Bypass toggle, observe stride restoration, and verify!',
        },
        targetHint: {
          zh: '目標條件：PD 低動力/步態凍結 ＋ 外在線索繞道開關 ON',
          en: 'Target: PD Hypokinetic/FOG + External Cue Bypass ON',
        },
        checkKey: 'ch3_unit2_bg_cue_bypass',
        rationale: {
          zh: '驗證成功！這解釋了為何巴金森病人平地空手走不出來時，看到地上一道白色膠帶就能「一腳跨過去」——視覺與節拍繞道啟動了完好的 PMC 與小腦！',
          en: 'Verified! External stripes/metronomes route through intact PMC and cerebellar pathways to bypass the stalled basal ganglia loop.',
        },
        conceptTag: { zh: 'Ch3：PD 外在視覺／聽覺繞道實證', en: 'Ch3: PD External Cue Bypass' },
      },
      {
        type: 'mcq',
        id: 'ch3_q2_mcq',
        prompt: {
          zh: '一位 H&Y Stage 3 巴金森氏症個案於病房門口頻繁出現步態凍結（FOG），治療師在地上貼橫向高對比膠帶並搭配「大步走、1-2-1-2」節拍口令後立刻順暢跨過。此介入有效的神經控制原理為何？',
          en: 'Why do floor tape stripes and a 1-2-1-2 cadence immediately break Freezing of Gait in an H&Y Stage 3 PD patient?',
        },
        options: [
          {
            zh: '白膠帶會在 10 秒內讓黑質瞬間長出新的多巴胺神經元',
            en: 'Floor tape regenerates nigrostriatal dopamine neurons within 10 seconds',
          },
          {
            zh: '外在視覺與聽覺提示走入 PMC（運動前皮質）與小腦外部感覺觸發路徑，暫時繞過受損的基底核—SMA 內在啟動迴路',
            en: 'External visual/auditory cues route through intact PMC & cerebellar circuits, bypassing impaired BG–SMA internal initiation',
          },
          {
            zh: '因為白膠帶會阻斷 Ia 脊髓牽張反射',
            en: 'Because tape blocks Ia spinal stretch reflexes',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '基底核受傷主要是「沒有外在提示時的內在啟動（SMA）」失效；善用外在感官提示（PMC/小腦完好資源）就是物理治療的核心專業！',
          en: 'Using intact PMC and cerebellar cue-driven systems compensates for impaired internal BG–SMA triggering.',
        },
        conceptTag: { zh: 'Ch3：外在提示繞過 BG–SMA 機轉', en: 'Ch3: Neural Bypass Mechanism' },
      },
    ],
  },
  {
    id: 3,
    code: '03',
    shortTitle: { zh: '小腦比較器與協調測試', en: 'CEREBELLUM' },
    title: {
      zh: '小腦誤差比較器與三區病灶 × 傳統非平衡協調測試 (FTN / HTS / RAM)',
      en: 'Cerebellar Comparator & Non-Equilibrium Coordination Tests (FTN · HTS · RAM · Rebound)',
    },
    subtitle: {
      zh: '病歷禁語「協調差」！學會用 FTN、HTS、RAM 與 Rebound Test 精準寫出辨距不良、意向震顫與輪替不能，並和感覺性失調一秒區分！',
      en: 'Ban vague "poor coordination"! Use FTN, HTS, RAM & Rebound to document dysmetria, intention tremor & dysdiadochokinesia—and separate sensory ataxia.',
    },
    overview: {
      summary: {
        zh: '小腦猶如動作的「即時誤差比較器」，比對大腦送出的動作指令副本與實際本體／前庭回饋，負責多關節時序（Timing）與力量縮放（Scaling）。三大功能區各有重點：小腦半球導致「病灶同側」四肢辨距不良、意向性震顫與輪替不能；蚓部導致軀幹晃動與寬底步態；絨球小結葉引發眼震與前庭平衡失調。',
        en: 'The cerebellum acts as an error comparator tuning multi-joint timing and force scaling. Hemisphere lesions produce ipsilateral limb dysmetria, intention tremor, and dysdiadochokinesia; vermis lesions cause truncal/gait ataxia; flocculonodular lesions cause nystagmus and VOR/balance deficits.',
      },
      keyPoints: [
        {
          zh: '四大非平衡協調名詞精準定義：① Dysmetria 辨距不良（FTN/HTS 過衝或不及）；② Intention Tremor 意向性震顫（接近目標時明顯抖動）；③ Dysdiadochokinesia 輪替不能（RAM 拍掌／前臂旋前旋後不規律）；④ Rebound (+) 煞車減速不及。',
          en: 'Key terms: Dysmetria (FTN/HTS overshoot), Intention Tremor (terminal oscillation), Dysdiadochokinesia (irregular RAM), Rebound (+).',
        },
        {
          zh: '小腦性失調 vs. 感覺性失調（Romberg 核心鑑別）：小腦性是「睜眼閉眼都一樣過衝晃動」；周邊／背柱感覺性則是「睜眼靠視覺勉強穩，閉眼才突然劇烈惡化（Romberg+）」。',
          en: 'Cerebellar vs. Sensory Ataxia: Cerebellar deficits appear with eyes open AND closed; Sensory ataxia worsens dramatically upon eye closure (Romberg+).',
        },
        {
          zh: '功能區別與側性：大腦損傷影響對側（Contralateral），小腦半球損傷則表現於「同側（Ipsilateral）」肢體！',
          en: 'Lateralization: Cerebral lesions cause contralateral deficits; cerebellar hemisphere lesions cause ipsilateral limb ataxia.',
        },
      ],
      clinicalPearl: {
        zh: '寫病歷除錯基準：不要寫「手腳不協調」，改寫「右 FTN 呈過衝性辨距不良（Hypermetria）伴末端意向性震顫、右 RAM 輪替不能（睜閉眼皆顯）」，Plan 直接接「主動協調與平衡訓練＋近端穩定＋前臂支撐縮減自由度＋視覺分段控制」！',
        en: 'Charting Rule: Replace "poor coordination" with specific FTN/HTS/RAM/Rebound findings and link to active coordinative/balance training, proximal stabilization & visual target tasks in Plan.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（互動扭矩 Interaction Torques 失控與肢體負重實證）：Bastian 研究指出小腦並非肌肉沒力，而是無法預測多關節快速移動時的被動慣性力（互動扭矩）；且依 AAN 臨床指引（Zesiewicz et al., 2018）與現代系統性綜論（Synofzik / Milne），常規於肢體綁沙包負重缺乏高品質療效實證，在多關節任務中甚至可能因慣性改變而惡化過衝！實務應優先採用高強度主動協調平衡訓練與縮減自由度（如前臂靠桌支撐）。',
        en: 'PGY Insight (Interaction Torques & Limb Weighting Limits): Cerebellar dysmetria reflects impaired prediction of multi-joint interaction torques (Bastian); per AAN guidelines (Zesiewicz 2018) and recent reviews, routine limb weighting lacks clinical trial evidence and may worsen multi-joint hypermetria—prioritize active coordinative/balance training and proximal support.',
      },
    },
    assessmentToolIds: ['non_eq_coord', 'nudge_romberg', 'fbg'],
    references: [
      {
        citation:
          'Bastian AJ (1997). Mechanisms of ataxia. Phys Ther, 77(6), 672–675; Bastian AJ et al. (1996) J Neurophysiol.',
        note: {
          zh: '證實小腦性辨距不良與動作分解源自多關節互動扭矩（Interaction torques）前饋預測誤差，而非單純無力。',
          en: 'Demonstrates cerebellar ataxia arises from impaired predictive compensation for multi-joint interaction torques.',
        },
      },
      {
        citation:
          "O'Sullivan SB, Schmitz TJ, Fulk GD. Physical Rehabilitation (Examination of Coordination); Khasnis & Gokula (2003) Romberg's Test.",
        note: {
          zh: '規範床邊非平衡協調測試（FTN/HTS/RAM/Rebound）操作標準及小腦 vs. 感覺失調之 Romberg 鑑別。',
          en: 'Standardizes non-equilibrium coordination tests and Romberg differentiation.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：小腦三區症狀、同側側性與多關節誤差機制源自上述文獻；左側指鼻軌跡弧線與睜閉眼偏移為教學視覺化示意模型。',
      en: 'Evidence: Cerebellar localization and interaction torque mechanisms follow cited papers; trajectory curves are visual teaching models.',
    },
    tryItActions: [
      {
        id: 'cere_normal',
        label: { zh: '模式 ①：正常小腦誤差比較器', en: 'Mode ①: Normal Comparator' },
        badge: 'SMOOTH',
        description: {
          zh: '單一平順弧線準確命中目標，起點減速與末端停頓精準。',
          en: 'Single smooth ballistic arc reaching target accurately without overshoot.',
        },
      },
      {
        id: 'cere_hemisphere',
        label: { zh: '模式 ②：小腦半球（FTN 過衝與意向震顫）', en: 'Mode ②: Hemisphere Ataxia' },
        badge: 'DYSMETRIA',
        description: {
          zh: '出現同側指鼻過衝（Hypermetria）與接近目標前的明顯來回震盪（Intention tremor），請切換閉眼看看會不會差很多！',
          en: 'Shows ipsilateral target overshoot and terminal intention tremor; toggle Eyes Closed to compare with sensory ataxia.',
        },
      },
      {
        id: 'cere_vermis',
        label: { zh: '模式 ③：小腦蚓部（軀幹晃動／寬底步態）', en: 'Mode ③: Vermis Truncal' },
        badge: 'TRUNK',
        description: {
          zh: '蚓部主控中軸姿勢，損傷時床上肢體測試尚可，但坐站即呈寬底步態左右大幅搖晃。',
          en: 'Vermis lesions destabilize midline trunk and gait with wide-based swaying.',
        },
      },
      {
        id: 'cere_vor',
        label: { zh: '模式 ④：絨球小結葉（前庭小腦／眼震）', en: 'Mode ④: Vestibulocerebellar' },
        badge: 'NYSTAGMUS',
        description: {
          zh: '影響眼球穩定與前庭動眼反射（VOR），表現明顯眼震與轉頭走路失衡。',
          en: 'Causes nystagmus and VOR gain instability during head movement.',
        },
      },
    ],
    quizItems: [
      {
        type: 'matching',
        id: 'ch3_q3_match',
        prompt: {
          zh: '【小腦專有名詞 ↔ 床邊測試配對題】把左側四個專業病歷術語，配對至右側正確的床邊非平衡協調檢查表現！',
          en: '[Cerebellar Terminology Matching] Match each exact cerebellar term on the left with its bedside finding on the right.',
        },
        pairs: [
          {
            id: 'cb_dys',
            left: { zh: 'Dysmetria（辨距不良）', en: 'Dysmetria' },
            right: { zh: 'FTN / HTS 距離判斷錯誤（過衝或不及）', en: 'Undershooting or overshooting target on FTN/HTS' },
          },
          {
            id: 'cb_int',
            left: { zh: 'Intention Tremor（意向性震顫）', en: 'Intention Tremor' },
            right: { zh: '主動伸手越靠近鼻尖目標時震盪越劇烈', en: 'Oscillation worsening near end of voluntary reach' },
          },
          {
            id: 'cb_ddk',
            left: { zh: 'Dysdiadochokinesia（輪替不能）', en: 'Dysdiadochokinesia' },
            right: { zh: 'RAM 前臂快速旋前旋後節奏混亂卡頓', en: 'Irregular rhythm & breakdown on RAM' },
          },
          {
            id: 'cb_reb',
            left: { zh: 'Rebound Phenomenon（回彈現象）', en: 'Positive Rebound Test' },
            right: { zh: '突放阻力後無法即時煞車，手臂險撞自己', en: 'Failure of antagonist braking upon sudden release' },
          },
        ],
        rationale: {
          zh: '熟練這四個專有名詞並搭配 FTN / HTS / RAM / Rebound 記述，你的神經科 O 欄與 A 欄專業度會瞬間提升！',
          en: 'Using exact FTN/HTS/RAM/Rebound terminology makes Assessment and Plan immediately actionable.',
        },
        conceptTag: { zh: 'Ch3：小腦非平衡協調術語精確記述', en: 'Ch3: Cerebellar Terminology' },
      },
      {
        type: 'audit',
        id: 'ch3_q3_audit',
        caseTitle: {
          zh: '【病歷除錯】右側小腦梗塞病人的模糊寫法與錯誤鑑別',
          en: '[SOAP Audit] Vague charting & sensory ataxia misdiagnosis in right cerebellar stroke',
        },
        noteRows: {
          O: {
            zh: '四肢 MMT 4+/5；右指鼻測試 (FTN) 過衝且近鼻尖出現顯著末端震顫、右 RAM 輪替節律混亂（無論睜眼或閉眼皆一樣明顯）；右腳 HTS 沿脛骨畫線左右晃動；左側正常。',
            en: 'Limb MMT 4+/5; right FTN overshoot + terminal tremor & irregular right RAM (unchanged open vs. closed eyes); right HTS sway; left intact.',
          },
          Problem: {
            zh: '拿杯與步行不穩 due to 右手嚴重沒力且協調差，屬於閉眼才會發作的周邊感覺性失調（Romberg+），與右小腦無關。',
            en: 'Unsteady reaching/gait due to severe right weakness and poor coordination from eyes-closed sensory ataxia.',
          },
          Goal: {
            zh: '3 週內能於近端肘部靠桌穩定下，以縮減自由度與分段控制策略安全端起半滿水杯不灑出。',
            en: 'In 3 wks, lift half-full cup safely using forearm-supported proximal stabilization and segmented control.',
          },
          Plan: {
            zh: '主動協調與平衡訓練（含近端軀幹／肩胛動態穩定）＋ 肘靠桌支撐縮減自由度 ＋ 視覺定點分段動作練習（不常規綁肢體沙包）。',
            en: 'Active coordinative/balance training (proximal trunk/scapular stabilization) + forearm-supported DoF reduction + visually segmented tasks.',
          },
        },
        brokenRow: 'Problem',
        fixOptions: [
          {
            zh: '應修正為：① 功能受限：拿杯與步行不穩 due to 動態平衡控制受損（multisystem）與右上肢多關節力量縮放誤差；② 姿勢與協調分析：動態平衡與取物控制受損 due to 同側辨距不良（FTN/HTS 過衝）、末端意向性震顫與輪替不能（RAM），睜閉眼皆明顯（非純肌力或感覺性失調；右小腦梗塞屬診斷背景）',
            en: 'Revise to ① Functional: unsteady reaching/gait due to impaired dynamic postural control (multisystem) & multi-joint scaling errors; ② Postural/motor analysis: impaired balance/reach control due to ipsilateral dysmetria (FTN/HTS overshoot), terminal intention tremor & impaired RAM across eyes open/closed (not weakness or sensory ataxia; cerebellar infarct stays in background)',
          },
          {
            zh: '將 O 欄改成「肌力 MMT 0/5、DTR 4+ 陣攣」',
            en: 'Alter Objective to "MMT 0/5 and DTR 4+ clonus"',
          },
          {
            zh: '刪除所有目標與近端穩定計畫，只寫每天臥床休息',
            en: 'Delete proximal stabilization plan and advise bed rest',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: 'O 欄已證明 MMT 4+/5 且「睜閉眼一樣明顯」（非感覺性失調）！依 HOAC II 與階層式寫作原則，將診斷放背景、Problem List 改用 due to 串起功能受限與 FTN/RAM 具體損傷，才會與主動協調及近端穩定 Plan 完全對齊。',
          en: 'Objective findings prove 4+/5 strength and eyes-open-and-closed instability; following HOAC II & layered due-to syntax keeps pathology in background while linking exact FTN/RAM deficits to the stabilization Plan.',
        },
        conceptTag: { zh: 'Ch3：小腦失調 vs 感覺性失調鑑別', en: 'Ch3: Cerebellar vs Sensory Ataxia' },
      },
    ],
  },
  {
    id: 4,
    code: '04',
    shortTitle: { zh: '三大中樞同台鑑別', en: 'NETWORK DIFFERENTIAL' },
    title: {
      zh: '皮質 · 基底核 · 小腦同台對比：從「協調差」進化到精準病歷歸因',
      en: 'Central Differential Lab: Upgrading "Poor Coordination" into Lesion-Specific SOAP',
    },
    subtitle: {
      zh: '同樣是「站起端半杯水走 5 公尺灑水跌倒」，三種中樞病灶的波形、工具、Problem 句型與 PT 最有效解法完全不同！',
      en: 'Same functional failure (spilling water while walking 5m) across Cortex, Basal Ganglia, and Cerebellum demands completely different charting & Plans.',
    },
    overview: {
      summary: {
        zh: '本單元把皮質（CST）、基底核（PD）與小腦（Ataxia）放在同一個日常功能任務「站起端杯走 5m」中直接對照。幫助實習生與 PGY 破除「動作慢／協調差／肌力不夠」的三句萬用懶人病歷寫法，將評估發現轉譯成 `due to / related to` 與對症治療處方（並區分病灶背景與可改善問題）。',
        en: 'Contrasts Cortex/CST, Basal Ganglia, and Cerebellar dysfunction during one shared functional task (stand & carry cup 5m), replacing generic charting ("slow/uncoordinated") with lesion-specific causal links and targeted interventions.',
      },
      keyPoints: [
        {
          zh: '皮質 / CST 中風：非對稱承重、協同綁定與遠端控制失靈 → 評估 Brunnstrom / MAS / PROM → Plan 強化患側承重與遠端選擇性恢復。',
          en: 'Cortex/CST: Asymmetric loading & synergies (Brunnstrom/MAS) → Plan targets paretic loading & distal selectivity.',
        },
        {
          zh: '基底核 PD：內在啟動困難、步態凍結與幅度縮小 → 評估 H&Y / Rigidity / TUG / 10mWT → Plan 於 ON 期用外在視覺/聽覺線索繞道放大步幅！',
          en: 'Basal Ganglia: Hypokinesia & FOG (H&Y/Rigidity/10mWT) → Plan uses ON-state external cues & large-amplitude practice.',
        },
        {
          zh: '小腦失調：時序縮放誤差、過衝震盪與寬底步態 → 評估 FTN / HTS / RAM / Romberg → Plan 採主動協調平衡訓練、近端穩定、縮減自由度與定點分段控制！',
          en: 'Cerebellum: Overshoot variability & wide gait (FTN/HTS/RAM) → Plan uses active coordinative/balance training, proximal stabilization, DoF reduction & visual targets.',
        },
      ],
      clinicalPearl: {
        zh: '60 分鐘病歷課核心口訣：「同樣走不穩、同樣端杯灑水，看工具（MAS vs. Rigidity vs. FTN/RAM）定病灶，看病灶定策略（誘導選擇性 vs. 外在線索繞道 vs. 近端穩定阻尼）！」',
        en: 'Core Rule: Same functional spill/stumble → let tools (MAS vs. Rigidity vs. FTN) pinpoint the central loop → let the loop dictate your Plan.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（雙重病灶／混合型思考）：高齡病人常同時合併「陳舊小洞性腦中風＋輕度白質退化」或「小腦中風＋糖尿病周邊神經病變」。此時看懂三組工具的交叉訊號（例如既有多發性腦血管協同又有 Romberg 閉眼急遽惡化），才能精準排列 Problem 優先順序！',
        en: 'PGY Insight (Mixed Central + Peripheral Lesions): Older patients frequently combine central strokes with diabetic neuropathy; cross-checking MAS, FTN, and Romberg prevents blind spots.',
      },
    },
    assessmentToolIds: ['brunnstrom_mas', 'hoehn_yahr', 'rigidity', 'non_eq_coord', 'walk10m'],
    references: [
      {
        citation:
          'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice (Pathology-Specific Movement Control).',
        note: {
          zh: '對比皮質、基底核與小腦系統病灶於起坐、伸手及步態控制之差異表現與訓練原則。',
          en: 'Contrasts cortical, basal ganglia, and cerebellar control deficits across balance, reach, and gait.',
        },
      },
      {
        citation:
          'Quinn L, Gordon J. Documentation for Rehabilitation: A Guide to Clinical Decision Making in Physical Therapy.',
        note: {
          zh: '提供從特定系統損傷轉譯至功能因果病歷語法之結構規範。',
          en: 'Guides translation from specific neurological impairments to causal documentation.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：三組病灶動作波形特徵與介入原理源自神經復健教科書；左側 5 公尺速度波形圖為教學比較示意模型。',
      en: 'Evidence: Lesion velocity profiles and interventions follow neurorehabilitation texts; waveform traces are pedagogical comparisons.',
    },
    tryItActions: [
      {
        id: 'diff_cortex',
        label: { zh: '對比 ①：皮質 / CST 中風寫法', en: 'Compare ①: Cortex/CST' },
        badge: 'CORTEX',
        description: {
          zh: '看懂如何將非對稱推進與 Brunnstrom III / MAS 2 寫成精準因果句型。',
          en: 'Shows causal charting for asymmetric propulsion, Brunnstrom III, and MAS 2.',
        },
      },
      {
        id: 'diff_bg',
        label: { zh: '對比 ②：基底核 PD 寫法與線索', en: 'Compare ②: Basal Ganglia' },
        badge: 'BG / PD',
        description: {
          zh: '拆解如何把 H&Y Stage、Rigidity 與小碎步轉化為外在線索繞道處方。',
          en: 'Translates H&Y Stage, Rigidity, and hypokinesia into external cue bypass Plans.',
        },
      },
      {
        id: 'diff_cerebellum',
        label: { zh: '對比 ③：小腦失調寫法與阻尼', en: 'Compare ③: Cerebellum' },
        badge: 'CEREBELLUM',
        description: {
          zh: '示範如何用 FTN/RAM 取代「協調差」，並接上近端穩定與分段控制訓練。',
          en: 'Replaces "poor coordination" with FTN/RAM terms linked to proximal damping training.',
        },
      },
    ],
    quizItems: [
      {
        type: 'audit',
        id: 'ch3_q4_audit',
        caseTitle: {
          zh: '【病歷除錯】把籠統「走路慢、協調差」升級成精準 PD 病歷',
          en: '[SOAP Audit] Upgrading vague "walks slow & uncoordinated" into PD causal note',
        },
        noteRows: {
          O: {
            zh: 'H&Y Stage 3（ON 期）；雙肘 Cogwheel Rigidity、軀幹 Lead-pipe Rigidity；10mWT 0.50 m/s 呈小碎步與轉彎步態凍結；FTN/HTS 無過衝、MMT 4+/5。',
            en: 'H&Y Stage 3 (ON); UE Cogwheel & axial Lead-pipe Rigidity; 10mWT 0.50 m/s with shuffling & turning FOG; FTN intact, MMT 4+/5.',
          },
          Problem: {
            zh: '走路太慢、協調差，疑似小腦萎縮造成腿沒力且 MAS 3 痙攣。',
            en: 'Walks slow with poor coordination; suspected cerebellar atrophy causing leg weakness & MAS 3 spasticity.',
          },
          Goal: {
            zh: '4 週內搭配地板線索與節拍提示改善步幅，使 10mWT 達 ≥0.75 m/s 且安全完成轉彎無步態凍結。',
            en: 'In 4 wks, with visual/auditory cues, improve stride so 10mWT ≥0.75 m/s without turning freeze.',
          },
          Plan: {
            zh: 'ON 期執行大幅度跨步訓練＋地上條紋視覺提示與節拍口令＋寬弧度轉彎練習＋Pull Test 防跌應變。',
            en: 'ON-state amplitude gait training + floor stripe visual cues & cadence + wide-arc turning + reactive step safety.',
          },
        },
        brokenRow: 'Problem',
        fixOptions: [
          {
            zh: '應修正為：① 功能受限：步行緩慢伴小碎步與轉彎步態凍結（H&Y Stage 3, 10mWT 0.50 m/s）due to 動態姿勢啟動與跨步控制不足（multisystem）；② 姿勢控制分析：動態姿勢啟動與跨步控制不足 due to 動作緩慢（Bradykinesia）及 Lead-pipe/Cogwheel Rigidity（非小腦失調或 MAS 痙攣）',
            en: 'Revise to ① Functional: slow shuffling gait & turning FOG (H&Y 3, 0.50 m/s) due to impaired dynamic postural initiation & stride control (multisystem); ② Postural control: impaired dynamic initiation & scaling due to bradykinesia & Lead-pipe/Cogwheel Rigidity (not cerebellar or MAS)',
          },
          {
            zh: '保留「MAS 3 痙攣」並刪除地上線索治療計畫',
            en: 'Keep "MAS 3 spasticity" and remove all cueing from Plan',
          },
          {
            zh: '改寫為「個案視力喪失無法看路」',
            en: 'Rewrite as "complete visual blindness"',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: 'O 欄明明顯示 FTN 正常、MMT 4+/5，且測到 H&Y 3 與 Cogwheel/Lead-pipe Rigidity！把病灶精準鎖定在基底核路徑後，Goal 與 Plan 的外在提示訓練才完全合邏輯。',
          en: 'Intact FTN + 4+/5 strength + H&Y 3 + Rigidity clearly isolate basal ganglia dysfunction—aligning Problem with cue-based Plan.',
        },
        conceptTag: { zh: 'Ch3：破除協調差寫法與精準中樞歸因', en: 'Ch3: Lesion-Specific Causal Writing' },
      },
      {
        type: 'mcq',
        id: 'ch3_q4_mcq',
        prompt: {
          zh: '兩位病人同樣無法穩穩端半杯水走 5 公尺：甲病人手拿杯時「靠近桌面越抖越兇且直接撞過頭」、乙病人「起始邁步黏在地上，但聽到大聲數拍子後跨步立刻變大」。甲、乙分別對應何種中樞病灶與核心策略？',
          en: 'Both spill water walking 5m: Patient A overshoots with terminal reach oscillation; Patient B freezes at start yet lengthens stride on rhythmic counting. Identify their lesions and core PT strategies.',
        },
        options: [
          {
            zh: '甲＝小腦半球（宜練主動協調與近端穩定控制）；乙＝基底核 PD（宜用外在聽覺／視覺提示繞過受損內在啟動迴路）',
            en: 'Patient A = Cerebellum (active coordinative & proximal stabilization training); Patient B = Basal Ganglia/PD (external rhythmic/visual cue bypass)',
          },
          {
            zh: '甲＝基底核（用節拍器加速）；乙＝小腦（用硬副木固定）',
            en: 'Patient A = Basal Ganglia; Patient B = Cerebellum',
          },
          {
            zh: '兩者皆為 LMN 周邊神經斷裂',
            en: 'Both represent peripheral LMN transection',
          },
        ],
        correctIndex: 0,
        rationale: {
          zh: '精準從動作行為（末端意向性震顫/過衝 vs. 外在提示立即解鎖啟動）反推中樞迴路並選擇對症介入，正是中樞動作控制的核心臨床判斷！',
          en: 'Matching behavioral hallmarks (terminal dysmetria vs. cue-responsive hypokinesia) directly selects the optimal neuro-rehab strategy.',
        },
        conceptTag: { zh: 'Ch3：中樞動作特徵反推病灶與策略', en: 'Ch3: Lesion-to-Strategy Inference' },
      },
    ],
  },
  {
    id: 5,
    code: '05',
    shortTitle: { zh: '中樞病灶實戰拼裝', en: 'CASE CHALLENGE' },
    title: {
      zh: 'Ch 3 實戰：皮質中風 · 巴金森步態凍結 · 小腦失調推理拼裝 ＋ 課前提問單',
      en: 'Ch 3 Ward Challenge: Cortex/PMC · PD FOG · Cerebellar Stroke & Question Sheet',
    },
    subtitle: {
      zh: '整合 FTN/HTS/RAM、H&Y 分期、Rigidity 與 Brunnstrom/MAS 客觀評估 (O)，完成 3 位中樞病灶個案的問題分析 (A) → 治療目標 (G) → 處方計畫 (P) 拼裝！',
      en: 'Synthesize FTN/HTS/RAM, H&Y staging, Rigidity, and Brunnstrom/MAS into aligned Problem → Goal → Plan chains for 3 central cases.',
    },
    overview: {
      summary: {
        zh: '演練臨床三大經典中樞病灶個案：① 左側皮質脊髓＋運動前區梗塞（遠端選擇性喪失＋動作計畫啟動困難）、② 巴金森氏症 H&Y Stage 3 合併步態凍結（外在線索繞道訓練）、③ 右側小腦半球梗塞（同側 FTN 辨距不良＋意向性震顫＋近端穩定訓練），完成後送出去識別化課前提問單！',
        en: 'Covers 3 central lesion vignettes (Cortex/CST+PMC stroke, PD H&Y 3 FOG, Right Cerebellar Hemisphere stroke) plus your anonymized Question Sheet.',
      },
      keyPoints: [
        {
          zh: '全單元完全銜接病房實際工具：傳統床邊非平衡協調測試（FTN/HTS/RAM/Rebound）、Hoehn & Yahr (1–5)、Rigidity (Lead-pipe/Cogwheel)、Brunnstrom/MAS、10mWT/TUG。',
          en: 'Integrates bedside FTN/HTS/RAM/Rebound, H&Y (1–5), Rigidity, Brunnstrom/MAS, and 10mWT/TUG.',
        },
        {
          zh: '特別練習把「協調差、走路慢」改寫為可指導介入的精準中樞歸因句型！',
          en: 'Practice replacing vague "slow/uncoordinated" phrases with mechanism-driven Problem statements.',
        },
      ],
      clinicalPearl: {
        zh: '寫病歷快檢：寫中樞病灶個案時先確認三件事——① 有沒有側性對應（大腦對側 vs. 小腦同側）？② PD 有沒有寫 H&Y＋ON/OFF＋外在線索？③ 小腦有沒有用 FTN/HTS/RAM 取代「協調差」？',
        en: 'Quick Self-Audit: ① Laterality correct? ② PD notes H&Y + ON/OFF + cues? ③ Cerebellar notes FTN/HTS/RAM terms instead of "poor coordination"?',
      },
    },
    assessmentToolIds: [
      'brunnstrom_mas',
      'hoehn_yahr',
      'rigidity',
      'non_eq_coord',
      'nudge_romberg',
      'tug_dt',
      'walk10m',
      'bi_fim',
    ],
    references: [
      {
        citation:
          'Shumway-Cook & Woollacott Motor Control; Bastian AJ (1997) Phys Ther (Mechanisms of ataxia).',
        note: {
          zh: '整合皮質、基底核與小腦網路病灶於任務導向評估及介入策略選擇。',
          en: 'Integrates cortical, basal ganglia, and cerebellar frameworks into clinical reasoning.',
        },
      },
      {
        citation:
          'Hoehn & Yahr (1967); Goetz et al. (2004); Nieuwboer et al. (2007) RESCUE cueing trial.',
        note: {
          zh: '支撐 PD 分期判讀與外在視覺／聽覺線索處方設計之臨床實證。',
          en: 'Supports PD staging and evidence-based external cueing interventions.',
        },
      },
    ],
    simulationNote: {
      zh: '個案性質聲明：本單元 3 位跨中樞病灶個案（皮質中風 / PD H&Y 3 FOG / 小腦半球梗塞）為綜合臨床文獻編寫之「虛擬教學示範個案」（Synthetic Teaching Vignettes），非真實病人病歷。',
      en: 'Case Disclaimer: These 3 cases are synthetic teaching vignettes modeled on clinical frameworks, not real patient records.',
    },
    tryItActions: [],
    quizItems: [],
  },
];
