/* ================= ANALEMMA i18n — TRADITIONAL CHINESE (TAIWAN / 繁體中文) ================= */
(function () {
  'use strict';

  const TIER_MAP_ZH = {
    'Basic': '基礎',
    'Weak': '弱階',
    'Medium': '中階',
    'Strong': '強階',
    'Supreme': '至高',
    'Ultimate': '奧義',
    'Familiar (2x)': '使魔 (×2)',
    'Familiar (1x)': '使魔 (×1)',
    'Yggdrasil Relic': '世界樹遺物',
    'Yggdrasil Tree': '世界樹卡',
    'Tree Card': '世界樹卡',
    'Forest Acorn': '森林橡果',
    'Disruption Reward': '干擾獎勵',
    'Comet Debris': '彗星碎屑',
    'Quasar Hiss': '類星體雜訊',
    'Quasar Radiance': '類星體輻射'
  };

  const BASIC_CARD_ZH = {
    bm_push1: { name: '推進 1', text: '基礎移動。將紀元石向對手方向推進 1 格。' },
    bm_push2: { name: '推進 2', text: '基礎移動。將紀元石向對手方向推進 2 格。' },
    bm_push3: { name: '推進 3', text: '基礎移動。將紀元石向對手方向推進 3 格。' },
    cr_biela_void: { name: '𒊶', text: '沒有任何效果。打出時不會發生任何事。' },
    cel_shattered_core: { name: '碎裂核心', text: '免費行動。推進 1，並從你的焚毀堆取回 1 張牌至手牌。打出後消散。' },
    ygg_acorn: { name: '橡果', text: '推進 1。抽 3 張牌，然後從手牌棄掉任意 3 張牌。打出後立即焚毀。' },
    ygg_gjallarhorn: { name: '加拉爾號角', text: '推進 3，並將你在此戰線中 1 張隨機鎖定牌彈回手牌。可使用 2 次；第 2 次清場時消散。' },
    ygg_bifrost_prism: { name: '彩虹橋稜鏡', text: '圖騰（推進 0）。你在此戰線打出的下 2 張牌獲得 +1 推進。清場時消散。' },
    ygg_wise_sword: { name: '智慧之劍', text: '免費行動。推進 1。留在場上（不會清場）。每回合開始時，躍遷至隨機進行中戰線並推進 1。' }
  };

  const ZH_SCHOOLS = {
    perihelion: {
      name: '近日學派', element: '太陽', grandmaster: '巴克特里亞的伊斯坎達',
      lore: '強攻型流派。剛猛直接且穩如磐石，能鎖定紀元石並施展無法阻擋的太陽之力。',
      tricks: {
        p_dawn_hold: { name: '破曉固守', text: '推進 1。對手下回合無法將此戰線的紀元石推向你。' },
        p_high_noon: { name: '烈日當空', text: '推進 1。此牌在此戰線計為 2 張清場權重。' },
        p_rising_sun: { name: '旭日東升', text: '推進 2。若紀元石目前位於你這半側（你處於劣勢），改為推進 3。' },
        p_core_eruption: { name: '日核噴發', text: '推進 3。此推進無法被對手的秘術減少、取消或轉移。' },
        p_prominence: { name: '日珥', text: '推進 1。鎖定在此戰線期間，每逢你的回合開始時，將此戰線的紀元石推進 1 格。' },
        p_eclipse: { name: '日蝕', text: '推進 0。紀元石位置被鎖定。在日蝕擁有者清場此戰線前，雙方皆無法移動它。' }
      }
    },
    crescent: {
      name: '新月學派', element: '月相', grandmaster: '設拉子的索拉雅',
      lore: '合氣反制流派。以柔克剛，擅長借力打力，將對手的攻勢反彈至相鄰戰線。',
      tricks: {
        c_ebb_flow: { name: '潮起潮落', text: '推進 1。若對手下回合推進此戰線，在你的下回合開始時，將另一條進行中戰線推進等同於對手的推進距離（最多 3）。' },
        c_waning_phase: { name: '殘月相位', text: '推進 1。對手下次在此戰線打出推進 3 以上的牌（含秘術）時，其推進減少 2。' },
        c_spring_tide: { name: '大潮', text: '推進 0。選擇一條相鄰進行中戰線：在此拉回 1，並在該戰線推進 3（若對手上一回合曾在此出牌，改為推進 4）。' },
        c_waxing_strike: { name: '盈月反擊', text: '推進等同於對手上一張牌在此戰線實際移動紀元石的距離（最少 2，最多 5）。' },
        c_tidal_undertow: { name: '暗潮回湧', text: '推進 2。若你在此戰線落後，每落後 2 格額外 +1 推進。' },
        c_blood_moon: { name: '血月逆轉', text: '推進 0。將此戰線的紀元石鏡像移至對稱的另一側位置（若已在 0 或領先，改為推進 2）。' }
      }
    },
    luminary: {
      name: '星辰學派', element: '星象', grandmaster: '長安的魏',
      lore: '星陣構築流派。透過相鄰戰線的同列連線構築星座，觸發連鎖增幅。',
      tricks: {
        l_binary_star: { name: '雙星', text: '橫跨此戰線與一條相鄰進行中戰線（各推進 1；若無相鄰戰線也可單獨打出）。兩半各自計算清場。' },
        l_parallax: { name: '視差', text: '推進 1，再加上同列相鄰最強牌的基礎推進值（最多 +2）。' },
        l_astral_resonance: { name: '星界共鳴', text: '在此推進 2，並在每條你擁有同列卡牌的相鄰進行中戰線推進 1。' },
        l_galactic_equator: { name: '銀河赤道', text: '推進 2，所有進行中戰線中，你每有 1 張同列的其他牌額外 +1 推進。' },
        l_asterism: { name: '星群', text: '推進 2，並在你選擇的一條相鄰進行中戰線放置 1 張幻滅星辰（推進 1，清場時消散）。' },
        l_syzygy: { name: '朔望連珠', text: '在所有其他進行中戰線各放置 1 張幻滅星辰（推進 1，清場時消散）。接著相鄰戰線每有 1 張幻滅星辰，此戰線 +2 推進。' }
      }
    },
    bolide: {
      name: '火流星學派', element: '隕星', grandmaster: '古吉拉特的維克拉姆',
      lore: '狂暴爆發流派。開局自帶 3 點熱能強化出牌（每張牌最多花費 2 點），並透過燒蝕棄牌與累積過熱來充能爆發。',
      tricks: {
        b_ablative_surge: { name: '燒蝕湧動', text: '推進 2。燒蝕 1（+1 熱能，棄 1 張牌，+1 過熱）。' },
        b_friction_flare: { name: '摩擦閃焰', text: '推進 1。若你手牌為 3 張以下，改為推進 2。' },
        b_impact_crater: { name: '隕石坑', text: '拉回 1。計為 2 張清場權重。鎖定於此時，在此戰線打出的燒蝕牌獲得雙倍熱能。' },
        b_terminal_velocity: { name: '終端速度', text: '推進 2。若你手牌為 3 張以下，改為推進 4。' },
        b_kinetic_energy: { name: '動能爆發', text: '推進 2。燒蝕 2（+2 熱能，棄 2 張牌，+2 過熱）。' },
        b_extinction_event: { name: '滅絕事件', text: '需 ≥ 3 熱能。消耗所有熱能（無視 2 點上限），每消耗 1 點推進 2。若藉此奪下此戰線，在相鄰進行中戰線留下一個隕石坑。' }
      }
    },
    nimbus: {
      name: '雷雲學派', element: '雲嵐', grandmaster: '蒲甘的阿奴律陀',
      lore: '風暴積蓄流派。在戰線中不斷堆疊氣壓風暴值，最終釋放毀天滅地的雷暴轟擊。',
      tricks: {
        n_cumulus_swell: { name: '積雲膨脹', text: '推進 1。在此戰線增加 3 點風暴。' },
        n_static_discharge: { name: '靜電釋放', text: '推進 1。增加 2 點風暴。不計入清場權重。' },
        n_high_pressure_zone: { name: '高壓氣團', text: '推進 1。增加 2 點風暴。你在此戰線的清場門檻 +3。' },
        n_fulmination: { name: '雷鳴電閃', text: '增加 1 點風暴。推進等同於你在此戰線的風暴值（包含此牌）。' },
        n_wind_shear: { name: '風切變', text: '推進 1，此戰線每有 1 張對手鎖定牌額外 +1 推進。' },
        n_supercell: { name: '超級雷暴胞', text: '推進等同於你在此戰線的風暴值加上所有對手鎖定牌張數。' }
      }
    },
    entropy: {
      name: '熵寂學派', element: '虛空', grandmaster: '塔里木的巴彥',
      lore: '規則破壞流派。操控清場門檻困住對手手牌資源，同時加速自身牌庫循環。',
      tricks: {
        e_time_dilation: { name: '時間膨脹', text: '推進 1。若對手在此戰線有 3 張以上鎖定牌，改為推進 2。鎖定於此時，對手此戰線清場門檻 +1。' },
        e_singularity: { name: '奇異點', text: '推進 1。鎖定於此時，你在此戰線的清場門檻 -1。清場時，在此戰線推進 1。' },
        e_quantum_tunnel: { name: '量子穿隧', text: '推進 2。你可以立即為自己觸發此戰線的清場（無視張數）。若藉此清場 3 張以上，額外 +1 推進。' },
        e_event_horizon: { name: '事件視界', text: '推進 2。鎖定於此時，對手此戰線清場門檻變為 7。每逢你回合開始時，若對手有 5 張以上鎖定牌，推進 1。' },
        e_false_vacuum: { name: '偽真空', text: '推進 2。鎖定於此時，每當任一方清場此戰線（包含自身被清除），將此戰線推進 2。' },
        e_the_void: { name: '虛無之境', text: '推進 1。鎖定於此時，移除對手在此戰線的清場門檻（無法清場）。你清場此牌時，對手每有 1 張鎖定牌便推進 1（最多 4），接著對手清場。' }
      }
    },
    umbra: {
      name: '本影學派', element: '暗影', grandmaster: '佩特拉的沙奇拉特',
      lore: '詭譎戰術流派。以可見的地雷封鎖軌道、以隱藏的海市蜃樓懲罰轉線，並能在戰線間互換紀元石。',
      tricks: {
        u_canyon_mine: { name: '峽谷地雷', text: '推進 1。在此紀元石原本的位置埋下可見地雷（對手經過時觸發 +2 推進）。' },
        u_desert_mirage: { name: '荒漠蜃景', text: '推進 1。在任意進行中戰線秘密設下海市蜃樓（對手下次於該處出牌 -2 推進）。' },
        u_shifting_sands: { name: '流沙移位', text: '推進 1。你可以將此戰線的紀元石與一條相鄰進行中戰線的紀元石互換。' },
        u_veiled_ambush: { name: '隱蔽伏擊', text: '推進 1。在此紀元石起點埋下地雷，並在另一條進行中戰線秘密設下海市蜃樓。' },
        u_caravan_diversion: { name: '商隊誘敵', text: '推進 2。你可以將此戰線的紀元石與任一條設有你地雷或蜃景的戰線互換。' },
        u_umbral_collapse: { name: '本影崩塌', text: '推進 2。揭露你所有海市蜃樓並轉化為地雷，接著立即引爆場上每一顆你的地雷（每顆 +2 推進）。' }
      }
    },
    horology: {
      name: '時計學派', element: '時間', grandmaster: '迪亞巴克爾的賈扎里',
      lore: '鐘錶匠流派。鼓勵留牌蓄力，在手牌中強化基礎推進 1、沉默戰線被動，並倒轉對手的行動。',
      tricks: {
        h_pendulum_tick: { name: '鐘擺滴答', text: '推進 1。在手牌中：你所有基礎推進 1 的牌獲得 +1 推進（兩張可疊加）。' },
        h_clepsydra_drip: { name: '水鐘滴漏', text: '推進 1。蓄力：留在手牌中每回合結束 +1 推進（上限 4）。打出、棄牌或清場時重置。' },
        h_escapement_mute: { name: '擒縱靜音', text: '推進 2。沉默此戰線所有被動與持續效果（日蝕除外），直到任一方清場此戰線。' },
        h_chronometer_coil: { name: '精密發條', text: '推進 1。蓄力：留在手牌中每回合結束 +1 推進（上限 4）。若以推進 3 以上打出，抽 2 張牌（手牌上限暫時可達 6）。' },
        h_isochronous_surge: { name: '等時脈衝', text: '推進 2。立即使你手牌中所有蓄力牌 +1 層蓄力（上限 4）。' },
        h_temporal_rewind: { name: '時間倒轉', text: '撤銷對手在此戰線打出的上一張牌，逆轉其紀元石移動，然後推進 1。' }
      }
    },
    apsis: {
      name: '拱點學派', element: '軌道', grandmaster: '撒馬爾罕的札伊娜布',
      lore: '天體軌道流派。讓星體在戰線間循環繞行，途經拉格朗日點時觸發連鎖，並藉助相鄰戰線質量彈射推進。',
      tricks: {
        a_periapsis: { name: '近拱點', text: '推進 1。每逢你回合開始時，向右繞行 1 條進行中戰線（最右端會繞回最左端）並推進 1。' },
        a_lagrange_point: { name: '拉格朗日點', text: '推進 1。鎖定於此時，每當你的軌道牌（近拱點）進入此戰線，再次觸發此牌推進 1。' },
        a_roche_limit: { name: '洛希極限', text: '推進 1。將此戰線 1 張對手鎖定牌移至你選擇的一條相鄰進行中戰線（會檢查清場）。' },
        a_elliptical_slingshot: { name: '橢圓彈弓', text: '選擇一條相鄰進行中戰線：推進 1，該相鄰戰線每有 1 張對手鎖定牌額外 +1 推進。' },
        a_orbital_accelerator: { name: '軌道加速器', text: '推進 2，並立即讓場上所有你的軌道牌（近拱點）前進 1 條進行中戰線（觸發推進、繞行與拉格朗日點）。' },
        a_grand_orrery: { name: '宏偉天體儀', text: '推進 1（若場上沒有近拱點，先在此生成 1 張幻滅近拱點），接著讓所有軌道牌連續前進 3 條進行中戰線。' }
      }
    },
    pernicious: {
      name: '厄淵學派', element: '深淵', grandmaster: '巴斯拉的薩利姆',
      lore: '深淵秘教流派。立下瘋狂圖騰，將失地與自我拉回轉化為永久躁動，釋放毀滅性的深淵反撲。',
      tricks: {
        pr_totem_of_madness: { name: '瘋狂圖騰', text: '拉回 1。鎖定為瘋狂圖騰（此戰線紀元石每朝你移動 1 格便獲得 +1 瘋狂；自身拉回 1 也會觸發）。' },
        pr_sunken_whisper: { name: '沉淵低語', text: '推進 1 + 躁動。若你在此戰線有瘋狂圖騰，先拉回 1（累積瘋狂）再推進。' },
        pr_odd_delusion: { name: '詭異妄想', text: '在此戰線拉回 2，然後在相鄰進行中戰線推進 2 + 躁動。' },
        pr_abyssal_idol: { name: '深淵神像', text: '推進 1 + 躁動。同時鎖定為瘋狂圖騰（同戰線多個圖騰可疊加瘋狂獲取）。' },
        pr_hasturs_gift: { name: '哈斯塔之賜', text: '推進 2 + 躁動。若你在此戰線落後，場上每有 1 個瘋狂圖騰額外 +1 推進（最多 +3）。' },
        pr_deitys_plaything: { name: '神祇玩物', text: '在所有擁有瘋狂圖騰的戰線各拉回 1（累積瘋狂與躁動），接著在此戰線推進 3 +（2 × 躁動）。' }
      }
    },
    insignia: {
      name: '徽章學派', element: '犬靈', grandmaster: '巴金頓勳爵',
      lore: '追隨比布！不受控的獵犬每回合奔走戰線並擲出 -1 到 +3 的混沌結果——丟骨頭（⊶）引誘他，並留下尿記（⊛）拖慢對手。',
      tricks: {
        in_like_manna: { name: '天降……美味？', text: '推進 1。在此戰線放下骨頭（⊶），下回合將比布引誘至此。' },
        in_mini_gog: { name: '與小小狗', text: '推進 1。若打在比布所在的戰線，額外 +1 推進並留下尿記（⊛，對手於此出牌 -1 推進直到清場）。' },
        in_yaki_yadidas: { name: '雅奇衝刺！', text: '推進 1。立即讓比布衝向另一條進行中戰線（優先有骨頭 ⊶ 處，否則隨機）並立刻觸發 -1 到 +3 擲骰！' },
        in_mimugator: { name: '米穆鱷犬', text: '推進 2。若打在比布所在或有尿記（⊛）的戰線，改為推進 4 並在此留下尿記（⊛）。' },
        in_protective_pillow: { name: '守護枕頭', text: '推進 2。在此放下骨頭（⊶）。若比布已在此戰線，立刻觸發一次 -1 到 +3 擲骰！' },
        in_mega_mikmik: { name: '超級米克暴衝！', text: '推進 2。比布徹底狂奔——連續衝過 3 條進行中戰線（吃掉沿途骨頭 ⊶，每條皆擲 -1 到 +3），並在最後一條留下尿記（⊛）！' }
      }
    },
    cadence: {
      name: '律動學派', element: '和聲', grandmaster: '哥多華的伊達爾戈',
      lore: '作曲大師流派。每張基礎牌與秘術皆會奏出音符（♪、♩、𝅝）。依序譜出四音旋律，為全場編織持續光環。',
      tricks: {
        ca_grace_note: { name: '裝飾音', text: '音符 ♪。推進 1。若有任何光環生效中，將其持續時間延長 +1 回合。' },
        ca_fermata: { name: '延長記號', text: '音符 𝅝。推進 1。若目前沒有任何光環生效，改為推進 2。' },
        ca_syncopation: { name: '切分音', text: '音符 ♪♩。推進 1。旋律依序推進 ♪ 與 ♩。' },
        ca_accelerando: { name: '漸快', text: '音符 ♩♪。推進 2。旋律依序推進 ♩ 與 ♪。若有任何光環生效，改為推進 3。' },
        ca_diminuendo: { name: '漸弱', text: '音符 𝅝♩。推進 2。旋律依序推進 𝅝 與 ♩。若「賦格與哀歌」生效中，改為推進 3。' },
        ca_grand_symphony: { name: '宏偉交響曲', text: '音符 ♪♩𝅝。推進 2。立即同時啟動維吉爾詠嘆調、但丁號角與賦格與哀歌，持續 2 回合。' }
      }
    },
    quasar: {
      name: '類星體', element: '原初裂隙', grandmaster: '超維異常體',
      lore: '超維異常體。以焚毀雜訊污染對手牌庫，並發射劇烈輻射波束。',
      tricks: {
        q_rift_leak: { name: '裂隙滲漏', text: '推進 1。將 1 張隨機雜訊牌洗入對手牌庫（上限 5 張）。' },
        q_lost_signal: { name: '遺失訊號', text: '推進 1。在此戰線留下訊號標記（可疊加）。當對手抽到雜訊、熔渣或拖曳時觸發推進。' },
        q_equilibrium: { name: '均衡脈衝', text: '在此推進 2，並在兩側相鄰進行中戰線各推進 1。' },
        q_accretion_surge: { name: '吸積湧浪', text: '推進 2。在此戰線留下訊號標記（可疊加）。當對手抽到雜訊、熔渣或拖曳時觸發推進。' },
        q_synchrotron: { name: '同步輻射', text: '推進 2。將 1 張指定雜訊與 1 張指定輻射波洗入對手牌庫。' },
        q_blazar_core: { name: '耀變體核心', text: '在此推進 3，並在所有其他進行中戰線各推進 1。將 1 張指定雜訊與 1 張隨機輻射波洗入對手牌庫。' }
      }
    },
    dvalinn: {
      name: '德瓦林', element: '原野', grandmaster: '原野牡鹿',
      lore: '原野之巔首領。橫跨 7 條戰線以鏡像飛躍、鹿角標記與群鹿奔騰壓制全場。',
      tricks: {
        d_meadow_stride: { name: '原野大步', text: '在此推進 1，並在距離 2 格的戰線（左或右）推進 1。' },
        d_bough_graze: { name: '枝頭覓食', text: '推進 2。若玩家在此戰線沒有鎖定牌，改為推進 3。' },
        d_antler_shed: { name: '蛻角', text: '推進 2。在兩側相鄰戰線各留下 1 張幻滅蛻角（推進 0）。每當德瓦林奪下戰線時，所有蛻角推進其戰線 +1。' },
        d_stags_leap: { name: '牡鹿飛躍', text: '在此推進 2，接著鏡像至第 4 戰線的對稱戰線（1↔7、2↔6、3↔5）推進 2。' },
        d_herds_advance: { name: '鹿群進擊', text: '推進等同於德瓦林目前擁有至少 1 張鎖定牌的進行中戰線數量。' },
        d_four_stag_stampede: { name: '四鹿奔騰', text: '在此推進 2，所有其他進行中戰線各推進 1。若德瓦林已奪下至少 1 條戰線，改為在所有有德瓦林鎖定牌的戰線推進 2。' }
      }
    },
    nidhoggr: {
      name: '尼德霍格', element: '深海', grandmaster: '深海毒龍',
      lore: '深海之巔首領。封鎖你的行動戰線，並對你被封鎖的戰線施加殘酷打擊。',
      tricks: {
        nh_root_gnaw: { name: '啃蝕樹根', text: '推進 1。若玩家目前被封鎖於此戰線外，改為推進 2。' },
        nh_riptide: { name: '離岸流', text: '在此推進 1，並在玩家目前被封鎖的進行中戰線推進 1。' },
        nh_maelstrom: { name: '大漩渦', text: '推進 2。同時使玩家下回合也被封鎖於此戰線之外。' },
        nh_venomous_wake: { name: '劇毒尾流', text: '推進 2。被動：鎖定於此時，尼德霍格回合開始時若玩家上回合未在此出牌，推進 1。' },
        nh_abyssal_fang: { name: '深淵毒牙', text: '推進 2。若玩家目前被封鎖於此戰線外，改為推進 3。' },
        nh_nastrond_deluge: { name: '死岸洪流', text: '在此推進 2，在玩家被封鎖的戰線推進 2，並使玩家下回合也無法在此戰線出牌。' }
      }
    },
    ratatoskr: {
      name: '拉塔托斯克', element: '森林', grandmaster: '森林信使',
      lore: '森林之巔首領。壓縮手牌上限、攪亂棄牌堆，並以橡果連環爆發進攻。',
      tricks: {
        rt_hollow_harvest: { name: '樹洞豐收', text: '推進 1。若玩家棄牌堆張數多於拉塔托斯克，改為推進 2。' },
        rt_bough_runner: { name: '枝間疾奔', text: '推進 1。拉塔托斯克抽 1 張牌並棄掉推進最低的牌。' },
        rt_thorn_pilfer: { name: '荊棘竊取', text: '推進 2。迫使玩家隨機棄 1 張手牌；若該牌為秘術或橡果，改為推進 3。' },
        rt_root_cache: { name: '樹根藏糧', text: '推進 2，雙方焚毀堆每有 1 張橡果額外 +1 推進。' },
        rt_spiteful_tongue: { name: '惡毒流言', text: '推進 2。被動：鎖定於此時，每當玩家在任何戰線打出橡果，此戰線推進 +2。' },
        rt_bough_of_discord: { name: '紛爭之枝', text: '在此推進 3。拉塔托斯克棄掉所有剩餘手牌，每棄 1 張對隨機進行中戰線 +1 推進。' }
      }
    },
    vedrfolnir: {
      name: '維德佛爾尼爾', element: '天穹', grandmaster: '天穹神鷹',
      lore: '天穹之巔首領。加速清場、掠奪羽毛，在 ±8 格的寬闊天際俯衝猛擊。',
      tricks: {
        vf_updraft: { name: '上升氣流', text: '推進 1。在此戰線計為 2 張清場權重。' },
        vf_gale_pluck: { name: '疾風掠羽', text: '推進 1。若玩家持有羽毛，維德佛爾尼爾偷取 1 根羽毛。' },
        vf_talon_sweep: { name: '利爪橫掃', text: '推進 2。若維德佛爾尼爾在此戰線有 3 張以上鎖定牌（含此牌），立即清場並獲得羽毛。' },
        vf_raptors_dive: { name: '猛禽俯衝', text: '推進 3。若維德佛爾尼爾為此牌花費至少 1 根羽毛，額外推進 +1 格。' },
        vf_aeries_vigil: { name: '鷹巢守望', text: '推進 2，維德佛爾尼爾目前每持有 1 根羽毛額外 +1 推進（不消耗）。' },
        vf_tempest_summit: { name: '巔峰風暴', text: '在此推進 2。維德佛爾尼爾獲得 1 根羽毛，隨後消耗所有羽毛，每消耗 1 根令所有進行中戰線 +1 推進。' }
      }
    },
    celestial: {
      name: '天界主宰', element: '太陽系', grandmaster: '至高星系',
      lore: '最終頂點。在靜滯囚牢中埋設倒數晶塔，若不以清場破壞便會焚毀鎖定牌，並隨對手焚毀堆急劇強化。',
      tricks: {
        cel_heliopause_pylon: { name: '日球層頂晶塔', text: '推進 2。在此戰線設置晶塔（4）（每線限 1 座）。倒數歸 0 時：推進 2 並焚毀對手此處 1 張隨機鎖定牌。' },
        cel_cinder_orbit: { name: '餘燼軌道', text: '推進 1，對手焚毀堆每有 1 張牌額外 +1 推進（最多 +4）。' },
        cel_gravity_well: { name: '重力井', text: '推進 2。將對手此戰線 1 張隨機鎖定牌彈回棄牌堆。若此處有你的晶塔，倒數 -1。' },
        cel_kuiper_monolith: { name: '古柏帶巨石', text: '推進 2。在此戰線設置晶塔（3）。若此處已有你的晶塔，改為立即引爆（推進 3 + 焚毀 1）。' },
        cel_coronal_mass: { name: '日冕物質拋射', text: '推進 2，你每控制 1 座晶塔 +1 推進，且對手焚毀堆每 2 張牌 +1 推進。' },
        cel_grand_conjunction: { name: '大合天象', text: '推進 3。在最多 2 條無晶塔的進行中戰線設置晶塔（4），並立即讓所有既有晶塔倒數 -1（歸 0 者立即引爆）。' }
      }
    }
  };

  const ZH_ARENAS = {
    grand_courtyard: { name: '星象大庭院', desc: '經典 5 戰線門檻錦標賽。每條戰線需達到 ±6 即可攻破聖域。' },
    the_fields: { name: '原野（德瓦林）', desc: '7 條戰線、±5 奪取，先奪 4 條者勝。第 4 戰線為中央戰線。' },
    the_seas: { name: '深海（尼德霍格）', desc: '5 條戰線、±6 奪取。雙方皆不可連續兩回合在同一個戰線出牌。' },
    the_forests: { name: '森林（拉塔托斯克）', desc: '5 條戰線、±6 奪取。手牌上限 -1，且雙方牌庫各洗入 3 張焚毀橡果牌。' },
    the_skies: { name: '天穹（維德佛爾尼爾）', desc: '5 條戰線、±8 奪取。清場戰線會獲得持久羽毛（花費可 +1 推進）。' },
    prison_of_static: { name: '靜滯囚牢', desc: '5 條漸變戰線：±5 • ±6 • ±7 • ±6 • ±5。以清場破壞倒數晶塔以奪取碎裂核心！' }
  };

  const ZH_FAMILIARS = {
    polaris: {
      name: '北極星 — 北極', shortName: '北極星',
      cards: {
        f_circumpolar_climb: { name: '拱極攀升', text: '推進 1。每次打出此牌永久獲得 +1 推進（上限 5）。清場與重抽後保留。' },
        f_sidereal_weight: { name: '恆星引力', text: '推進 X，X 為你棄牌堆張數的一半（無條件捨去，上限 5）。' }
      }
    },
    regulus: {
      name: '軒轅十四 — 獅心', shortName: '軒轅十四',
      cards: {
        f_heliacal_rising: { name: '偕日升', text: '若此牌是此戰線打出的第一張牌（雙方皆無鎖定牌），改為推進 3；否則推進 1。' },
        f_ecliptic_crown: { name: '黃道之冠', text: '推進 X，X 為你已奪下的戰線數 + 1。' }
      }
    },
    antares: {
      name: '心宿二 — 熒惑之敵', shortName: '心宿二',
      cards: {
        f_apsidal_pincer: { name: '拱點夾擊', text: '在此戰線拉回 1（朝我方聖域 1 格），並在左右相鄰進行中戰線各推進 1。' },
        f_blight_of_ares: { name: '戰神之蝕', text: '推進 0。毒害此戰線 1 張對手鎖定牌（-2 推進，最低 0）。清場後仍持續直到重新施放。' }
      }
    },
    aldebaran: {
      name: '畢宿五 — 追隨者', shortName: '畢宿五',
      cards: {
        f_hyades_charge: { name: '畢宿衝鋒', text: '在此戰線推進 4，然後在你選擇的另一條進行中戰線拉回 1。' },
        f_taurid_slam: { name: '金牛猛撞', text: '推進 2。若對手在此戰線至少有 1 張鎖定牌，改為推進 4 並讓對手棄掉此處 1 張牌。' }
      }
    },
    altair: {
      name: '河鼓二 — 飛鷹', shortName: '河鼓二',
      cards: {
        f_pythagorean_theorem: { name: '畢氏躍遷', text: '推進 1。每逢你回合開始時，跳過已奪取戰線躍遷至右側下一個進行中戰線，每次躍遷額外 +1 推進（清場重置）。' },
        f_summer_triangle: { name: '夏季大三角', text: '推進 0。抽 3 張牌，立即打出其中 1 張，並棄掉其餘 2 張。' }
      }
    },
    fomalhaut: {
      name: '北落師門 — 南魚之口', shortName: '北落師門',
      cards: {
        f_solstice_lagan: { name: '至點沉貨', text: '推進 1，並將你在此戰線中 1 張其他鎖定牌收回手牌。' },
        f_debris_disk: { name: '碎屑盤', text: '推進 1，並從你的棄牌堆取回 1 張牌至手牌。' }
      }
    },
    sirius: {
      name: '天狼星 — 狼星', shortName: '天狼星',
      cards: {
        f_sirian_echo: { name: '天狼回聲', text: '推進 1，並在此戰線與相鄰進行中戰線各加入 1 張幻滅牌（推進 0）以加速清場。' },
        f_sothic_cycle: { name: '天狼週期', text: '推進 X，X 為你本場對決已完成清場的總次數（上限 5）。' }
      }
    }
  };

  const ZH_COMET_RELICS = {
    halley: { name: '哈雷彗星', tag: '週期 +1', text: '每逢你的回合開始時，手牌中隨機 1 張牌獲得「週期（+1 推進）」。下回合若未使用會轉移至他牌。' },
    hyakutake: { name: '百武彗星', tag: '炫光標記', text: '每 5 個你的回合，在隨機進行中戰線紀元石前方放置炫光標記（經過時 +1 推進）。' },
    neowise: { name: '尼歐懷茲彗星', tag: '-5 屏障', text: '每場對決一次：在 -5（對手為 +5）設置屏障。紀元石首次觸及 -5 時將直接彈回 0。' },
    churyumov: { name: '丘留莫夫彗星', tag: '清場增幅', text: '被動：每當你清場一條戰線，你下次在任意處打出的牌獲得 +1 推進。' },
    biela: { name: '比拉彗星', tag: '碎屑干擾', text: '被動：每 5 個你的回合，將一張無效的「𒊶」碎屑牌洗入對手牌庫。' }
  };

  const ZH_YGG_ITEMS = {
    norns_tears: { name: '諾倫之淚', tag: '命運之絲', text: '命運之絲（被動）：每場對決一次，當你即將失去一條戰線時，將該紀元石倒轉回 0。' },
    shiny_gleipnir: { name: '閃耀格萊普尼爾', tag: '絲網束縛', text: '絲網束縛（被動）：對手每打出第 5 張秘術便會遭到纏繞（留在場上且清場權重為 0）。' },
    freyrs_gamble: { name: '弗雷之賭', tag: '智慧之劍', text: '將「智慧之劍」加入起手（6 張）。打出智慧之劍為免費行動：推進 1 且永不清場，每回合開始隨機跳線推進 1。' },
    gjallarhorn: { name: '加拉爾號角', tag: '海姆達爾之喚', text: '海姆達爾之喚（被動）：每 3 個你的回合，將你 1 張鎖定的非被動牌彈回手牌。' },
    bifrost_prism: { name: '彩虹橋稜鏡', tag: '彩虹之橋', text: '彩虹之橋（被動）：每當你清場一條戰線，可將其中 1 張被清場的牌直接移回手牌。' },
    huginns_talons: { name: '胡金之爪', tag: '渡鴉視界', text: '渡鴉視界（被動）：每 3 個你的回合，立即在你目前落後最深的進行中戰線推進 +1。' }
  };

  const ZH_YGG_SECRETS = {
    ys_p_supernova: { name: '超新星', text: '推進 1。接著在你鎖定牌張數多於對手的每條戰線推進 2（包含若本次推進讓你領先的此戰線）。' },
    ys_p_sun_dog: { name: '幻日', text: '對手接下來的 2 回合內無法將此戰線紀元石推向你。這 2 回合內你在此的推進 +1。' },
    ys_c_rising_tides: { name: '漲潮湧動', text: '推進 1。下回合若對手未在此戰線出牌，所有其他進行中戰線各推進 1。' },
    ys_c_sea_tranquility: { name: '寧靜海', text: '推進 2。在此戰線與兩側相鄰戰線施加「殘月相位」。' },
    ys_l_trinary_star: { name: '三星連珠', text: '在此戰線與兩側可用的相鄰戰線各放置 1 張三星（每顆推進 2）。' },
    ys_l_guiding_star: { name: '北極引星', text: '推進 1。重新觸發與此牌同列的所有符合資格的基礎與弱階牌。' },
    ys_b_cataclysm: { name: '大災變', text: '燒蝕 3。獲得 5 點熱能。若結算後你手牌為 1 張以下，推進 2。' },
    ys_b_leonid_storm: { name: '獅子座流星雨', text: '消耗所有熱能強化手牌中 2 張牌（自行分配熱能），接著將兩張牌打出至 2 條隨機戰線。' },
    ys_n_thunderhead: { name: '雷雨雲砧', text: '推進 1。在此增加 5 點風暴。你在此的清場門檻 +2 直到清場。' },
    ys_n_tempest: { name: '狂風驟雨', text: '在所有進行中戰線各加 1 點風暴，接著每條戰線推進等同於其風暴值（不消耗風暴）。' },
    ys_e_gravitational_prison: { name: '重力牢籠', text: '推進 2。鎖定於此時對手清場門檻 +2。任一方回合開始時，若對手在此有 3 張以上鎖定牌，推進 1。' },
    ys_e_heat_death: { name: '熱寂', text: '立即在所有進行中戰線觸發清場。每條清場 3 張以上的戰線，其紀元石向對手推進 1。' },
    ys_u_tar_sands: { name: '焦油流沙', text: '在此戰線與兩側相鄰戰線的同一列各埋下可見地雷。' },
    ys_u_nightfall: { name: '夜幕降臨', text: '拉回 1。若此舉觸發地雷，該地雷額外 +2 推進，並同時觸發相鄰地雷。' },
    ys_h_time_compression: { name: '時間壓縮', text: '推進 1。抽 2 張牌，接著將手牌中所有蓄力牌（含剛抽到的）直接充滿至上限。' },
    ys_h_theory_relativity: { name: '相對論', text: '清場時，逆轉對手在此戰線最後 3 張牌造成的紀元石移動（不撤銷其他效果）。' },
    ys_a_parabolic_orbit: { name: '拋物線軌道', text: '在此打出 1 張幻滅近拱點，接著讓所有軌道牌前進 2 條戰線。' },
    ys_a_three_body: { name: '三體問題', text: '此戰線推進等同於兩側相鄰戰線對手鎖定牌總數。' },
    ys_pr_vile_martyrdom: { name: '卑劣殉道', text: '在此打出 1 個狂亂圖騰（全場限 1）。若對手奪下此戰線，獲得 8 點瘋狂。' },
    ys_pr_most_merciful: { name: '最仁慈之物', text: '摧毀此處 1 個瘋狂圖騰（若有），接著推進等同於你目前躁動值。' },
    ys_in_shebople: { name: '謝波普', text: '在每條進行中戰線放下骨頭（⊶）。若該戰線已有骨頭，改為推進 2。' },
    ys_in_wobby_bobble: { name: '搖擺奔騰', text: '立即連續觸發 2 次比布衝刺。比布在經過的每條戰線留下尿記（⊛）；若原本已有尿記，額外推進 2。' },
    ys_ca_opus_arcanum: { name: '秘儀樂章', text: '任選一首旋律並立即啟動其對應光環，持續 3 回合（無視目前音符）。' },
    ys_ca_opus_solum: { name: '獨奏樂章', text: '將目前生效的旋律延長 5 回合，然後再從手牌打出 1 張牌。' }
  };

  const ZH_FORGE_RUNES = {
    push: { name: '推進符文', short: '+1 基礎推進', desc: '此牌獲得 +1 基礎推進。' },
    start: { name: '啟始符文', short: '起手必抽', desc: '此牌必定最先抽入你的起手手牌。' },
    free: { name: '自由符文', short: '免費基礎牌', desc: '此基礎牌打出時不消耗你的回合行動。' },
    speed: { name: '迅捷符文', short: '清場回牌庫', desc: '清場時，此牌回到牌庫而非棄牌堆。' },
    ephemeral: { name: '幻滅符文', short: '生成複製品', desc: '打出時在手牌生成 1 張臨時複製品（本回合手牌上限 +1），繼承其他符文並於清場時消散。' }
  };

  const ZH_TREE_CARDS = {
    ygg_well_bough_surge: { name: '巨枝湧動', text: 'ᛉ 推進 2（若相鄰戰線已被奪取，改為 +1 推進）。計為 2 張清場權重。' },
    ygg_well_deep_sap: { name: '深層樹液', text: 'ᛉ 推進 1 並抽 1 張牌。' },
    ygg_well_root_anchor: { name: '樹根錨定', text: 'ᛉ 在此推進 2，並在相鄰進行中戰線拉回 1。' },
    ygg_well_canopy_gust: { name: '樹冠疾風', text: 'ᛉ 在場上每條進行中戰線推進 1。' }
  };

  const ZH_QUASAR_INJECTED = {
    q_hiss: { name: '雜訊', text: '推進 0。打出 1 張雜訊會同時焚毀手中所有雜訊。握在手中時，你所有其他牌 -1 推進。' },
    q_drag: { name: '拖曳', text: '拉回 1（紀元石朝我方移動 1 格）。打出後立即焚毀。' },
    q_slag: { name: '熔渣', text: '推進 0。回合結束若仍在手牌會自動衰變焚毀。打出後立即焚毀。' },
    q_beta_wave: { name: 'β 射線波', text: '推進 1，並從手牌焚毀 1 張雜訊、熔渣或拖曳（不觸發拖曳拉回）。清場後循環。' },
    q_gamma_wave: { name: 'γ 射線波', text: '推進 1，並摧毀此戰線所有訊號標記。清場後循環。' },
    q_delta_wave: { name: 'δ 射線波', text: '推進 1。抽 2 張牌，選擇保留 1 張並棄掉另一張（不觸發訊號標記）。' }
  };

  const ZH_KEYWORDS = {
    unstoppable: { label: '勢不可擋', desc: '無法被對手的秘術減少、取消或轉移。' },
    ephemeral:   { label: '幻滅', desc: '清場時永久消散，不會進入棄牌堆。' },
    ablate:      { label: '燒蝕 N', desc: '獲得 +N 熱能、棄 N 張牌並獲得 +N 過熱（降低下回合抽牌上限，每回合冷卻 1）。' },
    storm:       { label: '☁ 風暴', desc: '雷雲學派在戰線中積蓄的氣壓充能（基礎牌 +1☁；使魔牌 +0）。' },
    mine:        { label: '地雷', desc: '軌道上的可見陷阱；對手經過時觸發 ▲2。' },
    mirage:      { label: '蜃景', desc: '戰線中的隱藏陷阱；對手下次在此打出的牌 −2 推進。' },
    charging:    { label: '蓄力 (4)', desc: '留在手牌中每回合結束 +1 推進（上限 4）。打出、棄牌或清場時重置。' },
    mute:        { label: '靜音', desc: '沉默戰線被動、地雷、蜃景、風暴權重、同列判定與清場門檻變化（日蝕除外），直到任一方清場。' },
    orbital:     { label: '軌道', desc: '回合開始時向右繞行 1 條進行中戰線（邊緣會繞回）並推進 1。' },
    totem:       { label: '圖騰', desc: '此戰線紀元石每朝你移動 1 格便獲得 +1 瘋狂（可疊加）。' },
    agitation:   { label: '躁動', desc: '由瘋狂轉化的永久額外推進（2 瘋狂 +1、5 瘋狂 +2、9 瘋狂 +3、14 瘋狂 +4）。' },
    bone:        { label: '⊶ 骨頭', desc: '回合開始時將比布引誘至此戰線（吃掉骨頭並擲出 −1 到 +3）。' },
    piddle:      { label: '⊛ 尿記', desc: '標記戰線直到清場：對手在此打出的牌 −1 推進。' },
    straddle:    { label: '橫跨', desc: '同時鎖定於 2 條相鄰進行中戰線；兩半各自獨立計算清場。' },
    lock:        { label: '鎖定', desc: '凍結紀元石位置，直到日蝕擁有者清場此戰線。' },
    poison:      { label: '劇毒', desc: '目標牌永久承受 −2 推進（最低 0），清場重抽後仍持續直到重新施放。' }
  };

  const ZH_CONCISE = {
    bm_push1: { short: '將紀元石推進 <b>▲1</b>。' },
    bm_push2: { short: '將紀元石推進 <b>▲2</b>。' },
    bm_push3: { short: '將紀元石推進 <b>▲3</b>。' },
    p_dawn_hold: { short: '對手下回合無法推進此戰線。' },
    p_high_noon: { short: '計為 2 張清場權重。' },
    p_rising_sun: { short: '若此戰線落後，改為 <b>▲3</b>。' },
    p_core_eruption: { traits: ['勢不可擋'], short: '無法被減少、取消或轉移。' },
    p_prominence: { short: '<b>鎖定 • 回合開始：</b>此處 <b>▲1</b>。' },
    p_eclipse: { traits: ['鎖定'], short: '<b>鎖定：</b>你清場此處前，紀元石無法移動。' },
    c_ebb_flow: { short: '若對手下回合推進此處，<b>回合開始：</b>另一戰線 <b>▲X</b><i>（X＝對手推進，上限 3）</i>。' },
    c_waning_phase: { short: '對手下張於此打出的 <b>▲3+</b> ⧉ <b>−2 推進</b>。' },
    c_spring_tide: { short: '相鄰戰線：<b>▲3</b><i>（對手剛於此出牌則 <b>▲4</b>）</i>。' },
    c_waxing_strike: { short: '<b>▲X</b>＝對手上次於此移動格數<i>（2–5）</i>。' },
    c_tidal_undertow: { short: '若此處落後，每落後 2 格 <b>+▲1</b>。' },
    c_blood_moon: { traits: ['鏡像'], short: '以 0 為軸鏡像反轉此石<i>（若 ≥0 改為 <b>▲2</b>）</i>。' },
    l_binary_star: { traits: ['橫跨'], short: '橫跨相鄰戰線（各 <b>▲1</b>；可單打）。各自清場。' },
    l_parallax: { short: '<b>+▲</b> 等同相鄰同列最強 ⧉<i>（上限 +2）</i>。' },
    l_astral_resonance: { short: '有同列我方 ⧉ 的相鄰戰線：<b>▲1</b>。' },
    l_galactic_equator: { short: '同列每張其他我方 ⧉ <b>+▲1</b>。' },
    l_asterism: { short: '於相鄰戰線放置 <b>幻滅</b>星辰（<b>▲1</b>）。' },
    l_syzygy: { short: '所有其他戰線放置<b>幻滅</b>星辰（<b>▲1</b>）；每顆相鄰星辰令此處 <b>▲2</b>。' },
    b_ablative_surge: { traits: ['燒蝕 1'], short: '+1 熱能 • 棄 1 ⧉ • +1 過熱。' },
    b_friction_flare: { short: '若手牌 ≤3 ⧉，改為 <b>▲2</b>。' },
    b_impact_crater: { traits: ['↺×2'], short: '<b>鎖定：</b>於此打出的<b>燒蝕</b> ⧉ 獲得 <b>2× 熱能</b>。' },
    b_terminal_velocity: { short: '若手牌 ≤3 ⧉，改為 <b>▲4</b>。' },
    b_kinetic_energy: { traits: ['燒蝕 2'], short: '+2 熱能 • 棄 2 ⧉ • +2 過熱。' },
    b_extinction_event: { traits: ['≥3 熱能'], short: '耗盡熱能：每點 <b>▲2</b>。若奪線，於相鄰戰線留下<b>隕石坑</b>。' },
    n_cumulus_swell: { short: '此處增加 3☁。' },
    n_static_discharge: { short: '增加 2☁。不計入清場權重。' },
    n_high_pressure_zone: { short: '<b>鎖定：</b>我方此處清場門檻 <b>+3</b>。' },
    n_fulmination: { short: '<b>▲X</b>＝我方此處 ☁<i>（含此牌）</i>。' },
    n_wind_shear: { short: '此處每張對手鎖定 ⧉ <b>+▲1</b>。' },
    n_supercell: { short: '<b>▲X</b>＝我方 ☁ ＋對手此處鎖定 ⧉。' },
    e_time_dilation: { short: '對手於此有 3+ ⧉ 則 <b>▲2</b>。<b>鎖定：</b>對手清場 <b>+1</b>。' },
    e_singularity: { short: '<b>鎖定：</b>我方清場 <b>−1</b>。<b>清場時：</b>此處 <b>▲1</b>。' },
    e_quantum_tunnel: { short: '可立即自我清場此處。若清場 3+ ⧉，<b>+▲1</b>。' },
    e_event_horizon: { short: '<b>鎖定：</b>對手清場變為 <b>7</b>。<b>回合開始：</b>對手有 5+ ⧉ 則 <b>▲1</b>。' },
    e_false_vacuum: { short: '<b>鎖定 • 任一方清場：</b>此處 <b>▲2</b><i>（含自身被清）</i>。' },
    e_the_void: { short: '<b>鎖定：</b>對手無法清場。<b>清場時：</b>對手每張 ⧉ <b>▲1</b><i>（上限 4）</i>，再清對手。' },
    u_canyon_mine: { traits: ['地雷'], short: '於紀元石起點埋下<b>地雷</b>。' },
    u_desert_mirage: { traits: ['蜃景'], short: '於任意進行中戰線隱藏<b>蜃景</b>。' },
    u_shifting_sands: { traits: ['互換'], short: '可將此石與相鄰戰線之石互換。' },
    u_veiled_ambush: { traits: ['地雷', '蜃景'], short: '於此埋下<b>地雷</b>；於他線隱藏<b>蜃景</b>。' },
    u_caravan_diversion: { traits: ['互換'], short: '可與任一設有我方<b>地雷</b>或<b>蜃景</b>之戰線換石。' },
    u_umbral_collapse: { short: '揭露所有<b>蜃景</b>為<b>地雷</b>，並引爆全部<b>地雷</b>（各 <b>▲2</b>）。' },
    h_pendulum_tick: { traits: ['在手牌'], short: '我方基礎 <b>▲1</b> ⧉ 獲得 <b>+▲1</b><i>（可疊加）</i>。' },
    h_clepsydra_drip: { traits: ['蓄力 (4)'], short: '留於手牌每回合結束 <b>+▲1</b><i>（上限 4）</i>。' },
    h_escapement_mute: { traits: ['靜音'], short: '沉默此線所有被動<i>（日蝕除外）</i>直到清場。' },
    h_chronometer_coil: { traits: ['蓄力 (4)'], short: '若以 <b>▲3+</b> 打出，<b>抽 2 ⧉</b><i>（上限可達 6）</i>。' },
    h_isochronous_surge: { short: '手牌中所有<b>蓄力</b> ⧉ <b>+1 層</b><i>（上限 4）</i>。' },
    h_temporal_rewind: { traits: ['倒轉'], short: '撤銷對手上次於此移動，再 <b>▲1</b>。' },
    a_periapsis: { traits: ['軌道'], short: '<b>回合開始：</b>向右繞行 1 線<i>（可繞回）</i>並 <b>▲1</b>。' },
    a_lagrange_point: { short: '<b>鎖定：</b>每當我方<b>軌道</b>進入此線，<b>▲1</b>。' },
    a_roche_limit: { short: '將此處 1 張對手 ⧉ 移至相鄰戰線<i>（檢查清場）</i>。' },
    a_elliptical_slingshot: { short: '相鄰戰線：<b>▲1</b>，該處每張對手 ⧉ <b>+▲1</b>。' },
    a_orbital_accelerator: { short: '所有我方<b>軌道</b>前進 <b>+1 線</b><i>（觸發繞行與拉格朗日）</i>。' },
    a_grand_orrery: { short: '若場上無<b>軌道</b>則先生成 1 張<b>幻滅</b>近拱點；所有<b>軌道</b>前進 <b>+3 線</b>。' },
    pr_totem_of_madness: { traits: ['圖騰'], short: '鎖定為<b>圖騰</b><i>（自身 <b>▼1</b> 亦觸發）</i>。' },
    pr_sunken_whisper: { traits: ['+躁動'], short: '<b>▲1 + 躁動</b>。若此處有<b>圖騰</b>，先 <b>▼1</b>。' },
    pr_odd_delusion: { traits: ['+躁動'], short: '相鄰戰線：<b>▲2 + 躁動</b>。' },
    pr_abyssal_idol: { traits: ['圖騰', '+躁動'], short: '<b>▲1 + 躁動</b>。同時鎖定為<b>圖騰</b>。' },
    pr_hasturs_gift: { traits: ['+躁動'], short: '<b>▲2 + 躁動</b>。若此處落後，每個<b>圖騰</b> <b>+▲1</b><i>（上限 +3）</i>。' },
    pr_deitys_plaything: { traits: ['+2×躁動'], short: '每個<b>圖騰</b>戰線 <b>▼1</b>，再於此 <b>▲3 + (2×躁動)</b>。' },
    ca_grace_note: { short: '若有光環生效，延長 <b>+1 回合</b>。' },
    ca_fermata: { short: '若無光環生效，改為 <b>▲2</b>。' },
    ca_syncopation: { short: '依序奏出 <b>♪</b> 與 <b>♩</b>。' },
    ca_accelerando: { short: '若有光環生效，改為 <b>▲3</b>。' },
    ca_diminuendo: { short: '若<b>賦格與哀歌</b>生效中，改為 <b>▲3</b>。' },
    ca_grand_symphony: { short: '啟動全部 3 種光環 <b>2 回合</b><i>（手牌立即補至 +2）</i>。' },
    in_like_manna: { traits: ['⊶ 骨頭'], short: '於此放下<b>骨頭（⊶）</b>，下回合引誘比布。' },
    in_mini_gog: { traits: ['⊛ 尿記'], short: '若在比布戰線，<b>+▲1</b> 並標記<b>尿記（⊛）</b>。' },
    in_yaki_yadidas: { traits: ['比布衝刺'], short: '派比布衝向他線<i>（優先 <b>⊶</b>）</i>並立刻擲骰<i>（−1 至 +3）</i>。' },
    in_mimugator: { traits: ['⊛ 尿記'], short: '若在比布或 <b>⊛</b> 戰線，改為 <b>▲4</b> 並標記 <b>⊛</b>。' },
    in_protective_pillow: { traits: ['⊶ 骨頭'], short: '放下<b>骨頭（⊶）</b>。若比布已在此，立刻擲骰。' },
    in_mega_mikmik: { traits: ['3× 衝刺'], short: '比布連衝 <b>3 線</b><i>（吃 <b>⊶</b>、各擲 −1 至 +3）</i>，終點留下 <b>⊛</b>。' },
    f_circumpolar_climb: { traits: ['永久成長'], short: '每次打出永久 <b>+▲1</b><i>（上限 5）</i>。' },
    f_sidereal_weight: { short: '<b>▲X</b>＝棄牌堆 ⧉ 張數的一半<i>（捨去，上限 5）</i>。' },
    f_heliacal_rising: { short: '若此線雙方皆無鎖定 ⧉，改為 <b>▲3</b>。' },
    f_ecliptic_crown: { short: '<b>▲X</b>＝已奪取戰線數 <b>+ 1</b>。' },
    f_apsidal_pincer: { short: '兩側相鄰戰線：<b>▲1</b>。' },
    f_blight_of_ares: { traits: ['劇毒'], short: '毒害此處 1 張對手 ⧉（<b>−2 推進</b>）。<i>持續至重施。</i>' },
    f_hyades_charge: { short: '自選另一進行中戰線 <b>▼1</b>。' },
    f_taurid_slam: { short: '若對手此處有 1+ ⧉，改為 <b>▲4</b> 並棄掉對手此處 1 ⧉。' },
    f_pythagorean_theorem: { traits: ['躍遷'], short: '<b>回合開始：</b>向右躍遷至下條進行中戰線，每次 <b>+▲1</b><i>（清場重置）</i>。' },
    f_summer_triangle: { short: '<b>抽 3 ⧉</b>，立即打 1 張，棄掉其餘 2 張。' },
    f_solstice_lagan: { short: '將此處 1 張其他我方鎖定 ⧉ 收回手牌。' },
    f_debris_disk: { short: '從棄牌堆取回 1 ⧉ 至手牌。' },
    f_sirian_echo: { short: '於此線與相鄰戰線加入<b>幻滅</b> ⧉（<b>▲0</b>）。' },
    f_sothic_cycle: { short: '<b>▲X</b>＝本場累計清場次數<i>（上限 5）</i>。' },
    ys_p_supernova: { short: '接著在我方鎖定 ⧉ 較多的每條戰線 <b>▲2</b>。' },
    ys_p_sun_dog: { traits: ['2 回合'], short: '對手無法推進此處；我方於此推進 <b>+▲1</b>。' },
    ys_c_rising_tides: { short: '下回合若對手跳過此線，其他進行中戰線各 <b>▲1</b>。' },
    ys_c_sea_tranquility: { short: '於此線與相鄰兩線施加<b>殘月相位</b>。' },
    ys_l_trinary_star: { short: '此處 <b>▲2</b>，並於可用相鄰戰線放置幻滅三星（<b>▲2</b>）。' },
    ys_l_guiding_star: { short: '重新觸發同列所有符合資格的基礎與弱階 ⧉。' },
    ys_b_cataclysm: { traits: ['燒蝕 3'], short: '獲得 <b>5 熱能</b>。若剩餘手牌 ≤1 ⧉，<b>▲2</b>。' },
    ys_b_leonid_storm: { short: '耗盡熱能強化手中 2 ⧉，並隨機打出至 2 條戰線。' },
    ys_n_thunderhead: { short: '<b>鎖定：</b>我方此處清場門檻 <b>+2</b>。' },
    ys_n_tempest: { traits: ['全線 +1☁'], short: '所有進行中戰線 <b>+1☁</b>，再依各自 <b>☁</b> 推進。' },
    ys_e_gravitational_prison: { short: '<b>鎖定：</b>對手清場 <b>+2</b>。<b>任方回合開始：</b>對手有 3+ ⧉ 則 <b>▲1</b>。' },
    ys_e_heat_death: { short: '所有進行中戰線立即清場；清場 3+ ⧉ 之線 <b>▲1</b>。' },
    ys_u_tar_sands: { traits: ['地雷'], short: '於此線與相鄰兩線<i>（同列）</i>各埋下<b>地雷</b>。' },
    ys_u_nightfall: { short: '若觸發<b>地雷</b>，該地雷 <b>+▲2</b> 並連鎖相鄰<b>地雷</b>。' },
    ys_h_time_compression: { short: '<b>抽 2 ⧉</b>，將手中所有<b>蓄力</b> ⧉ 直接充滿。' },
    ys_h_theory_relativity: { traits: ['清場時'], short: '逆轉對手此線最後 3 次紀元石移動<i>（僅移動）</i>。' },
    ys_a_parabolic_orbit: { short: '於此生成<b>幻滅</b>近拱點，再令所有<b>軌道</b>前進 <b>+2 線</b>。' },
    ys_a_three_body: { short: '<b>▲X</b>＝兩側相鄰戰線對手 ⧉ 總數。' },
    ys_pr_vile_martyrdom: { traits: ['圖騰'], short: '打出狂亂圖騰<i>（上限 1）</i>。若對手奪線，獲得 <b>8 瘋狂</b>。' },
    ys_pr_most_merciful: { traits: ['+躁動'], short: '摧毀此處<b>圖騰</b><i>（若有）</i>，再依<b>躁動</b>推進。' },
    ys_in_shebople: { traits: ['⊶ 骨頭'], short: '所有進行中戰線放下 <b>⊶</b><i>（已有 <b>⊶</b> 則 <b>▲2</b>）</i>。' },
    ys_in_wobby_bobble: { traits: ['2× 衝刺'], short: '觸發 2 次比布衝刺並留下 <b>⊛</b><i>（已有 <b>⊛</b> 則 <b>▲2</b>）</i>。' },
    ys_ca_opus_arcanum: { short: '任選旋律並啟動其光環 <b>3 回合</b>。' },
    ys_ca_opus_solum: { short: '延長目前旋律 <b>+5 回合</b>，再從手牌打出 1 ⧉。' },
    ygg_well_bough_surge: { traits: ['ᛉ 世界樹', '↺×2'], short: '若相鄰戰線已被奪取，改為 <b>▲3</b>。' },
    ygg_well_deep_sap: { traits: ['ᛉ 世界樹'], short: '<b>抽 1 ⧉</b>。' },
    ygg_well_root_anchor: { traits: ['ᛉ 世界樹'], short: '於相鄰進行中戰線 <b>▼1</b>。' },
    ygg_well_canopy_gust: { traits: ['ᛉ 世界樹'], short: '所有其他進行中戰線 <b>▲1</b>。' }
  };

  const ZH_TRIGRAMS = {
    qian: { name: '乾 — 天', short: '手牌上限 +1', detail: '對手手牌上限增加 1 張。' },
    dui:  { name: '兌 — 澤', short: '第 1 回合：+2 手牌', detail: '對手開局起手額外多 2 張牌。' },
    li:   { name: '離 — 火', short: '推進 3 → 推進 4', detail: '對手牌庫中 1 張推進 3 升級為推進 4。' },
    zhen: { name: '震 — 雷', short: '推進 1 免費 (1/回合)', detail: '對手每回合首張有效推進為 1 的牌為免費行動。' },
    xun:  { name: '巽 — 風', short: '清場門檻 −1', detail: '對手清場戰線所需權重減少 1。' },
    kan:  { name: '坎 — 水', short: '3× 推進 1 → 推進 2', detail: '對手牌庫中 3 張推進 1 升級為推進 2。' },
    gen:  { name: '艮 — 山', short: '弱階秘術起手必抽', detail: '對手學派的所有弱階秘術必定出現在起手手牌中。' },
    kun:  { name: '坤 — 地', short: '無視先手懲罰', detail: '對手第 1 回合先手時，無視中央戰線先手讓步。' }
  };

  const ZH_INSIGHTS = {
    qian: { name: '乾', desc: '手牌上限 +1。' },
    dui:  { name: '兌', desc: '起手手牌 +2 張。' },
    li:   { name: '離', desc: '將牌庫中 1 張推進 3 升級為推進 4。' },
    zhen: { name: '震', desc: '每回合打出的首張有效推進 1 的基礎牌為免費行動。' },
    xun:  { name: '巽', desc: '你的清場門檻減少 1。' },
    kan:  { name: '坎', desc: '將牌庫中 3 張推進 1 升級為推進 2。' },
    gen:  { name: '艮', desc: '指定 1 張弱階秘術必定在每場開局起手抽到。' },
    kun:  { name: '坤', desc: '每場戰鬥無視首次負面先手懲罰。' }
  };

  const ZH_MOHA = {
    moha_clinging:    { name: '執著', short: '0 清場，門檻 +1', desc: '此牌不提供清場權重；鎖定於戰線期間，該戰線清場門檻 +1。' },
    moha_distraction: { name: '散亂', short: '棄秘術，+1 抽牌', desc: '打出時若可能則棄 1 張秘術；下回合開始多抽 1 張（上限 6）。' },
    moha_greed:       { name: '貪婪', short: '-10𑨫 貨艙星光', desc: '每當打出此牌，失去 10 點未入庫星光（若有）。' },
    moha_sloth:       { name: '懈怠', short: '等待 1 回合', desc: '抽到的當回合無法打出，須留於手牌滿 1 回合。' },
    moha_doubt:       { name: '懷疑', short: '-1 基礎推進', desc: '永久降低此牌基礎推進 1 點（最低 0）。' }
  };

  const ZH_DUHKHAS = {
    d_right_view:          { group: '八正道', name: '正見', desc: '比對手更早奪下中央戰線（第 3 戰線）。' },
    d_right_intention:     { group: '八正道', name: '正思惟', desc: '以第 2 或第 4 戰線作為你奪下的第一條戰線。' },
    d_right_speech:        { group: '八正道', name: '正語', desc: '本場對決至少打出 6 張學派秘術。' },
    d_right_action:        { group: '八正道', name: '正業', desc: '在 20 回合以內贏得對決。' },
    d_right_livelihood:    { group: '八正道', name: '正命', desc: '本場對決觸發 2 次以上清場。' },
    d_right_effort:        { group: '八正道', name: '正精進', desc: '單回合內將單一紀元石推進 +6 格以上。' },
    d_right_mindfulness:   { group: '八正道', name: '正念', desc: '在對手奪取不超過 1 條戰線的情況下獲勝。' },
    d_right_concentration: { group: '八正道', name: '正定', desc: '連續 3 回合在同一條戰線出牌。' },
    d_mindfulness:         { group: '七覺支', name: '念覺支', desc: '在任何紀元石皆未曾落至 -5 的情況下獲勝。' },
    d_investigation:       { group: '七覺支', name: '擇法覺支', desc: '連續打出你 3 個輪抽學派的秘術各 1 張（中間不穿插基礎牌）。' },
    d_energy:              { group: '七覺支', name: '精進覺支', desc: '本場對決至少施放 2 次奧義秘術。' },
    d_joy:                 { group: '七覺支', name: '喜覺支', desc: '場上同時鎖定全部 3 張使魔牌。' },
    d_tranquility:         { group: '七覺支', name: '輕安覺支', desc: '以基礎移動牌完成至少 1 條戰線的致勝推進。' },
    d_concentration:       { group: '七覺支', name: '定覺支', desc: '在擁有 3 張以上鎖定牌的戰線奪下該戰線。' },
    d_equanimity:          { group: '七覺支', name: '捨覺支', desc: '在對決結束前奪下兩條最外側戰線（第 1 與第 5 戰線）。' }
  };

  const ZH_CADENCE_RECIPES = {
    echoes:  { name: '回聲之橋', desc: '1 回合：打出戰線 +1 推進' },
    rest:    { name: '休止尾聲', desc: '1 回合：打出戰線清場門檻 -1' },
    aria:    { name: '維吉爾詠嘆調', desc: '3 回合：手牌上限 +2（立即補抽）' },
    fanfare: { name: '但丁號角', desc: '3 回合：我方全場所有牌 +1 推進' },
    fugue:   { name: '賦格與哀歌', desc: '3 回合：對手全場所有牌 -1 推進' }
  };

  const ZH_YGG_BOSS = {
    dvalinn:    { name: '德瓦林', title: '原野牡鹿', arena: '原野（7 線，±5）' },
    nidhoggr:   { name: '尼德霍格', title: '深海毒龍', arena: '深海（不可連打同線）' },
    ratatoskr:  { name: '拉塔托斯克', title: '森林信使', arena: '森林（手牌 -1，3 橡果）' },
    vedrfolnir: { name: '維德佛爾尼爾', title: '天穹神鷹', arena: '天穹（±8，羽毛）' }
  };

  const ZH_AURORAL_FACTIONS = {
    college:    { name: '宇宙學院', creed: '秩序 • 精準 • 結構', stronghold: '學院尖塔' },
    wayfinders: { name: '尋路者', creed: '順流 • 引導 • 和諧', stronghold: '雲端觀象台' },
    yggdrasil:  { name: '世界樹枝境', creed: '野心 • 試煉 • 極限', stronghold: '懸空樹冠' }
  };

  const ZH_AURORAL_LANDMARKS = {
    library:      { name: '霜琉圖書館', bonus: '進攻戰勝時額外 +7 𐍐 源力。' },
    archive:      { name: '冰川檔案館', bonus: '防守戰勝時額外 +7 𐍐 源力。' },
    palace:       { name: '極光宮殿', bonus: '每次時鐘滴答所有陣營領地源力 +15%。' },
    observatory:  { name: '極北觀象台', bonus: '顯示敵方陣營在下次時鐘滴答的預估源力增幅。' },
    conservatory: { name: '風鈴音樂廳', bonus: '完封對手（對手 0 戰線）獲勝時額外 +9 𐍐 源力。' },
    citadel:      { name: '霜鐵堡壘', bonus: '所有己方領地防守源力 +25%。' }
  };

  // Static DOM ID -> Traditional Chinese innerHTML map (original English auto-cached on first apply)
  const DOM_ZH = {
    'turn-text': '等待召喚',
    'btn-new-duel': '&larr; 主選單',
    'btn-header-abandon-run': '放棄旅程',
    'btn-clear-log': '清除',
    'hand-prompt-text': '從手牌選擇一張牌，然後點擊發光的戰線。',
    'btn-exit-tutorial': '進入完整 5 戰線對決',
    'btn-showcase-return': '跳過 / 返回試煉階梯',
    'btn-start-story-chronicle': '✦ 劇情編年史',
    'btn-start-options': '⚙ 選項設定',
    'btn-intro-sandbox': '親自試玩（單線教學沙盒） &rarr;',
    'btn-intro-skip': '跳過並前往試煉階梯',
    'btn-assist-ov-showcase': '▶ 遊玩 3 戰線使魔示範戰 &rarr;',
    'btn-assist-ov-close': '返回試煉階梯',
    'btn-relics-ov-close': '了解了 — 裝備遺物 &rarr;',
    'btn-ladder-back-start': '&larr; 星圖',
    'btn-ladder-replay-intro': '重播教學',
    'btn-ladder-freeplay': '自由對戰',
    'btn-ladder-observatory': '𑩄 前往觀象台 ▶',
    'btn-ladder-act1-story': '✦ 第一幕劇情',
    'btn-setup-back-start': '&larr; 星圖',
    'btn-setup-dzongkha': '<span class="soyombo-glyph text-xs">𑨫</span><span>心靈宮殿</span>',
    'btn-start-game': '進入星象大競技場 ▶',
    'btn-restart-duel': '挑戰其他學派',
    'btn-replay-tutorial': '重玩單線教學',
    'btn-ygg-start-back': '&larr; 星圖',
    'btn-ygg-map-back': '&larr; 星圖',
    'btn-ygg-map-roots': 'ᛉ 樹根聖所',
    'btn-ygg-abandon': '放棄攀登',
    'btn-dzongkha-back': '&larr; 星圖',
    'btn-iris-draft-back': '&larr; 主選單',
    'btn-iris-map-back': '&larr; 主選單',
    'btn-iris-map-abandon': '放棄',
    'btn-auroral-map-back': '&larr; 星圖',
    'btn-auroral-pledge-back': '&larr; 星圖',
    'btn-celestial-back': '&larr; 主選單',
    'btn-opt-export': '⇪ 匯出並複製存檔碼',
    'btn-opt-import': '⇩ 匯入存檔碼',
    'btn-opt-reset-all': '重置所有進度',
    'btn-fet-dismiss': '了解了 — 不再顯示 &rarr;'
  };

  // Exact text node translations for static labels & common dynamic phrases
  const PHRASE_ZH = {
    'The Magick Duel • Celestial Planisphere': '星象魔法對決 • 天球星圖',
    'CHART YOUR COURSE': '規劃你的星途',
    'CELESTIAL PLANISPHERE': '天球星圖',
    'Celestial Map': '星象地圖',
    'Star Map': '星圖',
    'Hover over any constellation on the Star Map to illuminate its realm, then click to enter.': '將游標移至星圖上的任意星座以點亮其領域，點擊即可進入。',
    'SELECT A STAR →': '選擇星座 →',
    'GRANDMASTER TRIAL': '宗師試煉',
    'FREE-PLAY MODE': '自由對戰模式',
    'GAZE INTO THE IRIS': '凝視虹膜',
    'YGGDRASIL': '世界樹之境',
    'THE CELESTIAL': '天界主宰',
    'THE AURORAL CROWN': '極光之冠',
    'THRESHOLD TOURNAMENT': '門檻錦標賽',
    'Free-Play • Scales of Balance': '自由對戰 • 平衡天秤',
    'Act I • Apprentice Path': '第一幕 • 學徒之路',
    'Your School': '你的學派',
    'Rival School': '對手學派',
    'Familiar': '使魔',
    'Relic': '遺物',
    'Supreme': '至高',
    'Arena': '競技場',
    'First Turn': '先手設定',
    'Coin Toss (Handicap)': '擲幣決定（含先手平衡）',
    'You Go First (-1 Center)': '你先手（中線 -1）',
    'Rival Goes First (+1 Center)': '對手先手（中線 +1）',
    'Your Hand': '你的手牌',
    'Arcane Chronicle': '奧術編年史',
    'OPTIONS': '選項設定',
    'Sanctuary Preferences': '聖所偏好設定',
    'Pacing & Layout Defaults': '節奏與版面預設',
    'Visual & Accessibility': '視覺與無障礙設定',
    'Save Data & Progress': '存檔資料與進度',
    'Rival AI Difficulty': '對手 AI 難度',
    'Easy': '簡單',
    'Medium': '普通',
    'Hard': '困難',
    'Animation Speed': '動畫速度',
    'Slow': '慢速',
    'Normal': '正常',
    'Fast': '快速',
    'Arcane Chronicle Default': '預設開啟奧術編年史',
    'Arena Width Default': '競技場寬度預設',
    'Basic Mode (Photosensitivity)': '基礎模式（防光敏閃爍）',
    'Text Size': '文字大小',
    'Standard': '標準',
    'Large': '放大',
    'Colourblind Mode': '色盲輔助模式',
    'Card Text Style': '卡牌文字風格',
    'Concise': '精簡',
    'Verbose': '完整',
    'Off': '關閉',
    'On': '開啟',
    '⇥ Framed': '⇥ 置中',
    '⇄ Wide': '⇄ 寬螢幕',
    'Export / Import Save': '匯出 / 匯入存檔',
    'Reset All Progress': '重置所有進度',
    'HOW TO WIN ANALEMMA': '如何贏得日行跡對決',
    'Apprentice Overview': '學徒入門指南',
    'Decision Required': '請做出選擇',
    'Cancel': '取消',
    'Skip': '跳過',
    'Confirm': '確認',
    'Your Turn': '你的回合',
    "Rival's Turn": '對手回合',
    'Your Turn!': '輪到你了！',
    'Awaiting Summons': '等待召喚',
    'Your Grandmaster': '我方宗師',
    'Rival Grandmaster': '敵方宗師',
    'Unchosen': '未選擇',
    'CHOOSE YOUR SCHOOL': '選擇你的學派',
    'CHOOSE YOUR RIVAL': '選擇你的對手',
    'SCHOOL': '學派',
    'OVERVIEW': '總覽',
    '▶ SHOWCASE': '▶ 示範戰',
    '✓ SHOWCASE': '✓ 示範戰',
    'FAMILIARS': '使魔',
    'RELICS': '遺物',
    'CHALLENGE ▶': '開始挑戰 ▶',
    'NO MIRROR MATCH': '不可鏡像對戰',
    '☄ HEAT': '☄ 熱能',
    '3+ Extinction': '3+ 滅絕事件',
    'AGITATION': '躁動',
    'Madness': '瘋狂',
    '♫ MELODY': '♫ 旋律',
    '3-Note Bridges (1t)': '三音過門 (1回合)',
    '4-Note Melodies (3t)': '四音旋律 (3回合)',
    'BOROUGHS OF YGGDRASIL': '世界樹之境',
    'THE IRIS DZONGKHA': '虹膜宗堡',
    'Click a pavilion or symbol to explore the Iris Dzong': '點擊閣樓或符號以探索虹膜宗堡',
    'Click the Longhouse or Lost Tome Altar to explore Yggdrasil': '點擊長屋或遺失典籍祭壇以探索世界樹',
    'BOUGHS SANCTUARY': '枝境聖所',
    'TROPHIES & FIELD GUIDE': '戰利品與指南',
    '✦ FIELD GUIDE': '✦ 探索指南',
    'MEDITATION': '冥想殿堂',
    '𑨫 THE VAULT': '𑨫 寶庫',
    'Core Identity': '核心特色',
    'Grandmaster Strategy Tips': '宗師戰術指引',
    'Signature Tricks': '招牌秘術',
    'Signature Ultimate': '招牌奧義',
    '1. Setup': '1. 鋪墊',
    '2. Ultimate': '2. 奧義',
    '3. Payoff': '3. 爆發',
    'Archive Inspector': '牌堆檢視器',
    'APEX MANDATE': '至高裁決',
    'VICTORY': '勝利',
    'DEFEAT': '落敗',
    'Hover for Rules': '懸停查看完整規則',
    'No Familiar': '無使魔',
    'No Relic': '無遺物',
    '? Random Grandmaster': '? 隨機宗師'
  };

  // Regex translators for dynamic HUD strings (You: 1/3, Rival: 0/3, Hand: 5 cards, Lane 1, etc.)
  const REGEX_ZH = [
    [/^You:\s*(\d+\/\d+)$/, '我方：$1'],
    [/^Rival:\s*(\d+\/\d+)$/, '對手：$1'],
    [/^Hand:\s*(\d+)\s*cards?$/, '手牌：$1 張'],
    [/^Deck:\s*(\d+)$/, '牌庫：$1'],
    [/^Discard:\s*(\d+)$/, '棄牌：$1'],
    [/^Burn:\s*(\d+)$/, '焚毀：$1'],
    [/^Lane\s+(\d+)$/, '戰線 $1'],
    [/^L(\d+)$/, '線 $1'],
    [/^(\d+\/\d+)\s*Trials$/, '$1 試煉'],
    [/^★\s*8\/8\s*Grandmaster$/, '★ 8/8 宗師達成'],
    [/^(\d+\/\d+)\s*Schools$/, '$1 學派'],
    [/^All\s+(\d+)\s+Schools$/, '全部 $1 學派'],
    [/^(\d+)\s*𑨫\s*Starlight$/, '$1 𑨫 星光'],
    [/^(\d+\/\d+)\s*Beasts Slain$/, '已討伐 $1 巨獸'],
    [/^Floor\s+(\d+\/\d+)$/, '第 $1 層'],
    [/^Final Encounter$/, '最終對決'],
    [/^New Initiate$/, '初入學徒'],
    [/^OPEN SETUP →$/, '開啟對戰設定 →'],
    [/^BEGIN THE TRIAL →$/, '開始試煉 →'],
    [/^RESUME TRIAL →$/, '繼續試煉 →'],
    [/^OPEN TRIAL LADDER →$/, '開啟試煉階梯 →'],
    [/^ENTER DZONGKHA →$/, '進入虹膜宗堡 →'],
    [/^RESUME VOYAGE →$/, '繼續星海航程 →'],
    [/^BEGIN CLIMB →$/, '開始攀登 →'],
    [/^RESUME CLIMB →$/, '繼續攀登 →'],
    [/^CONFRONT APEX →$/, '直面天界主宰 →'],
    [/^REMATCH APEX →$/, '再戰天界主宰 →'],
    [/^ENTER THE CROWN →$/, '進入極光之冠 →'],
    [/^Select a card from your hand, then click a highlighted lane\.$/, '從手牌選擇一張牌，然後點擊發光的戰線。'],
    [/^Click a highlighted lane to play (.+?)\.?$/, '點擊發光戰線以打出 $1。'],
    [/^CHALLENGE (.+) ▶$/, '挑戰 $1 ▶'],
    [/^Claimed by You!$/, '我方奪下！'],
    [/^Claimed by Rival!$/, '對手奪下！'],
    [/^Base Push:\s*/, '基礎推進：'],
    [/^Turn\s+(\d+)$/, '第 $1 回合'],
    [/^🔥 Burnout:\s*(\d+)$/, '🔥 過熱：$1']
  ];

  
  /* ================= PASS 2: BRIEFINGS, ULTIMATE GUIDES, TIPS, PALACES, SHIPS, KOANS, STORY & COMBAT LOGS ================= */

  const ZH_SCHOOL_BRIEFINGS = {
    perihelion: {
      identity: '太陽系的重裝強攻手。穩步推進、鎖定紀元石位置，並以無法阻擋的太陽之力壓垮對手。',
      tips: [
        '使用「破曉固守」保護領先戰線，讓對手下回合無法推回。',
        '「烈日當空」計為 2 張清場權重，能加速循環「日核噴發」等主力牌。',
        '「日蝕」會凍結紀元石位置，直到你清場該戰線——在劣勢線鎖住止血，或搭配「日核噴發」安全推進。'
      ]
    },
    crescent: {
      identity: '月相的合氣道大師。借力打力、以弱勝強，專門懲罰對手的大推進並將攻勢反彈至相鄰戰線。',
      tips: [
        '用「殘月相位」與「潮起潮落」設下陷阱，讓對手不敢輕易在關鍵線出大牌。',
        '「暗潮回湧」與「血月逆轉」在大幅落後時威力驚人，別怕暫時讓出一條戰線。',
        '「大潮」可透過拉回 1 格換取相鄰戰線最高推進 4，靈活轉線制勝。'
      ]
    },
    luminary: {
      identity: '星象的陣列構築師。在相鄰戰線的同一列排布卡牌構築星座，觸發連鎖推進增幅。',
      tips: [
        '留意每條戰線的「列數（R1、R2、R3）」，將「視差」、「星界共鳴」與「銀河赤道」對齊同列。',
        '「雙星」一次佔據兩條相鄰戰線的同一列，是最穩定的星座起手。',
        '「朔望連珠」會在其他戰線放置幻滅星辰——先對齊列數再施放，爆發力翻倍！'
      ]
    },
    bolide: {
      identity: '火流星的狂暴爆發流。開局自帶 3 點熱能，消耗熱能強化出牌並透過「燒蝕」補充火力。',
      tips: [
        '使用右側熱能計的 − / + 調整每張牌額外花費的熱能（每張上限 +2 推進）。',
        '「摩擦閃焰」與「終端速度」在手牌 ≤ 3 張時獲得強化，與燒蝕棄牌完美契合。',
        '保留至少 3 點熱能以點燃奧義「滅絕事件」，一次耗盡所有熱能打出雙倍推進！'
      ]
    },
    nimbus: {
      identity: '雷雲的風暴積蓄者。在戰線內不斷堆疊風暴值（☁），最終引爆毀天滅地的雷暴。',
      tips: [
        '基礎牌提供 +1☁，「積雲膨脹」與「高壓氣團」能迅速拉高單線風暴值。',
        '「高壓氣團」提高我方清場門檻，讓你有更長的時間累積「雷鳴電閃」與「超級雷暴胞」。',
        '「風切變」與「超級雷暴胞」會計入對手的鎖定牌，對手堆越多你轟得越痛。'
      ]
    },
    entropy: {
      identity: '虛空的規則破壞者。扭曲雙方清場門檻，困死對手牌庫資源同時加速自身循環。',
      tips: [
        '用「時間膨脹」與「事件視界」拉高對手清場門檻，迫使對手主力牌卡死在場上。',
        '「奇異點」與「量子穿隧」可加速我方清場，頻繁觸發「偽真空」的清場推進。',
        '「虛無之境」移除對手清場門檻後，再用「量子穿隧」主動自我清場引爆 +4 推進。'
      ]
    },
    umbra: {
      identity: '暗影的詭譎戰術家。以地雷封鎖軌道、以隱藏蜃景懲罰對手，並互換紀元石打亂節奏。',
      tips: [
        '「峽谷地雷」會留在紀元石原本的位置，對手只要推過該格就會觸發 +2 反擊。',
        '「荒漠蜃景」對對手完全隱藏，用來保護重要戰線或作為「本影崩塌」的燃料。',
        '「流沙移位」與「商隊誘敵」能將對手辛苦推進的戰線瞬間換成你的優勢！'
      ]
    },
    horology: {
      identity: '時間的精密鐘錶匠。透過手牌蓄力與被動增幅累積後勁，並能靜音戰線或倒轉對手行動。',
      tips: [
        '將「鐘擺滴答」留在手牌中，能讓你所有基礎推進 1 變成推進 2（兩張可疊加至推進 3）。',
        '「水鐘滴漏」與「精密發條」每回合結束自動 +1 推進，搭配「等時脈衝」加速充能。',
        '「擒縱靜音」可關閉對手麻煩的戰線被動，而「時間倒轉」能直接撤銷對手的強力推進。'
      ]
    },
    apsis: {
      identity: '軌道的星體操縱者。讓「近拱點」在戰線間循環繞行，觸發「拉格朗日點」連鎖推進。',
      tips: [
        '儘早打出「近拱點」與「拉格朗日點」，每回合開始都會自動繞行並觸發額外推進。',
        '「洛希極限」可將對手鎖定牌推入相鄰戰線，替「橢圓彈弓」堆高目標張數或破壞對手陣型。',
        '「軌道加速器」與奧義「宏偉天體儀」能一次推動所有軌道牌跨越邊界連續轟炸。'
      ]
    },
    pernicious: {
      identity: '深淵的瘋狂祭司。立下瘋狂圖騰，將每一次拉回與失地轉化為永久「躁動」加成。',
      tips: [
        '儘早在戰線立下「瘋狂圖騰」與「深淵神像」——同戰線多個圖騰會疊加獲得的瘋狂值。',
        '右側聖物箱會在 2 / 5 / 9 / 14 瘋狂時解鎖永久 +1 / +2 / +3 / +4 躁動。',
        '「神祇玩物」先在所有圖騰線拉回 1 衝高躁動，再於目標線打出 3 +（2×躁動）的致命一擊！'
      ]
    },
    insignia: {
      identity: '追隨比布的犬靈學派！以骨頭（⊶）引導不可控的獵犬，並用尿記（⊛）削弱對手。',
      tips: [
        '每回合開始比布會優先衝向有骨頭（⊶）的戰線，吃掉骨頭並擲出 -1 到 +3 的混沌結果。',
        '用「天降……美味？」與「守護枕頭」精準佈置骨頭，再用「與小小狗」與「米穆鱷犬」鋪設尿記（⊛）。',
        '「超級米克暴衝！」讓比布連衝三條戰線，在關鍵時刻製造全場大逆轉！'
      ]
    },
    cadence: {
      identity: '和聲的作曲大師。每張牌都會奏出音符（♪、♩、𝅝），依序譜出旋律啟動全場光環。',
      tips: [
        '基礎牌也會奏出音符：推進 1 = ♪、推進 2 = ♩、推進 3 = 𝅝。',
        '善用三音過門（1 回合）銜接節奏，並鎖定右側旋律欄亮的配方湊出四音光環（3 回合）。',
        '「裝飾音」可延長所有生效光環 +1 回合，「宏偉交響曲」更可一次點亮全部三種光環！'
      ]
    }
  };

  const ZH_ULTIMATE_GUIDES = {
    perihelion: {
      name: '日蝕',
      setup: '紀元石位於 -4（對手領先）。你打出「日蝕」鎖定該石，青金色光環籠罩戰線。',
      trigger: '對手在上方打出基礎推進 3 —— 紀元石在原地劇烈震動，彈出「已阻擋」屏障。',
      payoff: '你接著打出勢不可擋的「日核噴發（P3）」，在對手仍被封鎖時安全將紀元石推回 -1。',
      setupChip: '日蝕於 -4 鎖定紀元石',
      cardTag: '對手基礎 P3 → 已阻擋！',
      payoffBadge: '日核噴發 P3 → 安全推回 -1！'
    },
    crescent: {
      name: '血月逆轉',
      setup: '對手已將紀元石一路推進至你這側的 -4 危機位置。',
      trigger: '「血月逆轉」縱向切裂整條戰線。',
      payoff: '紀元石以 0 為軸瞬間鏡像反轉，從 -4 直接躍升至對手門前的 +4！',
      setupChip: '紀元石位於 -4（我方半場）',
      cardTag: '血月逆轉 • 鏡像',
      payoffBadge: '鏡像反轉：-4 → +4！'
    },
    luminary: {
      name: '朔望連珠',
      setup: '示範 1（對齊）：三條戰線 R1 皆有基礎牌。示範 2（錯位）：僅中央戰線 R1 有牌。',
      trigger: '「朔望連珠」落於左線，並在中線與右線生成幻滅星辰——唯有同列才會點亮星光連線！',
      payoff: '三線 R2 對齊時觸發巨量增幅；列數錯位時推進幅度大幅降低。',
      setupChip: '對齊 R1 vs. 錯位中線',
      cardTag: '朔望連珠 • 同列星辰',
      payoffBadge: '同列爆發 vs. 錯位減弱！'
    },
    bolide: {
      name: '滅絕事件',
      setup: '你已透過「燒蝕湧動 / 動能爆發」累積 4 點熱能。',
      trigger: '「滅絕事件」一次耗盡全部 4 點熱能（4 × 2 = +8 推進）。',
      payoff: '一舉轟碎聖域（+6），並在相鄰戰線免費留下一個「隕石坑」。',
      setupChip: '☄ 儲存 4 點熱能',
      cardTag: '滅絕事件 • 4×2 = +8',
      payoffBadge: '攻破（+6）+ 免費隕石坑！'
    },
    nimbus: {
      name: '超級雷暴胞',
      setup: '你已在此累積 5 點風暴，同時對手鎖定了 3 張牌。',
      trigger: '「超級雷暴胞」劈下翠綠閃電（5 風暴 + 3 對手牌 = +8 推進）。',
      payoff: '將紀元石從 -2 一口氣轟穿至 +6 奪下戰線！',
      setupChip: '☁ 5 風暴 + 3 張對手牌',
      cardTag: '超級雷暴胞 • 5 + 3 = +8',
      payoffBadge: '超級雷暴：-2 → +6！'
    },
    entropy: {
      name: '虛無之境',
      setup: '「虛無之境」鎖定於我方（對手清場門檻變為 ∞），在對手側困住 6 張基礎牌。',
      trigger: '「量子穿隧」打出並主動觸發我方清場，引爆「虛無之境」。',
      payoff: '「虛無之境」造成 +4 推進，並迫使對手整疊 6 張牌瞬間清場。',
      setupChip: '困住 6 張基礎牌（∞）',
      cardTag: '量子穿隧 → 清場虛無之境',
      payoffBadge: '+4 推進 + 強制對手清場！'
    },
    umbra: {
      name: '本影崩塌',
      setup: '場上設有 1 顆可見的「峽谷地雷」與 2 個隱藏的「荒漠蜃景」。',
      trigger: '「本影崩塌」將兩座蜃景揭露轉化為地雷，並同時引爆全部 3 顆地雷。',
      payoff: '基礎 2 +（3 × 2）= +8 推進席捲戰線！',
      setupChip: '1 地雷 + 2 隱藏蜃景',
      cardTag: '本影崩塌 • 3 顆地雷',
      payoffBadge: '2 + (3×2) = +8 推進！'
    },
    horology: {
      name: '時間倒轉',
      setup: '對手剛打出「日核噴發（P3）」，將紀元石從 +1 推至 -2。',
      trigger: '「時間倒轉」將時計指針逆向撥回。',
      payoff: '撤銷對手出牌（-2 → +1）並疊加我方 +1 推進（+2），單回合逆轉 4 格！',
      setupChip: '對手日核噴發（+1 → -2）',
      cardTag: '時間倒轉 • 撤銷 + P1',
      payoffBadge: '時間倒轉（-2 → +2 • 逆轉 4 格）！'
    },
    apsis: {
      name: '宏偉天體儀',
      setup: '場上有 2 張「近拱點」軌道牌與 1 個鎖定的「拉格朗日點」。',
      trigger: '「宏偉天體儀」令所有軌道牌連續向右繞行 +3 條戰線（邊緣自動繞回）。',
      payoff: '連鎖觸發多次軌道推進，並在經過時再次啟動拉格朗日點！',
      setupChip: '2× 近拱點 + 拉格朗日點',
      cardTag: '宏偉天體儀 • +3 軌道推進',
      payoffBadge: '邊緣繞行 + 拉格朗日連鎖！'
    },
    pernicious: {
      name: '神祇玩物',
      setup: '場上錨定 2 座「瘋狂圖騰」，且目前擁有 +3 躁動。',
      trigger: '「神祇玩物」先在每條圖騰線各拉回 1（+2 瘋狂 → 升至 +4 躁動）。',
      payoff: '在目標戰線釋放 3 +（2 × 4）= +11 毀滅性推進！',
      setupChip: '2 座圖騰 • 3 → 4 躁動',
      cardTag: '神祇玩物 • 拉回爆發',
      payoffBadge: '3 + (2×4) = +11 推進！'
    },
    cadence: {
      name: '宏偉交響曲',
      setup: '旋律欄為空或尚未湊滿 [ ♪ — — — ]。',
      trigger: '「宏偉交響曲」奏出 ♪ ♩ 𝅝（推進 2）。',
      payoff: '同時點燃全部 3 種光環（手牌 +2、我方推進 +1、對手推進 -1）持續 2 回合！',
      setupChip: '旋律欄 [ ♪ — — — ]',
      cardTag: '宏偉交響曲 • ♪ ♩ 𝅝',
      payoffBadge: '三光環齊鳴！'
    },
    insignia: {
      name: '超級米克暴衝！',
      setup: '在進行中戰線放下骨頭（⊶）引導比布路線。',
      trigger: '「超級米克暴衝！」讓比布連續衝過 3 條戰線（推進 2）。',
      payoff: '吃掉沿途骨頭（⊶）、觸發 3 次 -1 到 +3 擲骰，並在終點留下尿記（⊛）！',
      setupChip: '戰線已放置骨頭（⊶）',
      cardTag: '超級米克暴衝 • 3× 衝刺',
      payoffBadge: '3 次擲骰 + 尿記（⊛）！'
    }
  };

  const ZH_SIDEBAR_BRIEFINGS = {
    bolide: {
      badge: '☄ 右側欄 • 熱能野火計',
      title: '熱能計量表與消耗步進器',
      desc: '於戰線旁即時顯示熱能（開局 3 點）與過熱值。使用計量表上的 <b>− / + 按鈕</b>，每張牌最多花費 <b>2 點熱能</b>（每點 <b>+1 推進</b>），或保留 <b>3+ 熱能</b>點燃<b>滅絕事件</b>。'
    },
    pernicious: {
      badge: '𓂍 右側欄 • 骷髏聖物箱',
      title: '躁動聖物箱（2 / 5 / 9 / 14）',
      desc: '從圖騰獲得瘋狂時四格液槽會逐步注滿——於 <b>2 / 5 / 9 / 14 瘋狂</b>解鎖永久 <b>+1 / +2 / +3 / +4 躁動</b>，強化所有躁動秘術。'
    },
    cadence: {
      badge: '♫ 戰線側欄 • 旋律譜曲台',
      title: '旋律欄、三音過門與四音光環',
      desc: '顯示最近 <b>4 個音符序列</b>、生效光環倒數、<b>三音過門（1 回合）</b>與<b>四音旋律（3 回合）</b>。接近完成時配方會發光提示。'
    }
  };

  const ZH_FIRST_ENCOUNTER_TIPS = {
    celestial: {
      badge: '初次遭遇 • 最終頂點',
      title: '靜滯囚牢',
      body: `<p><b>漸變戰線：</b>奪取門檻由外向內遞增（<span class="font-mono text-white">±5 • ±6 • ±7 • ±6 • ±5</span>）。</p>
             <p><b>倒數晶塔：</b>天界主宰會埋設每回合倒數的晶塔，歸 0 時引爆並造成 <b>推進 2 + 焚毀 1 張</b>我方該線鎖定牌。</p>
             <p><b>以清場破壞：</b>清場我方在晶塔線的卡牌即可粉碎晶塔，獲得免費的<b>碎裂核心</b>（免費行動：推進 1 + 從焚毀堆取回 1 張牌）。</p>`
    },
    quasar: {
      badge: '初次遭遇 • 原初裂隙',
      title: '類星體',
      body: `<p><b>雜訊 / 熔渣 / 拖曳：</b>類星體會將焚毀負面牌洗入你的牌庫。打出 1 張<b>雜訊</b>可一次焚毀手中所有雜訊；<b>熔渣</b>回合結束自動焚毀；<b>拖曳</b>會朝你拉回 1 格。</p>
             <p><b>訊號標記：</b>每當你抽到雜訊池卡牌，場上所有訊號標記皆會引爆對你造成 <b>推進 2</b>。</p>
             <p><b>輻射波：</b>善用洗入牌庫的 <b>β / γ / δ 射線波</b>來清除雜訊、摧毀訊號標記並安全濾牌。</p>`
    },
    summit_the_fields: {
      badge: '初次遭遇 • 巔峰競技場',
      title: '原野（德瓦林）',
      body: `<p><b>7 條戰線、±5 奪取、先奪 4 條者勝：</b>第 4 戰線為中央戰線。</p>
             <p><b>提防鏡像飛躍：</b>德瓦林會跨越對稱戰線（1↔7、2↔6、3↔5），且每奪下一條戰線都會引爆場上的蛻角。</p>`
    },
    summit_the_seas: {
      badge: '初次遭遇 • 巔峰競技場',
      title: '深海（尼德霍格）',
      body: `<p><b>潮汐流轉：</b>雙方皆不可連續兩回合在同一條戰線出牌。</p>
             <p><b>封鎖懲罰：</b>尼德霍格的秘術對你目前被封鎖的戰線擁有額外推進——請在多條戰線輪流施壓。</p>`
    },
    summit_the_forests: {
      badge: '初次遭遇 • 巔峰競技場',
      title: '森林（拉塔托斯克）',
      body: `<p><b>密林壓迫：</b>雙方手牌上限減少 1，且各自牌庫洗入 3 張焚毀<b>橡果</b>牌（推進 1、抽 3、棄 3）。</p>
             <p><b>棄牌循環：</b>注意棄牌堆張數——拉塔托斯克會依棄牌數強化，並懲罰你打出橡果。</p>`
    },
    summit_the_skies: {
      badge: '初次遭遇 • 巔峰競技場',
      title: '天穹（維德佛爾尼爾）',
      body: `<p><b>高空對決（±8）：</b>每條戰線需達到 ±8 才能奪取。</p>
             <p><b>羽毛系統：</b>每次清場都會獲得 1 根持久<b>羽毛</b>，可透過手牌欄按鈕花費為任意牌提供 <b>+1 推進</b>！</p>`
    },
    school_cadence: {
      badge: '初次上陣 • 律動學派',
      title: '伊達爾戈的旋律',
      body: `<p><b>音樂音符：</b>基礎牌（P1=♪、P2=♩、P3=𝅝）與秘術都會將音符寫入側欄的<b>四音旋律欄</b>。</p>
             <p><b>三回合光環：</b>湊齊配方即可啟動<b>維吉爾詠嘆調</b>（+2 手牌）、<b>但丁號角</b>（+1 推進）或<b>賦格與哀歌</b>（對手 -1 推進）。</p>`
    },
    school_insignia: {
      badge: '初次上陣 • 徽章學派',
      title: '追隨比布',
      body: `<p><b>混沌獵犬（-1 至 +3）：</b>每回合開始比布會衝進放有<b>骨頭（⊶）</b>的戰線（否則隨機），並擲出 <b>-1（拉回 1）、0 或 +1/+2/+3 推進</b>！</p>
             <p><b>骨頭與尿記（⊛）：</b>丟骨頭引導比布，並留下尿記（⊛）使對手於該線出牌 -1 推進直到清場。</p>`
    }
  };

  const ZH_MIND_PALACES = {
    mp_perihelion:       { name: '太陽日冕',     element: '太陽',   desc: '升騰的金色太陽閃焰與溫暖脈動的日冕光輝。' },
    mp_crescent:         { name: '月影潮池',     element: '月相',   desc: '銀青色潮汐薄霧與閃爍的新月弧光。' },
    mp_luminary:         { name: '星辰晶格',     element: '星象',   desc: '紫羅蘭星點與交織變幻的星座光束。' },
    mp_bolide:           { name: '流星熔爐',     element: '隕星',   desc: '劃破夜空的赤紅流星與升騰的火山餘燼。' },
    mp_nimbus:           { name: '翠嵐風暴',     element: '雲嵐',   desc: '翻湧的翡翠雷雲與遠方隱隱閃爍的電光。' },
    mp_entropy:          { name: '黃金虛空',     element: '虛空',   desc: '金色星塵緩緩旋入中央虛空之環。' },
    mp_umbra:            { name: '玫瑰蜃景',     element: '暗影',   desc: '巨型半蝕玫瑰烈日下的暗紫沙丘；每奪一線陰影更深，本影崩塌時沙脊升起玫瑰金餘燼。' },
    mp_horology:         { name: '銀白時計',     element: '時間',   desc: '半透明銀色齒輪環緩緩轉動，伴隨規律擺動的鐘擺光弧。' },
    mp_apsis:            { name: '撒馬爾罕天體儀', element: '軌道', desc: '同心鋼灰軌道與平穩滑行的星體模型。' },
    mp_pernicious:       { name: '沉淵聖堂',     element: '深淵',   desc: '幽暗殿堂中燃起一簇詭異綠火，暗影守望者自深處凝視。' },
    mp_insignia:         { name: '比布的秘密基地', element: '犬靈', desc: '橘金與暮紫聚光燈掃過四處漫步的狗腳印，暴衝時漫天飛舞星星與骨頭！' },
    mp_cadence:          { name: '律動音樂廳',   element: '和聲',   desc: '中央節拍器隨青、洋紅、金黃三色聲波擺動，於宏偉交響曲時齊聲共鳴。' },
    mp_architects_study: { name: '建築師書房',   element: '秘傳極致', desc: '高聳書架、搖曳燈籠、墨綠絲絨椅與拖曳詩句飛舞的典籍；施放奧義時鐘鳴四起。' }
  };

  const ZH_SHIP_SKINS = {
    astrolabe_skiff:  { name: '星盤輕舟',   tag: '預設星艦',     desc: '經典黃銅與青金石打造的絲路觀象台輕舟。' },
    solar_clipper:    { name: '太陽飛剪艦', tag: '近日 • 太陽',  desc: '張開雙金琥珀光帆的太陽巡洋艦。' },
    crescent_cutter:  { name: '新月快艇',   tag: '新月 • 月相',  desc: '流線型青藍雙翼月光截擊艇。' },
    stellar_prism:    { name: '星辰稜鏡號', tag: '星辰 • 星象',  desc: '鑲嵌發光星座節點的多面紫晶星艦。' },
    meteor_lance:     { name: '流星長槍號', tag: '火流星 • 隕星', desc: '拖曳熾熱火山尾焰的赤紅箭鏃突擊艦。' },
    tempest_schooner: { name: '風暴帆船',   tag: '雷雲 • 雲嵐',  desc: '駕馭翠綠閃電氣流的雙體風帆艦。' },
    void_sloop:       { name: '虛空單桅艦', tag: '熵寂 • 虛空',  desc: '懸浮於斷裂金色事件視界環中的暗影船體。' },
    mirage_dhow:      { name: '蜃景三角帆', tag: '本影 • 暗影',  desc: '來自佩特拉的玫瑰影帆流線輕艇。' },
    chronos_frigate:  { name: '時計護衛艦', tag: '時計 • 時間',  desc: '配備星盤穩定翼的銀白齒輪戰艦。' },
    samarkand_orrery: { name: '撒馬爾罕儀艦', tag: '拱點 • 軌道', desc: '由滑行鋼鐵衛星環繞的圓環軌道艦。' },
    singularity_ark:  { name: '奇點方舟',   tag: '類星體 • 裂隙', desc: '黑曜石與靛藍事件視界光環打造的方舟。' },
    dog_house_ship:   { name: '星空狗屋號', tag: '徽章 • 犬靈',  desc: '配備雙推進器與鍍金骨頭徽章的溫馨星際犬舍！' },
    harmonic_vessel:  { name: '和聲琴舟',   tag: '律動 • 和聲',  desc: '在星海留下發光音符尾跡的洋紅豎琴星艦。' },
    architects_barge: { name: '建築師飛毯', tag: '秘傳極致星艦', desc: '承載搖曳燭火的華麗飛毯，在星網間拖曳發光的暮色詩行。' }
  };

  const ZH_KOANS = [
    '真我 無形 。',
    '並無 過去 。 何來 悔恨 ？',
    '並無 未來 。 何來 希冀 ？',
    '萬物 未動 。 何謂 歲月 ？',
    '一切 皆在 當下 。 何須 等待 ？',
    '並無 時鐘 。 何來 遲暮 ？',
    '未曾 誕生 。 何謂 歷史 ？',
    '你 從未 離開 。 何須 歸來 ？',
    '並無 明日 。 何必 籌謀 ？',
    '江河 靜止 。 何謂 奔流 ？',
    '並無 昨日 。 何須 寬恕 ？',
    '你 早己 在彼 。 何謂 旅程 ？',
    '萬物 不終 。 何來 道別 ？',
    '並無 開端 。 何謂 起源 ？',
    '唯此 一息 存在 。 何謂 一生 ？',
    '萬象 未改 。 何謂 季節 ？',
    '無須 倉促 。 何來 急迫 ？',
    '你 從未 老去 。 鏡中 為何 ？',
    '並無 距離 。 何來 思念 ？',
    '未曾 失去 。 何來 懷舊 ？',
    '時間 不曾 流逝 。 何謂 消逝 ？'
  ];

  const ZH_FIELD_GUIDES = {
    iris: {
      title: '凝視虹膜',
      pages: [
        ['觀象台', '群山之巔矗立著「虹膜宗堡」，一座專注於凝視宇宙奧秘的宏偉觀象台。透過其巨大的天文望遠鏡，你將窺見被流轉曼荼羅環繞的遙遠類星體。宗堡的賢者們深信，類星體不只存在於天穹，也存在於你的內心。宇宙學院的賢者委派你前來調查——某種異變正在發生，而答案或許藏於七大脈輪之中。'],
        ['曼荼羅星圖', '曼荼羅由七大脈輪構成，每個脈輪皆由一座脈輪之門守護。每兩座門之間設有兩條「試煉（Parīkṣā）」戰鬥路徑。選擇前即可預覽兩位對手；一旦踏入其中一條路徑便無法回頭再戰另一位。苦諦試煉（Duhkha）與敵方八卦增益將於選定後揭曉。'],
        ['脈輪之門', '每次試煉獲勝後，須於脈輪之門做出一項抉擇：「癡（Moha）」回復 1 點船體生命（滿血改得 100 星光），但須從三組卡牌與煩惱配對中擇一綁定；「無常（Anitya）」永久淨化移除 1 張牌；「般若（Prajñā）」可輪抽 1 張新牌。於第 2、4、6 脈輪前，還會先獲得一次「八卦洞見」選擇。'],
        ['最終航道', '抵達第七座脈輪之門時，將浮現第四條道路：「出離（Naiṣkramya 𑨘）」。選擇它即可在面對類星體前主動撤離，將一半貨艙星光永久入庫（不會產生遺失貨艙）並展開新航程。若選擇繼續前進，則將直面門衛與曼荼羅核心的類星體。']
      ]
    },
    yggdrasil: {
      title: '世界樹之境',
      pages: [
        ['遺失典籍', '世界樹的樹根深處靜靜躺著一本被遺忘的古籍，記載著各學派失落已久的秘傳。攀登開始前，遺失典籍會為你所選的學派提供兩張「至高（Supreme）」階級的秘密秘術——位階介於強階與奧義之間。你只能帶走其中一張，另一張將在本趟攀登中永久消逝。'],
        ['世界樹分支', '世界樹由眾多枝幹向上延伸至樹冠巔峰。你的路線並非固定，每一步皆可選擇前方相連的節點。枝幹會分岔但永不交叉：一旦踏上某條支脈，便無法橫越跳往另一支脈。每個抉擇都將塑造你接下來的遭遇與機緣。'],
        ['攀登節點', '使魔：從 3 位隨機使魔擇一結盟，或保留現有使魔並淨化 1 張牌。戰鬥：擊敗對手學派後輪抽 1 張秘術並淨化 1 張牌。菁英守衛：更強的敵人，勝利可擇一獲得奧義或兩張秘術。符文鍛造所：從 3 枚符文擇一銘刻（每張牌上限 2 枚）。密米爾之泉：複製秘術、淨化 2 張牌或領取世界樹專屬卡。遺物祭壇：領取新遺物或保留並淨化 1 張牌。小首領與四大巔峰巨獸各自坐鎮獨特的競技場。'],
        ['符文鍛造與巔峰', '每座符文鍛造所會從五枚符文中隨機提供三枚：推進（ᛟ +1 基礎推進）、啟始（ᛏ 起手必抽）、自由（ᛃ 免費基礎牌）、迅捷（ᛞ 清場回牌庫）與幻滅（ᛜ 打出生成臨時複製）。確認銘刻前隨時可返回重選符文。四大巔峰巨獸將在你攀抵各層頂端時現身。']
      ]
    }
  };

  const ZH_STORY_DOM = {
    'story-interlude-act1': {
      badge: '第一幕完成 • 宗師加冕',
      title: '宇宙時鐘的裂痕',
      body: `<p>擊敗<b>撒馬爾罕的札伊娜布</b>與<b>拱點學派</b>後，八道門檻試煉盡數臣服於你腳下，你正式加冕為<b class="text-goldlight not-italic font-cinzel text-sm">宗師</b>。</p>
             <p>然而慶典餘韻未歇，<b>賢者們</b>便察覺到一絲異變——<b>宇宙時鐘</b>的運轉出現了令人不安的錯位。他們立刻派遣你前往<b class="text-irisgold not-italic font-cinzel text-sm">觀象台</b>查明真相。</p>`,
      unlock: `<b class="text-irisgold font-cinzel"><span class="soyombo-glyph mr-1">𑩄</span> 第二幕解鎖：</b><b>虹膜宗堡</b>現已於星圖開啟！`,
      btns: { 'btn-act1-to-observatory': '<span class="soyombo-glyph mr-1">𑩄</span> 前往觀象台 &rarr;', 'btn-act1-apsis-briefing': '☊ 查看拱點學派總覽與示範戰', 'btn-act1-start-screen': '返回主選單' }
    },
    'story-interlude-act2': {
      badge: '第二幕完成 • 類星體隕落',
      title: '裂隙彼端的古根',
      body: `<p>即使<b class="text-quasar not-italic font-cinzel text-sm">類星體</b>在<b>曼荼羅</b>核心崩塌，奇點卻未閉合反而撕裂得更寬——宇宙時鐘依舊失衡。</p>
             <p><b>觀象台</b>的古老秘術師透過裂縫凝望彼端，赫然看見遠超此界的參天巨枝。真正的擾動正盤踞於<b class="text-saffron not-italic font-cinzel text-sm">世界樹</b>之巔。</p>`,
      btns: { 'btn-act2-to-yggdrasil': 'ᛉ 攀登世界樹之境 &rarr;', 'btn-act2-start-screen': '返回主選單' }
    },
    'story-interlude-act3': {
      badge: '第三幕完成 • 征服世界樹冠',
      title: '靜滯囚牢在前',
      body: `<p>隨著<b class="text-saffron not-italic font-cinzel text-sm">維德佛爾尼爾</b>在<b>世界樹</b>最高枝頭伏首，四大巔峰巨獸盡皆向你俯首稱臣。</p>
             <p>就在此刻，天穹驟然碎裂成刺眼的純白靜滯。越過樹冠雲海，矗立著<b class="text-white not-italic font-cinzel text-sm">靜滯囚牢</b>——擾亂宇宙時鐘的真正幕後主使<b class="text-white not-italic font-cinzel text-sm">❂ 天界主宰</b>正靜候於此。</p>`,
      unlock: `<b class="text-white font-cinzel">❂ 第四幕解鎖：</b><b>天界主宰</b>現已於星圖現身！`,
      btns: { 'btn-act3-to-celestial': '❂ 直面天界主宰 &rarr;', 'btn-act3-start-screen': '返回主選單' }
    },
    'story-epilogue-act4': {
      badge: '第四幕完成 • 戰役終章',
      title: '宇宙時鐘重歸正軌',
      body: `<p>靜滯消散，<b>宇宙時鐘</b>在所有領域——從<b>宇宙學院</b>、<b>觀象台</b>到<b>世界樹冠</b>——轟然重歸正軌。你獲封為<b class="text-goldlight not-italic font-cinzel text-sm">♛ 日行跡君主</b>。</p>`,
      unlock: `<div><b class="text-saffron font-cinzel">♛ 君主解鎖獎勵：</b></div><div>璀璨<b>皇冠</b>現已加冕於主選單，且全部 <b>6 位可遊玩首領</b>（<i>類星體、德瓦林、尼德霍格、拉塔托斯克、維德佛爾尼爾、天界主宰</i>）皆已在自由對戰解鎖！</div>`,
      btns: { 'btn-act4-to-freeplay': '♛ 進入自由對戰（扮演任意首領） &rarr;', 'btn-act4-start-screen': '返回主選單' }
    }
  };

  function getAuroralInterludeZh(isChronicle) {
    if (isChronicle) {
      return {
        badge: `<span class="permic-glyph mr-1">𐍐</span> 終戰 234 年後 &bull; 真實編年史`,
        title: '硬幣的翻面',
        body: `
          <p>當<b class="text-white not-italic font-cinzel text-sm">天界主宰</b>隕落，宇宙時鐘重歸正軌——隨之而來的是一段和平紀元。</p>
          <p>然而和平只是硬幣的一面。歷經 <b class="text-rose-200 not-italic font-cinzel text-sm">234 年</b>後，硬幣翻轉了。</p>
          <p>如今，三大魔法中樞爭奪霸權。<b class="text-sky-300 not-italic font-cinzel text-sm">宇宙學院</b>承襲當年討伐天界主宰之宗師遺志，崇尚秩序、精準與結構；<b class="text-rose-300 not-italic font-cinzel text-sm">尋路者</b>自虹膜宗堡群峰走下塵世傳道引路，順應自然——講究流動、引導與和諧；而<b class="text-emerald-300 not-italic font-cinzel text-sm">世界樹枝境</b>的攀登者們在守護者留下的巨枝間築起懸空之城，崇尚野心、試煉與在極限中證明自我。</p>
          <p>此刻北方雲海分開，顯露出<b class="text-auroral not-italic font-cinzel text-sm">極光之冠</b>——一座被霜雪與極光籠罩的浮空檔案群島，蘊藏著記錄蒼穹之下所有咒語的天空記憶：原初<b class="text-goldlight not-italic font-cinzel text-sm">源力（Source）</b>。</p>
        `,
        note: `<b class="text-rose-200 font-cinzel"><span class="permic-glyph mr-1">𐍐</span> 已收錄於劇情編年史：</b>你已解鎖極光之冠完整的 234 年歷史。`
      };
    }
    return {
      badge: `<span class="permic-glyph mr-1">𐍐</span> 星界預視 &bull; 未寫之紀元`,
      title: '穿過分開的雲海',
      body: `
        <p>當你透過天球星圖向北凝望，星光向前彎折——跨越了尚未書寫的 <b class="text-rose-200 not-italic font-cinzel text-sm">234 年</b>，映照出遙遠未來的紀元。</p>
        <p>在雲海之上的赤紅極光下，漂浮著一座水晶群島：<b class="text-auroral not-italic font-cinzel text-sm">極光之冠</b>。其冰晶寶庫迴盪著原初<b class="text-goldlight not-italic font-cinzel text-sm">源力（Source）</b>——銘記星辰之下每一次詠唱的古老天空記憶。</p>
        <p>三大勢力正朝其天空之橋匯聚：紀律嚴明的<b class="text-sky-300 not-italic font-cinzel text-sm">宇宙學院</b>、順流而行的<b class="text-rose-300 not-italic font-cinzel text-sm">尋路者</b>，以及無畏極限的<b class="text-emerald-300 not-italic font-cinzel text-sm">世界樹枝境</b>。選擇你的旗幟，以你目前已掌握的學派投入戰局。</p>
      `,
      note: `<b class="text-rose-200 font-cinzel">✦ 無劇透星界預視：</b>完成第四幕戰役終章即可揭開這三大魔法勢力誕生背後的完整 234 年歷史。`
    };
  }

  /* ================= PASS 2: DYNAMIC BOARD PROMPTS, TOASTS & COMBAT LOG TRANSLATORS ================= */
  const PROMPT_REGEX_ZH = [
    [/^ᚻ Shiny Gleipnir \(Free Action\): Click any glowing rival locked card to Bind it permanently until the lane is captured:?$/, 'ᚻ 閃耀格萊普尼爾（免費行動）：點擊任意發光的對手鎖定牌將其永久束縛（直到該戰線被奪取）：'],
    [/^ᛚ Norn's Tears \(Uses Turn\): Step 1 — Click any glowing active lane to Pull 2, or Cancel:?$/, 'ᛚ 諾倫之淚（消耗回合）：步驟 1 — 點擊任意發光戰線拉回 2，或取消：'],
    [/^ᛚ Norn's Tears: Step 2 — Click (\d+) cards from your Discard Pile above your hand:?$/, 'ᛚ 諾倫之淚：步驟 2 — 從手牌上方的棄牌列點擊選擇 $1 張牌：'],
    [/^ᛚ Norn's Tears: Play card (\d+) of (\d+) — Click 1 card above your hand to play immediately:?$/, 'ᛚ 諾倫之淚：打出第 $1/$2 張牌 — 點擊手牌上方 1 張牌立即打出：'],
    [/^ᛚ Norn's Tears \((\d+)\/(\d+)\): Click a glowing lane to cast (.+?):?$/, 'ᛚ 諾倫之淚（$1/$2）：點擊發光戰線施放 $3：'],
    [/^Ebb and Flow triggered! Click any other glowing lane to redirect \+(\d+) Push:?$/, '潮起潮落觸發！點擊其他發光戰線轉移 +$1 推進：'],
    [/^ᛈ Bifröst Prism: Click 1 swept card from Lane (\d+) to move to another active lane \(or Skip to discard all\):?$/, 'ᛈ 彩虹橋稜鏡：點擊戰線 $1 被清場的 1 張牌移往他線（或跳過全部棄置）：'],
    [/^ᛈ Bifröst Prism: Click which glowing active lane to move (.+?) into:?$/, 'ᛈ 彩虹橋稜鏡：點擊發光戰線以移入 $1：'],
    [/^Binary Star played in Lane (\d+)\. Click which glowing adjacent lane to straddle:?$/, '雙星已打在戰線 $1。點擊發光的相鄰戰線進行橫跨：'],
    [/^☄ LEONID STORM — Choose 2 cards to Boost with all (\d+) Heat:?$/, '☄ 獅子座流星雨 — 選擇 2 張手牌以全部 $1 點熱能強化：'],
    [/^☄ Allocate all (\d+) Heat between your two selected cards:?$/, '☄ 將全部 $1 點熱能分配給所選的 2 張牌：'],
    [/^♫ OPUS ARCANUM — Choose a Melody to activate for 3 turns:?$/, '♫ 秘儀樂章 — 選擇一首旋律立即啟動 3 回合：'],
    [/^♫ OPUS SOLUM — Choose another card to play immediately:?$/, '♫ 獨奏樂章 — 從手牌選擇另一張牌立即打出：'],
    [/^♫ OPUS SOLUM — Choose a lane for (.+?):?$/, '♫ 獨奏樂章 — 為 $1 選擇一條戰線：'],
    [/^Spring Tide: Pull 1 here to throw \+(\d+) Push into a glowing adjacent lane:?$/, '大潮：於此拉回 1，點擊發光相鄰戰線送出 +$1 推進：'],
    [/^✦ Asterism: Click a glowing adjacent lane to place an Ephemeral Star \(Push 1\):?$/, '✦ 星群：點擊發光的相鄰戰線放置 1 張幻滅星辰（推進 1）：'],
    [/^☄ Extinction Event captured the lane! Click an adjacent glowing lane to leave an Impact Crater:?$/, '☄ 滅絕事件奪下戰線！點擊相鄰發光戰線留下一個隕石坑：'],
    [/^Desert Mirage: Click any glowing active lane to secretly place a hidden Mirage \(-2 Push to rival\):?$/, '荒漠蜃景：點擊任意發光戰線秘密設下蜃景（對手下次 -2 推進）：'],
    [/^Shifting Sands: Click a glowing adjacent lane to swap Epoch Stones with Lane (\d+), or Skip:?$/, '流沙移位：點擊發光相鄰戰線與戰線 $1 互換紀元石（或跳過）：'],
    [/^Veiled Ambush: Click any other glowing active lane to secretly place a hidden Mirage:?$/, '隱蔽伏擊：點擊另一條發光戰線秘密設下蜃景：'],
    [/^Caravan Diversion: Click any glowing trapped lane to swap Epoch Stones with Lane (\d+), or Skip:?$/, '商隊誘敵：點擊任一設有地雷或蜃景的發光戰線與戰線 $1 換石（或跳過）：'],
    [/^☊ Roche Limit: Click 1 glowing rival locked card in Lane (\d+) to shove into an adjacent lane, or Skip:?$/, '☊ 洛希極限：點擊戰線 $1 中 1 張發光的對手鎖定牌推往相鄰戰線（或跳過）：'],
    [/^☊ Roche Limit: Click which glowing adjacent lane to shove (.+?) into:?$/, '☊ 洛希極限：點擊發光的相鄰戰線以推入 $1：'],
    [/^☊ Elliptical Slingshot: Click a glowing adjacent lane \(Push 1 \+ 1 per Rival locked card there\):?$/, '☊ 橢圓彈弓：點擊發光的相鄰戰線（推進 1 + 該線每張對手鎖定牌 +1）：'],
    [/^◉ Beta Wave: Click 1 Hiss, Slag, or Drag in your hand to safely purge it:?$/, '◉ β 射線波：點擊手牌中 1 張雜訊、熔渣或拖曳將其安全焚毀：'],
    [/^◉ Delta Wave: Click 1 card above your hand to keep \(the other goes to Discard; Signal Tokens do not trigger\):?$/, '◉ δ 射線波：點擊手牌上方 1 張牌保留（另一張棄置；不觸發訊號標記）：'],
    [/^⚸ Blight of Ares: Click a glowing rival locked card in Lane (\d+) to Poison it \(-?\d+ Push permanently\):?$/, '⚸ 戰神之蝕：點擊戰線 $1 中 1 張發光的對手鎖定牌施加劇毒（永久降低推進）：'],
    [/^♅ Hyades Charge: Click another glowing active lane to Pull 1 \(toward your Sanctuary\):?$/, '♅ 畢宿衝鋒：點擊另一條發光戰線拉回 1（朝我方聖域）：'],
    [/^♅ Taurid Slam knocked your lane! Click 1 of your glowing locked cards in Lane (\d+) to send to your Discard Pile:?$/, '♅ 金牛猛撞震撼了你的戰線！點擊戰線 $1 中 1 張我方鎖定牌送入棄牌堆：'],
    [/^⟁ Summer Triangle: Click 1 of the 3 drawn cards above your hand to play immediately \(the other 2 go to Discard\):?$/, '⟁ 夏季大三角：點擊上方抽出的 3 張牌之一立即打出（其餘 2 張棄置）：'],
    [/^⟁ Summer Triangle: Click a glowing lane to play (.+?):?$/, '⟁ 夏季大三角：點擊發光戰線以打出 $1：'],
    [/^≋ Solstice Lagan: Click one of your glowing locked cards in Lane (\d+) to return it to your hand:?$/, '≋ 至點沉貨：點擊戰線 $1 中 1 張我方鎖定牌收回手牌：'],
    [/^≋ Debris Disk: Click a card from your Discard Pile strip above your hand to retrieve it:?$/, '≋ 碎屑盤：從手牌上方的棄牌列點擊 1 張牌取回手牌：'],
    [/^ᛉ Meadow Stride: Click which glowing lane \(2 spaces away\) to Push \+1:?$/, 'ᛉ 原野大步：點擊距離 2 格的發光戰線推進 +1：'],
    [/^𓂍 Odd Delusion: Click an adjacent glowing lane to Push (.+?):?$/, '𓂍 詭異妄想：點擊相鄰發光戰線推進 $1：'],
    [/^ᛉ Root Anchor: Click a glowing adjacent active lane to Pull 1:?$/, 'ᛉ 樹根錨定：點擊相鄰發光戰線拉回 1：'],
    [/^❂ Shattered Core: Click 1 card from your Burn Pile above your hand to retrieve into your Hand:?$/, '❂ 碎裂核心：從手牌上方的焚毀列點擊 1 張牌取回手牌：'],
    [/^Quantum Tunnel: Click glowing Lane (\d+) \(or button\) to Sweep Now \(3\+ cards = Push \+1\), or Keep Locked:?$/, '量子穿隧：點擊發光的戰線 $1（或下方按鈕）立即清場（3+ 張則額外 +1 推進），或保持鎖定：'],
    [/^Ablate (\d+): Click (\d+) card\(s\) in your hand to discard:?$/, '燒蝕 $1：請從手牌點擊選擇 $2 張牌棄置：'],
    [/^Discard (\d+) card\(s\) from your hand:?$/, '請從手牌點擊選擇 $1 張牌棄置：']
  ];

  function translatePrompt(str) {
    if (currentLang !== 'zh-TW' || !str) return str;
    const s = String(str).trim();
    for (let i = 0; i < PROMPT_REGEX_ZH.length; i++) {
      const [re, rep] = PROMPT_REGEX_ZH[i];
      if (re.test(s)) return s.replace(re, rep);
    }
    return translatePhrase(str);
  }

  function translateToast(msg) {
    if (currentLang !== 'zh-TW' || !msg) return msg;
    let s = String(msg);
    const rules = [
      [/^✦ Save imported successfully!$/, '✦ 存檔匯入成功！'],
      [/^Save code exported & copied to clipboard!$/, '存檔碼已匯出並複製至剪貼簿！'],
      [/^Invalid save code — please verify you copied the full text\.$/, '存檔碼無效 — 請確認是否複製了完整字串。'],
      [/^Paste a valid Analemma save code first\.$/, '請先貼上有效的日行跡存檔碼。'],
      [/^Click again within 3s to abandon this run\.$/, '請於 3 秒內再次點擊以確認放棄本趟旅程。'],
      [/^Click again within 3s to reset ALL progress\.$/, '請於 3 秒內再次點擊以確認重置所有進度。'],
      [/^Need (\d+)𑨫 Starlight to unlock (.+)\.$/, '需要 $1𑨫 星光才能解鎖 $2。'],
      [/^𑨫 Unlocked & equipped (.+) for (\d+)𑨫!$/, '𑨫 已花費 $2𑨫 解鎖並裝備「$1」！'],
      [/^✦ Equipped Mind Palace: (.+)$/, '✦ 已裝備心靈宮殿：$1'],
      [/^𑩄 Equipped Starship: (.+)$/, '𑩄 已裝備星艦：$1'],
      [/^Drafted (.+) \((.+)\)!$/, '已輪抽「$1」（$2）！'],
      [/^Purged (.+) from your Run Deck\.$/, '已從旅程牌庫永久移除「$1」。'],
      [/^✦ (.+) added to your Run Deck!$/, '✦「$1」已加入你的旅程牌庫！'],
      [/^(.+) cannot be played on the turn it was drawn \(Sloth\)\.$/, '「$1」受「懈怠」影響，抽到的當回合無法打出。'],
      [/^Requires ≥ 3 Heat to cast Extinction Event!$/, '施放「滅絕事件」需要至少 3 點熱能！'],
      [/^You cannot play in Lane (\d+) two turns in a row \(The Seas\)!$/, '受「深海」規則限制，無法連續兩回合在戰線 $1 出牌！'],
      [/^Not enough cards in hand to Ablate (\d+)!$/, '手牌數量不足，無法執行燒蝕 $1！']
    ];
    for (const [re, rep] of rules) {
      if (re.test(s)) return s.replace(re, rep);
    }
    // General fallback token replacements for unmapped toasts
    return s
      .replace(/\bLane (\d+)\b/g, '戰線 $1')
      .replace(/\bStarlight\b/g, '星光')
      .replace(/\bRun Deck\b/g, '旅程牌庫')
      .replace(/\bDiscard Pile\b/g, '棄牌堆')
      .replace(/\bDraw Pile\b/g, '牌庫')
      .replace(/\bBurn Pile\b/g, '焚毀堆');
  }

  function translateLog(entry) {
    if (currentLang !== 'zh-TW' || !entry) return entry;
    let s = String(entry);
    // High-frequency exact/structured combat log patterns
    const patterns = [
      [/^Duel begins! (.+?) \((.+?)\) vs (.+?) \((.+?)\)\.?/, '對決開始！$1（$2）對決 $3（$4）。'],
      [/^Arena: <b>(.+?)<\/b> — (.+)$/, '競技場：<b>$1</b> — $2'],
      [/^First-Player Handicap: Center Lane (\d+) Epoch Stone shifts (-?\+?\d+) \(toward (You|Rival)\)\.?$/, '先手平衡：中央戰線 $1 紀元石移動 $2（朝向$3）。'],
      [/^<b>(You|Rival)<\/b> plays <b>(.+?)<\/b> in Lane (\d+)/, '<b>$1</b> 在戰線 $3 打出 <b>$2</b>'],
      [/^(You|Rival) played <b>(.+?)<\/b> in Lane (\d+)/, '$1 在戰線 $3 打出 <b>$2</b>'],
      [/^✦ (You|Rival) claimed Lane (\d+)!/, '✦ $1 奪下了戰線 $2！'],
      [/^<b>(You|Rival)<\/b> swept Lane (\d+)/, '<b>$1</b> 清場了戰線 $2'],
      [/^(You|Rival) swept Lane (\d+)/, '$1 清場了戰線 $2'],
      [/^☄ (.+?) Ablates (\d+): \+(\d+) Heat/, '☄ $1 執行燒蝕 $2：+$3 熱能'],
      [/^♫ (.+?) completed <b>(.+?)<\/b> \((.+?)\) — (.+)!$/, '♫ $1 完成了四音旋律 <b>$2</b>（$3）— $4！'],
      [/^♫ (.+?) wove 3-note bridge <b>(.+?)<\/b> \((.+?)\) in Lane (\d+) — (.+)!$/, '♫ $1 在戰線 $4 譜出三音過門 <b>$2</b>（$3）— $5！'],
      [/^𓂍 (.+?)'s Totem of Madness absorbs (\d+) space\(s\) → \+(\d+) Madness/, '𓂍 $1 的瘋狂圖騰吸收 $2 格失地 → +$3 瘋狂'],
      [/^☊ (.+?)'s Periapsis (orbits|wraps) Lane (\d+) → Lane (\d+) \(Push (\d+)\)/, '☊ $1 的近拱點繞行戰線 $3 → 戰線 $4（推進 $5）'],
      [/^✛ (.+?)'s Lagrange Point resonates in Lane (\d+) \(\+1 Push\)!/, '✛ $1 的拉格朗日點在戰線 $2 共鳴（+1 推進）！'],
      [/^𑨛 <b>Duhkha Achieved — (.+?)!<\/b> \(\+35𑨫 bonus armed upon victory\)$/, '𑨛 <b>達成苦諦試煉 — $1！</b>（獲勝時額外 +35𑨫）']
    ];
    for (const [re, rep] of patterns) {
      if (re.test(s)) {
        s = s.replace(re, rep);
        break;
      }
    }
    // Lightweight term polish across all combat log entries
    return s
      .replace(/toward You/g, '朝向我方')
      .replace(/toward Rival/g, '朝向對手')
      .replace(/\bLane (\d+)\b/g, '戰線 $1')
      .replace(/\bEpoch Stone\b/g, '紀元石')
      .replace(/\bPush (\d+)\b/g, '推進 $1')
      .replace(/\bPull (\d+)\b/g, '拉回 $1')
      .replace(/\bHeat\b/g, '熱能')
      .replace(/\bBurnout\b/g, '過熱')
      .replace(/\bMadness\b/g, '瘋狂')
      .replace(/\bAgitation\b/g, '躁動')
      .replace(/\bStorm\b/g, '風暴')
      .replace(/\bFeather\(s\)|Feathers?\b/g, '羽毛')
      .replace(/\bSweep\b/g, '清場')
      .replace(/\bDiscard Pile\b/g, '棄牌堆')
      .replace(/\bBurn Pile\b/g, '焚毀堆')
      .replace(/\bDraw Pile\b/g, '牌庫')
      .replace(/\(Free Action\)/g, '（免費行動）')
      .replace(/\(Unstoppable\)/g, '（勢不可擋）')
      .replace(/<b>You<\/b>/g, '<b>我方</b>')
      .replace(/<b>Rival<\/b>/g, '<b>對手</b>')
      .replace(/\bYour's\b/g, '我方的')
      .replace(/\bRival's\b/g, '對手的');
  }

  function localizeStartMapMeta(metaObj) {
    if (currentLang !== 'zh-TW' || !metaObj) return metaObj;
    const zhDesc = {
      apprentice: '在宗師試煉中證明你的實力！逐一征服宇宙學院的八大試煉學派。',
      freeplay: '帶著你已解鎖的學派進入門檻錦標賽，自訂使魔、遺物與競技場對決。',
      iris: '輪抽多學派混合牌組，沿著七脈輪曼荼羅螺旋前行並挑戰類星體。',
      yggdrasil: '攀登隨機生成的世界樹，跨學派輪抽秘術、銘刻符文並討伐四大巔峰巨獸。',
      celestial: '開啟三包盟友補充包鍛造終極牌組，踏入靜滯囚牢修復宇宙時鐘。',
      auroral: (typeof apprenticeState !== 'undefined' && apprenticeState.celestialDefeated)
        ? '和平 234 年後，三大魔法中樞在浮空群島爭奪原初源力。'
        : '透過天球星圖窺見未來紀元，三大勢力在浮空群島上爭奪原初源力。'
    };
    const zhTitle = {
      apprentice: '☀ 宗師試煉',
      freeplay: '✦ 自由對戰模式',
      iris: '𑩄 凝視虹膜',
      yggdrasil: 'ᛉ 世界樹之境',
      celestial: '❂ 天界主宰',
      auroral: '𐍐 極光之冠'
    };
    Object.keys(metaObj).forEach(k => {
      if (zhTitle[k]) metaObj[k].title = zhTitle[k];
      if (zhDesc[k]) metaObj[k].desc = zhDesc[k];
      if (metaObj[k].badge) metaObj[k].badge = translatePhrase(metaObj[k].badge);
      if (metaObj[k].cta) metaObj[k].cta = translatePhrase(metaObj[k].cta);
    });
    return metaObj;
  }

  function localizeStoryChapters(chapters) {
    if (currentLang !== 'zh-TW' || !Array.isArray(chapters)) return chapters;
    const map = [
      { badge: '第一幕 → 第二幕', title: '宇宙時鐘的裂痕', sub: '加冕為宗師；賢者們派遣你前往觀象台。' },
      { badge: '第二幕 → 第三幕', title: '裂隙彼端的古根', sub: '類星體於曼荼羅核心隕落，顯露出世界樹。' },
      { badge: '第三幕 → 第四幕', title: '靜滯囚牢在前', sub: '於世界樹冠之巔，天穹碎裂成純白靜滯。' },
      { badge: '終章尾聲', title: '宇宙時鐘重歸正軌', sub: '天界主宰隕落；你加冕為日行跡君主。' },
      {
        badge: (typeof apprenticeState !== 'undefined' && apprenticeState.celestialDefeated) ? '234 年後' : '星界預視',
        title: (typeof apprenticeState !== 'undefined' && apprenticeState.celestialDefeated) ? '硬幣的翻面' : '穿過分開的雲海',
        sub: (typeof apprenticeState !== 'undefined' && apprenticeState.celestialDefeated)
          ? '三大魔法中樞進軍極光之冠，爭奪原初源力。'
          : '跨越分開的雲海，無劇透窺見 234 年後的紀元。'
      }
    ];
    return chapters.map((ch, idx) => map[idx] ? { ...ch, ...map[idx] } : ch);
  }

  const storyDomOriginals = new Map();
  function applyStoryDomTranslations() {
    Object.keys(ZH_STORY_DOM).forEach(modalId => {
      const root = document.getElementById(modalId);
      if (!root) return;
      const spec = ZH_STORY_DOM[modalId];
      const badgeEl = root.querySelector('span.rounded-full');
      const titleEl = root.querySelector('h2');
      const bodyEl = root.querySelector('.font-cormorant');
      const keyBase = modalId;
      if (!storyDomOriginals.has(keyBase)) {
        storyDomOriginals.set(keyBase, {
          badge: badgeEl ? badgeEl.innerHTML : null,
          title: titleEl ? titleEl.innerHTML : null,
          body: bodyEl ? bodyEl.innerHTML : null,
          btns: Object.keys(spec.btns || {}).reduce((acc, bid) => {
            const b = document.getElementById(bid);
            if (b) acc[bid] = b.innerHTML;
            return acc;
          }, {})
        });
      }
      const orig = storyDomOriginals.get(keyBase);
      if (currentLang === 'zh-TW') {
        if (badgeEl && spec.badge) badgeEl.innerHTML = spec.badge;
        if (titleEl && spec.title) titleEl.innerHTML = spec.title;
        if (bodyEl && spec.body) bodyEl.innerHTML = spec.body;
        Object.entries(spec.btns || {}).forEach(([bid, html]) => {
          const b = document.getElementById(bid);
          if (b) b.innerHTML = html;
        });
      } else if (orig) {
        if (badgeEl && orig.badge !== null) badgeEl.innerHTML = orig.badge;
        if (titleEl && orig.title !== null) titleEl.innerHTML = orig.title;
        if (bodyEl && orig.body !== null) bodyEl.innerHTML = orig.body;
        Object.entries(orig.btns || {}).forEach(([bid, html]) => {
          const b = document.getElementById(bid);
          if (b) b.innerHTML = html;
        });
      }
    });
  }

  let currentLang = 'en';
  let enSnapshot = null;
  const domOriginals = new Map();
  let observer = null;
  let applyingDom = false;

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function captureEnglishSnapshot() {
    if (enSnapshot) return;
    enSnapshot = {
      SCHOOLS: typeof SCHOOLS !== 'undefined' ? deepClone(SCHOOLS) : null,
      ARENAS: typeof ARENAS !== 'undefined' ? deepClone(ARENAS) : null,
      FAMILIARS: typeof FAMILIARS !== 'undefined' ? deepClone(FAMILIARS) : null,
      COMET_RELICS: typeof COMET_RELICS !== 'undefined' ? deepClone(COMET_RELICS) : null,
      YGG_ITEMS: typeof YGG_ITEMS !== 'undefined' ? deepClone(YGG_ITEMS) : null,
      YGG_SECRET_TRICKS: typeof YGG_SECRET_TRICKS !== 'undefined' ? deepClone(YGG_SECRET_TRICKS) : null,
      YGG_FORGE_RUNE_POOL: typeof YGG_FORGE_RUNE_POOL !== 'undefined' ? deepClone(YGG_FORGE_RUNE_POOL) : null,
      YGG_WELL_TREE_CARDS: typeof YGG_WELL_TREE_CARDS !== 'undefined' ? deepClone(YGG_WELL_TREE_CARDS) : null,
      QUASAR_HISS_TEMPLATES: typeof QUASAR_HISS_TEMPLATES !== 'undefined' ? deepClone(QUASAR_HISS_TEMPLATES) : null,
      QUASAR_RADIANCE_TEMPLATES: typeof QUASAR_RADIANCE_TEMPLATES !== 'undefined' ? deepClone(QUASAR_RADIANCE_TEMPLATES) : null,
      CARD_CONCISE_META: typeof CARD_CONCISE_META !== 'undefined' ? deepClone(CARD_CONCISE_META) : null,
      CARD_KEYWORD_GLOSSARY: typeof CARD_KEYWORD_GLOSSARY !== 'undefined' ? deepClone(CARD_KEYWORD_GLOSSARY) : null,
      YGG_TRIGRAMS: typeof YGG_TRIGRAMS !== 'undefined' ? deepClone(YGG_TRIGRAMS) : null,
      IRIS_INSIGHTS: typeof IRIS_INSIGHTS !== 'undefined' ? deepClone(IRIS_INSIGHTS) : null,
      MOHA_AFFLICTIONS: typeof MOHA_AFFLICTIONS !== 'undefined' ? deepClone(MOHA_AFFLICTIONS) : null,
      IRIS_DUHKHAS: typeof IRIS_DUHKHAS !== 'undefined' ? deepClone(IRIS_DUHKHAS) : null,
      CADENCE_RECIPES: typeof CADENCE_RECIPES !== 'undefined' ? deepClone(CADENCE_RECIPES) : null,
      YGG_BOSS_META: typeof YGG_BOSS_META !== 'undefined' ? deepClone(YGG_BOSS_META) : null,
      AURORAL_FACTIONS: typeof AURORAL_FACTIONS !== 'undefined' ? deepClone(AURORAL_FACTIONS) : null,
      AURORAL_LANDMARKS: typeof AURORAL_LANDMARKS !== 'undefined' ? deepClone(AURORAL_LANDMARKS) : null,
      SCHOOL_BRIEFINGS: typeof SCHOOL_BRIEFINGS !== 'undefined' ? deepClone(SCHOOL_BRIEFINGS) : null,
      SCHOOL_ULTIMATE_GUIDES: typeof SCHOOL_ULTIMATE_GUIDES !== 'undefined' ? deepClone(SCHOOL_ULTIMATE_GUIDES) : null,
      SCHOOL_SIDEBAR_BRIEFINGS: typeof SCHOOL_SIDEBAR_BRIEFINGS !== 'undefined' ? deepClone(SCHOOL_SIDEBAR_BRIEFINGS) : null,
      FIRST_ENCOUNTER_TIPS: typeof FIRST_ENCOUNTER_TIPS !== 'undefined' ? deepClone(FIRST_ENCOUNTER_TIPS) : null,
      IRIS_MIND_PALACES: typeof IRIS_MIND_PALACES !== 'undefined' ? deepClone(IRIS_MIND_PALACES) : null,
      ARCHITECT_STUDY_PALACE: typeof ARCHITECT_STUDY_PALACE !== 'undefined' ? deepClone(ARCHITECT_STUDY_PALACE) : null,
      IRIS_SHIP_SKINS: typeof IRIS_SHIP_SKINS !== 'undefined' ? deepClone(IRIS_SHIP_SKINS) : null,
      ARCHITECT_BARGE_SHIP: typeof ARCHITECT_BARGE_SHIP !== 'undefined' ? deepClone(ARCHITECT_BARGE_SHIP) : null
    };
  }

  function restoreEnglishData() {
    if (!enSnapshot) return;
    if (typeof SCHOOLS !== 'undefined' && enSnapshot.SCHOOLS) {
      Object.keys(enSnapshot.SCHOOLS).forEach(k => {
        const src = enSnapshot.SCHOOLS[k], dst = SCHOOLS[k];
        if (!dst) return;
        dst.name = src.name; dst.element = src.element; dst.grandmaster = src.grandmaster; dst.lore = src.lore;
        (dst.tricks || []).forEach((t, i) => { if (src.tricks[i]) { t.name = src.tricks[i].name; t.text = src.tricks[i].text; } });
      });
    }
    if (typeof ARENAS !== 'undefined' && enSnapshot.ARENAS) {
      Object.keys(enSnapshot.ARENAS).forEach(k => { if (ARENAS[k]) { ARENAS[k].name = enSnapshot.ARENAS[k].name; ARENAS[k].desc = enSnapshot.ARENAS[k].desc; } });
    }
    if (typeof FAMILIARS !== 'undefined' && enSnapshot.FAMILIARS) {
      Object.keys(enSnapshot.FAMILIARS).forEach(k => {
        const src = enSnapshot.FAMILIARS[k], dst = FAMILIARS[k];
        if (!dst) return;
        dst.name = src.name; dst.shortName = src.shortName;
        (dst.cards || []).forEach((c, i) => { if (src.cards[i]) { c.name = src.cards[i].name; c.text = src.cards[i].text; } });
      });
    }
    if (typeof COMET_RELICS !== 'undefined' && enSnapshot.COMET_RELICS) {
      Object.keys(enSnapshot.COMET_RELICS).forEach(k => { if (COMET_RELICS[k]) Object.assign(COMET_RELICS[k], enSnapshot.COMET_RELICS[k]); });
    }
    if (typeof YGG_ITEMS !== 'undefined' && enSnapshot.YGG_ITEMS) {
      Object.keys(enSnapshot.YGG_ITEMS).forEach(k => { if (YGG_ITEMS[k]) Object.assign(YGG_ITEMS[k], enSnapshot.YGG_ITEMS[k]); });
    }
    if (typeof YGG_SECRET_TRICKS !== 'undefined' && enSnapshot.YGG_SECRET_TRICKS) {
      Object.keys(enSnapshot.YGG_SECRET_TRICKS).forEach(sid => {
        (YGG_SECRET_TRICKS[sid] || []).forEach((t, i) => {
          const s = enSnapshot.YGG_SECRET_TRICKS[sid][i];
          if (s) { t.name = s.name; t.text = s.text; }
        });
      });
    }
    if (typeof YGG_FORGE_RUNE_POOL !== 'undefined' && enSnapshot.YGG_FORGE_RUNE_POOL) {
      YGG_FORGE_RUNE_POOL.forEach((r, i) => { if (enSnapshot.YGG_FORGE_RUNE_POOL[i]) Object.assign(r, enSnapshot.YGG_FORGE_RUNE_POOL[i]); });
    }
    if (typeof YGG_WELL_TREE_CARDS !== 'undefined' && enSnapshot.YGG_WELL_TREE_CARDS) {
      YGG_WELL_TREE_CARDS.forEach((c, i) => { if (enSnapshot.YGG_WELL_TREE_CARDS[i]) { c.name = enSnapshot.YGG_WELL_TREE_CARDS[i].name; c.text = enSnapshot.YGG_WELL_TREE_CARDS[i].text; } });
    }
    if (typeof QUASAR_HISS_TEMPLATES !== 'undefined' && enSnapshot.QUASAR_HISS_TEMPLATES) {
      Object.keys(enSnapshot.QUASAR_HISS_TEMPLATES).forEach(k => { if (QUASAR_HISS_TEMPLATES[k]) Object.assign(QUASAR_HISS_TEMPLATES[k], enSnapshot.QUASAR_HISS_TEMPLATES[k]); });
    }
    if (typeof QUASAR_RADIANCE_TEMPLATES !== 'undefined' && enSnapshot.QUASAR_RADIANCE_TEMPLATES) {
      Object.keys(enSnapshot.QUASAR_RADIANCE_TEMPLATES).forEach(k => { if (QUASAR_RADIANCE_TEMPLATES[k]) Object.assign(QUASAR_RADIANCE_TEMPLATES[k], enSnapshot.QUASAR_RADIANCE_TEMPLATES[k]); });
    }
    if (typeof CARD_CONCISE_META !== 'undefined' && enSnapshot.CARD_CONCISE_META) {
      Object.keys(enSnapshot.CARD_CONCISE_META).forEach(k => { if (CARD_CONCISE_META[k]) Object.assign(CARD_CONCISE_META[k], deepClone(enSnapshot.CARD_CONCISE_META[k])); });
    }
    if (typeof CARD_KEYWORD_GLOSSARY !== 'undefined' && enSnapshot.CARD_KEYWORD_GLOSSARY) {
      Object.keys(enSnapshot.CARD_KEYWORD_GLOSSARY).forEach(k => { if (CARD_KEYWORD_GLOSSARY[k]) Object.assign(CARD_KEYWORD_GLOSSARY[k], enSnapshot.CARD_KEYWORD_GLOSSARY[k]); });
    }
    if (typeof YGG_TRIGRAMS !== 'undefined' && enSnapshot.YGG_TRIGRAMS) {
      Object.keys(enSnapshot.YGG_TRIGRAMS).forEach(k => { if (YGG_TRIGRAMS[k]) Object.assign(YGG_TRIGRAMS[k], enSnapshot.YGG_TRIGRAMS[k]); });
    }
    if (typeof IRIS_INSIGHTS !== 'undefined' && enSnapshot.IRIS_INSIGHTS) {
      IRIS_INSIGHTS.forEach((x, i) => { if (enSnapshot.IRIS_INSIGHTS[i]) Object.assign(x, enSnapshot.IRIS_INSIGHTS[i]); });
    }
    if (typeof MOHA_AFFLICTIONS !== 'undefined' && enSnapshot.MOHA_AFFLICTIONS) {
      Object.keys(enSnapshot.MOHA_AFFLICTIONS).forEach(k => { if (MOHA_AFFLICTIONS[k]) Object.assign(MOHA_AFFLICTIONS[k], enSnapshot.MOHA_AFFLICTIONS[k]); });
    }
    if (typeof IRIS_DUHKHAS !== 'undefined' && enSnapshot.IRIS_DUHKHAS) {
      IRIS_DUHKHAS.forEach((x, i) => { if (enSnapshot.IRIS_DUHKHAS[i]) Object.assign(x, enSnapshot.IRIS_DUHKHAS[i]); });
    }
    if (typeof CADENCE_RECIPES !== 'undefined' && enSnapshot.CADENCE_RECIPES) {
      CADENCE_RECIPES.forEach((x, i) => { if (enSnapshot.CADENCE_RECIPES[i]) Object.assign(x, enSnapshot.CADENCE_RECIPES[i]); });
    }
    if (typeof YGG_BOSS_META !== 'undefined' && enSnapshot.YGG_BOSS_META) {
      Object.keys(enSnapshot.YGG_BOSS_META).forEach(k => { if (YGG_BOSS_META[k]) Object.assign(YGG_BOSS_META[k], enSnapshot.YGG_BOSS_META[k]); });
    }
    if (typeof AURORAL_FACTIONS !== 'undefined' && enSnapshot.AURORAL_FACTIONS) {
      Object.keys(enSnapshot.AURORAL_FACTIONS).forEach(k => { if (AURORAL_FACTIONS[k]) Object.assign(AURORAL_FACTIONS[k], enSnapshot.AURORAL_FACTIONS[k]); });
    }
    if (typeof AURORAL_LANDMARKS !== 'undefined' && enSnapshot.AURORAL_LANDMARKS) {
      Object.keys(enSnapshot.AURORAL_LANDMARKS).forEach(k => { if (AURORAL_LANDMARKS[k]) Object.assign(AURORAL_LANDMARKS[k], enSnapshot.AURORAL_LANDMARKS[k]); });
    }
    if (typeof SCHOOL_BRIEFINGS !== 'undefined' && enSnapshot.SCHOOL_BRIEFINGS) {
      Object.keys(enSnapshot.SCHOOL_BRIEFINGS).forEach(k => { if (SCHOOL_BRIEFINGS[k]) Object.assign(SCHOOL_BRIEFINGS[k], deepClone(enSnapshot.SCHOOL_BRIEFINGS[k])); });
    }
    if (typeof SCHOOL_ULTIMATE_GUIDES !== 'undefined' && enSnapshot.SCHOOL_ULTIMATE_GUIDES) {
      Object.keys(enSnapshot.SCHOOL_ULTIMATE_GUIDES).forEach(k => { if (SCHOOL_ULTIMATE_GUIDES[k]) Object.assign(SCHOOL_ULTIMATE_GUIDES[k], enSnapshot.SCHOOL_ULTIMATE_GUIDES[k]); });
    }
    if (typeof SCHOOL_SIDEBAR_BRIEFINGS !== 'undefined' && enSnapshot.SCHOOL_SIDEBAR_BRIEFINGS) {
      Object.keys(enSnapshot.SCHOOL_SIDEBAR_BRIEFINGS).forEach(k => { if (SCHOOL_SIDEBAR_BRIEFINGS[k]) Object.assign(SCHOOL_SIDEBAR_BRIEFINGS[k], enSnapshot.SCHOOL_SIDEBAR_BRIEFINGS[k]); });
    }
    if (typeof FIRST_ENCOUNTER_TIPS !== 'undefined' && enSnapshot.FIRST_ENCOUNTER_TIPS) {
      Object.keys(enSnapshot.FIRST_ENCOUNTER_TIPS).forEach(k => { if (FIRST_ENCOUNTER_TIPS[k]) Object.assign(FIRST_ENCOUNTER_TIPS[k], enSnapshot.FIRST_ENCOUNTER_TIPS[k]); });
    }
    if (typeof IRIS_MIND_PALACES !== 'undefined' && enSnapshot.IRIS_MIND_PALACES) {
      IRIS_MIND_PALACES.forEach((p, i) => { if (enSnapshot.IRIS_MIND_PALACES[i]) Object.assign(p, enSnapshot.IRIS_MIND_PALACES[i]); });
    }
    if (typeof ARCHITECT_STUDY_PALACE !== 'undefined' && enSnapshot.ARCHITECT_STUDY_PALACE) {
      Object.assign(ARCHITECT_STUDY_PALACE, enSnapshot.ARCHITECT_STUDY_PALACE);
    }
    if (typeof IRIS_SHIP_SKINS !== 'undefined' && enSnapshot.IRIS_SHIP_SKINS) {
      IRIS_SHIP_SKINS.forEach((s, i) => { if (enSnapshot.IRIS_SHIP_SKINS[i]) Object.assign(s, enSnapshot.IRIS_SHIP_SKINS[i]); });
    }
    if (typeof ARCHITECT_BARGE_SHIP !== 'undefined' && enSnapshot.ARCHITECT_BARGE_SHIP) {
      Object.assign(ARCHITECT_BARGE_SHIP, enSnapshot.ARCHITECT_BARGE_SHIP);
    }
  }

  function applyZhData() {
    if (typeof SCHOOLS !== 'undefined') {
      Object.keys(ZH_SCHOOLS).forEach(k => {
        const z = ZH_SCHOOLS[k], dst = SCHOOLS[k];
        if (!dst) return;
        if (z.name) dst.name = z.name;
        if (z.element) dst.element = z.element;
        if (z.grandmaster) dst.grandmaster = z.grandmaster;
        if (z.lore) dst.lore = z.lore;
        if (z.tricks && Array.isArray(dst.tricks)) {
          dst.tricks.forEach(t => {
            const zt = z.tricks[t.id];
            if (zt) { t.name = zt.name; t.text = zt.text; }
          });
        }
      });
    }
    if (typeof ARENAS !== 'undefined') {
      Object.keys(ZH_ARENAS).forEach(k => { if (ARENAS[k]) Object.assign(ARENAS[k], ZH_ARENAS[k]); });
    }
    if (typeof FAMILIARS !== 'undefined') {
      Object.keys(ZH_FAMILIARS).forEach(k => {
        const z = ZH_FAMILIARS[k], dst = FAMILIARS[k];
        if (!dst) return;
        dst.name = z.name; dst.shortName = z.shortName;
        (dst.cards || []).forEach(c => { if (z.cards[c.id]) { c.name = z.cards[c.id].name; c.text = z.cards[c.id].text; } });
      });
    }
    if (typeof COMET_RELICS !== 'undefined') {
      Object.keys(ZH_COMET_RELICS).forEach(k => { if (COMET_RELICS[k]) Object.assign(COMET_RELICS[k], ZH_COMET_RELICS[k]); });
    }
    if (typeof YGG_ITEMS !== 'undefined') {
      Object.keys(ZH_YGG_ITEMS).forEach(k => { if (YGG_ITEMS[k]) Object.assign(YGG_ITEMS[k], ZH_YGG_ITEMS[k]); });
    }
    if (typeof YGG_SECRET_TRICKS !== 'undefined') {
      Object.keys(YGG_SECRET_TRICKS).forEach(sid => {
        (YGG_SECRET_TRICKS[sid] || []).forEach(t => {
          if (ZH_YGG_SECRETS[t.id]) { t.name = ZH_YGG_SECRETS[t.id].name; t.text = ZH_YGG_SECRETS[t.id].text; }
        });
      });
    }
    if (typeof YGG_FORGE_RUNE_POOL !== 'undefined') {
      YGG_FORGE_RUNE_POOL.forEach(r => { if (ZH_FORGE_RUNES[r.id]) Object.assign(r, ZH_FORGE_RUNES[r.id]); });
    }
    if (typeof YGG_WELL_TREE_CARDS !== 'undefined') {
      YGG_WELL_TREE_CARDS.forEach(c => { if (ZH_TREE_CARDS[c.id]) Object.assign(c, ZH_TREE_CARDS[c.id]); });
    }
    if (typeof QUASAR_HISS_TEMPLATES !== 'undefined') {
      Object.keys(QUASAR_HISS_TEMPLATES).forEach(k => { if (ZH_QUASAR_INJECTED[k]) Object.assign(QUASAR_HISS_TEMPLATES[k], ZH_QUASAR_INJECTED[k]); });
    }
    if (typeof QUASAR_RADIANCE_TEMPLATES !== 'undefined') {
      Object.keys(QUASAR_RADIANCE_TEMPLATES).forEach(k => { if (ZH_QUASAR_INJECTED[k]) Object.assign(QUASAR_RADIANCE_TEMPLATES[k], ZH_QUASAR_INJECTED[k]); });
    }
    if (typeof CARD_CONCISE_META !== 'undefined') {
      Object.keys(ZH_CONCISE).forEach(k => {
        if (!CARD_CONCISE_META[k]) return;
        const z = ZH_CONCISE[k];
        if (z.short) CARD_CONCISE_META[k].short = z.short;
        if (z.traits) CARD_CONCISE_META[k].traits = [...z.traits];
      });
    }
    if (typeof CARD_KEYWORD_GLOSSARY !== 'undefined') {
      Object.keys(ZH_KEYWORDS).forEach(k => { if (CARD_KEYWORD_GLOSSARY[k]) Object.assign(CARD_KEYWORD_GLOSSARY[k], ZH_KEYWORDS[k]); });
    }
    if (typeof YGG_TRIGRAMS !== 'undefined') {
      Object.keys(ZH_TRIGRAMS).forEach(k => { if (YGG_TRIGRAMS[k]) Object.assign(YGG_TRIGRAMS[k], ZH_TRIGRAMS[k]); });
    }
    if (typeof IRIS_INSIGHTS !== 'undefined') {
      IRIS_INSIGHTS.forEach(x => { if (ZH_INSIGHTS[x.id]) Object.assign(x, ZH_INSIGHTS[x.id]); });
    }
    if (typeof MOHA_AFFLICTIONS !== 'undefined') {
      Object.keys(ZH_MOHA).forEach(k => { if (MOHA_AFFLICTIONS[k]) Object.assign(MOHA_AFFLICTIONS[k], ZH_MOHA[k]); });
    }
    if (typeof IRIS_DUHKHAS !== 'undefined') {
      IRIS_DUHKHAS.forEach(x => { if (ZH_DUHKHAS[x.id]) Object.assign(x, ZH_DUHKHAS[x.id]); });
    }
    if (typeof CADENCE_RECIPES !== 'undefined') {
      CADENCE_RECIPES.forEach(x => { if (ZH_CADENCE_RECIPES[x.key]) Object.assign(x, ZH_CADENCE_RECIPES[x.key]); });
    }
    if (typeof YGG_BOSS_META !== 'undefined') {
      Object.keys(ZH_YGG_BOSS).forEach(k => { if (YGG_BOSS_META[k]) Object.assign(YGG_BOSS_META[k], ZH_YGG_BOSS[k]); });
    }
    if (typeof AURORAL_FACTIONS !== 'undefined') {
      Object.keys(ZH_AURORAL_FACTIONS).forEach(k => { if (AURORAL_FACTIONS[k]) Object.assign(AURORAL_FACTIONS[k], ZH_AURORAL_FACTIONS[k]); });
    }
    if (typeof AURORAL_LANDMARKS !== 'undefined') {
      Object.keys(ZH_AURORAL_LANDMARKS).forEach(k => { if (AURORAL_LANDMARKS[k]) Object.assign(AURORAL_LANDMARKS[k], ZH_AURORAL_LANDMARKS[k]); });
    }
    if (typeof SCHOOL_BRIEFINGS !== 'undefined') {
      Object.keys(ZH_SCHOOL_BRIEFINGS).forEach(k => {
        if (!SCHOOL_BRIEFINGS[k]) return;
        SCHOOL_BRIEFINGS[k].identity = ZH_SCHOOL_BRIEFINGS[k].identity;
        SCHOOL_BRIEFINGS[k].tips = [...ZH_SCHOOL_BRIEFINGS[k].tips];
      });
    }
    if (typeof SCHOOL_ULTIMATE_GUIDES !== 'undefined') {
      Object.keys(ZH_ULTIMATE_GUIDES).forEach(k => { if (SCHOOL_ULTIMATE_GUIDES[k]) Object.assign(SCHOOL_ULTIMATE_GUIDES[k], ZH_ULTIMATE_GUIDES[k]); });
    }
    if (typeof SCHOOL_SIDEBAR_BRIEFINGS !== 'undefined') {
      Object.keys(ZH_SIDEBAR_BRIEFINGS).forEach(k => { if (SCHOOL_SIDEBAR_BRIEFINGS[k]) Object.assign(SCHOOL_SIDEBAR_BRIEFINGS[k], ZH_SIDEBAR_BRIEFINGS[k]); });
    }
    if (typeof FIRST_ENCOUNTER_TIPS !== 'undefined') {
      Object.keys(ZH_FIRST_ENCOUNTER_TIPS).forEach(k => { if (FIRST_ENCOUNTER_TIPS[k]) Object.assign(FIRST_ENCOUNTER_TIPS[k], ZH_FIRST_ENCOUNTER_TIPS[k]); });
    }
    if (typeof IRIS_MIND_PALACES !== 'undefined') {
      IRIS_MIND_PALACES.forEach(p => { if (ZH_MIND_PALACES[p.id]) Object.assign(p, ZH_MIND_PALACES[p.id]); });
    }
    if (typeof ARCHITECT_STUDY_PALACE !== 'undefined' && ZH_MIND_PALACES.mp_architects_study) {
      Object.assign(ARCHITECT_STUDY_PALACE, ZH_MIND_PALACES.mp_architects_study);
    }
    if (typeof IRIS_SHIP_SKINS !== 'undefined') {
      IRIS_SHIP_SKINS.forEach(s => { if (ZH_SHIP_SKINS[s.id]) Object.assign(s, ZH_SHIP_SKINS[s.id]); });
    }
    if (typeof ARCHITECT_BARGE_SHIP !== 'undefined' && ZH_SHIP_SKINS.architects_barge) {
      Object.assign(ARCHITECT_BARGE_SHIP, ZH_SHIP_SKINS.architects_barge);
    }
  }

  function lookupCardTemplate(card, lang) {
    if (!card || !card.id) return null;
    if (lang === 'zh-TW') {
      if (BASIC_CARD_ZH[card.id]) return BASIC_CARD_ZH[card.id];
      if (ZH_QUASAR_INJECTED[card.id]) return ZH_QUASAR_INJECTED[card.id];
      if (ZH_TREE_CARDS[card.id]) return ZH_TREE_CARDS[card.id];
      if (ZH_YGG_SECRETS[card.id]) return ZH_YGG_SECRETS[card.id];
      for (const s of Object.values(ZH_SCHOOLS)) {
        if (s.tricks && s.tricks[card.id]) return s.tricks[card.id];
      }
      for (const f of Object.values(ZH_FAMILIARS)) {
        if (f.cards && f.cards[card.id]) return f.cards[card.id];
      }
      return null;
    } else if (enSnapshot) {
      if (card.id === 'bm_push1') return { name: 'Push 1', text: 'Basic Move. Push the Epoch Stone 1 space toward your opponent.' };
      if (card.id === 'bm_push2') return { name: 'Push 2', text: 'Basic Move. Push the Epoch Stone 2 spaces toward your opponent.' };
      if (card.id === 'bm_push3') return { name: 'Push 3', text: 'Basic Move. Push the Epoch Stone 3 spaces toward your opponent.' };
      if (enSnapshot.QUASAR_HISS_TEMPLATES && enSnapshot.QUASAR_HISS_TEMPLATES[card.id]) return enSnapshot.QUASAR_HISS_TEMPLATES[card.id];
      if (enSnapshot.QUASAR_RADIANCE_TEMPLATES && enSnapshot.QUASAR_RADIANCE_TEMPLATES[card.id]) return enSnapshot.QUASAR_RADIANCE_TEMPLATES[card.id];
      if (enSnapshot.YGG_WELL_TREE_CARDS) {
        const tc = enSnapshot.YGG_WELL_TREE_CARDS.find(x => x.id === card.id);
        if (tc) return tc;
      }
      if (enSnapshot.YGG_SECRET_TRICKS) {
        for (const arr of Object.values(enSnapshot.YGG_SECRET_TRICKS)) {
          const st = arr.find(x => x.id === card.id);
          if (st) return st;
        }
      }
      if (enSnapshot.SCHOOLS) {
        for (const s of Object.values(enSnapshot.SCHOOLS)) {
          const t = (s.tricks || []).find(x => x.id === card.id);
          if (t) return t;
        }
      }
      if (enSnapshot.FAMILIARS) {
        for (const f of Object.values(enSnapshot.FAMILIARS)) {
          const fc = (f.cards || []).find(x => x.id === card.id);
          if (fc) return fc;
        }
      }
      return null;
    }
    return null;
  }

  function syncCardArray(arr, lang) {
    if (!Array.isArray(arr)) return;
    arr.forEach(c => {
      if (!c) return;
      const tpl = lookupCardTemplate(c, lang);
      if (tpl) {
        c.name = tpl.name;
        c.text = tpl.text;
      }
    });
  }

  function syncActiveGameCards() {
    if (typeof G !== 'undefined' && G) {
      ['player', 'rival'].forEach(pk => {
        const p = G.players && G.players[pk];
        if (!p) return;
        syncCardArray(p.deck, currentLang);
        syncCardArray(p.hand, currentLang);
        syncCardArray(p.discard, currentLang);
        syncCardArray(p.burn, currentLang);
      });
      if (Array.isArray(G.lanes)) {
        G.lanes.forEach(l => {
          if (l && l.locked) {
            syncCardArray(l.locked.player, currentLang);
            syncCardArray(l.locked.rival, currentLang);
          }
        });
      }
    }
    if (typeof yggRun !== 'undefined' && yggRun && Array.isArray(yggRun.deck)) {
      syncCardArray(yggRun.deck, currentLang);
    }
    if (typeof irisRun !== 'undefined' && irisRun && Array.isArray(irisRun.deck)) {
      syncCardArray(irisRun.deck, currentLang);
    }
  }

  function translatePhrase(str) {
    if (currentLang !== 'zh-TW' || !str) return str;
    const trimmed = str.trim();
    if (!trimmed) return str;
    if (PHRASE_ZH[trimmed]) return str.replace(trimmed, PHRASE_ZH[trimmed]);
    if (TIER_MAP_ZH[trimmed]) return str.replace(trimmed, TIER_MAP_ZH[trimmed]);
    for (let i = 0; i < REGEX_ZH.length; i++) {
      const [re, rep] = REGEX_ZH[i];
      if (re.test(trimmed)) return str.replace(trimmed, trimmed.replace(re, rep));
    }
    return str;
  }

  function walkAndTranslateTextNodes(root) {
    if (!root || currentLang !== 'zh-TW') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') continue;
      const raw = node.nodeValue;
      if (!raw || !/[A-Za-z]/.test(raw)) continue;
      const tr = translatePhrase(raw);
      if (tr !== raw) {
        if (!parent.dataset.enOrig && parent.childNodes.length === 1) {
          parent.dataset.enOrig = raw;
        }
        node.nodeValue = tr;
      }
    }
  }

  function applyDomTranslations() {
    applyingDom = true;
    try {
      Object.keys(DOM_ZH).forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (!domOriginals.has(id)) domOriginals.set(id, el.innerHTML);
        el.innerHTML = currentLang === 'zh-TW' ? DOM_ZH[id] : domOriginals.get(id);
      });

      if (currentLang === 'zh-TW') {
        walkAndTranslateTextNodes(document.body);
      } else {
        document.querySelectorAll('[data-en-orig]').forEach(el => {
          if (el.childNodes.length === 1 && el.firstChild.nodeType === 3) {
            el.firstChild.nodeValue = el.dataset.enOrig;
          }
          delete el.dataset.enOrig;
        });
      }

      applyStoryDomTranslations();
      const startBtn = document.getElementById('btn-start-lang');
      if (startBtn) {
        startBtn.textContent = currentLang === 'zh-TW' ? '🌐 English' : '🌐 繁體中文';
      }
      document.querySelectorAll('#opt-lang-group [data-opt-lang]').forEach(btn => {
        btn.classList.toggle('opt-active', btn.dataset.optLang === currentLang);
      });
    } finally {
      applyingDom = false;
    }
  }

  function ensureObserver() {
    if (observer || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver(muts => {
      if (applyingDom || currentLang !== 'zh-TW') return;
      applyingDom = true;
      try {
        for (const m of muts) {
          if (m.type === 'characterData' && m.target && m.target.nodeType === 3) {
            const tr = translatePhrase(m.target.nodeValue);
            if (tr !== m.target.nodeValue) m.target.nodeValue = tr;
          } else if (m.type === 'childList') {
            m.addedNodes.forEach(n => {
              if (n.nodeType === 3) {
                const tr = translatePhrase(n.nodeValue);
                if (tr !== n.nodeValue) n.nodeValue = tr;
              } else if (n.nodeType === 1) {
                walkAndTranslateTextNodes(n);
              }
            });
          }
        }
      } finally {
        applyingDom = false;
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function refreshVisibleScreen() {
    const isVis = (id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    };
    if (isVis('start-screen') && typeof openStartScreen === 'function') openStartScreen();
    else if (isVis('ladder-screen') && typeof openTrialLadder === 'function') openTrialLadder();
    else if (isVis('modal-setup') && typeof initSetupModal === 'function') initSetupModal();
    else if (isVis('yggdrasil-start-screen') && typeof openYggdrasilStartScreen === 'function') openYggdrasilStartScreen();
    else if (isVis('yggdrasil-map-screen') && typeof openYggdrasilMap === 'function') openYggdrasilMap();
    else if (isVis('iris-dzongkha-screen') && typeof renderIrisDzongkha === 'function') renderIrisDzongkha();
    else if (isVis('iris-map-screen') && typeof openIrisStarMap === 'function') openIrisStarMap();
    else if (isVis('auroral-map-screen') && typeof openAuroralMapScreen === 'function') openAuroralMapScreen();
    else if (typeof G !== 'undefined' && G && typeof renderArena === 'function') renderArena();
  }

  function setLang(lang, persist = true) {
    captureEnglishSnapshot();
    currentLang = (lang === 'zh-TW') ? 'zh-TW' : 'en';
    document.documentElement.lang = currentLang === 'zh-TW' ? 'zh-Hant-TW' : 'en';
    document.body.classList.toggle('lang-zh-tw', currentLang === 'zh-TW');

    if (currentLang === 'zh-TW') applyZhData();
    else restoreEnglishData();

    syncActiveGameCards();
    applyDomTranslations();
    ensureObserver();

    if (persist && typeof gameOptions !== 'undefined') {
      gameOptions.language = currentLang;
      if (typeof saveGameOptions === 'function') saveGameOptions();
    }
    refreshVisibleScreen();
    // Re-apply once after re-render so newly rendered DOM nodes get caught cleanly
    if (currentLang === 'zh-TW') {
      requestAnimationFrame(() => applyDomTranslations());
    }
  }

  window.I18N = {
    getLang: () => currentLang,
    isZh: () => currentLang === 'zh-TW',
    setLang,
    t: translatePhrase,
    tier: (t) => (currentLang === 'zh-TW' && TIER_MAP_ZH[t]) ? TIER_MAP_ZH[t] : t,
    basicCard: (id, fallbackName, fallbackText) => {
      if (currentLang === 'zh-TW' && BASIC_CARD_ZH[id]) return BASIC_CARD_ZH[id];
      return { name: fallbackName, text: fallbackText };
    },
    applyDom: applyDomTranslations,
    syncActiveGameCards,
    translatePrompt,
    translateToast,
    translateLog,
    localizeStartMapMeta,
    localizeStoryChapters,
    getKoans: () => (currentLang === 'zh-TW' ? [...ZH_KOANS] : null),
    getFieldGuide: (mode) => (currentLang === 'zh-TW' && ZH_FIELD_GUIDES[mode] ? ZH_FIELD_GUIDES[mode] : null),
    getAuroralInterlude: (isChronicle) => (currentLang === 'zh-TW' ? getAuroralInterludeZh(isChronicle) : null)
  };
})();
