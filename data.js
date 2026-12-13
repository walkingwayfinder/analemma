/* ANALEMMA v1.8.7 — static game data. */

    const SCHOOLS = {
      perihelion: {
        id: 'perihelion',
        name: 'School Perihelion',
        element: 'Solar',
        symbol: '☀',
        color: '#ff8c38',
        grandmaster: 'Iskandar of Bactria',
        lore: 'The Bruiser. Brutally straightforward and resilient. Plants its feet, locks tokens, and applies undeniable solar force.',
        tricks: [
          { id: 'p_dawn_hold', name: "Dawn's Hold", tier: 'Weak', copies: 2, basePush: 1, text: "Push 1. Your opponent cannot push this lane's token toward you during their next turn." },
          { id: 'p_high_noon', name: 'High Noon', tier: 'Weak', copies: 2, basePush: 1, sweepWeight: 2, text: "Push 1. This card counts as two cards toward this lane's sweep threshold." },
          { id: 'p_rising_sun', name: 'Rising Sun', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2. If the token is currently on your half of the board (you are losing this lane), Push 3 instead.' },
          { id: 'p_core_eruption', name: 'Core Eruption', tier: 'Strong', copies: 2, basePush: 3, unstoppable: true, text: 'Push 3. This push cannot be reduced, canceled, or redirected by opponent Tricks.' },
          { id: 'p_prominence', name: 'Prominence', tier: 'Strong', copies: 2, basePush: 1, text: "Push 1. While locked in this lane, push this lane's token 1 space toward your opponent at the start of each of your turns." },
          { id: 'p_eclipse', name: 'Eclipse', tier: 'Ultimate', copies: 1, basePush: 0, text: "Push 0. The token's position is locked. Neither player can move it until the Eclipse owner sweeps this lane." }
        ]
      },
      crescent: {
        id: 'crescent',
        name: 'School Crescent',
        element: 'Lunar',
        symbol: '☽',
        color: '#38d9ff',
        grandmaster: 'Soraya of Shiraz',
        lore: 'The Aikido Master. Reactive and punishing. Turns opponent momentum against them across neighboring lanes.',
        tricks: [
          { id: 'c_ebb_flow', name: 'Ebb and Flow', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. If your opponent pushes this lane on their next turn, at the start of your next turn Push any other active lane equal to the distance they pushed (max 3).' },
          { id: 'c_waning_phase', name: 'Waning Phase', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. The next card your opponent plays in this lane with Push 3 or more has its Push reduced by 2 (Tricks included).' },
          { id: 'c_spring_tide', name: 'Spring Tide', tier: 'Medium', copies: 1, basePush: 0, text: 'Push 0. Choose an adjacent active lane: Pull 1 here to Push 3 there (or Push 4 if your opponent played here last turn).' },
          { id: 'c_waxing_strike', name: 'Waxing Strike', tier: 'Strong', copies: 2, basePush: 0, text: "Push equal to the actual distance your opponent's last card moved the Epoch Stone in this lane (min 2, max 5)." },
          { id: 'c_tidal_undertow', name: 'Tidal Undertow', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. If you are losing this lane, Push +1 additional space for every 2 spaces you are behind.' },
          { id: 'c_blood_moon', name: 'Blood Moon Reversal', tier: 'Ultimate', copies: 1, basePush: 0, text: 'Push 0. Move the token in this lane to the exact mirrored space on the opposite side of the board (if the token is already at 0 or on your opponent\'s half, Push 2 instead).' }
        ]
      },
      luminary: {
        id: 'luminary',
        name: 'School Luminary',
        element: 'Stellar',
        symbol: '✦',
        color: '#651FFF',
        grandmaster: "Wei of Chang'an",
        lore: 'The Grid Builder. Constellations and horizontal row adjacency across neighboring lanes for cascading synergy.',
        tricks: [
          { id: 'l_binary_star', name: 'Binary Star', tier: 'Weak', copies: 2, basePush: 1, straddle: true, text: "Straddles this lane and an adjacent active lane where available (still playable solo if no adjacent lane is active), pushes each +1, counts as 1 toward Sweep, and clears independently." },
          { id: 'l_parallax', name: 'Parallax', tier: 'Weak', copies: 2, basePush: 1, text: "Push 1, plus the printed base Push of the strongest adjacent card in the same Row (max +2, Basic Moves included)." },
          { id: 'l_astral_resonance', name: 'Astral Resonance', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2 here, and Push 1 in each adjacent active lane where you have a card in the same Row.' },
          { id: 'l_galactic_equator', name: 'Galactic Equator', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2, plus +1 Push for every other card of yours in the same Row across all active lanes.' },
          { id: 'l_asterism', name: 'Asterism', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2, and place an Ephemeral Star (Push 1, disappears on Sweep) in an adjacent active lane of your choice.' },
          { id: 'l_syzygy', name: 'Syzygy', tier: 'Ultimate', copies: 1, basePush: 0, text: 'Place an Ephemeral Star (Push 1, disappears on Sweep) in every other active lane. Then Push this lane +2 for every Ephemeral Star card in adjacent lanes.' }
        ]
      },
      bolide: {
        id: 'bolide',
        name: 'School Bolide',
        element: 'Meteor',
        symbol: '☄',
        color: '#ff4757',
        grandmaster: 'Vikram of Gujarat',
        lore: 'The Berserker. Starts with 3 Heat to fuel explosive plays (up to 2 Heat per card), then recharges via Ablate (discard & stacking Burnout that cools by 1 per turn).',
        tricks: [
          { id: 'b_ablative_surge', name: 'Ablative Surge', tier: 'Weak', copies: 2, basePush: 2, text: 'Push 2. Ablate 1 (+1 Heat, discard 1 card, +1 Burnout).' },
          { id: 'b_friction_flare', name: 'Friction Flare', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. If you have 3 or fewer cards in hand, Push 2 instead.' },
          { id: 'b_impact_crater', name: 'Impact Crater', tier: 'Medium', copies: 1, basePush: 0, sweepWeight: 2, text: 'Pull 1. Counts as 2 toward Sweep. While locked here, Ablate cards played in this lane gain double Heat.' },
          { id: 'b_terminal_velocity', name: 'Terminal Velocity', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. If you have 3 or fewer cards in hand, Push 4 instead.' },
          { id: 'b_kinetic_energy', name: 'Kinetic Energy', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. Ablate 2 (+2 Heat, discard 2 cards, +2 Burnout).' },
          { id: 'b_extinction_event', name: 'Extinction Event', tier: 'Ultimate', copies: 1, basePush: 0, text: 'Requires ≥ 3 Heat. Spend all Heat (ignoring the 2-Heat cap) to Push 2 per Heat spent. If you capture the lane this way, leave an Impact Crater in an adjacent active lane.' }
        ]
      },
      nimbus: {
        id: 'nimbus',
        name: 'School Nimbus',
        element: 'Cloud',
        symbol: '☁',
        color: '#2ed573',
        grandmaster: 'Anawrahta of Bagan',
        lore: 'The Coming Storm. Builds intense barometric card weight inside a lane to unleash massive fulminations.',
        tricks: [
          { id: 'n_cumulus_swell', name: 'Cumulus Swell', tier: 'Weak', copies: 2, basePush: 1, nimbusX: 3, sweepWeight: 1, text: 'Push 1. Adds 3 Storm in this lane.' },
          { id: 'n_static_discharge', name: 'Static Discharge', tier: 'Weak', copies: 2, basePush: 1, nimbusX: 2, sweepWeight: 0, text: 'Push 1. Adds 2 Storm. Does not count toward Sweep.' },
          { id: 'n_high_pressure_zone', name: 'High Pressure Zone', tier: 'Medium', copies: 1, basePush: 1, nimbusX: 2, sweepWeight: 1, text: 'Push 1. Adds 2 Storm. Increase your Sweep threshold in this lane by 3.' },
          { id: 'n_fulmination', name: 'Fulmination', tier: 'Strong', copies: 2, basePush: 0, nimbusX: 1, sweepWeight: 1, text: 'Add 1 Storm. Push equal to your Storm in this lane (including this card).' },
          { id: 'n_wind_shear', name: 'Wind Shear', tier: 'Strong', copies: 2, basePush: 1, nimbusX: 0, sweepWeight: 1, text: 'Push 1, plus +1 Push for each rival card locked in this lane.' },
          { id: 'n_supercell', name: 'Supercell', tier: 'Ultimate', copies: 1, basePush: 0, nimbusX: 0, sweepWeight: 1, text: 'Push equal to your Storm plus all rival cards locked in this lane.' }
        ]
      },
      entropy: {
        id: 'entropy',
        name: 'School Entropy',
        element: 'Void',
        symbol: '◈',
        color: '#eccc68',
        grandmaster: 'Bayan of the Tarim Basin',
        lore: 'The Rule Breaker. Manipulates sweep thresholds to trap enemy cards on the board while accelerating deck cycling.',
        tricks: [
          { id: 'e_time_dilation', name: 'Time Dilation', tier: 'Weak', copies: 2, basePush: 1, text: "Push 1. As long as this card remains locked in this lane, your opponent's sweep threshold here is increased by 1. If your opponent has 3 or more cards locked in this lane, Push 2 instead." },
          { id: 'e_singularity', name: 'Singularity', tier: 'Weak', copies: 2, basePush: 1, text: "Push 1. As long as this card remains locked in this lane, your sweep threshold here is decreased by 1. When you sweep this lane, push this lane's token 1 space toward your opponent." },
          { id: 'e_quantum_tunnel', name: 'Quantum Tunnel', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2. You may immediately trigger a sweep for yourself in this lane, regardless of your current card count. If you swept 3 or more cards this way, Push +1 more.' },
          { id: 'e_event_horizon', name: 'Event Horizon', tier: 'Strong', copies: 2, basePush: 2, text: "Push 2. As long as this card remains locked in this lane, your opponent's sweep threshold is set to 7 (stacks with Time Dilation), and at the start of each of your turns, if they have 5 or more cards locked here, push this lane's token 1 space toward your opponent." },
          { id: 'e_false_vacuum', name: 'False Vacuum', tier: 'Strong', copies: 2, basePush: 2, text: "Push 2. Whenever either player sweeps this lane while this card is locked here (including the sweep that clears it), push this lane's token 2 spaces toward your opponent." },
          { id: 'e_the_void', name: 'The Void', tier: 'Ultimate', copies: 1, basePush: 1, text: "Push 1. Remove the sweep threshold for your opponent in this lane while this card is locked here. When you sweep this card, push this lane's token 1 space toward your opponent for each of their cards locked here (up to 4), then your opponent sweeps this lane." }
        ]
      },
      umbra: {
        id: 'umbra',
        name: 'School Umbra',
        element: 'Shadow',
        symbol: '◐',
        color: '#e27d8e',
        grandmaster: 'Shaqilath of Petra',
        lore: 'The Tactician & Trickster. Walls off lanes with visible Mines, punishes pivots with hidden Mirages, and swaps Epoch Stones across the board.',
        tricks: [
          { id: 'u_canyon_mine', name: 'Canyon Mine', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. Plant a visible Mine on the space this Epoch Stone started on (+2 Push if opponent crosses).' },
          { id: 'u_desert_mirage', name: 'Desert Mirage', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. Secretly place a hidden Mirage on any active lane (next opponent card played there loses -2 Push).' },
          { id: 'u_shifting_sands', name: 'Shifting Sands', tier: 'Medium', copies: 1, basePush: 1, text: 'Push 1. You may swap the Epoch Stone in this lane with the Epoch Stone in an adjacent active lane.' },
          { id: 'u_veiled_ambush', name: 'Veiled Ambush', tier: 'Strong', copies: 2, basePush: 1, text: "Push 1. Plant a visible Mine on this stone's starting space, and secretly place a hidden Mirage on any other active lane." },
          { id: 'u_caravan_diversion', name: 'Caravan Diversion', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. You may swap the Epoch Stone in this lane with the Epoch Stone in any other active lane that has one of your Mines or Mirages.' },
          { id: 'u_umbral_collapse', name: 'Umbral Collapse', tier: 'Ultimate', copies: 1, basePush: 2, text: 'Push 2. Reveal all of your active Mirages—turning each into a Mine—then immediately detonate every Mine you have on the board (+2 Push each).' }
        ]
      }
,
      horology: {
        id: 'horology',
        name: 'School Horology',
        element: 'Time',
        symbol: '⧗',
        color: '#f8fafc',
        grandmaster: 'Al-Jazari of Diyarbakir',
        lore: 'The Clockmaker. Rewards patience with hand-charging cards, boosts Basic Push 1s while held, mutes lane passives, and rewinds rival plays.',
        tricks: [
          { id: 'h_pendulum_tick', name: 'Pendulum Tick', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. In Hand: While held in your hand, all of your Basic Push 1 cards gain +1 Push (stacks if both are held).' },
          { id: 'h_clepsydra_drip', name: 'Clepsydra Drip', tier: 'Weak', copies: 2, basePush: 1, charging: true, maxChargePush: 4, text: 'Push 1. Charging: Gains +1 Push at the end of each of your turns while held in hand (max Push 4). Resets when played, discarded, or swept.' },
          { id: 'h_escapement_mute', name: 'Escapement Mute', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2. Mute all passive and persistent card effects in this lane (Mines, Mirages, Prominence, Static Charge, Nimbus X-weights, Luminary row checks, Entropy threshold shifts — excluding Eclipse) until either player Sweeps this lane.' },
          { id: 'h_chronometer_coil', name: 'Chronometer Coil', tier: 'Strong', copies: 2, basePush: 1, charging: true, maxChargePush: 4, text: 'Push 1. Charging: Gains +1 Push at the end of each of your turns while held in hand (max Push 4). If played at Push 3 or higher, Draw 2 cards (temporarily exceeding your max hand size up to 6 cards).' },
          { id: 'h_isochronous_surge', name: 'Isochronous Surge', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. Immediately advance all Charging cards in your hand by +1 charge (up to their max of Push 4).' },
          { id: 'h_temporal_rewind', name: 'Temporal Rewind', tier: 'Ultimate', copies: 1, basePush: 1, text: "Un-play your rival's last played card in this lane, reversing its Epoch Stone movement (and nothing else), then Push 1." }
        ]
      },
      apsis: {
        id: 'apsis',
        name: 'School Apsis',
        element: 'Orbital',
        symbol: '☊',
        color: '#8b9bb4',
        grandmaster: 'Zaynab of Samarkand',
        lore: 'The Orbital Manipulator. Loops escalating planetoids across the lanes, triggers Lagrange anchors on pass-by, scatters rival stacks, and slingshots off adjacent mass.',
        tricks: [
          { id: 'a_periapsis', name: 'Periapsis', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. At the start of each of your turns, orbits 1 active lane to the right (wrapping from rightmost to leftmost) and Pushes 1.' },
          { id: 'a_lagrange_point', name: 'Lagrange Point', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. While locked here, whenever one of your Orbital (Periapsis) cards enters this lane, reactivate this card for +1 Push here.' },
          { id: 'a_roche_limit', name: 'Roche Limit', tier: 'Medium', copies: 1, basePush: 1, text: "Push 1. Move 1 of your rival's locked cards from this lane into an adjacent active lane of your choice (checking for Sweep in the destination lane)." },
          { id: 'a_elliptical_slingshot', name: 'Elliptical Slingshot', tier: 'Strong', copies: 2, basePush: 1, text: 'Choose an adjacent active lane: Push 1, plus +1 Push for every Rival card locked in that adjacent lane.' },
          { id: 'a_orbital_accelerator', name: 'Orbital Accelerator', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2, and immediately advance all of your Orbital (Periapsis) cards on the board +1 active lane (triggering their Pushes, wraps, and Lagrange Point pass-bys).' },
          { id: 'a_grand_orrery', name: 'Grand Orrery', tier: 'Ultimate', copies: 1, basePush: 1, text: 'Push 1 (if you have 0 Periapsis cards on the board, first spawn an Ephemeral Periapsis here), then advance all of your Orbital (Periapsis) cards 3 active lanes in rapid succession.' }
        ]
      },
      pernicious: {
        id: 'pernicious',
        name: 'School Pernicious',
        element: 'Abyssal',
        symbol: '𓂍',
        color: '#a3e635',
        grandmaster: 'Salim of Basra',
        unlockSource: 'ygg_bosses',
        lore: 'The Eldritch Cultist. Anchors Totems of Madness that convert lost ground and Pulls into permanent Agitation, unleashing devastating abyssal payoffs.',
        tricks: [
          { id: 'pr_totem_of_madness', name: 'Totem of Madness', tier: 'Weak', copies: 2, basePush: 0, isTotem: true, text: 'Pull 1. Locks as a Totem of Madness (+1 Madness per space the Epoch Stone moves toward you here; triggers off its own Pull 1).' },
          { id: 'pr_sunken_whisper', name: 'Sunken Whisper', tier: 'Weak', copies: 2, basePush: 1, hasAgitation: true, text: 'Push 1 + Agitation. If you have a Totem of Madness in this lane, Pull 1 first (feeding Madness) before pushing.' },
          { id: 'pr_odd_delusion', name: 'Odd Delusion', tier: 'Medium', copies: 1, basePush: 0, hasAgitation: true, text: 'Pull 2 in this lane, then Push 2 + Agitation in an adjacent active lane.' },
          { id: 'pr_abyssal_idol', name: 'Abyssal Idol', tier: 'Strong', copies: 2, basePush: 1, isTotem: true, hasAgitation: true, text: 'Push 1 + Agitation. Also locks as a Totem of Madness (multiple Totems in a lane stack Madness gained).' },
          { id: 'pr_hasturs_gift', name: "Hastur's Gift", tier: 'Strong', copies: 2, basePush: 2, hasAgitation: true, text: 'Push 2 + Agitation. If you are losing this lane, gain +1 extra Push per active Totem of Madness you control (max +3).' },
          { id: 'pr_deitys_plaything', name: "Deity's Plaything", tier: 'Ultimate', copies: 1, basePush: 0, hasAgitation: true, text: 'Pull 1 in every active lane with your Totem of Madness (feeding Madness & Agitation), then Push 3 + (2 × Agitation) in this lane.' }
        ]
      },
      insignia: {
        id: 'insignia',
        name: 'School Insignia',
        element: 'Canine',
        symbol: '𓃦',
        color: '#f59e0b',
        grandmaster: 'Lord Barkington',
        secretEasterEgg: true,
        lore: 'Following Bibu. The uncontrollable hound roams the lanes each turn rolling a chaotic -1 to +3—lure him with Bones (⊶) and mark lanes with Piddle (⊛) to slow rivals.',
        tricks: [
          { id: 'in_like_manna', name: 'Like... Manna?', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. Drop a Bone (⊶) in this lane to lure Bibu here on your next turn.' },
          { id: 'in_mini_gog', name: '& the Mini Gog', tier: 'Weak', copies: 2, basePush: 1, text: "Push 1. If played in Bibu's lane, Bibu Piddles (⊛) here (-1 Push to Rival cards until swept) and Push +1 extra." },
          { id: 'in_yaki_yadidas', name: 'Yaki Yadidas!', tier: 'Medium', copies: 1, basePush: 1, text: 'Push 1. Immediately send Bibu bolting to another active lane (Bones ⊶ first, else random) and trigger his chaotic -1 to +3 roll right now!' },
          { id: 'in_mimugator', name: 'Mimugator', tier: 'Strong', copies: 2, basePush: 2, text: "Push 2. If played in Bibu's lane or a Piddle (⊛) lane, Push 4 instead and mark this lane with Piddle (⊛)." },
          { id: 'in_protective_pillow', name: 'Protective Pillow', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. Drop a Bone (⊶) here. If Bibu is already in this lane, trigger an immediate chaotic -1 to +3 roll right now!' },
          { id: 'in_mega_mikmik', name: 'MEGA MIKMIK!', tier: 'Ultimate', copies: 1, basePush: 2, text: 'Push 2. Bibu goes wild—bolting to 3 active lanes in a row (eating any Bones ⊶), rolling -1 to +3 in each, and leaving Piddle (⊛) in his final lane!' }
        ]
      },
      cadence: {
        id: 'cadence',
        name: 'School Cadence',
        element: 'Harmonic',
        symbol: '♫',
        color: '#e879f9',
        grandmaster: 'Hidalgo of Córdoba',
        unlockSource: 'ygg_bosses',
        lore: 'The Master Composer. Every Basic Move and Trick plays musical notes (♪, ♩, 𝅝). Sequence 4-note melodies to weave lingering Auras across the entire board.',
        tricks: [
          { id: 'ca_grace_note', name: 'Grace Note', tier: 'Weak', copies: 2, basePush: 1, notes: ['♪'], text: 'Note ♪. Push 1. If any Aura is active, extend its duration by +1 turn.' },
          { id: 'ca_fermata', name: 'Fermata', tier: 'Weak', copies: 2, basePush: 1, notes: ['𝅝'], text: 'Note 𝅝. Push 1. If no Aura is active, Push 2 instead.' },
          { id: 'ca_syncopation', name: 'Syncopation', tier: 'Medium', copies: 1, basePush: 1, notes: ['♪', '♩'], text: 'Notes ♪♩. Push 1. Advances your melody by ♪ then ♩.' },
          { id: 'ca_accelerando', name: 'Accelerando', tier: 'Strong', copies: 2, basePush: 2, notes: ['♩', '♪'], text: 'Notes ♩♪. Push 2. Advances your melody by ♩ then ♪. If any Aura is active, Push 3 instead.' },
          { id: 'ca_diminuendo', name: 'Diminuendo', tier: 'Strong', copies: 2, basePush: 2, notes: ['𝅝', '♩'], text: 'Notes 𝅝♩. Push 2. Advances your melody by 𝅝 then ♩. If Fugue & Misery is active, Push 3 instead.' },
          { id: 'ca_grand_symphony', name: 'Grand Symphony', tier: 'Ultimate', copies: 1, basePush: 2, notes: ['♪', '♩', '𝅝'], text: "Notes ♪♩𝅝. Push 2. Immediately activates Virgil's Aria, Dante's Fanfare, and Fugue & Misery for 2 turns (drawing up to +2 hand size)." }
        ]
      },
      quasar: {
        id: 'quasar',
        name: 'The Quasar',
        element: 'Primordial Rift',
        symbol: '◉',
        color: '#818cf8',
        grandmaster: 'Extra-Dimensional Anomaly',
        rivalOnly: true,
        lore: 'Extra-Dimensional Anomaly. Warps the rival draw deck with burning Hiss debuffs and volatile Radiance beams.',
        tricks: [
          { id: 'q_rift_leak', name: 'Rift Leak', tier: 'Weak', copies: 2, basePush: 1, text: "Push 1. Shuffles 1 random Hiss-pool card into the rival's Draw Pile (max 5 Hiss total)." },
          { id: 'q_lost_signal', name: 'Lost Signal', tier: 'Weak', copies: 2, basePush: 1, text: "Push 1. Leaves a Signal Token on this lane (stacks). When rival draws Hiss, Slag, or Drag, Push 2 per token and destroy it." },
          { id: 'q_equilibrium', name: 'Equilibrium', tier: 'Medium', copies: 1, basePush: 2, text: "Push 2 in this lane, and Push 1 in both adjacent active lanes." },
          { id: 'q_accretion_surge', name: 'Accretion Surge', tier: 'Strong', copies: 2, basePush: 2, text: "Push 2. Leaves a Signal Token on this lane (stacks). When rival draws Hiss, Slag, or Drag, Push 2 per token and destroy it." },
          { id: 'q_synchrotron', name: 'Synchrotron', tier: 'Strong', copies: 2, basePush: 2, text: "Push 2. Shuffles 1 chosen Hiss and 1 chosen Radiance Wave into the rival's Draw Pile." },
          { id: 'q_blazar_core', name: 'Blazar Core', tier: 'Ultimate', copies: 1, basePush: 3, text: "Push 3 in this lane and Push 1 in all other active lanes. Shuffles 1 chosen Hiss and 1 random Radiance Wave into the rival's Draw Pile." }
        ]
      },
      dvalinn: {
        id: 'dvalinn',
        name: 'Dvalinn',
        element: 'The Fields',
        symbol: 'ᛉ',
        color: '#F8C662',
        grandmaster: 'The Stag of the Fields',
        rivalOnly: true,
        lore: 'Summit Boss of The Fields. Bounds across 7 lanes with mirrored leaps, antler tokens, and herd-wide stampedes.',
        tricks: [
          { id: 'd_meadow_stride', name: 'Meadow Stride', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1 in this lane, and Push 1 in a lane 2 spaces away (left or right).' },
          { id: 'd_bough_graze', name: 'Bough Graze', tier: 'Weak', copies: 2, basePush: 2, text: 'Push 2. If the player has 0 cards locked in this lane, Push 3 instead.' },
          { id: 'd_antler_shed', name: 'Antler Shed', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2. Leaves a locked Ephemeral Shed Antler (Push 0) in both adjacent active lanes. Whenever Dvalinn claims a lane, all Shed Antlers push their lanes +1.' },
          { id: 'd_stags_leap', name: "Stag's Leap", tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2 in this lane, then mirror onto the opposite lane across Lane 4 (1↔7, 2↔6, 3↔5) for Push 2. (In Center Lane 4, Push 3 instead.)' },
          { id: 'd_herds_advance', name: "Herd's Advance", tier: 'Strong', copies: 2, basePush: 0, text: 'Push equal to the number of different active lanes where Dvalinn currently has at least 1 locked card.' },
          { id: 'd_four_stag_stampede', name: 'Four-Stag Stampede', tier: 'Ultimate', copies: 1, basePush: 2, text: 'Push 2 in this lane and Push 1 in every other active lane. If Dvalinn has already claimed a lane, Push 2 in every active lane where Dvalinn has a locked card instead.' }
        ]
      },
      nidhoggr: {
        id: 'nidhoggr',
        name: 'Níðhöggr',
        element: 'The Seas',
        symbol: 'ᚦ',
        color: '#38bdf8',
        grandmaster: 'The Wyrm of the Seas',
        rivalOnly: true,
        lore: 'Summit Boss of The Seas. Seals lanes behind you and punishes every lane you are locked out of.',
        tricks: [
          { id: 'nh_root_gnaw', name: 'Root Gnaw', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. If the player is currently locked out of this lane, Push 2 instead.' },
          { id: 'nh_riptide', name: 'Riptide', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1 in this lane, and Push 1 in the lane the player is currently locked out of (if active).' },
          { id: 'nh_maelstrom', name: 'Maelstrom', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2. Also locks the player out of this lane on their next turn (2 lanes sealed for 1 turn).' },
          { id: 'nh_venomous_wake', name: 'Venomous Wake', tier: 'Strong', copies: 2, basePush: 2, text: "Push 2. Passive: While locked here, at the start of Níðhöggr's turn, if the player did not play in this lane on their last turn, Push +1 here." },
          { id: 'nh_abyssal_fang', name: 'Abyssal Fang', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. If the player is currently locked out of this lane, Push 3 instead.' },
          { id: 'nh_nastrond_deluge', name: 'Náströnd Deluge', tier: 'Ultimate', copies: 1, basePush: 2, text: 'Push 2 in this lane, Push 2 in the lane the player is currently locked out of, and lock the player out of this lane on their next turn too.' }
        ]
      },
      ratatoskr: {
        id: 'ratatoskr',
        name: 'Ratatoskr',
        element: 'The Forests',
        symbol: 'ᛒ',
        color: '#4ade80',
        grandmaster: 'The Gossip of the Forests',
        rivalOnly: true,
        lore: 'Summit Boss of The Forests. Squeezes hands, churns discards, and weaponizes Acorn bursts.',
        tricks: [
          { id: 'rt_hollow_harvest', name: 'Hollow Harvest', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. If the player currently has more cards in their Discard Pile than Ratatoskr, Push 2 instead.' },
          { id: 'rt_bough_runner', name: 'Bough-Runner', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. Ratatoskr draws 1 card and discards its lowest-Push card.' },
          { id: 'rt_thorn_pilfer', name: 'Thorn-Pilfer', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2. Forces the player to discard 1 random card from hand; if that card was a Trick or Acorn, Push 3 instead.' },
          { id: 'rt_root_cache', name: 'Root-Cache', tier: 'Strong', copies: 2, basePush: 2, text: "Push 2, plus +1 Push for each Acorn currently in either player's Burn Pile." },
          { id: 'rt_spiteful_tongue', name: 'Spiteful Tongue', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. Passive: While locked here, whenever the player plays an Acorn anywhere on the board, Push this lane +2.' },
          { id: 'rt_bough_of_discord', name: 'Bough of Discord', tier: 'Ultimate', copies: 1, basePush: 3, text: 'Push 3 in this lane. Ratatoskr discards its entire remaining hand, dealing +1 Push to a random active lane for each card discarded.' }
        ]
      },
      vedrfolnir: {
        id: 'vedrfolnir',
        name: 'Veðrfölnir',
        element: 'The Skies',
        symbol: 'ᛊ',
        color: '#facc15',
        grandmaster: 'The Hawk of the Skies',
        rivalOnly: true,
        lore: 'Summit Boss of The Skies. Accelerates Sweeps, plucks Feathers, and dives across ±8 lanes.',
        tricks: [
          { id: 'vf_updraft', name: 'Updraft', tier: 'Weak', copies: 2, basePush: 1, sweepWeight: 2, text: "Push 1. Counts as 2 cards toward this lane's Sweep threshold." },
          { id: 'vf_gale_pluck', name: 'Gale Pluck', tier: 'Weak', copies: 2, basePush: 1, text: 'Push 1. If the player currently has any saved Feathers, Veðrfölnir steals 1 Feather from them.' },
          { id: 'vf_talon_sweep', name: 'Talon Sweep', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2. If Veðrfölnir has 3 or more locked cards in this lane (including this one), immediately Sweep this lane (gaining a Feather).' },
          { id: 'vf_raptors_dive', name: "Raptor's Dive", tier: 'Strong', copies: 2, basePush: 3, text: 'Push 3. If Veðrfölnir spends at least 1 Feather on this card, Push +1 additional space.' },
          { id: 'vf_aeries_vigil', name: "Aerie's Vigil", tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2, plus +1 Push for each Feather Veðrfölnir currently holds (without spending them).' },
          { id: 'vf_tempest_summit', name: 'Tempest of the Summit', tier: 'Ultimate', copies: 1, basePush: 2, text: 'Push 2 in this lane. Veðrfölnir gains 1 Feather, then spends all saved Feathers to Push +1 in every active lane for each Feather spent.' }
        ]
      },
      celestial: {
        id: 'celestial',
        name: 'The Celestial',
        element: 'The Solar System',
        symbol: '❂',
        color: '#f1f5f9',
        grandmaster: 'The Sovereign System',
        rivalOnly: true,
        lore: 'The Final Apex. Anchors countdown Pylons across the Prison of Static that Burn locked cards unless disrupted by Sweeps, and scales ruthlessly off the opponent’s Burn Pile.',
        tricks: [
          { id: 'cel_heliopause_pylon', name: 'Heliopause Pylon', tier: 'Weak', copies: 2, basePush: 2, text: 'Push 2. Plant a Pylon (4) in this lane (max 1 per lane). At countdown 0: Push 2 & Burn 1 random opponent locked card here.' },
          { id: 'cel_cinder_orbit', name: 'Cinder Orbit', tier: 'Weak', copies: 2, basePush: 1, text: "Push 1, plus +1 Push for every card in your opponent's Burn Pile (max +4)." },
          { id: 'cel_gravity_well', name: 'Gravity Well', tier: 'Medium', copies: 1, basePush: 2, text: 'Push 2. Bounce 1 random opponent locked card in this lane to their Discard Pile. If your Pylon is here, tick it down by -1.' },
          { id: 'cel_kuiper_monolith', name: 'Kuiper Monolith', tier: 'Strong', copies: 2, basePush: 2, text: 'Push 2. Plant a Pylon (3) in this lane. If your Pylon is already here, detonate it immediately instead (Push 3 + Burn 1).' },
          { id: 'cel_coronal_mass', name: 'Coronal Mass', tier: 'Strong', copies: 2, basePush: 2, text: "Push 2, plus +1 Push for each active Pylon you control and +1 Push for every 2 cards in your opponent's Burn Pile." },
          { id: 'cel_grand_conjunction', name: 'Grand Conjunction', tier: 'Ultimate', copies: 1, basePush: 3, text: 'Push 3. Plant a Pylon (4) in up to 2 empty active lanes, and immediately tick all of your existing Pylons down by -1 (detonating any at 0).' }
        ]
      }
    };

    const ARENAS = {
      grand_courtyard: {
        id: 'grand_courtyard',
        name: 'The Grand Courtyard',
        origin: 'Standard',
        desc: 'Classic 5-lane Threshold Tournament. Every lane requires ±6 to breach the Sanctuary.'
      },
      the_fields: {
        id: 'the_fields',
        name: 'The Fields (Dvalinn)',
        origin: 'Yggdrasil Summit',
        desc: '7 Lanes, ±5 to claim, first to 4 wins. Lane 4 is the center lane.'
      },
      the_seas: {
        id: 'the_seas',
        name: 'The Seas (Níðhöggr)',
        origin: 'Yggdrasil Summit',
        desc: '5 Lanes, ±6 to claim. Neither player can play in the same lane two turns in a row.'
      },
      the_forests: {
        id: 'the_forests',
        name: 'The Forests (Ratatoskr)',
        origin: 'Yggdrasil Summit',
        desc: '5 Lanes, ±6 to claim. Max hand size -1, plus 3 burning Acorn cards shuffled into each deck.'
      },
      the_skies: {
        id: 'the_skies',
        name: 'The Skies (Veðrfölnir)',
        origin: 'Yggdrasil Summit',
        desc: '5 Lanes, ±8 to claim. Sweeping a lane grants a persistent Feather (+1 Push when spent).'
      },
      prison_of_static: {
        id: 'prison_of_static',
        name: 'The Prison of Static',
        origin: 'The Celestial',
        desc: '5 Tapered Lanes: ±5 • ±6 • ±7 • ±6 • ±5. Disrupt countdown Pylons with Sweeps to claim Shattered Cores.'
      }
    };

    const FAMILIARS = {
      polaris: {
        id: 'polaris',
        name: 'Polaris — Běijí',
        shortName: 'Polaris',
        symbol: '⌖',
        color: '#5eead4',
        cards: [
          { id: 'f_circumpolar_climb', name: 'Circumpolar Climb', copies: 2, basePush: 1, text: 'Push 1. Permanently gains +1 Push each time this card is played (max Push 5). Persists through Sweeps and redraws.' },
          { id: 'f_sidereal_weight', name: 'Sidereal Weight', copies: 1, basePush: 0, text: 'Push X, where X is half the cards in your Discard Pile (rounded down, max Push 5).' }
        ]
      },
      regulus: {
        id: 'regulus',
        name: 'Regulus — Qalb al-Asad',
        shortName: 'Regulus',
        symbol: '⛫',
        color: '#5eead4',
        cards: [
          { id: 'f_heliacal_rising', name: 'Heliacal Rising', copies: 2, basePush: 1, text: 'If this is the first card played in this lane (0 locked cards on either side), Push 3; otherwise Push 1.' },
          { id: 'f_ecliptic_crown', name: 'Ecliptic Crown', copies: 1, basePush: 1, text: 'Push X, where X is the number of lanes you have already claimed + 1.' }
        ]
      },
      antares: {
        id: 'antares',
        name: 'Antares — Jyeshtha',
        shortName: 'Antares',
        symbol: '⚸',
        color: '#5eead4',
        cards: [
          { id: 'f_apsidal_pincer', name: 'Apsidal Pincer', copies: 2, basePush: 0, text: 'Pull 1 in this lane (1 space toward your own Sanctuary), and Push 1 in both left and right adjacent active lanes.' },
          { id: 'f_blight_of_ares', name: 'Blight of Ares', copies: 1, basePush: 0, text: 'Push 0. Poison a locked rival card in this lane (-2 Push, min 0). Persists through Sweeps and redraws until cast on a new target.' }
        ]
      },
      aldebaran: {
        id: 'aldebaran',
        name: 'Aldebaran — Al-Dabarān',
        shortName: 'Aldebaran',
        symbol: '♅',
        color: '#5eead4',
        cards: [
          { id: 'f_hyades_charge', name: 'Hyades Charge', copies: 2, basePush: 4, text: 'Push 4 in this lane, then Pull 1 in another active lane of your choice.' },
          { id: 'f_taurid_slam', name: 'Taurid Slam', copies: 1, basePush: 2, text: 'Push 2. If your rival has at least 1 locked card in this lane, Push 4 instead and your rival chooses 1 of their locked cards here to send to their Discard Pile.' }
        ]
      },
      altair: {
        id: 'altair',
        name: 'Altaïr — An-Nasr aṭ-Ṭāʾir',
        shortName: 'Altaïr',
        symbol: '⟁',
        color: '#5eead4',
        cards: [
          { id: 'f_pythagorean_theorem', name: 'Pythagorean Theorem', copies: 2, basePush: 1, text: 'Push 1. At the start of your turn, leaps over any claimed lanes to the next active lane to the right, gaining +1 Push each time it travels (resets on Sweep).' },
          { id: 'f_summer_triangle', name: 'Summer Triangle', copies: 1, basePush: 0, text: 'Push 0. Draw 3 cards, play 1 immediately, and discard the other 2.' }
        ]
      },
      fomalhaut: {
        id: 'fomalhaut',
        name: 'Fomalhaut — Hastorang',
        shortName: 'Fomalhaut',
        symbol: '≋',
        color: '#5eead4',
        cards: [
          { id: 'f_solstice_lagan', name: 'Solstice Lagan', copies: 2, basePush: 1, text: 'Push 1, and return 1 of your other locked cards from this lane to your hand.' },
          { id: 'f_debris_disk', name: 'Debris Disk', copies: 1, basePush: 1, text: 'Push 1, and retrieve 1 card from your Discard Pile to your hand.' }
        ]
      },
      sirius: {
        id: 'sirius',
        name: 'Sirius — Tiānláng',
        shortName: 'Sirius',
        symbol: '✶',
        color: '#5eead4',
        cards: [
          { id: 'f_sirian_echo', name: 'Sirian Echo', copies: 2, basePush: 1, text: 'Push 1, and add an Ephemeral (Push 0) card to this lane and each adjacent active lane to accelerate Sweeps.' },
          { id: 'f_sothic_cycle', name: 'Sothic Cycle', copies: 1, basePush: 0, text: 'Push X, where X is the total number of Sweeps you have completed this duel (max Push 5).' }
        ]
      }
    };

    const QUASAR_HISS_TEMPLATES = {
      q_hiss: {
        id: 'q_hiss',
        name: 'Hiss',
        tier: 'Hiss Debuff',
        isTrick: true,
        isQuasarHiss: true,
        burnsOnPlay: true,
        schoolId: 'quasar',
        basePush: 0,
        sweepWeight: 0,
        nimbusX: 0,
        text: 'Push 0. Playing 1 Hiss fades (burns) ALL Hiss cards in your hand at once. While held, all Basic Moves in hand suffer -1 Push (min 1).'
      },
      q_drag: {
        id: 'q_drag',
        name: 'Drag',
        tier: 'Hiss Debuff',
        isTrick: true,
        isQuasarHiss: true,
        burnsOnPlay: true,
        schoolId: 'quasar',
        basePush: 0,
        sweepWeight: 0,
        nimbusX: 0,
        text: 'Pull 1 (moves the Epoch Stone 1 space toward your own Sanctuary). Burns immediately on play (does not lock).'
      },
      q_slag: {
        id: 'q_slag',
        name: 'Slag',
        tier: 'Hiss Debuff',
        isTrick: true,
        isQuasarHiss: true,
        burnsOnPlay: true,
        schoolId: 'quasar',
        basePush: 0,
        sweepWeight: 0,
        nimbusX: 0,
        text: 'Push 0. Decays (burns automatically) at the end of your turn if still in hand. Burns immediately on play.'
      }
    };

    const QUASAR_RADIANCE_TEMPLATES = {
      q_beta_wave: {
        id: 'q_beta_wave',
        name: 'Beta Wave',
        tier: 'Radiance',
        isTrick: true,
        isQuasarRadiance: true,
        schoolId: 'quasar',
        basePush: 1,
        sweepWeight: 1,
        nimbusX: 1,
        text: 'Push 1, and burn 1 Hiss, Slag, or Drag from your hand (no Drag Pull). Persists and cycles on Sweep.'
      },
      q_gamma_wave: {
        id: 'q_gamma_wave',
        name: 'Gamma Wave',
        tier: 'Radiance',
        isTrick: true,
        isQuasarRadiance: true,
        schoolId: 'quasar',
        basePush: 1,
        sweepWeight: 1,
        nimbusX: 1,
        text: 'Push 1, and destroy all Signal Tokens in this lane. Persists and cycles on Sweep.'
      },
      q_delta_wave: {
        id: 'q_delta_wave',
        name: 'Delta Wave',
        tier: 'Radiance',
        isTrick: true,
        isQuasarRadiance: true,
        schoolId: 'quasar',
        basePush: 1,
        sweepWeight: 1,
        nimbusX: 1,
        text: 'Push 1. Draw 2 cards, choose 1 to keep, and discard the other (does not trigger Signal Tokens). Persists and cycles on Sweep.'
      }
    };

    const COMET_RELICS = {
      halley: {
        id: 'halley',
        name: 'Halley',
        symbol: '𒀛',
        tag: 'PERIODIC +1',
        text: 'At the start of each of your turns, 1 random card in your hand gains PERIODIC (+1 Push). If unplayed, it shifts to a different card next turn.'
      },
      hyakutake: {
        id: 'hyakutake',
        name: 'Hyakutake',
        symbol: '𒀯',
        tag: 'DAZZLE',
        text: 'Every 5 of your turns, places a visible Dazzle token on a random active lane ahead of the Epoch Stone. Moving the stone onto or across it adds +1 Push.'
      },
      neowise: {
        id: 'neowise',
        name: 'Neowise',
        symbol: '𒁂',
        tag: 'BARRIER (1x)',
        text: 'Once per battle: places a Barrier at -5 (Rival +5). The first time any Epoch Stone reaches or passes it against you, it snaps back to 0 and shatters.'
      },
      churyumov: {
        id: 'churyumov',
        name: 'Churyumov',
        symbol: '𒐮',
        tag: 'GRAVITY ASSIST',
        text: 'Passive: Every time you Sweep a lane, your next card played anywhere gains +1 Push.'
      },
      biela: {
        id: 'biela',
        name: 'Biela',
        symbol: '𒉢',
        tag: 'DEAD WEIGHT',
        text: 'Passive: Every 5 of your turns, shuffles a "𒊶" card into your rival\'s Draw Deck. It does nothing when held or played.'
      }
    };

    const TRIAL_ORDER = ['crescent', 'luminary', 'nimbus', 'entropy', 'bolide', 'umbra', 'horology', 'apsis'];

    const ALL_YGG_BOSS_IDS = ['dvalinn', 'nidhoggr', 'ratatoskr', 'vedrfolnir'];

    const SCHOOL_BRIEFINGS = {
      perihelion: {
        identity: 'The resilient Solar bruiser—locks down lanes, generates passive pressure, and pushes through enemy tricks with raw force.',
        tips: [
          'Play <b>Prominence</b> early in a lane you want to steadily win; it pushes +1 at the start of every turn until swept.',
          'Use <b>Dawn\'s Hold</b> to freeze a rival\'s counter-push for a turn, or <b>Core Eruption</b> to punch straight through Mirages and locks.',
          'Drop <b>Eclipse</b> when you hold a lead in a lane to lock the Epoch Stone until you choose to sweep.'
        ],
        signatureTrickIds: ['p_dawn_hold', 'p_prominence', 'p_core_eruption'],
        showcaseLanes: 1,
        coachTip: 'Solar Bruiser: Lock Prominence early for free turn-start pushes and shield your lead with Dawn\'s Hold.'
      },
      crescent: {
        identity: 'The true Lunar Aikido master—deflects heavy blows, redirects enemy momentum into neighboring lanes, and throws their own force right back.',
        tips: [
          'Drop <b>Waning Phase</b> to deflect any heavy blow (Push 3+, Tricks included) by -2, or set <b>Ebb and Flow</b> to throw their full push distance (up to 3) into another lane.',
          'Counter massive enemy pushes with <b>Waxing Strike</b>—it mirrors the actual distance the stone moved (2–5)—or use <b>Spring Tide</b> to yield 1 space and hurl 3–4 into a neighbor.',
          'Let rivals overextend, then snap the lane back with <b>Tidal Undertow</b> (+1 per 2 spaces behind) or <b>Blood Moon Reversal</b>.'
        ],
        signatureTrickIds: ['c_waning_phase', 'c_waxing_strike', 'c_tidal_undertow'],
        showcaseLanes: 3,
        coachTip: '3-Lane Lunar Aikido: Deflect Push 3+ with Waning Phase, mirror actual stone movement with Waxing Strike, and throw force across lanes!'
      },
      nimbus: {
        identity: 'The barometric storm builder—gathers Storm in a lane (Basic Moves add 1 Storm; Familiar cards add 0) to unleash devastating Fulminations and Supercells.',
        tips: [
          'Stack <b>Cumulus Swell</b> (+3 Storm) and <b>Static Discharge</b> (+2 Storm, 0 Sweep weight) to build huge Storm totals without sweeping early.',
          'Drop <b>High Pressure Zone</b> (+2 Storm) to raise your own Sweep threshold in that lane by +3, giving you room to build an unstoppable storm.',
          'Watch the green <b>☁ Storm</b> pill and live <b>PUSH</b> preview when selecting <b>Fulmination</b>, <b>Wind Shear</b>, or <b>Supercell</b>.'
        ],
        signatureTrickIds: ['n_cumulus_swell', 'n_static_discharge', 'n_high_pressure_zone'],
        showcaseLanes: 1,
        coachTip: 'Build Storm: Stack Cumulus Swell, Static Discharge & High Pressure Zone, then unleash Fulmination or Supercell.'
      },
      bolide: {
        identity: 'The relentless Meteor berserker—starts with 3 Heat to supercharge early plays (+1 Push per Heat, max 2/card), then refuels with Ablate to unlock low-hand payoffs.',
        tips: [
          'Spend up to <b>2 Heat</b> per card via the hand-bar stepper for sudden early pressure—or save <b>3+ Heat</b> to unleash <b>Extinction Event</b> (2 Push per Heat spent, ignoring the cap!).',
          'Refuel with <b>Ablative Surge</b> (Ablate 1) and <b>Kinetic Energy</b> (Ablate 2): discard X cards and gain +X Burnout (reduces next draw cap by X, cools by 1 each turn)—dropping you to ≤ 3 cards to ignite <b>Friction Flare</b> &amp; <b>Terminal Velocity</b>.',
          'Drop <b>Impact Crater</b> (Pull 1, 2x Sweep weight) to <b>double all Heat gained from Ablate</b> in that lane!'
        ],
        signatureTrickIds: ['b_ablative_surge', 'b_impact_crater', 'b_kinetic_energy'],
        showcaseLanes: 1,
        coachTip: 'Heat & Ablate: Spend Heat via the hand stepper, double your recharge in Impact Crater, and cash in low-hand payoffs or Extinction Event!'
      },
      luminary: {
        identity: 'The Stellar grid builder—aligns horizontal Rows across the whole board and clusters Ephemeral Stars for explosive constellation blasts.',
        tips: [
          'Align <b>Parallax</b> next to any high-Push card (even Basic Move Push 3!) in the same Row, or sweep across the whole board with <b>Galactic Equator</b> (+1 per matching Row card anywhere).',
          'Use <b>Binary Star</b> and <b>Asterism</b> (Push 2 + drop an Ephemeral Star in an adjacent lane) to seed rows and cluster stars.',
          'Unleash <b>Syzygy</b> to fill every other active lane with Ephemeral Stars, then blast its own lane for <b>+2 per adjacent Ephemeral Star</b>!'
        ],
        signatureTrickIds: ['l_binary_star', 'l_asterism', 'l_syzygy'],
        showcaseLanes: 3,
        coachTip: '3-Lane Constellation: Align R1/R2/R3 rows for Parallax & Galactic Equator, and cluster Ephemeral Stars with Asterism for Syzygy!'
      },
      entropy: {
        identity: 'The Void rule-breaker—manipulates Sweep thresholds to trap enemy cards on the board while weaponizing your own Sweeps.',
        tips: [
          'Play <b>Singularity</b> to lower your own Sweep threshold and gain +1 Push every time you Sweep that lane.',
          'Lock <b>Time Dilation</b> or <b>Event Horizon</b> to inflate your rival\'s Sweep threshold and starve their Discard pile.',
          'Pair <b>False Vacuum</b> with <b>Quantum Tunnel</b> to trigger an on-demand Sweep for a sudden +2 to +3 Push burst.'
        ],
        signatureTrickIds: ['e_singularity', 'e_quantum_tunnel', 'e_false_vacuum'],
        showcaseLanes: 1,
        coachTip: 'Sweep Mastery: Lower your threshold with Singularity and detonate False Vacuum on-demand with Quantum Tunnel.'
      },
      umbra: {
        identity: 'The Petra shadow tactician—walls off lanes with visible Mines, punishes pivots with hidden Mirages, and swaps Epoch Stones behind traplines.',
        tips: [
          'Plant visible <b>Mines</b> (◐) with <b>Canyon Mine</b> or <b>Veiled Ambush</b> to deter rival pushes (+2 Push back if crossed).',
          'Hide invisible <b>Mirages</b> in lanes your rival is likely to pivot into, cutting their next push there by -2.',
          'Use <b>Shifting Sands</b> and <b>Caravan Diversion</b> to swap winning stones behind Mine walls—or detonate every trap at once with <b>Umbral Collapse</b>.'
        ],
        signatureTrickIds: ['u_veiled_ambush', 'u_caravan_diversion', 'u_umbral_collapse'],
        showcaseLanes: 3,
        coachTip: '3-Lane Ambush: Wall lanes with visible Mines, hide Mirages where rivals pivot, and Swap stones behind your traps.'
      },
      horology: {
        identity: 'The patient Clockmaker—charges cards while held in hand, buffs Basic Push 1s passively, mutes lane mechanics, and rewinds rival pushes.',
        tips: [
          'Hold <b>Pendulum Tick</b> in hand to turn every <b>Basic Move (Push 1)</b> into Push 2 (or Push 3 if both are held!).',
          'Let <b>Clepsydra Drip</b> and <b>Chronometer Coil</b> charge at the end of each turn—playing Chronometer Coil at Push 3+ <b>overdraws 2 cards (up to 6 in hand)</b>!',
          'Drop <b>Escapement Mute</b> to silence enemy Mines, Mirages, Prominence, Orbitals, and Entropy locks, or cast <b>Temporal Rewind</b> to undo a rival burst.'
        ],
        signatureTrickIds: ['h_pendulum_tick', 'h_chronometer_coil', 'h_temporal_rewind'],
        showcaseLanes: 1,
        coachTip: 'Time & Patience: Hold Pendulum Tick to buff Basic Push 1s, overdraw to 6 with Chronometer Coil (3+), and Rewind rival bursts.'
      },
      apsis: {
        identity: 'The Samarkand Orbital Manipulator—loops escalating Periapsis planetoids across the board, chains Lagrange Point pass-bys, scatters rival stacks, and slingshots off adjacent mass.',
        tips: [
          'Lock <b>Periapsis</b> early so it orbits rightward every turn—delivering steady Push 1 pressure across lanes and wrapping from rightmost to leftmost.',
          'Plant <b>Lagrange Point</b> anchors in lanes your Orbitals will cross (+1 Push on every pass-by), then whip them forward with <b>Orbital Accelerator</b> (+1 lane) or <b>Grand Orrery</b> (+3 lanes!).',
          'Use <b>Roche Limit</b> to shove a rival card into an adjacent lane—stacking rival mass to supercharge <b>Elliptical Slingshot</b> (Push 1 + 1 per Rival card in that adjacent lane)!'
        ],
        signatureTrickIds: ['a_periapsis', 'a_lagrange_point', 'a_orbital_accelerator'],
        showcaseLanes: 3,
        coachTip: '3-Lane Orbital Mechanics: Loop Periapsis across lanes, trigger Lagrange Points on pass-by, and whip orbits with Orbital Accelerator & Grand Orrery!'
      },
      pernicious: {
        identity: 'The Abyssal cultist—plants Totems of Madness that turn every space you lose (and every Pull!) into permanent Agitation for your Tricks.',
        tips: [
          'Anchor <b>Totem of Madness</b> or <b>Abyssal Idol</b> early; every space the Epoch Stone moves toward you in that lane grants <b>+1 Madness per Totem</b>.',
          'Madness unlocks <b>+1 / +2 / +3 / +4 Agitation</b> along a triangular curve (<b>2 / 5 / 9 / 14 Madness</b>), supercharging all of your <b>Agitation Tricks</b> (Basics are unaffected).',
          'Pair Pulls like <b>Odd Delusion</b> or Familiars (<i>Antares, Aldebaran</i>) with Totems, then unleash <b>Hastur\'s Gift</b> or <b>Deity\'s Plaything</b>!'
        ],
        signatureTrickIds: ['pr_totem_of_madness', 'pr_odd_delusion', 'pr_deitys_plaything'],
        showcaseLanes: 3,
        coachTip: '3-Lane Eldritch Sacrifice: Anchor Totems of Madness, feed Madness with Pulls, and cash in persistent Agitation with Hastur\'s Gift & Deity\'s Plaything!'
      },
      insignia: {
        identity: 'Following Bibu—the uncontrollable hound bolts into an active lane at the start of every turn and rolls a chaotic -1 to +3 (-1 Pull, 0, or +1–3 Push).',
        tips: [
          'At the start of each turn, <b>Bibu (𓃦/𓃡)</b> runs to any lane with your <b>Bone (⊶)</b> (eating it) or a random active lane, then rolls <b>-1 to +3</b> (-1 Pull, 0, or +1–3 Push)!',
          'Drop Bones with <b>Like... Manna?</b> and <b>Protective Pillow</b>, and mark lanes with <b>Piddle (⊛)</b> (-1 Push to Rival cards until swept) using <b>&amp; the Mini Gog</b> and <b>Mimugator</b>.',
          'Trigger extra d3 sprints mid-turn with <b>Yaki Yadidas!</b> or unleash <b>MEGA MIKMIK!</b> for 3 back-to-back Bibu d3 dashes!'
        ],
        signatureTrickIds: ['in_like_manna', 'in_mimugator', 'in_mega_mikmik'],
        showcaseLanes: 3,
        coachTip: '3-Lane Following Bibu: Drop Bones (⊶) to steer Bibu, mark Piddle (⊛) to slow rivals, and unleash wild d3 rolls with Yaki Yadidas! & MEGA MIKMIK!'
      },
      cadence: {
        identity: 'The Master Composer—every Basic Move (P1=♪, P2=♩, P3=𝅝) and Trick appends notes to your Melody Bar to weave 3-turn Auras and 1-turn bridges.',
        tips: [
          '<b>4-Note Auras (3 Turns):</b> <b>Virgil\'s Aria (♪♩♪𝅝)</b> +2 Hand Size • <b>Dante\'s Fanfare (♩♪♩♩)</b> +1 Push to all your cards • <b>Fugue &amp; Misery (𝅝♩♩♪)</b> -1 Push to all Rival cards.',
          '<b>3-Note Bridges (1 Turn):</b> <b>Bridge of Echoes (♪𝅝♩)</b> +1 Push in played lane (1t) • <b>Coda of Rest (𝅝♪𝅝)</b> -1 Sweep threshold in played lane (1t).',
          'Use dual-note Tricks (<b>Syncopation ♪♩</b>, <b>Accelerando ♩♪</b>, <b>Diminuendo 𝅝♩</b>) to chain melodies, or cast <b>Grand Symphony</b> for all 3 Auras at once!'
        ],
        signatureTrickIds: ['ca_syncopation', 'ca_accelerando', 'ca_grand_symphony'],
        showcaseLanes: 3,
        coachTip: '3-Lane Composition: Watch your ♫ Melody Bar! Complete 4-note melodies for Virgil\'s Aria (+2 Hand), Dante\'s Fanfare (+1 Push), or Fugue & Misery (Rival -1 Push).'
      }
    };

    const SCHOOL_ULTIMATE_GUIDES = {
      perihelion: {
        name: 'Eclipse',
        setup: 'Stone is at -4 (Rival ahead). Your Eclipse card slots into Row 1, locking the stone with a cyan-gold halo.',
        trigger: 'Rival slams Basic Push 3 (P3) into their top slot — the stone shudders in place with a BLOCKED barrier ring.',
        payoff: 'You slot Core Eruption (P3) into Row 2 — because it is unstoppable, it safely pushes the stone back to -1 while Rival is still locked out before you sweep.',
        stoneStart: '81%', stoneMid: '81%', stoneEnd: '58%',
        setupChip: 'Eclipse Locks Stone at -4',
        cardTag: 'Rival Basic P3 → BLOCKED!',
        payoffBadge: 'Core Eruption P3 → -1 Safely!'
      },
      crescent: {
        name: 'Blood Moon Reversal',
        setup: 'Rival has pushed the stone all the way to -4 on your half.',
        trigger: 'Blood Moon Reversal slices the lane vertically.',
        payoff: 'The stone mirrors instantly from -4 across 0 to +4 on Rival\'s doorstep.',
        stoneStart: '80%', stoneMid: '80%', stoneEnd: '18%',
        setupChip: 'Stone at -4 (Your Half)',
        cardTag: 'Blood Moon Reversal • Mirror',
        payoffBadge: 'MIRRORED: -4 → +4!'
      },
      luminary: {
        name: 'Syzygy',
        setup: 'Pass 1 (Aligned): All 3 lanes have a Basic Move (P1) in R1. Pass 2 (Misaligned): Only Center has a P1 in R1.',
        trigger: 'Syzygy slots into Left Lane and spawns Ephemeral ★ Stars in Center & Right—linking beams only when they share the same Row!',
        payoff: 'Aligned (R2 across all 3 lanes) powers Syzygy up for a massive surge; Misaligned (R1 vs R2) moves the stone far less.',
        stoneStart: '50%', stoneMid: '50%', stoneEnd: '6%',
        setupChip: 'Aligned R1s vs. Misaligned Center',
        cardTag: 'Syzygy • Row-Aligned ★ Stars',
        payoffBadge: 'ALIGNED SURGE vs. MISALIGNED!'
      },
      bolide: {
        name: 'Extinction Event',
        setup: 'You have 4 Heat charged from Ablative Surge / Kinetic Energy.',
        trigger: 'Extinction Event consumes all 4 Heat at once (4 × 2 = +8 Push).',
        payoff: 'Shatters the Sanctuary (+6) and drops a free Impact Crater into an adjacent lane.',
        stoneStart: '66%', stoneMid: '66%', stoneEnd: '6%',
        setupChip: '☄ 4 Heat Stored',
        cardTag: 'Extinction Event • 4×2 = +8',
        payoffBadge: 'SHATTER (+6) + IMPACT CRATER!'
      },
      nimbus: {
        name: 'Supercell',
        setup: 'You built 5 Storm (Cumulus Swell + High Pressure Zone) while Rival stacked 3 locked cards.',
        trigger: 'Supercell crackles with emerald lightning (5 Storm + 3 Rival = +8 Push).',
        payoff: 'Obliterates the lane from -2 straight through +6.',
        stoneStart: '66%', stoneMid: '66%', stoneEnd: '6%',
        setupChip: '☁ 5 Storm + 3 Rival Cards',
        cardTag: 'Supercell • 5 + 3 = +8 Push',
        payoffBadge: 'SUPERCELL: -2 → +6!'
      },
      entropy: {
        name: 'The Void',
        setup: 'The Void is locked on your side (setting Rival Sweep to ∞), trapping 6 Basic cards on Rival\'s side at 0.',
        trigger: 'Quantum Tunnel slots into your lane, immediately sweeping your side and triggering The Void.',
        payoff: 'The Void fires +4 Push (+1 per trapped card, max 4) and forces Rival\'s entire 6-card stack to sweep away.',
        stoneStart: '50%', stoneMid: '50%', stoneEnd: '18%',
        setupChip: '6 Basic Cards Trapped (∞)',
        cardTag: 'Quantum Tunnel → Sweep The Void',
        payoffBadge: '+4 PUSH + 6-CARD FORCED SWEEP!'
      },
      umbra: {
        name: 'Umbral Collapse',
        setup: 'You have 1 visible Canyon Mine on the track and 2 hidden Desert Mirages on neighboring lanes.',
        trigger: 'Umbral Collapse reveals both Mirages into Mines and detonates all 3 Mines at once.',
        payoff: '2 Base + (3 × 2) = +8 Push eruption across the lane.',
        stoneStart: '64%', stoneMid: '64%', stoneEnd: '6%',
        setupChip: '1 Mine + 2 Hidden Mirages',
        cardTag: 'Umbral Collapse • 3 Mines',
        payoffBadge: '2 + (3×2) = +8 PUSH!'
      },
      horology: {
        name: 'Temporal Rewind',
        setup: 'Rival just slammed Core Eruption (Push 3), driving the stone from +1 to -2.',
        trigger: 'Temporal Rewind spins the clock backward.',
        payoff: 'Un-plays Rival\'s card (-2 → +1) and adds your +1 Push (+2), swinging the lane by 4 spaces.',
        stoneStart: '40%', stoneMid: '66%', stoneEnd: '32%',
        setupChip: 'Rival Core Eruption (+1 → -2)',
        cardTag: 'Temporal Rewind • Undo + P1',
        payoffBadge: 'REWIND (-2 → +2 • 4-SPACE SWING)!'
      },
      apsis: {
        name: 'Grand Orrery',
        setup: 'Two Periapsis orbiters are active alongside a locked Lagrange Point anchor.',
        trigger: 'Grand Orrery accelerates all orbiters +3 lanes around the board, wrapping edge-to-edge.',
        payoff: 'Cascades multiple orbital pushes and reactivates Lagrange Point on pass-by.',
        stoneStart: '54%', stoneMid: '42%', stoneEnd: '14%',
        setupChip: '2x Periapsis + Lagrange Point',
        cardTag: 'Grand Orrery • +3 Lane Orbit',
        payoffBadge: 'ORBIT WRAP + LAGRANGE TRIGGER!'
      },
      pernicious: {
        name: 'Deity\'s Plaything',
        setup: 'Two Totems of Madness are anchored in active lanes and you have 3 Agitation.',
        trigger: 'Deity\'s Plaything pulls 1 in every Totem lane (feeding +2 Madness → 4 Agitation).',
        payoff: 'Unleashes 3 + (2 × 4) = +11 Push in the target lane.',
        stoneStart: '72%', stoneMid: '78%', stoneEnd: '6%',
        setupChip: '2 Totems • 3 → 4 Agitation',
        cardTag: "Deity's Plaything • Pull & Blast",
        payoffBadge: '3 + (2×4) = +11 PUSH!'
      },
      cadence: {
        name: 'Grand Symphony',
        setup: 'Empty or partial melody bar [ ♪ — — — ].',
        trigger: 'Grand Symphony plays ♪ ♩ 𝅝 (Push 2).',
        payoff: 'Ignites all 3 Auras simultaneously (Virgil\'s Aria +2 Hand, Dante\'s Fanfare +1 Push, Fugue & Misery Rival -1 Push) for 2 turns.',
        stoneStart: '52%', stoneMid: '44%', stoneEnd: '24%',
        setupChip: 'Melody Bar [ ♪ — — — ]',
        cardTag: 'Grand Symphony • ♪ ♩ 𝅝',
        payoffBadge: 'ALL 3 AURAS ACTIVE (3 TURNS)!'
      },
      insignia: {
        name: 'MEGA MIKMIK!',
        setup: 'Bones (⊶) dropped across active lanes to steer Bibu.',
        trigger: 'MEGA MIKMIK! sends Bibu bolting across 3 active lanes in a row (Push 2).',
        payoff: 'Eats Bones (⊶), triggers 3 chaotic -1 to +3 rolls, and marks Piddle (⊛) in his final lane!',
        stoneStart: '54%', stoneMid: '40%', stoneEnd: '14%',
        setupChip: 'Bones (⊶) Placed in Lanes',
        cardTag: 'MEGA MIKMIK! • 3x Bibu Bolt',
        payoffBadge: '3x d3 ROLLS + PIDDLE (⊛)!'
      }
    };

    const FIRST_ENCOUNTER_TIPS = {
      celestial: {
        icon: '❂', color: '#f1f5f9', badge: 'First Encounter • Final Apex',
        title: 'THE PRISON OF STATIC',
        body: `<p><b>Tapered Lanes:</b> Thresholds scale from the edges inward (<span class="font-mono text-white">±5 • ±6 • ±7 • ±6 • ±5</span>).</p>
               <p><b>Countdown Pylons:</b> The Celestial plants Pylons that tick down each turn. At 0 they detonate for <b>Push 2 + Burn 1</b> of your locked cards in that lane.</p>
               <p><b>Disrupt with Sweeps:</b> Sweeping your side of a Pylon lane shatters it and grants a free <b>Shattered Core</b> (Free Action: Push 1 + retrieve 1 Burned card).</p>`
      },
      quasar: {
        icon: '◉', color: '#818cf8', badge: 'First Encounter • Primordial Rift',
        title: 'THE QUASAR',
        body: `<p><b>Hiss / Slag / Drag:</b> The Quasar shuffles burning debuffs into your Draw Pile. Playing 1 <b>Hiss</b> burns all Hiss in hand; <b>Slag</b> decays at turn end; <b>Drag</b> pulls 1 toward you.</p>
               <p><b>Signal Tokens:</b> Whenever you draw a Hiss-pool card, every Signal Token on the board detonates for <b>Push 2</b> against you.</p>
               <p><b>Radiance Waves:</b> Use injected <b>Beta / Gamma / Delta Waves</b> to purge Hiss, destroy Signal Tokens, and safely filter draws.</p>`
      },
      summit_the_fields: {
        icon: 'ᛉ', color: '#F8C662', badge: 'First Encounter • Summit Arena',
        title: 'THE FIELDS (DVALINN)',
        body: `<p><b>7 Lanes, ±5 Threshold, First to 4 Wins:</b> Lane 4 is the center lane.</p>
               <p><b>Watch the Mirror:</b> Dvalinn leaps across opposite lanes (1↔7, 2↔6, 3↔5) and plants Shed Antlers that surge whenever it claims a lane.</p>`
      },
      summit_the_seas: {
        icon: 'ᚦ', color: '#38bdf8', badge: 'First Encounter • Summit Arena',
        title: 'THE SEAS (NÍÐHÖGGR)',
        body: `<p><b>Shifting Tides:</b> Neither player may play in the same lane two turns in a row.</p>
               <p><b>Sealed Punishes:</b> Níðhöggr's Tricks gain bonus Push against lanes you are currently locked out of—rotate your pressure across multiple fronts.</p>`
      },
      summit_the_forests: {
        icon: 'ᛒ', color: '#4ade80', badge: 'First Encounter • Summit Arena',
        title: 'THE FORESTS (RATATOSKR)',
        body: `<p><b>Tight Canopy:</b> Max hand size is reduced by 1, and 3 burning <b>Acorn</b> cards (Push 1, Draw 3, Discard 3) are shuffled into each deck.</p>
               <p><b>Discard Churn:</b> Watch your Discard Pile size—Ratatoskr scales off your discards and punishes reckless Acorn plays.</p>`
      },
      summit_the_skies: {
        icon: 'ᛊ', color: '#facc15', badge: 'First Encounter • Summit Arena',
        title: 'THE SKIES (VEÐRFÖLNIR)',
        body: `<p><b>High Altitude (±8):</b> Every lane requires ±8 to claim.</p>
               <p><b>Feathers:</b> Sweeping a lane grants a persistent <b>Feather</b>. Spend Feathers via the hand-bar stepper for <b>+1 Push</b> each on any play!</p>`
      },
      school_cadence: {
        icon: '♫', color: '#e879f9', badge: 'First Duel • School Cadence',
        title: "HIDALGO'S MELODIES",
        body: `<p><b>Musical Notes:</b> Basic Moves (P1=♪, P2=♩, P3=𝅝) and Tricks append notes to your <b>4-Note Melody Bar</b> below the lanes.</p>
               <p><b>3-Turn Auras:</b> Match any recipe to weave <b>Virgil's Aria</b> (+2 Hand), <b>Dante's Fanfare</b> (+1 Push), or <b>Fugue &amp; Misery</b> (Rival -1 Push).</p>`
      },
      school_insignia: {
        icon: '𓃦', color: '#f59e0b', badge: 'First Duel • School Insignia',
        title: 'FOLLOWING BIBU',
        body: `<p><b>Chaotic Hound (-1 to +3):</b> At the start of each turn, Bibu bolts into a lane with your <b>Dog Bone</b> (or a random active lane) and rolls <b>-1 (Pull 1), 0, or +1/+2/+3 Push</b>!</p>
               <p><b>Bones &amp; Piddle (⊛):</b> Drop Dog Bones to steer Bibu and mark lanes with Piddle (⊛) to cut Rival pushes there by -1 until swept.</p>`
      }
    };

    const YGG_SECRET_TRICKS = {
      perihelion: [
        { id:'ys_p_supernova', name:'Supernova', tier:'Supreme', basePush:1, secretEffect:'supernova', text:'Push 1. Then Push 2 in every lane where you have more cards locked than your Rival, including this lane if the first Push gives you the lead.' },
        { id:'ys_p_sun_dog', name:'Sun Dog', tier:'Supreme', basePush:0, secretEffect:'sun_dog', text:"For your Rival's next 2 turns, they cannot Push this lane's Epoch Stone toward you. Your Push here is increased by 1 during those turns." }
      ],
      crescent: [
        { id:'ys_c_rising_tides', name:'Rising Tides', tier:'Supreme', basePush:1, secretEffect:'rising_tides', text:"Push 1. Next turn, if your Rival doesn't play a card here, Push 1 in every other active lane, excluding claimed lanes." },
        { id:'ys_c_sea_tranquility', name:'Sea of Tranquility', tier:'Supreme', basePush:2, secretEffect:'sea_tranquility', text:'Push 2. Apply Waning Phase in this lane and both adjacent lanes.' }
      ],
      luminary: [
        { id:'ys_l_trinary_star', name:'Trinary Star', tier:'Supreme', basePush:0, secretEffect:'trinary_star', text:'Place a Trinary Star in this lane and both adjacent lanes where available. Each Star Pushes 2.' },
        { id:'ys_l_guiding_star', name:'Guiding Star', tier:'Supreme', basePush:1, secretEffect:'guiding_star', text:'Push 1. Reactivate all eligible Basic and Weak cards in the same row as this card.' }
      ],
      bolide: [
        { id:'ys_b_cataclysm', name:'Cataclysm', tier:'Supreme', basePush:0, secretEffect:'cataclysm', text:'Ablate 3. Gain 5 Heat. If your resulting hand has 1 or fewer cards, Push 2.' },
        { id:'ys_b_leonid_storm', name:'Leonid Storm', tier:'Supreme', basePush:0, secretEffect:'leonid_storm', text:'Spend all Heat to Boost 2 cards. Allocate Heat between them, then play both cards in 2 random lanes.' }
      ],
      nimbus: [
        { id:'ys_n_thunderhead', name:'Thunderhead', tier:'Supreme', basePush:1, secretEffect:'thunderhead', text:'Push 1. Add 5 Storm here. Increase your Sweep Threshold here by 2 until this lane is swept.' },
        { id:'ys_n_tempest', name:'Tempest', tier:'Supreme', basePush:0, secretEffect:'tempest', text:'Add 1 Storm in every active lane, then Push in each lane equal to its Storm. Storm is not consumed.' }
      ],
      entropy: [
        { id:'ys_e_gravitational_prison', name:'Gravitational Prison', tier:'Supreme', basePush:2, secretEffect:'gravitational_prison', text:"Push 2. While locked here, Rival's Sweep Threshold is increased by 2. At the start of each player's turn, if Rival has 3+ cards locked here, Push this lane's Epoch Stone 1 toward Rival." },
        { id:'ys_e_heat_death', name:'Heat Death', tier:'Supreme', basePush:0, secretEffect:'heat_death', text:'Immediately trigger a Sweep in every active lane. For every lane that sweeps 3+ cards, Push that lane’s Epoch Stone 1 toward Rival.' }
      ],
      umbra: [
        { id:'ys_u_tar_sands', name:'Tar Sands', tier:'Supreme', basePush:0, secretEffect:'tar_sands', text:'Place a visible Mine in this lane and both adjacent lanes in the same row.' },
        { id:'ys_u_nightfall', name:'Nightfall', tier:'Supreme', basePush:0, secretEffect:'nightfall', text:'Pull 1. If this triggers a Mine, that Mine gains +2 Push and adjacent Mines are triggered with their normal effects only.' }
      ],
      horology: [
        { id:'ys_h_time_compression', name:'Time Compression', tier:'Supreme', basePush:1, secretEffect:'time_compression', text:'Push 1. Draw 2 cards, then advance every Charging card in your hand to maximum, including cards just drawn.' },
        { id:'ys_h_theory_relativity', name:'Theory of Relativity', tier:'Supreme', basePush:0, secretEffect:'theory_relativity', text:"When swept, reverse Epoch Stone movement caused by Rival's last 3 cards played in this lane. Does not undo any other effects." }
      ],
      apsis: [
        { id:'ys_a_parabolic_orbit', name:'Parabolic Orbit', tier:'Supreme', basePush:0, secretEffect:'parabolic_orbit', text:'Play an Ephemeral Periapsis in this lane, then advance all Orbital cards 2 spaces. The Ephemeral Periapsis behaves normally and disappears when swept.' },
        { id:'ys_a_three_body', name:'3 Body Problem', tier:'Supreme', basePush:0, secretEffect:'three_body', text:'Push this lane equal to the number of Rival cards in both adjacent lanes.' }
      ],
      pernicious: [
        { id:'ys_pr_vile_martyrdom', name:'Vile Martyrdom', tier:'Supreme', basePush:0, secretEffect:'vile_martyrdom', text:'Play a Totem of Lunacy here. If Rival claims this lane, receive 8 Madness. Only one player-owned Totem of Lunacy may exist on the board.' },
        { id:'ys_pr_most_merciful', name:'Most Merciful Thing', tier:'Supreme', basePush:0, secretEffect:'most_merciful', text:'Destroy a Totem of Madness here, if present. Push equal to your current Agitation. If none is present, this card remains playable and the destruction simply fails.' }
      ],
      insignia: [
        { id:'ys_in_shebople', name:'Shebople', tier:'Supreme', basePush:0, secretEffect:'shebople', text:'Place a Bone in every active lane. If a lane already has a Bone, Push 2 there.' },
        { id:'ys_in_wobby_bobble', name:'Wobby Bobble', tier:'Supreme', basePush:0, secretEffect:'wobby_bobble', text:'Immediately trigger 2 consecutive Bibu dashes. Bibu leaves Piddle in every lane he visits; if Piddle already existed there, Push 2 separately in that lane.' }
      ],
      cadence: [
        { id:'ys_ca_opus_arcanum', name:'Opus Arcanum', tier:'Supreme', basePush:0, secretEffect:'opus_arcanum', text:'Choose any melody and immediately activate it and its corresponding Aura for 3 turns, regardless of current notes.' },
        { id:'ys_ca_opus_solum', name:'Opus Solum', tier:'Supreme', basePush:0, secretEffect:'opus_solum', text:'Extend your current melody by 5 turns, then play another card from your hand. If no melody is active, the extension does nothing but you still play another card.' }
      ]
    };

    const YGG_DRAFT_EXCLUSIONS = {
      perihelion: [],
      crescent: [],
      luminary: [],
      entropy: [],
      umbra: ['u_caravan_diversion'],
      horology: ['h_isochronous_surge'],
      bolide: ['b_impact_crater', 'b_kinetic_energy'],
      nimbus: ['n_cumulus_swell', 'n_high_pressure_zone'],
      apsis: ['a_lagrange_point', 'a_orbital_accelerator'],
      pernicious: ['pr_hasturs_gift'],
      insignia: ['in_mini_gog', 'in_mimugator'],
      cadence: ['ca_diminuendo']
    };

    const YGG_BOSS_META = {
      dvalinn:    { id: 'dvalinn',    name: 'Dvalinn',    symbol: 'ᛉ', title: 'The Stag of the Fields',    arena: 'The Fields (7 Lanes, ±5)' },
      nidhoggr:   { id: 'nidhoggr',   name: 'Níðhöggr',   symbol: 'ᚦ', title: 'The Wyrm of the Seas',      arena: 'The Seas (No Repeat Lanes)' },
      ratatoskr:  { id: 'ratatoskr',  name: 'Ratatoskr',  symbol: 'ᛒ', title: 'The Gossip of the Forests', arena: 'The Forests (Hand -1, 3 Acorns)' },
      vedrfolnir: { id: 'vedrfolnir', name: 'Veðrfölnir', symbol: 'ᛊ', title: 'The Hawk of the Skies',     arena: 'The Skies (±8, Feathers)' }
    };

    const PLAYABLE_SCHOOL_IDS = ['perihelion', 'crescent', 'luminary', 'bolide', 'nimbus', 'entropy', 'umbra', 'horology', 'apsis', 'pernicious', 'cadence', 'insignia'];

    const YGG_TRIGRAMS = {
      qian: { symbol: '☰', name: 'Qian — Heaven', short: '+1 Hand Size', detail: 'Rival hand size is increased by 1.' },
      dui:  { symbol: '☱', name: 'Dui — Lake', short: 'Turn 1: +2 Hand', detail: 'Rival starts the encounter with 2 additional cards in its opening hand.' },
      li:   { symbol: '☲', name: 'Li — Fire', short: 'Push-3 → Push-4', detail: 'One Push-3 card in the rival deck is upgraded to Push-4.' },
      zhen: { symbol: '☳', name: 'Zhen — Thunder', short: 'Push-1 Free (1/turn)', detail: 'The first rival card with an effective Push of 1 each turn is a Free Action.' },
      xun:  { symbol: '☴', name: 'Xun — Wind', short: 'Sweep Threshold −1', detail: 'The rival needs one less Sweep Weight to sweep its lanes.' },
      kan:  { symbol: '☵', name: 'Kan — Water', short: '3× Push-1 → Push-2', detail: 'Three Push-1 cards in the rival deck are upgraded to Push-2.' },
      gen:  { symbol: '☶', name: 'Gen — Mountain', short: 'All Weak Tricks start in hand', detail: 'All Weak-tier Tricks from the rival School begin in its opening hand, in addition to its normal opening draw.' },
      kun:  { symbol: '☷', name: 'Kun — Earth', short: 'No first-player handicap', detail: 'If the rival goes first on Turn 1, the normal first-player Center Lane handicap is ignored.' }
    };

    const YGG_TRIGRAM_EARLY_POOL = ['qian', 'dui', 'kan', 'gen'];

    const YGG_TRIGRAM_ADVANCED_POOL = ['li', 'zhen', 'xun', 'kun'];

    const IRIS_RIVAL_TRIGRAM_COUNTS = [0, 1, 2, 3, 4, 4, 5];

    const YGG_ITEMS = {
      norns_tears: {
        id: 'norns_tears',
        name: "Norn's Tears",
        symbol: 'ᛚ',
        usesTurn: false,
        tag: 'Passive • 1x per Duel',
        text: 'Thread of Fate (Passive): Once per duel, when you would lose a lane, rewind that Epoch Stone back to -2 instead and Draw 2 cards.'
      },
      shiny_gleipnir: {
        id: 'shiny_gleipnir',
        name: 'Shiny Gleipnir',
        symbol: 'ᚻ',
        usesTurn: false,
        tag: 'Passive • Every 5th Trick',
        text: 'Silken Snare (Passive): Every 5th Trick your Rival plays becomes Tangled (stays on board through Sweeps, 0 Sweep weight, passive silenced). After 5 turns, the next Rival Trick becomes Tangled and the old one is discarded.'
      },
      freyrs_gamble: {
        id: 'freyrs_gamble',
        name: "Freyr's Gamble",
        symbol: 'ᚨ',
        usesTurn: false,
        tag: 'Free Action • 6-Card Start',
        text: 'Adds the Wise Sword to your starting Hand (6 cards). Playing Wise Sword is a Free Action: Push 1, never sweeps, and jumps to a random open lane every turn to Push 1.'
      },
      gjallarhorn: {
        id: 'gjallarhorn',
        name: 'Gjallarhorn',
        symbol: 'ᚷ',
        usesTurn: false,
        tag: 'Passive • Every 3 Turns',
        text: 'Call of Heimdall (Passive): Every 3 of your turns, bounces 1 of your locked non-passive cards back to your Hand (skips self-activating passives like Prominence or Orbitals).'
      },
      bifrost_prism: {
        id: 'bifrost_prism',
        name: 'Bifröst Prism',
        symbol: 'ᛈ',
        usesTurn: false,
        tag: 'Passive • On Sweep',
        text: 'Prismatic Bridge (Passive): Whenever you Sweep a lane, you may move 1 of the swept cards directly into another active lane instead of your Discard Pile.'
      },
      huginns_talons: {
        id: 'huginns_talons',
        name: "Huginn's Talons",
        symbol: 'ᚺ',
        usesTurn: false,
        tag: 'Passive • Every 3 Turns',
        text: "Raven's Sight (Passive): Every 3 of your turns, immediately Push +1 in the active lane where you are furthest behind (leftmost on a tie)."
      }
    };

    const YGG_FORGE_RUNE_POOL = [
      { id: 'push', glyph: 'ᛟ', name: 'Push Rune', short: '+1 Base Push', desc: 'This card gains +1 Base Push.' },
      { id: 'start', glyph: 'ᛏ', name: 'Start Rune', short: 'Opening Hand', desc: 'This card is always drawn first into your opening hand.' },
      { id: 'free', glyph: 'ᛃ', name: 'Free Rune', short: 'Free Basic Play', desc: 'A Basic card can be played without consuming your normal play/action.' },
      { id: 'speed', glyph: 'ᛞ', name: 'Speed Rune', short: 'Return to Deck', desc: 'When swept, this card returns to your Deck instead of your Discard.' },
      { id: 'ephemeral', glyph: 'ᛜ', name: 'Ephemeral Rune', short: 'Create a Copy', desc: 'When played, create exactly one temporary copy in your hand and gain +1 hand size for the rest of this turn. The copy inherits all other runes and vanishes when swept.' }
    ];

    const IRIS_DUHKHAS = [
      // The Noble Eightfold Path (8)
      { id: 'd_right_view',          group: 'Eightfold Path', name: 'Right View',          desc: 'Claim the Center Lane (Lane 3) before your rival does.' },
      { id: 'd_right_intention',     group: 'Eightfold Path', name: 'Right Intention',     desc: 'Claim Lane 2 or Lane 4 as your very first claimed lane.' },
      { id: 'd_right_speech',        group: 'Eightfold Path', name: 'Right Speech',        desc: 'Play at least 6 School Tricks during the duel.' },
      { id: 'd_right_action',        group: 'Eightfold Path', name: 'Right Action',        desc: 'Win the duel in 20 turns or fewer.' },
      { id: 'd_right_livelihood',    group: 'Eightfold Path', name: 'Right Livelihood',    desc: 'Trigger 2 or more Sweeps during the duel.' },
      { id: 'd_right_effort',        group: 'Eightfold Path', name: 'Right Effort',        desc: 'Push a single Epoch Stone +6 or more spaces in one turn.' },
      { id: 'd_right_mindfulness',   group: 'Eightfold Path', name: 'Right Mindfulness',   desc: 'Win without letting your rival claim more than 1 lane.' },
      { id: 'd_right_concentration', group: 'Eightfold Path', name: 'Right Concentration', desc: 'Play 3 cards in a row into the same lane across consecutive turns.' },
      // The Seven Factors of Awakening (7)
      { id: 'd_mindfulness',         group: '7 Factors',      name: 'Mindfulness',         desc: 'Win without letting any Epoch Stone ever reach -5.' },
      { id: 'd_investigation',       group: '7 Factors',      name: 'Investigation',       desc: 'Play at least 1 Trick from each of your 3 drafted Academies without playing a Basic Move between them.' },
      { id: 'd_energy',              group: '7 Factors',      name: 'Energy',              desc: 'Cast your drafted Ultimate Trick at least twice during the duel.' },
      { id: 'd_joy',                 group: '7 Factors',      name: 'Joy',                 desc: 'Have all 3 of your Celestial Familiar cards locked on the board at one time.' },
      { id: 'd_tranquility',         group: '7 Factors',      name: 'Tranquility',         desc: 'Land the final claiming push on at least 1 lane with a Basic Move.' },
      { id: 'd_concentration',       group: '7 Factors',      name: 'Concentration',       desc: 'Claim a lane while you have 3 or more locked cards in that lane.' },
      { id: 'd_equanimity',          group: '7 Factors',      name: 'Equanimity',          desc: 'Claim both outer lanes (Lane 1 and Lane 5) before the duel ends.' }
    ];

    const IRIS_MIND_PALACES = [
      { id: 'mp_perihelion', schoolId: 'perihelion', name: 'Solar Corona',       element: 'Solar',   symbol: '☀', color: '#ff8c38', desc: 'Rising golden solar flares & warm pulsing corona radiance.' },
      { id: 'mp_crescent',   schoolId: 'crescent',   name: 'Lunar Tidepool',     element: 'Lunar',   symbol: '☽', color: '#38d9ff', desc: 'Drifting silver-cyan tidal mist & shimmering crescent arcs.' },
      { id: 'mp_luminary',   schoolId: 'luminary',   name: 'Stellar Lattice',    element: 'Stellar', symbol: '✦', color: '#651FFF', desc: 'Twinkling violet star nodes woven with shifting constellation beams.' },
      { id: 'mp_bolide',     schoolId: 'bolide',     name: 'Meteor Forge',       element: 'Meteor',  symbol: '☄', color: '#ff4757', desc: 'Diagonal crimson meteor streaks & rising volcanic embers.' },
      { id: 'mp_nimbus',     schoolId: 'nimbus',     name: 'Emerald Tempest',    element: 'Cloud',   symbol: '☁', color: '#2ed573', desc: 'Rolling emerald storm clouds with soft distant lightning flickers.' },
      { id: 'mp_entropy',    schoolId: 'entropy',    name: 'Golden Void',        element: 'Void',    symbol: '◈', color: '#eccc68', desc: 'Golden dust motes spiraling gently toward a central void ring.' },
      { id: 'mp_umbra',      schoolId: 'umbra',      name: 'Rose Mirage',        element: 'Shadow',  symbol: '◐', color: '#e27d8e', desc: 'Layered dark-plum & rose-charcoal dunes beneath a giant rose-rimmed half-eclipsed sun. Each claimed lane deepens the shadow across the dunes; Umbral Collapse turns the ring blood-rose and sends rose-gold embers rising off the crests.' },
      { id: 'mp_horology',   schoolId: 'horology',   name: 'Silver Clockwork',   element: 'Time',    symbol: '⧗', color: '#f8fafc', desc: 'Rotating translucent silver clockwork rings & sweeping pendulum arcs.' },
      { id: 'mp_apsis',      schoolId: 'apsis',      name: 'Samarkand Orrery',   element: 'Orbital', symbol: '☊', color: '#8b9bb4', desc: 'Concentric gunmetal orbital tracks with gliding steel planetoids.' },
      { id: 'mp_pernicious', schoolId: 'pernicious', name: 'The Sunken Sanctum',  element: 'Abyssal',  symbol: '𓂍', color: '#a3e635', desc: 'A pitch-dark chamber lit by a single burning #a3e635 fire as menacing watchers loom from the gloom. Deity\'s Plaything ignites a giant glowing 𓋇.' },
      { id: 'mp_insignia',   schoolId: 'insignia',   name: "Bibu's Lair",         element: 'Canine',   symbol: '𓃦', color: '#F2921D', desc: 'Orange-gold & twilight-plum club spotlights swing over meandering paw prints. MEGA MIKMIK! sends stars & dog bones soaring up the beams as paw prints race.' },
      { id: 'mp_cadence',    schoolId: 'cadence',    name: 'Cadence Conservatory',element: 'Harmonic', symbol: '♫',  color: '#e879f9', desc: 'A swinging central metronome flanked by Cyan, Magenta & Yellow sound waves that flare at 3+ melody notes and harmonize together on Grand Symphony.' }
    ];

    const ARCHITECT_STUDY_PALACE = {
      id: 'mp_architects_study',
      schoolId: 'architects_study',
      name: "The Architect's Study",
      element: 'Secret Mastery',
      symbol: '♛',
      color: '#eab308',
      secret: true,
      desc: 'A vast twilight library with soaring shelves, swaying lanterns, a soft green velvet chair, and flying books trailing verse. Ultimates ring a low gong and flare the lanterns.'
    };

    const ARCHITECT_BARGE_SHIP = {
      id: 'architects_barge',
      name: "The Architect's Barge",
      free: false,
      secret: true,
      color: '#eab308',
      tag: 'Secret Mastery Vessel',
      desc: 'An ornate magic carpet bearing a flickering candle, trailing luminous lines of twilight verse across the Star Web.'
    };

    const IRIS_SHIP_SKINS = [
      { id: 'astrolabe_skiff',  name: 'Astrolabe Skiff',  free: true,  color: '#fde68a', tag: 'Default Vessel',     desc: 'Classic brass-and-lapis Silk Road observatory skiff.' },
      { id: 'solar_clipper',    name: 'Solar Clipper',    free: false, color: '#ff8c38', tag: 'Perihelion • Solar',  desc: 'Twin gold-and-amber solar-sail cruiser.' },
      { id: 'crescent_cutter',  name: 'Crescent Cutter',  free: false, color: '#38d9ff', tag: 'Crescent • Lunar',    desc: 'Sleek cyan twin-fin lunar interceptor.' },
      { id: 'stellar_prism',    name: 'Stellar Prism',    free: false, color: '#651FFF', tag: 'Luminary • Stellar',  desc: 'Faceted violet star-crystal vessel with glowing constellation nodes.' },
      { id: 'meteor_lance',     name: 'Meteor Lance',     free: false, color: '#ff4757', tag: 'Bolide • Meteor',     desc: 'Crimson arrowhead cruiser trailing blazing volcanic embers.' },
      { id: 'tempest_schooner', name: 'Tempest Schooner', free: false, color: '#2ed573', tag: 'Nimbus • Cloud',      desc: 'Twin-hulled emerald wind-sailer riding electric storm arcs.' },
      { id: 'void_sloop',       name: 'Void Sloop',       free: false, color: '#eccc68', tag: 'Entropy • Void',      desc: 'Dark hull suspended inside a fractured golden event-horizon ring.' },
      { id: 'mirage_dhow',      name: 'Mirage Dhow',      free: false, color: '#e27d8e', tag: 'Umbra • Shadow',      desc: 'Swept desert-rose shadow-sailed lateen skiff of Petra.' },
      { id: 'chronos_frigate',  name: 'Chronos Frigate',  free: false, color: '#f8fafc', tag: 'Horology • Time',     desc: 'Crisp silver clockwork gear-vessel with astrolabe stabilizer fins.' },
      { id: 'samarkand_orrery', name: 'Samarkand Orrery', free: false, color: '#8b9bb4', tag: 'Apsis • Orbital',     desc: 'Gunmetal ring-vessel encircled by a gliding steel planetoid.' },
      { id: 'singularity_ark',  name: 'Singularity Ark',  free: false, color: '#818cf8', tag: 'Quasar • Rift',       desc: 'Obsidian & indigo event-horizon halo vessel.' },
      { id: 'dog_house_ship',   name: 'Dog House Ship',   free: false, color: '#F2921D', tag: 'Insignia • Canine',   desc: 'A cozy star-faring kennel cruiser with amber glow, twin boosters, and a gilded dog-bone crest.' },
      { id: 'harmonic_vessel',  name: 'Harmonic Vessel',  free: false, color: '#e879f9', tag: 'Cadence • Harmonic',  desc: 'A resonant opera-magenta lyre starship leaving a glowing trail of musical notes across the cosmos.' }
    ];

    const DZONGKHA_TOTAL_UNLOCKABLES = 24;

    const MANDALA_CHAKRAS = [
      { ring: 1, name: 'Muladhara',    title: 'Root Ring',        color: '#ef4444' },
      { ring: 2, name: 'Svadhisthana', title: 'Sacral Ring',      color: '#f97316' },
      { ring: 3, name: 'Manipura',     title: 'Solar Ring',       color: '#eab308' },
      { ring: 4, name: 'Anahata',      title: 'Heart Ring',       color: '#22c55e' },
      { ring: 5, name: 'Vishuddha',    title: 'Throat Ring',      color: '#38bdf8' },
      { ring: 6, name: 'Ajna',         title: 'Third Eye Ring',   color: '#818cf8' },
      { ring: 7, name: 'Sahasrara',    title: 'The Quasar Core',  color: '#fde68a' }
    ];

    const MOHA_AFFLICTIONS = {
      moha_clinging:    { id: 'moha_clinging',    name: 'Clinging',    short: '0 Sweep, +1 Threshold', desc: 'The card refuses to let go. This card contributes nothing toward your Sweep Threshold. While it remains locked in a lane, that lane’s Sweep Threshold is increased by 1.' },
      moha_distraction: { id: 'moha_distraction', name: 'Distraction', short: 'Discard Trick, +1 Draw', desc: 'The mind wanders when focus is needed. When played, discard 1 Trick from your hand, if possible. Draw 1 additional card at the start of your next turn, up to a maximum hand size of 6.' },
      moha_greed:       { id: 'moha_greed',       name: 'Greed',       short: '-10𑨫 Cargo',        desc: 'Even victory demands its offering. Whenever this card is played, lose 10 unbanked Starlight, if you have any.' },
      moha_sloth:       { id: 'moha_sloth',       name: 'Sloth',       short: 'Wait 1 Turn',       desc: 'The will is slow to awaken. This card cannot be played on the turn it is drawn. It must remain in your hand for 1 full turn before it can be played.' },
      moha_doubt:       { id: 'moha_doubt',       name: 'Doubt',       short: '-1 Base Push',      desc: 'The strength of the card is diminished. Permanently reduce this card’s Base Push by 1, to a minimum of 0.' }
    };

    const IRIS_INSIGHTS = [
      { id: 'qian', symbol: '☰', name: 'Qian', desc: '+1 Hand Size.' },
      { id: 'dui', symbol: '☱', name: 'Dui', desc: '+2 cards in your opening hand.' },
      { id: 'li', symbol: '☲', name: 'Li', desc: 'Upgrade one Push-3 card in your deck to Push-4.' },
      { id: 'zhen', symbol: '☳', name: 'Zhen', desc: 'The first Basic card with effective Push 1 that you play each turn is a free action.' },
      { id: 'xun', symbol: '☴', name: 'Xun', desc: 'Your Sweep Threshold is reduced by 1.' },
      { id: 'kan', symbol: '☵', name: 'Kan', desc: 'Upgrade three Push-1 cards in your deck to Push-2.' },
      { id: 'gen', symbol: '☶', name: 'Gen', desc: 'Choose a Weak Trick; it is guaranteed in every opening hand. If purged, this Insight becomes inactive.' },
      { id: 'kun', symbol: '☷', name: 'Kun', desc: 'Ignore the first negative combat handicap in each encounter.' }
    ];

    const PLAYABLE_BOSS_IDS = ['quasar', 'dvalinn', 'nidhoggr', 'ratatoskr', 'vedrfolnir', 'celestial'];

    const CADENCE_RECIPES = [
      { key: 'echoes',  name: 'Bridge of Echoes', seq: '♪𝅝♩',  tier: 'bridge', color: '#ff6b35', rgb: '255, 107, 53',  turns: 1, desc: '1 Turn: +1 Push in the played lane' },
      { key: 'rest',    name: 'Coda of Rest',     seq: '𝅝♪𝅝',  tier: 'bridge', color: '#39ff14', rgb: '57, 255, 20',   turns: 1, desc: '1 Turn: -1 Sweep threshold in the played lane' },
      { key: 'aria',    name: "Virgil's Aria",    seq: '♪♩♪𝅝', tier: 'aura',   color: '#22d3ee', rgb: '34, 211, 238',  turns: 3, desc: '3 Turns: +2 Max Hand Size (draw up immediately)' },
      { key: 'fanfare', name: "Dante's Fanfare",  seq: '♩♪♩♩', tier: 'aura',   color: '#e879f9', rgb: '232, 121, 249', turns: 3, desc: '3 Turns: +1 Push to all your cards in all lanes' },
      { key: 'fugue',   name: 'Fugue & Misery',   seq: '𝅝♩♩♪', tier: 'aura',   color: '#facc15', rgb: '250, 204, 21',  turns: 3, desc: '3 Turns: -1 Push to all Rival cards in all lanes' }
    ];

    const AURORAL_FACTIONS = {
      college: {
        id: 'college',
        name: 'The Universal College',
        stronghold: 'The College Spire',
        symbol: '⁛',
        permic: '𐍐',
        color: '#60a5fa',
        secondary: '#f8c662',
        creed: 'Order • Precision • Structure',
        visionDesc: 'Heirs to an ancient scholarly order who seek to catalog Source into perfected celestial theorems.',
        chronicleDesc: 'Descendants of the Grandmaster who felled The Celestial—demanding order, precision, and structure beneath the aurora.'
      },
      wayfinders: {
        id: 'wayfinders',
        name: 'The Wayfinders',
        stronghold: 'The Cloud Observatory',
        symbol: '𑩄',
        permic: '𐍑',
        color: '#fb7185',
        secondary: '#fffbeb',
        creed: 'Flow • Redirection • Harmony',
        visionDesc: 'Mountain mystics who read the sky as a living mirror, determined to keep Source circulating freely.',
        chronicleDesc: 'After the fall of The Celestial, those of the Iris Dzongkha descended their peaks to teach and guide in flow, redirection, and harmony.'
      },
      yggdrasil: {
        id: 'yggdrasil',
        name: 'The Boughs of Yggdrasil',
        stronghold: 'The Hanging Canopy',
        symbol: 'ᛉ',
        permic: '𐍒',
        color: '#4ade80',
        secondary: '#F8C662',
        creed: 'Challenge • Ambition • Extremity',
        visionDesc: 'Sky-climbers from a distant towering canopy who view the floating archipelago as the ultimate summit.',
        chronicleDesc: 'After the Guardians left the World-Tree, climbers forged hanging cities in its branches—prizing ambition and mastery in extremity.'
      }
    };

    const AURORAL_LANDMARKS = {
      library:      { id: 'library',      name: 'The Frost-Glass Library',     permic: '𐍔', bonus: '+20% Source on Attack skirmishes' },
      archive:      { id: 'archive',      name: 'The Glacial Archive',         permic: '𐍕', bonus: '+20% Source on Defend skirmishes' },
      palace:       { id: 'palace',       name: 'The Aurora Palace',           permic: '𐍖', bonus: '+15% passive faction pressure each Clockwork Tick' },
      observatory:  { id: 'observatory',  name: 'The Boreal Observatory',      permic: '𐍗', bonus: 'Reveals enemy faction Source surges on tile hover' },
      conservatory: { id: 'conservatory', name: 'The Wind-Chime Conservatory', permic: '𐍘', bonus: '+25% bonus Source on 3-0 clean sweeps' },
      citadel:      { id: 'citadel',      name: 'The Rime-Iron Citadel',       permic: '𐍙', bonus: 'Owned territories require +25% more rival Source to flip' }
    };

    // Exactly 22 Territories: 3 Permanent Strongholds + 18 Contested Isles (6 per faction, incl. 6 Landmarks) + 1 Center Nascence of Source
    const AURORAL_TERRITORIES = [
      // 3 Permanent Home Strongholds
      { id: 'sh_college',    name: 'The College Spire',           kind: 'stronghold', startOwner: 'college',    x: 12, y: 17, adj: ['c_bastion', 'c_steps', 'c_library'] },
      { id: 'sh_wayfinders', name: 'The Cloud Observatory',       kind: 'stronghold', startOwner: 'wayfinders', x: 88, y: 17, adj: ['w_bastion', 'w_steps', 'w_observatory'] },
      { id: 'sh_yggdrasil',  name: 'The Hanging Canopy',          kind: 'stronghold', startOwner: 'yggdrasil',  x: 50, y: 90, adj: ['y_bastion', 'se_shoal', 'y_citadel'] },

      // Center Crown Monument (1)
      { id: 'nascence',      name: 'Nascence of Source',          kind: 'nascence',   startOwner: 'neutral',    x: 50, y: 47, adj: ['in_nw', 'in_ne', 'in_s'] },

      // College Starting Isles (6 Contested — incl. Library & Archive)
      { id: 'in_nw',         name: 'Rime-Shard Terrace',          kind: 'isle',       startOwner: 'college',    x: 37, y: 40, adj: ['nascence', 'in_ne', 'in_s', 'c_library', 'c_archive', 'w_palace'] },
      { id: 'c_bastion',     name: 'Astrolabe Quay',              kind: 'isle',       startOwner: 'college',    x: 27, y: 13, adj: ['sh_college', 'c_library', 'n_bridge'] },
      { id: 'c_steps',       name: 'Lapis Sky-Steps',             kind: 'isle',       startOwner: 'college',    x: 11, y: 41, adj: ['sh_college', 'c_library', 'c_archive', 'sw_shoal'] },
      { id: 'c_library',     name: 'The Frost-Glass Library',     kind: 'landmark',   landmarkId: 'library',     startOwner: 'college',    x: 25, y: 28, adj: ['sh_college', 'c_bastion', 'c_steps', 'in_nw', 'n_bridge'] },
      { id: 'c_archive',     name: 'The Glacial Archive',         kind: 'landmark',   landmarkId: 'archive',     startOwner: 'college',    x: 24, y: 56, adj: ['c_steps', 'in_nw', 'in_s', 'sw_shoal'] },
      { id: 'n_bridge',      name: 'Zenith Cloud-Arch',           kind: 'isle',       startOwner: 'college',    x: 44, y: 15, adj: ['c_bastion', 'c_library', 'w_palace', 'w_bastion'] },

      // Wayfinders Starting Isles (6 Contested — incl. Observatory & Palace)
      { id: 'in_ne',         name: 'Prism-Drift Span',            kind: 'isle',       startOwner: 'wayfinders', x: 63, y: 40, adj: ['nascence', 'in_nw', 'in_s', 'w_observatory', 'w_palace', 'y_conservatory'] },
      { id: 'w_bastion',     name: 'Lantern Aerie',               kind: 'isle',       startOwner: 'wayfinders', x: 73, y: 13, adj: ['sh_wayfinders', 'w_observatory', 'n_bridge', 'w_palace'] },
      { id: 'w_steps',       name: 'Saffron Wind-Ledge',          kind: 'isle',       startOwner: 'wayfinders', x: 89, y: 41, adj: ['sh_wayfinders', 'w_observatory', 'e_ridge'] },
      { id: 'w_observatory', name: 'The Boreal Observatory',      kind: 'landmark',   landmarkId: 'observatory', startOwner: 'wayfinders', x: 75, y: 28, adj: ['sh_wayfinders', 'w_bastion', 'w_steps', 'in_ne', 'e_ridge'] },
      { id: 'w_palace',      name: 'The Aurora Palace',           kind: 'landmark',   landmarkId: 'palace',      startOwner: 'wayfinders', x: 56, y: 23, adj: ['n_bridge', 'w_bastion', 'in_nw', 'in_ne'] },
      { id: 'e_ridge',       name: 'Cloud-Step Spire',            kind: 'isle',       startOwner: 'wayfinders', x: 86, y: 60, adj: ['w_steps', 'w_observatory', 'y_conservatory', 'se_shoal'] },

      // Yggdrasil Starting Isles (6 Contested — incl. Citadel & Conservatory)
      { id: 'in_s',          name: 'Boreal Root-Bridge',          kind: 'isle',       startOwner: 'yggdrasil',  x: 50, y: 63, adj: ['nascence', 'in_nw', 'in_ne', 'y_citadel', 'c_archive', 'y_conservatory'] },
      { id: 'sw_shoal',      name: 'Amber Bough-Shoal',           kind: 'isle',       startOwner: 'yggdrasil',  x: 24, y: 74, adj: ['c_steps', 'c_archive', 'y_bastion', 'y_citadel'] },
      { id: 'y_bastion',     name: 'Root-Sling Pier',             kind: 'isle',       startOwner: 'yggdrasil',  x: 34, y: 86, adj: ['sh_yggdrasil', 'sw_shoal', 'y_citadel'] },
      { id: 'y_citadel',     name: 'The Rime-Iron Citadel',       kind: 'landmark',   landmarkId: 'citadel',     startOwner: 'yggdrasil',  x: 50, y: 77, adj: ['sh_yggdrasil', 'y_bastion', 'sw_shoal', 'se_shoal', 'in_s'] },
      { id: 'y_conservatory',name: 'The Wind-Chime Conservatory', kind: 'landmark',   landmarkId: 'conservatory',startOwner: 'yggdrasil',  x: 75, y: 56, adj: ['e_ridge', 'in_ne', 'in_s', 'se_shoal'] },
      { id: 'se_shoal',      name: 'Gale-Crowned Crag',           kind: 'isle',       startOwner: 'yggdrasil',  x: 71, y: 78, adj: ['sh_yggdrasil', 'e_ridge', 'y_conservatory', 'y_citadel'] }
    ];

    /* ================= v1.8.5 CARD TEXT ECONOMY: CONCISE SHORTHAND & KEYWORD GLOSSARY ================= */
    const CARD_KEYWORD_GLOSSARY = {
      unstoppable: { label: 'Unstoppable', desc: 'Cannot be reduced, canceled, or redirected by Rival Tricks.' },
      ephemeral:   { label: 'Ephemeral',   desc: 'Vanishes permanently when swept instead of going to Discard.' },
      ablate:      { label: 'Ablate N',    desc: 'Gain +N Heat, discard N cards, and gain +N Burnout (reduces next draw cap, cools by 1/turn).' },
      storm:       { label: '☁ Storm',     desc: 'Barometric charge built in a lane by Nimbus cards (Basic Moves add +1☁; Familiars add 0).' },
      mine:        { label: 'Mine',        desc: 'Visible trap on a track space; triggers ▲2 if Rival crosses it.' },
      mirage:      { label: 'Mirage',      desc: 'Hidden trap in a lane; Rival’s next card played there loses −2 Push.' },
      charging:    { label: 'Charging (4)',desc: 'Gains +1 Push at the end of each of your turns in hand (max 4). Resets on play, discard, or sweep.' },
      mute:        { label: 'Mute',        desc: 'Silences lane passives, Mines, Mirages, Storm weights, Row checks & Sweep shifts (except Eclipse) until any Sweep.' },
      orbital:     { label: 'Orbital',     desc: 'Orbits 1 active lane to the right at Turn Start (wrapping edge-to-edge) and Pushes 1.' },
      totem:       { label: 'Totem',       desc: 'Grants +1 Madness per space the Epoch Stone moves toward you in this lane (stacks).' },
      agitation:   { label: 'Agit',        desc: 'Permanent bonus Push from Madness (+1 at 2, +2 at 5, +3 at 9, +4 at 14 Madness).' },
      bone:        { label: '⊶ Bone',      desc: 'Lures Bibu to this lane on Turn Start (he eats it and triggers a −1 to +3 roll).' },
      piddle:      { label: '⊛ Piddle',    desc: 'Marks a lane until swept: Rival cards played there lose −1 Push.' },
      straddle:    { label: 'Straddle',    desc: 'Locks into 2 adjacent active lanes at once; each half sweeps independently.' },
      lock:        { label: 'Lock',        desc: 'Freezes the Epoch Stone in place until the Eclipse owner Sweeps this lane.' },
      poison:      { label: 'Poison',      desc: 'Target card permanently suffers −2 Push (min 0) through Sweeps and redraws until recast.' }
    };

    const CARD_CONCISE_META = {
      // Basic Moves
      bm_push1: { badge: '▲1', traits: [], short: 'Push the Epoch Stone <b>▲1</b>.' },
      bm_push2: { badge: '▲2', traits: [], short: 'Push the Epoch Stone <b>▲2</b>.' },
      bm_push3: { badge: '▲3', traits: [], short: 'Push the Epoch Stone <b>▲3</b>.' },

      // 1. Perihelion
      p_dawn_hold:     { badge: '▲1', traits: [], short: 'Rival cannot push this lane next turn.' },
      p_high_noon:     { badge: '▲1', traits: ['↺×2'], short: 'Counts as 2 toward Sweep.' },
      p_rising_sun:    { badge: '▲2', traits: [], short: 'If losing this lane, <b>▲3</b> instead.' },
      p_core_eruption: { badge: '▲3', traits: ['Unstoppable'], short: 'Cannot be reduced, canceled, or redirected.', keywords: ['unstoppable'] },
      p_prominence:    { badge: '▲1', traits: [], short: '<b>Locked • Turn Start:</b> <b>▲1</b> here.' },
      p_eclipse:       { badge: '▲0', traits: ['Lock'], short: '<b>Locked:</b> Stone cannot move until you Sweep here.', keywords: ['lock'] },

      // 2. Crescent
      c_ebb_flow:      { badge: '▲1', traits: [], short: 'If Rival pushes here next turn, <b>Turn Start:</b> <b>▲X</b> in another lane <i>(X = their push, max 3)</i>.' },
      c_waning_phase:  { badge: '▲1', traits: [], short: 'Rival’s next <b>▲3+</b> ⧉ here gets <b>−2 Push</b>.' },
      c_spring_tide:   { badge: '▼1', traits: [], short: 'Adjacent lane: <b>▲3</b> <i>(<b>▲4</b> if Rival played here last turn)</i>.' },
      c_waxing_strike: { badge: '▲X', traits: [], short: '<b>▲X</b> = Rival’s last stone move here <i>(min 2, max 5)</i>.' },
      c_tidal_undertow:{ badge: '▲2', traits: [], short: 'If losing here, <b>+▲1</b> per 2 spaces behind.' },
      c_blood_moon:    { badge: '▲0', traits: ['Mirror'], short: 'Mirror this stone across 0. <i>(If at 0 or ahead, <b>▲2</b> instead.)</i>' },

      // 3. Luminary
      l_binary_star:      { badge: '▲1', traits: ['Straddle'], short: 'Straddles an adjacent lane if available (<b>▲1</b> each; playable solo). Sweeps separately.', keywords: ['straddle'] },
      l_parallax:         { badge: '▲1', traits: [], short: '<b>+▲</b> equal to strongest adjacent same-Row ⧉ <i>(max +2)</i>.' },
      l_astral_resonance: { badge: '▲2', traits: [], short: 'Adjacent lanes with your same-Row ⧉: <b>▲1</b>.' },
      l_galactic_equator: { badge: '▲2', traits: [], short: '<b>+▲1</b> per other ⧉ of yours in the same Row.' },
      l_asterism:         { badge: '▲2', traits: [], short: 'Place an <b>Ephemeral</b> Star (<b>▲1</b>) in an adjacent lane.', keywords: ['ephemeral'] },
      l_syzygy:           { badge: '▲X', traits: [], short: 'Place an <b>Ephemeral</b> Star (<b>▲1</b>) in all other lanes. Then <b>▲2</b> here per adjacent Star.', keywords: ['ephemeral'] },

      // 4. Bolide
      b_ablative_surge:    { badge: '▲2', traits: ['Ablate 1'], short: '+1 Heat • Discard 1 ⧉ • +1 Burnout.', keywords: ['ablate'] },
      b_friction_flare:    { badge: '▲1', traits: [], short: 'If ≤3 ⧉ in hand, <b>▲2</b> instead.' },
      b_impact_crater:     { badge: '▼1', traits: ['↺×2'], short: '<b>Locked:</b> <b>Ablate</b> ⧉ played here gain <b>2× Heat</b>.', keywords: ['ablate'] },
      b_terminal_velocity: { badge: '▲2', traits: [], short: 'If ≤3 ⧉ in hand, <b>▲4</b> instead.' },
      b_kinetic_energy:    { badge: '▲2', traits: ['Ablate 2'], short: '+2 Heat • Discard 2 ⧉ • +2 Burnout.', keywords: ['ablate'] },
      b_extinction_event:  { badge: '▲X', traits: ['≥3 Heat'], short: 'Spend all Heat: <b>▲2</b> per Heat. If this claims the lane, drop an <b>Impact Crater</b> in an adjacent lane.', keywords: ['ablate'] },

      // 5. Nimbus
      n_cumulus_swell:     { badge: '▲1', traits: ['+3☁'], short: 'Adds 3☁ here.', keywords: ['storm'] },
      n_static_discharge:  { badge: '▲1', traits: ['+2☁', '↺0'], short: 'Adds 2☁. Does not count toward Sweep.', keywords: ['storm'] },
      n_high_pressure_zone:{ badge: '▲1', traits: ['+2☁'], short: '<b>Locked:</b> Your Sweep threshold here is <b>+3</b>.', keywords: ['storm'] },
      n_fulmination:       { badge: '▲X', traits: ['+1☁'], short: '<b>▲X</b> = your ☁ here <i>(including this)</i>.', keywords: ['storm'] },
      n_wind_shear:        { badge: '▲1', traits: [], short: '<b>+▲1</b> per Rival ⧉ locked here.' },
      n_supercell:         { badge: '▲X', traits: [], short: '<b>▲X</b> = your ☁ + Rival ⧉ locked here.', keywords: ['storm'] },

      // 6. Entropy
      e_time_dilation:  { badge: '▲1', traits: [], short: 'If Rival has 3+ ⧉ locked here, <b>▲2</b> instead. <b>Locked:</b> Rival Sweep <b>+1</b>.' },
      e_singularity:    { badge: '▲1', traits: [], short: '<b>Locked:</b> Your Sweep <b>−1</b>. <b>On Sweep:</b> <b>▲1</b> here.' },
      e_quantum_tunnel: { badge: '▲2', traits: [], short: 'May Sweep yourself here now. If 3+ ⧉ swept, <b>+▲1</b>.' },
      e_event_horizon:  { badge: '▲2', traits: [], short: '<b>Locked:</b> Rival Sweep is <b>7</b>. <b>Turn Start:</b> If Rival has 5+ ⧉ locked here, <b>▲1</b>.' },
      e_false_vacuum:   { badge: '▲2', traits: [], short: '<b>Locked • Any Sweep:</b> <b>▲2</b> here <i>(even if cleared)</i>.' },
      e_the_void:       { badge: '▲1', traits: [], short: '<b>Locked:</b> Rival cannot Sweep here. <b>On Sweep:</b> <b>▲1</b> per Rival ⧉ here <i>(max 4)</i>, then Rival Sweeps.' },

      // 7. Umbra
      u_canyon_mine:       { badge: '▲1', traits: ['Mine'], short: 'Plant a <b>Mine</b> on this stone’s starting space.', keywords: ['mine'] },
      u_desert_mirage:     { badge: '▲1', traits: ['Mirage'], short: 'Hide a <b>Mirage</b> in any active lane.', keywords: ['mirage'] },
      u_shifting_sands:    { badge: '▲1', traits: ['Swap'], short: 'May swap this stone with an adjacent lane’s stone.' },
      u_veiled_ambush:     { badge: '▲1', traits: ['Mine', 'Mirage'], short: 'Plant a <b>Mine</b> here; hide a <b>Mirage</b> in another lane.', keywords: ['mine', 'mirage'] },
      u_caravan_diversion: { badge: '▲2', traits: ['Swap'], short: 'May swap this stone with any lane holding your <b>Mine</b> or <b>Mirage</b>.', keywords: ['mine', 'mirage'] },
      u_umbral_collapse:   { badge: '▲2', traits: [], short: 'Reveal all <b>Mirages</b> as <b>Mines</b>, then detonate every <b>Mine</b> (<b>▲2</b> each).', keywords: ['mine', 'mirage'] },

      // 8. Horology
      h_pendulum_tick:     { badge: '▲1', traits: ['In Hand'], short: 'Your Basic <b>▲1</b> ⧉ gain <b>+▲1</b> <i>(stacks)</i>.' },
      h_clepsydra_drip:    { badge: '▲1', traits: ['Charging (4)'], short: 'Gains <b>+▲1</b> each turn end in hand <i>(max 4)</i>.', keywords: ['charging'] },
      h_escapement_mute:   { badge: '▲2', traits: ['Mute'], short: 'Silence all lane passives <i>(except Eclipse)</i> until any Sweep.', keywords: ['mute'] },
      h_chronometer_coil:  { badge: '▲1', traits: ['Charging (4)'], short: 'If played at <b>▲3+</b>, <b>Draw 2 ⧉</b> <i>(up to 6 hand)</i>.', keywords: ['charging'] },
      h_isochronous_surge: { badge: '▲2', traits: [], short: 'Advance all <b>Charging</b> ⧉ in hand by <b>+1</b> <i>(max 4)</i>.', keywords: ['charging'] },
      h_temporal_rewind:   { badge: '▲1', traits: ['Rewind'], short: 'Undo Rival’s last stone move here, then <b>▲1</b>.' },

      // 9. Apsis
      a_periapsis:           { badge: '▲1', traits: ['Orbital'], short: '<b>Turn Start:</b> Orbit 1 lane right <i>(wraps)</i> and <b>▲1</b>.', keywords: ['orbital'] },
      a_lagrange_point:      { badge: '▲1', traits: [], short: '<b>Locked:</b> Whenever your <b>Orbital</b> enters here, <b>▲1</b>.', keywords: ['orbital'] },
      a_roche_limit:         { badge: '▲1', traits: [], short: 'Move 1 Rival ⧉ here to an adjacent lane <i>(checks Sweep)</i>.' },
      a_elliptical_slingshot:{ badge: '▲1', traits: [], short: 'Adjacent lane: <b>▲1</b>, plus <b>+▲1</b> per Rival ⧉ locked there.' },
      a_orbital_accelerator: { badge: '▲2', traits: [], short: 'Advance all your <b>Orbitals</b> <b>+1 lane</b> <i>(triggers wraps &amp; Lagrange)</i>.', keywords: ['orbital'] },
      a_grand_orrery:        { badge: '▲1', traits: [], short: 'If 0 <b>Orbitals</b> on board, spawn an <b>Ephemeral</b> Periapsis here. Advance all <b>Orbitals</b> <b>+3 lanes</b>.', keywords: ['orbital', 'ephemeral'] },

      // 10. Pernicious
      pr_totem_of_madness: { badge: '▼1', traits: ['Totem'], short: 'Locks as a <b>Totem</b> <i>(triggers off its own <b>▼1</b>)</i>.', keywords: ['totem'] },
      pr_sunken_whisper:   { badge: '▲1', traits: ['+Agit'], short: '<b>▲1 + Agit</b>. If you have a <b>Totem</b> here, <b>▼1</b> first.', keywords: ['agitation', 'totem'] },
      pr_odd_delusion:     { badge: '▼2', traits: ['+Agit'], short: 'Adjacent lane: <b>▲2 + Agit</b>.', keywords: ['agitation'] },
      pr_abyssal_idol:     { badge: '▲1', traits: ['Totem', '+Agit'], short: '<b>▲1 + Agit</b>. Locks as a <b>Totem</b>.', keywords: ['totem', 'agitation'] },
      pr_hasturs_gift:     { badge: '▲2', traits: ['+Agit'], short: '<b>▲2 + Agit</b>. If losing here, <b>+▲1</b> per <b>Totem</b> <i>(max +3)</i>.', keywords: ['agitation', 'totem'] },
      pr_deitys_plaything: { badge: '▲X', traits: ['+2×Agit'], short: '<b>▼1</b> in every <b>Totem</b> lane, then <b>▲3 + (2×Agit)</b> here.', keywords: ['totem', 'agitation'] },

      // 11. Cadence
      ca_grace_note:     { badge: '▲1', traits: ['♪'], short: 'If any Aura is active, extend it <b>+1 turn</b>.' },
      ca_fermata:        { badge: '▲1', traits: ['𝅝'], short: 'If no Aura is active, <b>▲2</b> instead.' },
      ca_syncopation:    { badge: '▲1', traits: ['♪ ♩'], short: 'Plays <b>♪</b> then <b>♩</b>.' },
      ca_accelerando:    { badge: '▲2', traits: ['♩ ♪'], short: 'If any Aura is active, <b>▲3</b> instead.' },
      ca_diminuendo:     { badge: '▲2', traits: ['𝅝 ♩'], short: 'If <b>Fugue &amp; Misery</b> is active, <b>▲3</b> instead.' },
      ca_grand_symphony: { badge: '▲2', traits: ['♪ ♩ 𝅝'], short: 'Activate all 3 Auras for <b>2 turns</b> <i>(draws up to +2 hand)</i>.' },

      // 12. Insignia
      in_like_manna:       { badge: '▲1', traits: ['⊶ Bone'], short: 'Drop a <b>Bone (⊶)</b> here to lure Bibu next turn.', keywords: ['bone'] },
      in_mini_gog:         { badge: '▲1', traits: ['⊛ Piddle'], short: 'If in Bibu’s lane, <b>+▲1</b> and mark <b>Piddle (⊛)</b> here.', keywords: ['piddle'] },
      in_yaki_yadidas:     { badge: '▲1', traits: ['Bibu Dash'], short: 'Send Bibu to another lane <i>(<b>⊶</b> first)</i> and trigger a <b>Bibu Roll</b> <i>(−1 to +3)</i> now.', keywords: ['bone'] },
      in_mimugator:        { badge: '▲2', traits: ['⊛ Piddle'], short: 'If in Bibu’s or a <b>⊛</b> lane, <b>▲4</b> instead and mark <b>⊛</b> here.', keywords: ['piddle'] },
      in_protective_pillow:{ badge: '▲2', traits: ['⊶ Bone'], short: 'Drop a <b>Bone (⊶)</b> here. If Bibu is already here, trigger a <b>Bibu Roll</b> now.', keywords: ['bone'] },
      in_mega_mikmik:      { badge: '▲2', traits: ['3× Dash'], short: 'Bibu bolts through <b>3 lanes</b> <i>(eating <b>⊶</b>, rolling −1 to +3 each)</i>, leaving <b>⊛</b> in the last.', keywords: ['bone', 'piddle'] },

      // 7 Celestial Familiars (14 Cards)
      f_circumpolar_climb:  { badge: '▲1', traits: ['Persistent'], short: 'Permanently gains <b>+▲1</b> each play <i>(max 5)</i>.' },
      f_sidereal_weight:    { badge: '▲X', traits: [], short: '<b>▲X</b> = half your Discard ⧉ <i>(rounded down, max 5)</i>.' },
      f_heliacal_rising:    { badge: '▲1', traits: [], short: 'If 0 ⧉ locked here on either side, <b>▲3</b> instead.' },
      f_ecliptic_crown:     { badge: '▲X', traits: [], short: '<b>▲X</b> = lanes you’ve claimed <b>+ 1</b>.' },
      f_apsidal_pincer:     { badge: '▼1', traits: [], short: 'Both adjacent lanes: <b>▲1</b>.' },
      f_blight_of_ares:     { badge: '▲0', traits: ['Poison'], short: 'Poison 1 Rival ⧉ here (<b>−2 Push</b>, min 0). <i>Persists until recast.</i>', keywords: ['poison'] },
      f_hyades_charge:      { badge: '▲4', traits: [], short: '<b>▼1</b> in another active lane of your choice.' },
      f_taurid_slam:        { badge: '▲2', traits: [], short: 'If Rival has 1+ ⧉ here, <b>▲4</b> instead &amp; Rival discards 1 ⧉ here.' },
      f_pythagorean_theorem:{ badge: '▲1', traits: ['Leap'], short: '<b>Turn Start:</b> Leap to next active lane right, gaining <b>+▲1</b> each leap <i>(resets on Sweep)</i>.' },
      f_summer_triangle:    { badge: '▲0', traits: [], short: '<b>Draw 3 ⧉</b>, play 1 now, discard the other 2.' },
      f_solstice_lagan:     { badge: '▲1', traits: [], short: 'Return 1 of your other locked ⧉ here to hand.' },
      f_debris_disk:        { badge: '▲1', traits: [], short: 'Retrieve 1 ⧉ from Discard to hand.' },
      f_sirian_echo:        { badge: '▲1', traits: [], short: 'Add an <b>Ephemeral</b> ⧉ (<b>▲0</b>) here and to adjacent lanes.', keywords: ['ephemeral'] },
      f_sothic_cycle:       { badge: '▲X', traits: [], short: '<b>▲X</b> = total Sweeps you’ve completed <i>(max 5)</i>.' },

      // 24 Supreme Secrets
      ys_p_supernova:           { badge: '▲1', traits: [], short: 'Then <b>▲2</b> in every lane where you have more locked ⧉ than Rival.' },
      ys_p_sun_dog:             { badge: '▲0', traits: ['2 Turns'], short: 'Rival cannot push here; your pushes here gain <b>+▲1</b>.' },
      ys_c_rising_tides:        { badge: '▲1', traits: [], short: 'Next turn, if Rival skips this lane, <b>▲1</b> in all other active lanes.' },
      ys_c_sea_tranquility:     { badge: '▲2', traits: [], short: 'Apply <b>Waning Phase</b> here and in both adjacent lanes.' },
      ys_l_trinary_star:        { badge: '▲2', traits: [], short: '<b>▲2</b> here &amp; place an Ephemeral Trinary Star (<b>▲2</b>) in each available adjacent lane.' },
      ys_l_guiding_star:        { badge: '▲1', traits: [], short: 'Reactivate all eligible Basic &amp; Weak ⧉ in this Row.' },
      ys_b_cataclysm:           { badge: '▲0', traits: ['Ablate 3'], short: 'Gain <b>5 Heat</b>. If ≤1 ⧉ left in hand, <b>▲2</b>.', keywords: ['ablate'] },
      ys_b_leonid_storm:        { badge: '▲0', traits: [], short: 'Spend all Heat to boost 2 ⧉ in hand, then play both in random lanes.' },
      ys_n_thunderhead:         { badge: '▲1', traits: ['+5☁'], short: '<b>Locked:</b> Your Sweep threshold here is <b>+2</b>.', keywords: ['storm'] },
      ys_n_tempest:             { badge: '▲X', traits: ['+1☁ All'], short: 'Add <b>1☁</b> in all active lanes, then <b>▲</b> each lane equal to its <b>☁</b>.', keywords: ['storm'] },
      ys_e_gravitational_prison:{ badge: '▲2', traits: [], short: '<b>Locked:</b> Rival Sweep <b>+2</b>. <b>Any Turn Start:</b> If Rival has 3+ ⧉ here, <b>▲1</b>.' },
      ys_e_heat_death:          { badge: '▲0', traits: [], short: 'Sweep every active lane. Lanes sweeping 3+ ⧉ get <b>▲1</b>.' },
      ys_u_tar_sands:           { badge: '▲0', traits: ['Mine'], short: 'Plant a <b>Mine</b> here and in both adjacent lanes <i>(same Row)</i>.', keywords: ['mine'] },
      ys_u_nightfall:           { badge: '▼1', traits: [], short: 'If this triggers a <b>Mine</b>, it gains <b>+▲2</b> and triggers adjacent <b>Mines</b>.', keywords: ['mine'] },
      ys_h_time_compression:    { badge: '▲1', traits: [], short: '<b>Draw 2 ⧉</b>, then max out all <b>Charging</b> ⧉ in hand.', keywords: ['charging'] },
      ys_h_theory_relativity:   { badge: '▲0', traits: ['On Sweep'], short: 'Undo Rival’s last 3 stone moves here <i>(movement only)</i>.' },
      ys_a_parabolic_orbit:     { badge: '▲0', traits: [], short: 'Spawn an <b>Ephemeral</b> Periapsis here, then advance all <b>Orbitals</b> <b>+2 lanes</b>.', keywords: ['orbital', 'ephemeral'] },
      ys_a_three_body:          { badge: '▲X', traits: [], short: '<b>▲X</b> = total Rival ⧉ in both adjacent lanes.' },
      ys_pr_vile_martyrdom:     { badge: '▲0', traits: ['Totem'], short: 'Play a Totem of Lunacy <i>(max 1)</i>. If Rival claims here, gain <b>8 Madness</b>.', keywords: ['totem'] },
      ys_pr_most_merciful:      { badge: '▲X', traits: ['+Agit'], short: 'Destroy a <b>Totem</b> here <i>(if any)</i>, then <b>▲</b> equal to <b>Agit</b>.', keywords: ['totem', 'agitation'] },
      ys_in_shebople:           { badge: '▲0', traits: ['⊶ Bone'], short: 'Drop <b>⊶</b> in every active lane <i>(if one already has <b>⊶</b>, <b>▲2</b> there)</i>.', keywords: ['bone'] },
      ys_in_wobby_bobble:       { badge: '▲0', traits: ['2× Dash'], short: 'Trigger 2 Bibu dashes leaving <b>⊛</b> <i>(if <b>⊛</b> already there, <b>▲2</b>)</i>.', keywords: ['piddle'] },
      ys_ca_opus_arcanum:       { badge: '▲0', traits: [], short: 'Choose any melody and activate its Aura for <b>3 turns</b>.' },
      ys_ca_opus_solum:         { badge: '▲0', traits: [], short: 'Extend your active melody <b>+5 turns</b>, then play another ⧉ from hand.' },

      // Mímir's Well 1-of Yggdrasil Tree Cards (ᛉ)
      ygg_well_bough_surge:     { badge: '▲2', traits: ['ᛉ Tree', '↺×2'], short: 'If an adjacent lane is already claimed, <b>▲3</b> instead.' },
      ygg_well_deep_sap:        { badge: '▲1', traits: ['ᛉ Tree'], short: '<b>Draw 1 ⧉</b>.' },
      ygg_well_root_anchor:     { badge: '▲2', traits: ['ᛉ Tree'], short: '<b>▼1</b> in an adjacent active lane.' },
      ygg_well_canopy_gust:     { badge: '▲1', traits: ['ᛉ Tree'], short: '<b>▲1</b> in every other active lane.' }
    };

    /* ================= v1.8.6 SIDEBAR METER BRIEFING CALLOUTS ================= */
    const SCHOOL_SIDEBAR_BRIEFINGS = {
      bolide: {
        badge: '☄ Right-Hand Sidebar • Heat Wildfire',
        title: 'HEAT METER & SPEND STEPPER',
        color: '#ff4757',
        desc: 'Tracks your live Heat (starts at 3) and Burnout beside the lanes. Use the <b>− / + stepper</b> on the meter to spend up to <b>2 Heat</b> per card (<b>+1 Push</b> each), or hold <b>3+ Heat</b> to ignite <b>Extinction Event</b>.'
      },
      pernicious: {
        badge: '𓂍 Right-Hand Sidebar • Skull Reliquary',
        title: 'AGITATION RELIQUARY (2 / 5 / 9 / 14)',
        color: '#a3e635',
        desc: 'Four vertical chambers fill as you gain Madness from Totems—unlocking permanent <b>+1 / +2 / +3 / +4 Agitation</b> at <b>2 / 5 / 9 / 14 Madness</b> to power up every Agitation Trick.'
      },
      cadence: {
        badge: '♫ Lane-Side Sidebar • Melody Composer',
        title: 'MELODY BAR, BRIDGES & AURAS',
        color: '#e879f9',
        desc: 'Displays your rolling <b>4-note sequence</b>, active Aura timers, <b>3-Note Bridges (1t)</b>, and <b>4-Note Melodies (3t)</b>. Recipes illuminate as you approach completion—and shift to the left sidebar if paired with Heat or Agitation.'
      }
    };



    const YGG_WELL_TREE_CARDS = [
      {
        id: 'ygg_well_bough_surge',
        name: 'Bough Surge',
        tier: 'Yggdrasil Tree Card',
        treeCard: true,
        basePush: 2,
        sweepWeight: 2,
        text: 'ᛉ Push 2 (+1 Push if an adjacent lane is already claimed). Counts as 2 toward Sweep.'
      },
      {
        id: 'ygg_well_deep_sap',
        name: 'Deep Sap Draw',
        tier: 'Yggdrasil Tree Card',
        treeCard: true,
        basePush: 1,
        sweepWeight: 1,
        drawOnPlay: 1,
        text: 'ᛉ Push 1 and draw 1 card.'
      },
      {
        id: 'ygg_well_root_anchor',
        name: 'Root Anchor',
        tier: 'Yggdrasil Tree Card',
        treeCard: true,
        basePush: 2,
        sweepWeight: 1,
        pullAdjOnPlay: 1,
        text: 'ᛉ Push 2 here and Pull 1 in an adjacent active lane.'
      },
      {
        id: 'ygg_well_canopy_gust',
        name: 'Canopy Gust',
        tier: 'Yggdrasil Tree Card',
        treeCard: true,
        basePush: 1,
        sweepWeight: 1,
        pushAllActive: 1,
        text: 'ᛉ Push 1 in every active lane on the board.'
      }
    ];
