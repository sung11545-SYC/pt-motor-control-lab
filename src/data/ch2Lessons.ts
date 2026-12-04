import type { LessonDefinition } from '../types/lab';

export const CH2_LESSONS: LessonDefinition[] = [
  {
    id: 1,
    code: '01',
    shortTitle: { zh: '肌梭·GTO·脊髓迴路', en: 'SPINAL CIRCUITS' },
    title: {
      zh: '肌梭 Ia、高基氏腱器 Ib 與 α–γ 脊髓張力調控迴路',
      en: 'Muscle Spindles (Ia), GTO (Ib), α–γ Co-activation & UMN Inhibition',
    },
    subtitle: {
      zh: '張力不只是「肌肉太緊」！從脊髓單突觸反射、交互抑制與下行抑制喪失，看懂為何中風後快拉會卡、主動勾腳踝也變卡。',
      en: 'Tone reflects spinal circuitry under descending inhibition—explaining hyperreflexia (DTR 3+/4+) and impaired reciprocal inhibition.',
    },
    overview: {
      summary: {
        zh: '肌肉張力由脊髓感覺回饋與中樞下行調控共同平衡：肌梭（Ia）偵測伸展速度與長度，經單突觸興奮同源 α 運動神經元並啟動「交互抑制」放鬆拮抗肌；高基氏腱器（Ib）則感測肌腱張力防止過載。當上運動神經元（UMN）下行抑制喪失時，Ia 迴路過度敏感且交互抑制失衡，造成快拉時出現速度相依高張力（MAS↑）、DTR 3+/4+ 與主動動作拮抗共收縮。',
        en: 'Spinal tone balances muscle spindle (Ia) velocity/length feedback, reciprocal inhibition of antagonists, GTO (Ib) overload protection, and descending UMN inhibition. Losing UMN inhibition unleashes Ia hyperreflexia (DTR 3+/4+) and antagonist co-contraction.',
      },
      keyPoints: [
        {
          zh: 'Ia（肌梭）vs. Ib（GTO）：Ia 位於肌腹中平行排列，對「快拉速度變化」極敏感；Ib 位於肌腱串聯排列，主要對「主動收縮張力」高度敏感以調節肌力與保護過載（UMN 痙攣時 Ib 抑制反而常減弱；持續慢速被動牽拉後的微鬆弛主要源自軟組織黏彈性應力鬆弛）。',
          en: 'Ia spindles sense stretch velocity/length; Ib GTOs respond primarily to active contraction tension (often reduced in spasticity), whereas prolonged passive stretch relaxation stems mainly from viscoelastic stress relaxation.',
        },
        {
          zh: 'α–γ 共活化（Co-activation）與現代實證修正：主動收縮使肌肉縮短時，γ 神經元同步收緊肌梭兩端以保持靈敏度；但現代人類微神經電圖已證實痙攣主因並非「γ 亢進」，而是脊髓 Ia 突觸前抑制下降、交互抑制減弱與 α 運動神經元過度興奮（PICs）。',
          en: 'Alpha-gamma co-activation preserves spindle sensitivity during shortening; human microneurography proves spasticity stems from reduced Ia presynaptic/reciprocal inhibition and alpha-motoneuron PIC hyperexcitability—NOT resting gamma hyperactivity.',
        },
        {
          zh: '交互抑制失衡（Reciprocal Inhibition Loss）：正常勾腳踝（脛前肌收縮）會抑制小腿後肌；UMN 病變常失去該抑制，導致一主動用力拮抗肌就同時拉扯！',
          en: 'Disinhibited reciprocal inhibition explains why voluntary dorsiflexion co-triggers gastrocnemius co-contraction post-stroke.',
        },
      ],
      clinicalPearl: {
        zh: '病歷連結（DTR ＋ MAS）：當你測到某條肌肉「慢動沒阻力、快敲肌腱卻出現 DTR 3+～4+」，代表脊髓 Ia 迴路已被下行去抑制（UMN sign），寫 Problem 時應連結中樞抑張不足，而非只歸因於肌肉本身太短。',
        en: 'Clinical Pearl: Brisk DTR (3+/4+) with velocity-dependent resistance confirms disinhibited spinal Ia circuitry (UMN lesion).',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（脊髓休克 → 反射再塑性）：急性完全/不完全 SCI 初期（Spinal Shock）因突然失去下行興奮驅動而呈 DTR 0 弛緩低張；數週後突觸側支發芽與受器超敏化（Plasticity）使反射重新浮現並轉為嚴重陣攣，因此必須跨時點動態追蹤 DTR 與 MAS 演變！',
        en: 'PGY Insight (Spinal Shock Transition): Acute SCI begins flaccid (DTR 0) before spinal synaptic sprouting and receptor supersensitivity yield chronic hyperreflexia/clonus.',
      },
    },
    assessmentToolIds: ['dtr', 'mmt_prom'],
    references: [
      {
        citation:
          'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice (Spinal & Descending Tone Regulation).',
        note: {
          zh: '系統整合 Ia 肌梭、Ib GTO、α–γ 共活化與皮質脊髓／網狀脊髓下行抑制對肌肉張力之調控。',
          en: 'Details Ia, Ib, alpha-gamma co-activation, and descending inhibitory control.',
        },
      },
      {
        citation:
          'Walker HK (1990). Deep Tendon Reflexes; Dick JPR (2003) JNNP; Burke D et al. & Trompetto C et al. (2014). Biomed Res Int.',
        note: {
          zh: '確立床邊 DTR 0–4+ 定位標準，並以人類微神經電圖實證修正痙攣機轉（非靜止 γ 亢進，並含 Delwaide Ib 抑制減弱與 Rymer Group II–IV Clasp-knife 研究）。',
          en: 'Standardizes DTR 0–4+ grading and human microneurography consensus on spasticity circuitry (non-gamma origin, reduced Ib inhibition, Group II–IV clasp-knife).',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：脊髓反射弧結構與 UMN 去抑制機轉源自神經生理實證教材；左側 Ia 興奮度百分比與動畫節點為教學概念示意模型。',
      en: 'Evidence: Spinal circuitry follows cited neurophysiology; Ia intensity percentages and animations are conceptual simulations.',
    },
    tryItActions: [
      {
        id: 'ia_slow',
        label: { zh: '測試 ①：正常 Ia 慢速牽拉', en: 'Test ①: Normal Ia Slow' },
        badge: 'DTR 2+',
        description: {
          zh: '中樞抑制完整且牽拉緩慢，Ia 僅低度放電，拮抗肌交互放鬆。',
          en: 'Intact descending inhibition + slow stretch keeps reflex gain quiet.',
        },
      },
      {
        id: 'ib_protect',
        label: { zh: '測試 ②：GTO Ib 主動張力調節與保護', en: 'Test ②: Ib GTO Load Control' },
        badge: 'Ib INHIBIT',
        description: {
          zh: '觀察 Ib 如何對主動收縮肌腱張力調節輸出；UMN 痙攣常伴 Ib 抑制減弱，而持續慢拉鬆弛主因是黏彈性應力鬆弛。',
          en: 'Shows Ib tension feedback during active contraction (often reduced in spasticity; passive stretch yield reflects viscoelastic relaxation).',
        },
      },
      {
        id: 'alpha_gamma_loop',
        label: { zh: '測試 ③：α–γ 共活化同步調節', en: 'Test ③: α–γ Co-activation' },
        badge: 'α–γ LOOP',
        description: {
          zh: '展示主動收縮時 γ 運動神經元如何拉緊肌梭，維持肌肉全長感知靈敏度。',
          en: 'Shows how gamma co-activation preserves spindle sensitivity during shortening.',
        },
      },
      {
        id: 'umn_fast_hyper',
        label: { zh: '測試 ④：UMN 抑制喪失 ＋ 快速牽拉', en: 'Test ④: UMN Loss + Fast' },
        badge: 'DTR 3+/4+',
        description: {
          zh: '模擬中樞下行煞車失靈下遭遇快速牽拉：Ia 反射暴衝且交互抑制失衡，拮抗肌同步僵硬共收縮！',
          en: 'Simulates fast stretch without descending inhibition: Ia spike + antagonist co-contraction.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch2_q1_lab',
        prompt: {
          zh: '【互動實驗題】請在左側脊髓迴路模擬器切換至「④ 上運動神經元（UMN）下行抑制喪失」，並將牽拉測試速度選為「快速 Fast」，觀察 Ia 強度與 DTR 變化後按下驗證！',
          en: '[Spinal Circuit Lab] Switch to "④ Loss of Descending UMN Inhibition" and set stretch speed to "Fast", then verify!',
        },
        targetHint: {
          zh: '目標條件：④ UMN 下行抑制喪失 ＋ 快速牽拉 (Fast)',
          en: 'Target: UMN Inhibition Loss + Fast Stretch',
        },
        checkKey: 'ch2_unit1_umn_hyperreflexia',
        rationale: {
          zh: '驗證通過！UMN 病變失去下行抑制後，唯有在「快速牽拉」才會大幅引爆 Ia 單突觸反射（DTR 3+/4+）並伴隨交互抑制失衡；慢拉時則相對緩和。',
          en: 'Verified! Without descending inhibition, fast stretch maximally triggers Ia hyperreflexia and antagonist co-contraction.',
        },
        conceptTag: { zh: 'Ch2：UMN 去抑制與速度相依 Ia 反射', en: 'Ch2: UMN Disinhibition & Fast Ia Reflex' },
      },
      {
        type: 'mcq',
        id: 'ch2_q1_mcq',
        prompt: {
          zh: '一位亞急性腦中風個案仰臥單獨練習主動踝背屈（勾腳板）時，治療師發現病人越用力想勾起來，小腿後側腓腸肌反而越緊繃把腳往下拉。最主要的脊髓迴路機轉為何？',
          en: 'A subacute stroke patient attempts active ankle dorsiflexion, yet trying harder triggers stronger gastrocnemius pull-down. What spinal mechanism best explains this?',
        },
        options: [
          {
            zh: '高基氏腱器（Ib）完全失去肌腱附著點',
            en: 'GTO Ib receptors detached from the tendon',
          },
          {
            zh: '中樞下行調節受損導致「交互抑制（Reciprocal Inhibition）」失衡，主動收縮脛前肌時無法抑制拮抗肌腓腸肌，反而造成共收縮',
            en: 'Impaired descending modulation disrupts Reciprocal Inhibition, failing to quiet the antagonist gastrocnemius during active TA effort',
          },
          {
            zh: '周邊神經完全斷裂導致 LMN 弛緩',
            en: 'Complete peripheral nerve transection causing LMN flaccidity',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '交互抑制失衡是中風主動動作卡頓的關鍵原因之一！教導病人不要死命硬擠最大力氣、先承重或放鬆抑制後側張力再輕柔誘發脛前肌，往往比叫他拼命出力更有效。',
          en: 'Loss of reciprocal inhibition causes unwanted antagonist co-contraction when patients strain maximally.',
        },
        conceptTag: { zh: 'Ch2：交互抑制失衡與拮抗共收縮', en: 'Ch2: Reciprocal Inhibition Breakdown' },
      },
    ],
  },
  {
    id: 2,
    code: '02',
    shortTitle: { zh: '張力譜系與手感鑑別', en: 'TONE SPECTRUM' },
    title: {
      zh: '異常張力譜系與床邊手感鑑別：Spasticity · Clonus · Rigidity · Flaccidity',
      en: 'Abnormal Tone Spectrum: MAS (Spasticity/Clonus) vs. Rigidity (Lead-pipe & Cogwheel)',
    },
    subtitle: {
      zh: '巴金森氏症的「鉛管狀 / 齒輪狀僵直」可以填進 MAS 嗎？親自滑動牽拉速度，用雙手手感區分 UMN、基底核與 LMN 張力！',
      en: 'Never chart Parkinsonian Rigidity as MAS! Use the passive stretch velocity slider to contrast UMN clasp-knife/clonus vs. Lead-pipe/Cogwheel rigidity.',
    },
    overview: {
      summary: {
        zh: '臨床床邊張力判讀最容易混淆「痙攣（Spasticity）」與「僵直（Rigidity）」。臨床常用工具各司其職：上運動神經元（UMN）的速度相依單向卡頓與陣攣以 MAS ＋ DTR（3+/4+）紀錄；基底核病變的僵直則不具速度相依性、雙向皆有恆定阻力且 DTR 維持正常 2+，臨床僅單純區分為 Lead-pipe（鉛管狀）與 Cogwheel（齒輪狀）。',
        en: 'Clinical tone exam contrasts velocity-dependent UMN Spasticity/Clonus (recorded with MAS + DTR 3+/4+) against velocity-independent, bidirectional basal ganglia Rigidity (recorded clinically simply as Lead-pipe vs. Cogwheel with normal 2+ DTR).',
      },
      keyPoints: [
        {
          zh: '痙攣 (Spasticity · MAS)：速度相依、單向優勢（如上肢屈曲／下肢伸直）、快拉出現 Catch & Clasp-knife release、DTR 3+。',
          en: 'Spasticity (MAS): Velocity-dependent, unidirectional bias, catch-and-release, DTR 3+.',
        },
        {
          zh: '陣攣 (Clonus · DTR 4+)：快速背屈持續牽張引發節律性反覆收縮回彈，常伴高階 MAS（≥3）與站走穩定干擾。',
          en: 'Clonus (DTR 4+): Sustained rhythmic stretch-rebound oscillations triggered on rapid dorsiflexion.',
        },
        {
          zh: '僵直 (Rigidity · Lead-pipe / Cogwheel)：非速度相依（慢拉快拉阻力一樣）、雙向（屈與伸皆卡）、DTR 正常 2+；臨床只分鉛管狀（全均勻）與齒輪狀（疊加震顫頓挫）。',
          en: 'Rigidity (Lead-pipe / Cogwheel): Velocity-independent, bidirectional, normal 2+ DTR—Lead-pipe is smooth/uniform; Cogwheel adds tremor ratchet.',
        },
      ],
      clinicalPearl: {
        zh: '病歷禁忌提醒：絕對不要把巴金森氏症病人的「齒輪狀／鉛管狀僵直」記錄成「MAS 2」或當成中風痙攣狂拉筋！這兩者病理來源不同，PD 的 Plan 應聚焦在跨步幅度放大與動作啟動提示。',
        en: 'Charting Alert: Never record PD Lead-pipe/Cogwheel rigidity as MAS 2; PD requires cueing & amplitude retraining rather than aggressive spasticity stretching.',
      },
      pgyInsight: {
        zh: 'PGY 進階技巧（活化測試 Froment Maneuver）：面對早期輕微巴金森個案，靜止檢查肘/腕時 Cogwheel 感可能很微弱；請對側手同時反覆握拳或畫圈（活化測試），往往就能在被測側引出清晰的齒輪頓挫手感！（註：此為誘發 PD 僵直的對側活化手法，區別於尺神經麻痺捏紙測試的 Froment’s sign）',
        en: 'PGY Insight (Froment Activation Maneuver): Ask the patient to repeatedly clench the contralateral fist while passively moving the tested wrist/elbow to unmask subtle cogwheel rigidity (distinct from Froment’s sign for ulnar nerve palsy).',
      },
    },
    assessmentToolIds: ['brunnstrom_mas', 'dtr', 'rigidity'],
    references: [
      {
        citation:
          'Bohannon RW & Smith MB (1987). Interrater reliability of a modified Ashworth scale of muscle spasticity. Phys Ther, 67(2), 206–207.',
        note: {
          zh: '定義 MAS 0–4 分速度相依痙攣阻力分級與評估標準。',
          en: 'Defines the Modified Ashworth Scale (MAS) grading for spasticity.',
        },
      },
      {
        citation:
          'Postuma RB et al. (2015). MDS clinical diagnostic criteria for Parkinson’s disease. Mov Disord; Lance JW (1980) Spasticity definition.',
        note: {
          zh: '確立 Lance 速度相依痙攣定義，以及基底核 Lead-pipe / Cogwheel 僵直與非速度相依判讀標準。',
          en: 'Establishes Lance spasticity definition vs. non-velocity-dependent PD rigidity criteria.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：速度相依曲線特性、方向性與 DTR 對比源自神經解剖與 Lance (1980) 定義；左側滑桿力矩曲線為幫助辨識手感的教學視覺化模型。',
      en: 'Evidence: Velocity-dependence and bidirectional rigidity profiles follow Lance (1980) and MDS criteria; torque curves are visual simulations.',
    },
    tryItActions: [
      {
        id: 'tone_spasticity',
        label: { zh: '演示 ①：Spasticity (快拉速度相依)', en: 'Demo ①: Spasticity (Fast)' },
        badge: 'MAS ↑',
        description: {
          zh: '將速度滑桿推至快速，觀察曲線如何從平滑突然跳出「Catch & Clasp-knife」摺疊刀波形！',
          en: 'High passive velocity reveals the characteristic velocity-dependent catch and clasp-knife drop.',
        },
      },
      {
        id: 'tone_clonus',
        label: { zh: '演示 ②：Clonus (DTR 4+ 節律陣攣)', en: 'Demo ②: Clonus (DTR 4+)' },
        badge: 'CLONUS',
        description: {
          zh: '快速背屈持續施加張力時，呈現節律波浪震盪，對應 DTR 4+ 評估結果。',
          en: 'Rapid sustained stretch yields rhythmic burst oscillations corresponding to DTR 4+.',
        },
      },
      {
        id: 'tone_leadpipe',
        label: { zh: '演示 ③：Lead-pipe 鉛管狀僵直', en: 'Demo ③: Lead-pipe Rigidity' },
        badge: 'LEAD-PIPE',
        description: {
          zh: '試著左右來回拖動速度滑桿：會發現無論 15% 慢拉或 90% 快拉，整段雙向阻力都完全一樣高！',
          en: 'Slide velocity slow to fast: resistance stays equally uniform across all speeds and directions.',
        },
      },
      {
        id: 'tone_cogwheel',
        label: { zh: '演示 ④：Cogwheel 齒輪狀僵直', en: 'Demo ④: Cogwheel Rigidity' },
        badge: 'COGWHEEL',
        description: {
          zh: '鉛管狀恆定阻力疊加基底核靜止震顫產生一格格頓挫，同樣與速度無關、DTR 正常 2+。',
          en: 'Uniform basal resistance + superimposed tremor ratchet—velocity-independent with normal 2+ DTR.',
        },
      },
    ],
    quizItems: [
      {
        type: 'matching',
        id: 'ch2_q2_match',
        prompt: {
          zh: '【床邊手感 ↔ 張力類型配對題】將左側四種檢查手感與 DTR 表現，配對至右側正確的張力類型！',
          en: '[Tone Matching] Match each bedside feel & DTR profile on the left to its exact tone classification.',
        },
        pairs: [
          {
            id: 'spast',
            left: { zh: '慢拉輕微，快拉單向突然卡頓後微鬆 (DTR 3+)', en: 'Fast unidirectional catch & release (DTR 3+)' },
            right: { zh: 'Spasticity（痙攣 · 記於 MAS）', en: 'Spasticity (UMN · MAS)' },
          },
          {
            id: 'clon',
            left: { zh: '快拉足踝持續維持即出現節律不停回彈抽動', en: 'Sustained rhythmic ankle beats on fast stretch' },
            right: { zh: 'Clonus（陣攣 · DTR 4+）', en: 'Clonus (DTR 4+)' },
          },
          {
            id: 'lead',
            left: { zh: '屈與伸雙向全程均勻高阻力、不隨快慢改變 (DTR 2+)', en: 'Uniform bidirectional resistance regardless of speed (DTR 2+)' },
            right: { zh: 'Lead-pipe Rigidity（鉛管狀僵直）', en: 'Lead-pipe Rigidity (Basal Ganglia)' },
          },
          {
            id: 'cog',
            left: { zh: '雙向阻力伴隨「一格一格」齒輪頓挫、對側握拳更顯', en: 'Bidirectional ratchet-like resistance amplified by activation' },
            right: { zh: 'Cogwheel Rigidity（齒輪狀僵直）', en: 'Cogwheel Rigidity (Basal Ganglia)' },
          },
        ],
        rationale: {
          zh: '抓住兩個黃金軸線：「速度相依＋單向＋DTR≥3+＝Spasticity/Clonus（寫 MAS）」；「非速度相依＋雙向＋DTR 2+＝Rigidity（僅寫 Lead-pipe 或 Cogwheel）」。',
          en: 'Velocity dependence, directionality, and DTR cleanly separate UMN spasticity/clonus from basal ganglia rigidity.',
        },
        conceptTag: { zh: 'Ch2：MAS/DTR 與 Lead-pipe/Cogwheel 鑑別', en: 'Ch2: Tone Spectrum Differentiation' },
      },
      {
        type: 'mcq',
        id: 'ch2_q2_mcq',
        prompt: {
          zh: '評估 72 歲巴金森氏症個案時，治療師被動屈伸個案手肘與腕關節，慢拉與快拉都感受到雙向「一格一格」阻力，膝蓋 DTR 為 2+。下列病歷紀錄哪一項最正確？',
          en: 'Evaluating a 72yo PD patient, passive elbow/wrist flexion & extension feel ratchet-like at both slow and fast speeds; knee DTR is 2+. Which documentation is accurate?',
        },
        options: [
          {
            zh: '寫成「雙上肢 MAS 2–3 分且 DTR 亢進」，Plan 排定持續暴力拉筋 30 分鐘',
            en: 'Record "MAS 2–3 with hyperreflexia" and prescribe aggressive passive stretching',
          },
          {
            zh: '寫成「雙上肢呈 Cogwheel Rigidity（齒輪狀僵直，非速度相依），DTR 2+ 正常」，Plan 結合節律提示、大動作伸展與功能啟動訓練',
            en: 'Record "Cogwheel Rigidity (velocity-independent), DTR 2+", targeting rhythmic cueing and amplitude mobility training in Plan',
          },
          {
            zh: '寫成「LMN 弛緩性癱瘓」',
            en: 'Document "LMN flaccid paralysis"',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: 'MAS 是設計用來量測「速度相依性痙攣」的量表，不適用於巴金森氏症的 Rigidity！精準記載 Cogwheel 或 Lead-pipe Rigidity 才能對應正確的 PD 訓練處方。',
          en: 'MAS is invalid for non-velocity-dependent Rigidity; accurately documenting Cogwheel vs. Lead-pipe directs proper cueing and amplitude training.',
        },
        conceptTag: { zh: 'Ch2：Cogwheel Rigidity 病歷正名', en: 'Ch2: Charting Cogwheel Rigidity' },
      },
    ],
  },
  {
    id: 3,
    code: '03',
    shortTitle: { zh: '快拉MAS vs 慢拉PROM', en: 'MAS vs. PROM' },
    title: {
      zh: '床邊黃金並讀：快速 MAS vs. 慢速 PROM（神經性高張 vs. 次發攣縮）',
      en: 'Bedside Differentiation: Fast MAS vs. Slow Sustained PROM',
    },
    subtitle: {
      zh: '同一位病人記了「MAS 2」，到底是只要消張力訓練，還是肌腱早就縮短卡死了？關鍵在於把「慢拉 PROM」一起放進評估與病歷！',
      en: 'Pair fast-stretch MAS with slow sustained PROM to distinguish pure neural hypertonia, fixed contracture, and mixed phenotypes.',
    },
    overview: {
      summary: {
        zh: '依 Bohannon & Smith (1987)，MAS 須以「約 1 秒完成全 ROM（默數 one thousand one）」的標準速度評估整體阻抗（如 MAS 2 指多數 ROM 阻抗明顯增加，但肢體仍可推動）；再並讀「極慢速持續終端角度（PROM）」並參考動態快拉卡頓角（R1 概念），就能拆解三大表型：① 純神經高張（快拉出現卡頓，慢拉全開）；② 純次發攣縮（快慢拉皆停於同一硬性終末感覺）；③ 混合型（標準 MAS 2＋快拉早期卡頓，且慢拉 PROM 仍受限於 -5°）。',
        en: 'Per Bohannon & Smith (1987), MAS applies a standardized 1-second full-ROM stretch ("one thousand one"; MAS 2 = marked tone through most of ROM yet affected part is easily moved). Pairing MAS/fast catch angle against slow sustained PROM exposes three phenotypes: Pure Spasticity, Pure Contracture, and Mixed.',
      },
      keyPoints: [
        {
          zh: '① 純神經性高張（Primary）：1 秒標準牽拉呈 MAS 2（快拉動態卡頓角約 -10°），但慢拉放鬆後可達 +10° 完整 PROM → 結締組織尚未縮短，優先承重抑張與主動控制。',
          en: '① Pure Spasticity: 1s standardized MAS 2 (fast catch around -10°) yet full slow PROM (+10°)—prioritize weight-bearing inhibition & active control.',
        },
        {
          zh: '② 純次發性攣縮（Secondary）：MAS 0（無速度相依高張），但快慢拉都停在 DF -10° 堅實終末感覺 → 屬於物理性肌腱/關節縮短，須結合擺位／副木、系列石膏（Serial casting）與主動承重伸展！',
          en: '② Pure Contracture: MAS 0 with fast and slow halting at -10° firm end-feel—combine positioning/splinting or serial casting with functional weight-bearing.',
        },
        {
          zh: '③ 混合型（Mixed）：最常見於亞急性／慢性中風！呈 MAS 2（快拉約 -15° 先現動態卡頓），慢拉到底依然停在 PROM DF -5° → Problem 必須同時列出原發與次發，Plan 必須雙軌並進！',
          en: '③ Mixed Phenotype: MAS 2 (fast catch around -15°) AND limited slow PROM (-5°)—mandates dual-track Problem & Plan.',
        },
      ],
      clinicalPearl: {
        zh: '病歷寫作檢查點：只寫「右小腿 MAS 2」卻不附帶慢速 `PROM` 角度，指導老師無法判斷究竟有沒有次發攣縮！把 `MAS 2` 跟 `PROM DF -5°` 並排寫出，就能用 `related to` 寫清神經高張與結構緊繃關聯。',
        en: 'Clinical Pearl: Never report MAS 2 in isolation—always pair it with slow PROM so the Problem List distinguishes neural vs. structural stiffness.',
      },
      pgyInsight: {
        zh: 'PGY 學術與實證補充（Modified Tardieu ＋ Harvey 2017 Cochrane）：① MAS 本身僅測 1 秒阻力分數而不紀錄角度，文獻上正式紀錄「V1 慢拉 R2 vs. V3 快拉 R1」差角的工具為 Modified Tardieu Scale（MTS）；② 依 Harvey et al. (2017) Cochrane 綜論，單純短中期常規被動拉筋對神經性攣縮的長期 ROM 改善非常有限，故臨床宜將慢速牽拉／副木作為擺位輔助，並整合主動承重訓練、系列石膏或 BoNT-A 跨專業共管！',
        en: 'PGY Evidence Note (MTS & Harvey 2017 Cochrane): Quantifying slow R2 vs. fast R1 catch angle stems from the Modified Tardieu Scale; per Harvey et al. (2017), routine short-term passive stretch alone adds minimal lasting ROM gain in neurological contractures—integrate active loading, serial casting, or BoNT-A.',
      },
    },
    assessmentToolIds: ['brunnstrom_mas', 'mmt_prom', 'dtr'],
    references: [
      {
        citation:
          'Gracies JM et al. (2010). Arch Phys Med Rehabil (Tardieu R1/R2); Harvey LA et al. (2017). Stretch for the treatment and prevention of contractures. Cochrane Database Syst Rev, CD007455.',
        note: {
          zh: '證實比較快速與慢速角度（R1 vs. R2）之信效度，並界定單純被動牽拉對神經攣縮之實證限制。',
          en: 'Validates R1 vs. R2 fast-slow angle comparison and defines evidence limits of standalone passive stretch for contractures.',
        },
      },
      {
        citation:
          'Shumway-Cook A, Woollacott MH. Motor Control: Translating Research into Clinical Practice (Primary Neuromuscular vs. Secondary Musculoskeletal Changes).',
        note: {
          zh: '建立中樞神經高張長期未處理演變為次發性肌肉骨骼緊繃的理論架構。',
          en: 'Links chronic neural hypertonia to secondary musculoskeletal contracture.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：快／慢速度差異反映動態牽張反射與靜態結締組織長度為臨床實證原則；左側測角角度與卡頓點為教學情境設定值。',
      en: 'Evidence: Fast vs. slow stretch mechanics reflect neural vs. structural stiffness; specific joint angles are teaching vignettes.',
    },
    tryItActions: [
      {
        id: 'pheno_pure_spast',
        label: { zh: '表型 ①：純神經高張（慢拉可全開）', en: '① Pure Spasticity' },
        badge: 'PRIMARY',
        description: {
          zh: '快拉 -10° 卡住（MAS 2），切換慢速牽拉仍可順開至 +10° 正常角度。',
          en: 'Fast stretch catches at -10° (MAS 2), but slow stretch reaches full +10°.',
        },
      },
      {
        id: 'pheno_contracture',
        label: { zh: '表型 ②：純次發攣縮（快慢卡死 -10°）', en: '② Pure Contracture' },
        badge: 'SECONDARY',
        description: {
          zh: '不管快拉還是慢拉都停在同一個 -10° 硬性終末感覺，代表問題已是結構緊繃。',
          en: 'Both fast and slow stretches halt at -10° firm end-feel—structural tightness.',
        },
      },
      {
        id: 'pheno_mixed_slow',
        label: { zh: '表型 ③：混合型 ＋ 驗證慢拉極限 (-5°)', en: '③ Mixed + Slow Check' },
        badge: 'MIXED',
        description: {
          zh: '快拉先在 -15° 出現 MAS 2 卡頓，慢速拉到底仍停在 -5°（PROM 受限），須同時啟動雙軌處方！',
          en: 'Fast catch at -15° (MAS 2) AND slow limit at -5°—requiring dual-track management.',
        },
      },
    ],
    quizItems: [
      {
        type: 'lab_verify',
        id: 'ch2_q3_lab',
        prompt: {
          zh: '【測角互動題】請在左側工作台切換至「③ 混合型：神經高張 ＋ 次發攣縮」，並點擊「🐢 慢速持續 (測 PROM)」確認該個案慢拉後的實際關節活動度極限（-5°），再點驗證！',
          en: '[Goniometer Lab] Select "③ Mixed: Neural Spasticity + Secondary Contracture" and test "Slow Stretch (PROM)" to expose the -5° structural limit, then verify!',
        },
        targetHint: {
          zh: '目標條件：③ 混合型表型 ＋ 🐢 慢速持續 (測 PROM)',
          en: 'Target: Mixed Phenotype + Slow Stretch (PROM)',
        },
        checkKey: 'ch2_unit3_mixed_mas_prom',
        rationale: {
          zh: '驗證成功！只有用「慢速」繞開 Ia 反射後仍卡在 -5°，才能證明他同時合併次發性腓腸肌縮短，而不只是神經反射敏感。',
          en: 'Verified! Slow stretch bypasses velocity-dependent reflex catch, exposing the true -5° structural deficit.',
        },
        conceptTag: { zh: 'Ch2：快拉 MAS vs. 慢拉 PROM 混合型判定', en: 'Ch2: Mixed MAS & PROM Differentiation' },
      },
      {
        type: 'audit',
        id: 'ch2_q3_audit',
        caseTitle: {
          zh: '【病歷除錯】亞急性腦中風站立腳跟懸空的評估遺漏',
          en: '[SOAP Audit] Incomplete tone documentation for heel-off during stance',
        },
        noteRows: {
          O: {
            zh: '站立承重右腳跟懸空離地 2 cm；右踝快拉呈 MAS 2、DTR 3+；治療師以極慢速持續測量右踝背屈 PROM 僅達 -5°（堅實終末感覺）。',
            en: 'Right heel 2 cm off floor in stance; fast MAS 2, DTR 3+; slow sustained ankle DF PROM reaches only -5° (firm end-feel).',
          },
          Problem: {
            zh: '站立無法全足掌踩平承重 due to 右腓腸肌僅有單純神經反射敏感（MAS 2），關節軟組織長度完全正常，無任何次發性攣縮。',
            en: 'Heel-off due to pure neural reflex sensitivity (MAS 2) with completely normal soft-tissue length and no secondary tightness.',
          },
          Goal: {
            zh: '3 週內將右踝 DF PROM 拉回 ≥0°，且能於治療室雙腳對稱踩平承重站立 3 分鐘。',
            en: 'In 3 wks, restore ankle DF PROM ≥0° and achieve flat symmetrical stance for 3 min.',
          },
          Plan: {
            zh: '低強度持續牽拉小腿（針對緊繃）＋承重抑制張力與對稱站姿練習＋夜間副木擺位。',
            en: 'Prolonged calf stretch + weight-bearing tone inhibition + night resting splint.',
          },
        },
        brokenRow: 'Problem',
        fixOptions: [
          {
            zh: '應依 O 欄慢拉 PROM -5° 修正為「混合型」：站立無法平貼足跟且承重不穩 due to 動態姿勢控制不足與右踝背屈角度受限；姿勢控制分析：動態姿勢控制不足 due to 原發神經高張（MAS 2, DTR 3+）；損傷關聯：右踝背屈角度受限（ROM limitation） related to 次發性腓腸肌短縮緊繃（PROM DF -5°），才會與 Goal/Plan 的牽拉及副木呼應',
            en: 'Revise to Mixed phenotype per slow PROM -5°: heel-off & stance instability due to impaired dynamic postural control & limited DF ROM; postural control deficit due to primary MAS 2/DTR 3+, and DF ROM limitation related to secondary gastroc shortening/tightness (PROM -5°) aligning with stretching/splinting',
          },
          {
            zh: '將 Goal 的「PROM ≥0°」與 Plan 的牽拉全部刪除',
            en: 'Delete PROM Goal and all stretching from Plan',
          },
          {
            zh: '改成寫成「左側小腦失調」',
            en: 'Rewrite as "left cerebellar ataxia"',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: 'O 欄明明已經量出慢拉 PROM 只有 -5°（堅實終末感覺），Problem 卻否認次發性緊繃，讓底下的持續牽拉與副木顯得莫名其妙！修正後全鏈條才前後呼應。',
          en: 'Objective data clearly show -5° structural tightness on slow PROM—Problem must reflect both primary MAS and secondary contracture.',
        },
        conceptTag: { zh: 'Ch2：Problem 漏列慢拉 PROM 次發緊繃', en: 'Ch2: Aligning MAS & Slow PROM in Problem' },
      },
    ],
  },
  {
    id: 4,
    code: '04',
    shortTitle: { zh: '陽/陰性徵候與紅旗排查', en: 'SIGNS & RED FLAGS' },
    title: {
      zh: 'UMN 陽/陰性徵候權衡 · 功能性張力 · 張力暴衝紅旗排查',
      en: 'Positive vs. Negative Signs, Functional Tone & Noxious Red Flags',
    },
    subtitle: {
      zh: '降張力不等於功能一定變好！更要警覺 SCI/中風張力突然暴衝時，先抓「導尿管阻塞／壓傷／疼痛」紅旗，千萬別急著硬拉筋！',
      en: 'Reducing tone alone does not cure weakness (negative signs)—and sudden spasticity spikes demand checking urinary retention, ulcers, or DVT first.',
    },
    overview: {
      summary: {
        zh: '神經物理治療面對高張力須掌握三大成熟思維：① 區分陽性徵候（MAS/Clonus）與真正限制動作的陰性徵候（無力、選擇性控制喪失）；② 善用或保留可控的「功能性伸肌張力」支撐弱肌力站立，避免過度壓抑反而軟腳；③ 一旦個案張力／陣攣突然明顯比前一天劇增，極可能是內臟或周邊傷害性刺激（導尿管阻塞、壓傷、嵌甲、DVT/HO 疼痛）引發脊髓過度反應，須立即停手排查並回報醫療團隊。',
        en: 'Skilled tone management requires three principles: ① target Negative signs (paresis, poor selectivity) alongside Positive signs (MAS/clonus); ② avoid abolishing useful functional extensor tone before voluntary knee strength supports stance; ③ treat sudden spasticity spikes as medical Red Flags (catheter kink, pressure ulcer, pain/DVT) before stretching.',
      },
      keyPoints: [
        {
          zh: 'Positive vs. Negative Signs：MAS 降低後若沒有同步進行任務導向主動訓練（克服無力與選擇性喪失），BI / FIM 功能分數依然不會自動進步！',
          en: 'Tone reduction without active task training against Negative signs rarely improves BI/FIM independence.',
        },
        {
          zh: '功能性張力（Functional Tone）保護觀念：對股四頭肌僅 MMT 2/5 的個案，保留輕中度伸直張力有助於早期在保護下承重站立。',
          en: 'Preserve functional extensor tone cautiously when voluntary quadriceps strength is severely weak (2/5).',
        },
        {
          zh: '🚨 張力暴衝紅旗排查：T6 及以上 SCI 突發劇烈陣攣合併搏動性頭痛／冒汗／血壓升高（AD 警訊）時，立即停手並坐直頭高位 → 鬆開緊身衣物／腹帶與綁帶 → 每 2–5 分鐘監測血壓 → 檢查導尿管是否折堵與薦骨壓傷，嚴禁平躺或暴力牽拉！',
          en: '🚨 Red Flags: Sudden spasticity/clonus spikes with headache/sweating in SCI at or above T6 require stopping stretch, sitting upright, loosening tight clothing/straps, monitoring BP every 2–5 min, and checking catheter kinks or skin pressure.',
        },
      ],
      clinicalPearl: {
        zh: '臨床安全警訊：病歷上如果只看到「今天張力突增至 MAS 3 → 改成用力強拉 30 分鐘」是最危險的寫法！必須寫出「排查無明顯疼痛／壓傷／導尿異常，或已即時通報護理／醫師端確認紅旗」。',
        en: 'Safety Pearl: Never respond to a sudden spasticity spike with forceful stretching alone—document red-flag screening (skin, catheter, swelling/pain) and team escalation.',
      },
      pgyInsight: {
        zh: 'PGY 進階視角（肉毒桿菌 BoNT-A 與 PT 黃金窗口）：當局部高張（MAS ≥3）已妨礙擺位、衛生清潔或 AFO 穿戴時，PT 的病歷紀錄需精準指出「受影響肌群＋MAS 與慢拉 PROM 缺口＋預期功能目標」，提供醫師評估注射 BoNT-A 並緊接 2–8 週密集任務導向訓練＋副木！',
        en: 'PGY Insight (BoNT-A Co-Management): When focal MAS ≥3 blocks hygiene or AFO fit, document specific muscles, MAS vs. slow PROM gaps, and functional goals to guide BoNT-A + intensive post-injection PT.',
      },
    },
    assessmentToolIds: ['brunnstrom_mas', 'dtr', 'bi_fim'],
    references: [
      {
        citation:
          'Dietz V & Sinkjaer T (2007). Spastic movement disorder: impaired reflex function and altered muscle mechanics. Lancet Neurol, 6(8), 725–733.',
        note: {
          zh: '闡明高張力本身不等於全部失能原因，陰性徵候無力與被動肌肉力學改變常扮演更關鍵角色。',
          en: 'Clarifies how negative signs and altered passive mechanics drive disability beyond reflex gain alone.',
        },
      },
      {
        citation:
          'Consortium for Spinal Cord Medicine (Clinical Practice Guidelines): Acute/Chronic Spasticity & Autonomic Dysreflexia Management.',
        note: {
          zh: '建立脊髓損傷突發痙攣暴衝優先排查導尿管阻塞、壓傷與傷害性刺激（AD 紅旗）之臨床安全準則。',
          en: 'Mandates checking noxious triggers (bladder/bowel/skin) during sudden SCI spasticity spikes.',
        },
      },
    ],
    simulationNote: {
      zh: '實證依據：陽/陰性徵候權衡與傷害性紅旗準則源自神經復健指引與實證綜論；左側切換互動模擬與情境卡片為教學示範模型。',
      en: 'Evidence: Positive/negative sign framing and SCI red-flag triage reflect neuro-rehab clinical guidelines; interactive panels are teaching simulations.',
    },
    tryItActions: [
      {
        id: 'manage_pos_neg',
        label: { zh: '視角 ①：陽/陰性徵候與功能性張力', en: '① Pos/Neg & Functional Tone' },
        badge: 'BALANCE',
        description: {
          zh: '切換模擬過度壓抑伸肌張力後對弱股四頭肌站立的衝擊，理解為何不能只追求 MAS 歸零。',
          en: 'Toggle functional extensor tone to see why abolishing tone without strength risks knee buckling.',
        },
      },
      {
        id: 'manage_red_flags',
        label: { zh: '視角 ②：突發張力暴衝紅旗排查', en: '② Sudden Spike Red Flags' },
        badge: 'RED FLAG',
        description: {
          zh: '點選導尿管阻塞、壓傷或 DVT/疼痛，掌握為何傷害性傳入會瞬間引爆脊髓陣攣與應變順序。',
          en: 'Inspect catheter, ulcer, and pain/DVT triggers causing acute spinal afferent hyperexcitability.',
        },
      },
      {
        id: 'manage_ladder',
        label: { zh: '視角 ③：跨專業張力處置四階梯', en: '③ 4-Step Tone Ladder' },
        badge: 'LADDER',
        description: {
          zh: '從擺位與排誘因 → 慢速持續牽拉 → 承重主動活化 → 醫師共管 BoNT-A/藥物，建立完整 Plan 思路。',
          en: 'View the 4-step progression from positioning/triggers to active loading and medical co-management.',
        },
      },
    ],
    quizItems: [
      {
        type: 'audit',
        id: 'ch2_q4_audit',
        caseTitle: {
          zh: '【病歷除錯】T6 SCI 下肢陣攣突發暴衝的危險處置',
          en: '[SOAP Audit] Dangerous Plan for sudden spasticity/clonus spike in T6 SCI',
        },
        noteRows: {
          O: {
            zh: '平時雙下肢 MAS 1+、轉位 FIM 4/7；今日來治療室突然惡化為雙側屈肌陣攣不停（DTR 4+, MAS 3），個案反映突發搏動性頭痛、臉部潮紅與額汗，治療師檢視發現導尿管折堵且下腹觸診鼓脹。',
            en: 'Baseline LE MAS 1+; today sudden onset sustained flexor spasms & DTR 4+ (MAS 3) with throbbing headache, facial flushing, forehead sweating, and visibly kinked catheter / distended lower abdomen.',
          },
          Problem: {
            zh: '雙下肢突發嚴重痙攣與陣攣（MAS 3, DTR 4+）妨礙安全坐姿與轉位（FIM 暫降），需高度懷疑導尿管阻塞／尿滯留或下肢傷害性刺激誘發脊髓反射暴衝與自主神經反射異常（AD）。',
            en: 'Sudden LE spasticity/clonus spike impairing transfers, highly suspicious for noxious trigger (catheter obstruction/urinary retention or skin lesion) driving AD.',
          },
          Goal: {
            zh: '立即排除潛在傷害性誘因使張力與自主神經反應回復基準線（MAS ≤1+），並維持皮膚與轉位安全。',
            en: 'Eliminate acute noxious trigger to return tone and autonomic signs to baseline safely.',
          },
          Plan: {
            zh: '忽略頭痛、額汗與折堵管路，立即由兩位治療師強壓下肢進行高速度強力關節拉扯 30 分鐘，直到肌肉疲乏為止。',
            en: 'Ignore headache, sweating, and kinked catheter; have two therapists forcefully stretch both legs rapidly for 30 min until fatigued.',
          },
        },
        brokenRow: 'Plan',
        fixOptions: [
          {
            zh: '立即暫停劇烈牽拉並讓個案保持坐起頭高位，鬆開緊身衣物／腹帶與腳部綁帶、每 2–5 分鐘監測血壓，檢查導尿管是否折堵與皮膚壓傷（紅旗排查），馬上通報護理師與醫師處理',
            en: 'Halt forceful stretching immediately, keep upright, loosen tight clothing/binders/straps, monitor BP every 2–5 min, inspect catheter kink/skin lesions, and alert RN/MD immediately for AD',
          },
          {
            zh: '把訓練強度加倍並加上快速抖動腳踝誘發更多陣攣',
            en: 'Double rapid ankle oscillation intensity to trigger more clonus',
          },
          {
            zh: '直接把個案放平並要求憋氣用力',
            en: 'Lay patient completely flat and instruct breath-holding straining',
          },
        ],
        correctFixIndex: 0,
        rationale: {
          zh: 'T6 及以上 SCI 突發痙攣暴衝＋頭痛／額汗／臉潮紅，加上檢查發現導尿管折堵與下腹鼓脹，極可能是膀胱脹引發的自主神經反射異常（AD）！依指引第一時間須停手、坐直、鬆開束縛衣物並每 2–5 分鐘監測血壓，同步查管路與通報。',
          en: 'Sudden clonus + headache/sweating + kinked catheter in SCI ≥T6 flags AD—per guidelines, stop stretching, sit upright, loosen clothing/straps, monitor BP q2–5min, check catheter/skin, and escalate immediately.',
        },
        conceptTag: { zh: 'Ch2：SCI 張力暴衝紅旗與 AD 安全應變', en: 'Ch2: Spasticity Spike Red-Flag Triage' },
      },
      {
        type: 'mcq',
        id: 'ch2_q4_mcq',
        prompt: {
          zh: '針對一位亞急性右側偏癱個案（右股四頭肌主動 MMT 2+/5、輕中度伸肌張力 MAS 1+，目前能由一人微扶 Min A 練站立承重），下列關於張力的臨床決策何者最合理？',
          en: 'A subacute stroke patient has 2+/5 active quadriceps strength with mild extensor spasticity (MAS 1+) and practices Min A standing. Which tone decision is best?',
        },
        options: [
          {
            zh: '必須先完全消除股四頭肌所有張力到 0 分才能讓病人站起來',
            en: 'Completely abolish all quadriceps tone to 0 before any standing practice',
          },
          {
            zh: '認識到「無力（陰性徵候）」才是站不穩主因之一；可在保護下善用適度功能性伸肌張力協助膝穩定承重，同時漸進強化股四頭肌主動收縮控制',
            en: 'Recognize weakness (negative sign) as a primary limit; leverage controlled functional extensor tone for safe early weight-bearing while retraining active quadriceps control',
          },
          {
            zh: '只做被動下肢搖晃，不讓雙腳接觸地面承重',
            en: 'Perform passive shaking only and avoid any foot weight-bearing',
          },
        ],
        correctIndex: 1,
        rationale: {
          zh: '陽性徵候（MAS 1+）不一定全是敵人！在主動肌力尚僅 2+/5 時，可控的伸直張力反而是早期承重訓練的安全支架；同時把焦點放在解決陰性徵候（主動控制）才不會越練越軟腳。',
          en: 'Controlled extensor tone assists safe early weight-bearing while targeting negative signs (weakness/selectivity) builds real independence.',
        },
        conceptTag: { zh: 'Ch2：UMN 陰性徵候與功能性張力判斷', en: 'Ch2: Negative Signs & Functional Tone' },
      },
    ],
  },
  {
    id: 5,
    code: '05',
    shortTitle: { zh: '張力實戰拼裝', en: 'CASE CHALLENGE' },
    title: {
      zh: 'Ch 2 實戰：MAS · DTR · Rigidity · PROM 臨床拼裝 ＋ 課前提問單',
      en: 'Ch 2 Ward Challenge: Stroke · T6 SCI · Parkinson & Question Sheet',
    },
    subtitle: {
      zh: '運用三層級客觀評估 (O)、MAS / DTR / Rigidity（Lead-pipe / Cogwheel）與慢拉 PROM，完成 3 位個案的問題分析 (A) → 治療目標 (G) → 處方計畫 (P) 前後呼應拼裝！',
      en: 'Synthesize 3-level findings, MAS/DTR/Rigidity, and slow PROM into aligned Problem → Goal → Plan chains for 3 cases.',
    },
    overview: {
      summary: {
        zh: '演練三類最核心的張力推理情境：① 中風混合型（MAS 2 ＋ 慢拉 PROM -5° ＋ DTR 3+）、② T6 SCI 持續陣攣突發暴衝（DTR 4+ ＋ 紅旗排查）、③ 巴金森氏症（Cogwheel / Lead-pipe Rigidity ＋ DTR 2+ 正名與處方），完成後提交去識別化課前提問單與自己的 Problems List 句子！',
        en: 'Covers 3 core cases (Mixed post-stroke tone, T6 SCI clonus red flag, PD Cogwheel/Lead-pipe rigidity) plus your anonymized Question Sheet.',
      },
      keyPoints: [
        {
          zh: '全單元統一使用臨床實際工具：MAS、DTR (0–4+)、Rigidity (Lead-pipe / Cogwheel)、MMT / PROM、BI / FIM、ASIA。',
          en: 'Uses bedside tools: MAS, DTR (0–4+), Rigidity (Lead-pipe / Cogwheel), MMT / PROM, BI / FIM, and ASIA.',
        },
        {
          zh: '注意每位個案背後的「原發 vs. 次發 vs. 紅旗」如何直接改寫 Problem 與 Plan！',
          en: 'Track how Primary, Secondary, and Red-Flag findings reshape Problem and Plan across diagnoses.',
        },
      ],
      clinicalPearl: {
        zh: '寫病歷快檢：寫完 Ch 2 個案後自問三題——① 慢拉 PROM 測了嗎？② Rigidity 有沒有誤寫成 MAS？③ 突增的張力有排除紅旗嗎？',
        en: 'Quick Self-Audit: ① Slow PROM checked? ② Rigidity kept separate from MAS? ③ Sudden spikes screened for red flags?',
      },
    },
    assessmentToolIds: [
      'brunnstrom_mas',
      'dtr',
      'rigidity',
      'mmt_prom',
      'bi_fim',
      'asia',
    ],
    references: [
      {
        citation:
          'Bohannon & Smith (1987) MAS; Walker HK (1990) DTR; Postuma et al. (2015) MDS PD Rigidity Criteria.',
        note: {
          zh: '支撐跨診斷張力評估（MAS / DTR / Lead-pipe / Cogwheel）與病歷正名標準。',
          en: 'Supports cross-diagnostic MAS, DTR, and Lead-pipe/Cogwheel rigidity evaluation.',
        },
      },
      {
        citation:
          'Dietz & Sinkjaer (2007) Lancet Neurol; Consortium for Spinal Cord Medicine Spasticity Guidelines.',
        note: {
          zh: '支撐陰性徵候訓練優先度與 SCI 突發痙攣紅旗處置原則。',
          en: 'Supports negative-sign targeting and acute SCI spasticity red-flag protocols.',
        },
      },
    ],
    simulationNote: {
      zh: '個案性質聲明：本單元 3 位跨診斷個案（中風混合型張力 / T6 SCI 陣攣紅旗 / 巴金森僵直）為綜合臨床文獻編寫之「虛擬教學示範個案」（Synthetic Teaching Vignettes），非真實病人病歷。',
      en: 'Case Disclaimer: These 3 cases are synthetic teaching vignettes modeled on clinical frameworks, not real patient records.',
    },
    tryItActions: [],
    quizItems: [],
  },
];
