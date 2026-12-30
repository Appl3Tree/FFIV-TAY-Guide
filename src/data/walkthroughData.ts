import type { WalkthroughStop } from '../types/guide';

export const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  // =========================================================================
  // TALE 1: CEODORE'S TALE
  // =========================================================================
  {
    id: 'wt-01',
    order: 1,
    taleId: 'ceodore',
    taleLabel: "1. Ceodore's Tale",
    title: 'Prologue, Adamant Isle Grotto & Baron Castle',
    area: 'Red Wings Flagship → Adamant Isle Grotto → Baron Castle & Town',
    moonTip:
      'Enter Baron Castle under a Waning Moon (+25% Attack) if you want Ceodore, Biggs, and Wedge to hit harder; switch to Waxing Moon (+25% White Magic) if conserving Potions.',
    editionDelta: {
      remake3d:
        'Level cap removed for Ceodore and the Hooded Man; Bands auto-unlock through battle. No Challenge Dungeon after clearing.',
      psp2d:
        'Ceodore has a per-Tale level cap until The Crystals; post-clear unlocks Ceodore Challenge Dungeon in Mist Cave B1.',
      wiiware2d:
        'Ceodore and Kain are merged into one continuous Tale on WiiWare (no separate Ceodore Challenge Dungeon).',
    },
    tags: ['Base Story'],
    summary:
      'Earn the Knight Emblem on Adamant Isle with Biggs & Wedge, survive the Red Wings ambush, and explore Baron Town before escaping through the Old Waterway.',
    steps: [
      'Complete the airship opening alongside Biggs and Wedge to unlock their maxed story Band, Vibra Edge (3D auto-maxed; 2D event-unlocked).',
      'Trek through Adamant Isle Grotto to retrieve the Knight Emblem, defeating the Sand Worm at the back of the cavern.',
      'During the airship crisis against Strato Avis and Belphegor, heal consistently and let Ceodore trigger Awaken (full heal + 2x stats for 3 turns, then critical HP) when cornered.',
      'After reaching Baron Town with the [[SPOILER:Hooded Man|Kain Highwind]], visit Cid’s house and inspect the top-left bookcase for Lustful Lali-Ho #1 (can be revisited later in this Tale, and consuming it still counts in 3D).',
      'Stock up on Potions, Antidotes, and Iron/Bronze armor upgrades at Baron Town before moving toward Devil’s Road and the Old Waterway.',
    ],
    pickups: [
      {
        id: 'pk-ceodore-knight-emblem',
        name: 'Knight Emblem',
        location: 'Adamant Isle Grotto — inner chamber after Sand Worm',
        category: 'key-item',
      },
      {
        id: 'pk-ceodore-vibra-edge',
        name: 'Vibra Edge (Band — Biggs & Wedge)',
        location: 'Prologue / Adamant Isle Grotto (starts maxed in 3D)',
        category: 'band',
      },
      {
        id: 'llh-01',
        name: 'Lustful Lali-Ho #1',
        location: "Baron Town — Cid's house, top-left bookcase",
        category: 'lali-ho',
      },
    ],
    inlineEnemies: ['Sand Worm', 'Strato Avis', 'Belphegor'],
    inlineShops: [
      {
        shopName: 'Baron Town Outfitter',
        location: 'Baron Town — North Plaza',
        items: [
          { name: 'Potion', price: '30 gil', note: 'Stock 20+ for Old Waterway & Mist Cave' },
          { name: 'Antidote', price: '40 gil', note: 'Counters poison from Waterway enemies' },
          { name: 'Phoenix Down', price: '100 gil', note: 'Essential safety net for early bosses' },
          { name: 'Tent', price: '100 gil', note: 'Advances Age of the Moon by 1 phase at save points' },
          { name: 'Iron Shield / Iron Helm', price: 'Regional stock', note: 'Early defensive bump for Ceodore' },
        ],
      },
    ],
    boss: {
      name: 'Sand Worm',
      hpNote: 'Early Tale boss (Adamant Isle Grotto)',
      weaknesses: 'Water / Ice; vulnerable to focused physical burst',
      moonAdvice: 'Waning Moon (+25% Attack) speeds up Ceodore, Biggs, and Wedge melee strikes.',
      strategy: [
        'Use Vibra Edge (Biggs + Wedge) as your primary burst opener.',
        'Keep Ceodore healthy with Cure/Potions rather than letting Tornado/quicksand chip drop him below half HP.',
      ],
      rewards: 'Knight Emblem (story progression)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-02',
    order: 2,
    taleId: 'ceodore',
    taleLabel: "1. Ceodore's Tale",
    title: "Devil's Road, Old Waterway & Mist Cave",
    area: "Mysidia Overworld → Devil's Road → Old Waterway → Mist Cave",
    moonTip:
      'Rest with Tents at the Mist Cave save point until Full Moon to spawn Thunder Dragon (B1 rare) for an early Blue Tail (Blue Armor).',
    cutoffWarning:
      'In 3D, grab the Mist Cave B2 Adamantite before clearing the Tale (or reload your Clear Data before importing into The Crystals) so you do not have to hunt extra Adamantite later.',
    editionDelta: {
      remake3d:
        'Mist Cave B2 holds a fixed Adamantite pickup (1 of 10 across 3D Tales). Challenge Dungeon is removed.',
      psp2d:
        'Post-clear reload opens Ceodore’s Challenge Dungeon in Mist Cave B1 (farm Adamantite, Mythril gear, and Flan Ring).',
      wiiware2d:
        'No separate Ceodore Challenge Dungeon on WiiWare; Ceodore continues straight into Kain’s sequence.',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Escape Baron via the Old Waterway, learn Cross Slash with the Hooded Man, harvest Mist Cave B2 Adamantite (3D) and optional Full Moon Thunder Dragon, and defeat Tunneler.',
    steps: [
      'Cross Mysidia Overworld and Devil’s Road to reach the Baron mainland, then descend through the Old Waterway alongside the [[SPOILER:Hooded Man|Kain Highwind]].',
      'Trigger the event Band Cross Slash (Ceodore + [[SPOILER:Hooded Man|Kain Highwind]]) during the escape sequence; it carries hard through Mist Cave.',
      'Inside Mist Cave B1, optionally adjust the Moon Phase to Full Moon to register and farm Thunder Dragon for a Blue Tail (otherwise available later in Subterrane).',
      'On Mist Cave B2 (3D), collect the fixed Adamantite pickup before confronting Tunneler at the exit.',
      'Save your Clear Data after clearing Mist Cave; in 2D PSP, reload it to run Ceodore’s Challenge Dungeon in Mist Cave B1 for early Adamantite.',
    ],
    pickups: [
      {
        id: 'pk-ceodore-cross-slash',
        name: 'Cross Slash (Band — Ceodore & Hooded Man)',
        location: 'Old Waterway / Mist Cave story event',
        category: 'band',
      },
      {
        id: 'adam-01',
        name: 'Adamantite #1 (3D)',
        location: 'Mist Cave B2',
        editionNote: '3D Remake fixed pickup; in 2D PSP farm Adamantite in Mist Cave B1 Challenge Dungeon.',
        category: 'adamantite',
      },
      {
        id: 'tail-blue',
        name: 'Blue Tail (Optional Early Farm)',
        location: 'Mist Cave B1 — Thunder Dragon rare drop during Full Moon',
        editionNote: 'Also farmable later in The Crystals Subterrane (Lair of the Father B2 in 3D / B11 in 2D).',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Thunder Dragon', 'Tunneler', 'Goblin'],
    boss: {
      name: 'Tunneler',
      hpNote: 'Tale 1 Finale Boss (Mist Cave)',
      weaknesses: 'Lightning / Water; physical Band bursts',
      moonAdvice: 'Waning Moon (+25% Attack) maximizes Cross Slash physical output.',
      strategy: [
        'Lead with Cross Slash (Ceodore + [[SPOILER:Hooded Man|Kain Highwind]]) to chunk Tunneler down quickly.',
        'Save Ceodore’s Awaken for the back half of the fight if HP dips low, and keep the [[SPOILER:Hooded Man|Kain Highwind]] topped up so Cross Slash stays online.',
      ],
      rewards: 'Completes Ceodore’s Tale ("The Last of the Red Wings")',
    },
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 2: RYDIA'S TALE
  // =========================================================================
  {
    id: 'wt-03',
    order: 3,
    taleId: 'rydia',
    taleLabel: "2. Rydia's Tale",
    title: 'Dwarven Castle, Sylph Cave & Sealed Cave (Underworld)',
    area: 'Dwarven Castle → Passage of the Eidolons → Sylph Cave → Sealed Cave',
    moonTip:
      'Use Full Moon (+25% Black Magic) when clearing Sealed Cave Trap Doors so Rydia can burst them before 9th Dimension kills.',
    cutoffWarning:
      'PERMANENT MISSABLE CUTOFF: Leaving the Underworld for the Overworld locks return! Visit Sylph Cave (NW Underworld) and recruit the Sylph Eidolon BEFORE leaving the Underworld.',
    editionDelta: {
      remake3d:
        'Goblin summon drops cleanly in Sylph Cave B2 (3-Goblin encounter) or Passage of the Eidolons B1 (4-Goblin encounter). No Lustful Lali-Ho exists in Rydia’s Tale.',
      psp2d:
        'Same Underworld lockout for Sylph Cave. Clear Data unlocks Agart Village Challenge Dungeon later.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Explore the Underworld with Rydia and Luca, secure the missable Sylph Eidolon and early Goblin summon drop, and survive Demon Wall in the Sealed Cave.',
    steps: [
      'Recruit Luca at Dwarven Castle and unlock the Lightning Brain Buster Band (Rydia + Luca) through battle.',
      'Before heading to the Sealed Cave, fly the Falcon to the northwest Underworld and clear Sylph Cave (exit via the 2nd floor of the Sylph house) to secure the missable Sylph Eidolon.',
      'Optionally farm Goblin summon drop right here in Sylph Cave B2 (3-Goblin battle) or Passage of the Eidolons B1 (4-Goblin battle) — the earliest reliable spot in the game.',
      'In Sealed Cave, remember for 100% Bestiary (3D): Trap Doors have 1,700 HP; kill one before it transforms for the Trap Door entry, and leave the 1st east Trap Door / 2nd north Trap Door at critical HP to register their Goblin Captain and Sorceress summons.',
      'Defeat Demon Wall at the end of Sealed Cave using Slow + Black Magic bursts + Luca’s Big Throw before Crush Down reaches the front row.',
    ],
    pickups: [
      {
        id: 'eid-dragon',
        name: 'Eidolon: Dragon (Story)',
        location: "Rydia's Tale — Dwarven Castle / Story",
        category: 'eidolon',
      },
      {
        id: 'eid-sylph',
        name: 'Sylph (Eidolon)',
        location: 'Sylph Cave (NW Underworld) — 2nd floor Sylph house event',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'eid-goblin',
        name: 'Goblin (Hidden Summon Drop)',
        location: 'Sylph Cave B2 (3 Goblins) or Passage of the Eidolons B1 (4 Goblins)',
        category: 'eidolon',
      },
      {
        id: 'pk-rydia-lightning-buster',
        name: 'Lightning Brain Buster (Band — Rydia & Luca)',
        location: 'Rydia’s Tale battle unlock',
        category: 'band',
      },
    ],
    inlineEnemies: ['Goblin', 'Trap Door', 'Demon Wall'],
    inlineShops: [
      {
        shopName: 'Dwarven Castle Armory & Item Shop',
        location: 'Dwarven Castle — 1F Side Wings',
        items: [
          { name: 'Hi-Potion / Remedy / Cottage', price: 'Regional stock', note: 'Stock Cottages for Underworld Moon control' },
          { name: 'Flame / Ice Rod & Dwarven Axe upgrades', price: 'Regional stock', note: 'Boosts Luca’s Big Throw and Rydia’s INT' },
        ],
      },
    ],
    boss: {
      name: 'Demon Wall',
      hpNote: 'Underworld DPS-check boss (Sealed Cave)',
      weaknesses: 'No elemental weakness; vulnerable to Slow and heavy physical/Black Magic DPS',
      moonAdvice: 'Full Moon (+25% Black Magic) supercharges Rydia’s -ga spells and Dragon/Sylph damage.',
      strategy: [
        'Open with Slow (Spider’s Silk if available) to delay Demon Wall’s advance.',
        'Have Luca spam Big Throw / Attack and Rydia spam her strongest Black Magic or Lightning Brain Buster.',
        'Keep Phoenix Downs ready if Crush Down begins picking off members at the very end.',
      ],
      rewards: 'Sealed Cave Crystal progression & departure toward Overworld',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-04',
    order: 4,
    taleId: 'rydia',
    taleLabel: "2. Rydia's Tale",
    title: 'Agart Village & Agart Mine B4 (Calca & Brina Repair)',
    area: 'Agart Village → Agart Mine B1–B4 → Falcon',
    moonTip:
      'In 2D (PSP / WiiWare), rest until Waxing Moon for Quarto Puppets in the empty B4 room; switch to Waning Moon in B3/B4 for Green Dragon (Green Tail).',
    cutoffWarning:
      'PERMANENT CHARACTER CUTOFF: You MUST repair Calca & Brina BEFORE returning the Agartite to the Falcon and speaking to Luca, or Calca & Brina will NEVER join your roster in The Crystals!',
    editionDelta: {
      remake3d:
        'Simplified repair: collect 2 Mythril Springs from a mandatory Quarto Puppet battle in Agart Mine. Fixed Adamantite pickup inside Agart Mine; Challenge Dungeon removed.',
      psp2d:
        'Requires 1 Mythril Spring (B4 chest/pot) + 1 Mythril Bolt (Quarto Puppet common drop) + 1 Mythril Nut (Quarto Puppet rare drop) in the empty B4 room during Waxing Moon. Post-clear unlocks Agart Village Challenge Dungeon.',
      wiiware2d:
        'Same 3-part Mythril repair (Spring + Bolt + Nut) during Waxing Moon before returning Agartite.',
    },
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Descend Agart Mine, gather the Mythril parts to repair Calca & Brina before the Agartite cutoff, grab the 3D Adamantite & optional Waning Moon Green Tail, and survive the scripted Titan clash.',
    steps: [
      'Explore Agart Village and descend into Agart Mine with Rydia and Luca.',
      'In 2D (PSP / WiiWare): collect the Mythril Spring from the B4 chest/pot, set Moon Phase to Waxing Moon, and farm Quarto Puppets in the empty B4 room until you hold BOTH a Mythril Bolt and a Mythril Nut. In 3D: defeat the mandatory pair of Quarto Puppets to obtain 2 Mythril Springs.',
      'Collect the fixed Adamantite pickup inside Agart Mine (3D), and optionally switch to Waning Moon on B3/B4 to register and farm Green Dragon for a Green Tail (Rare Band).',
      'Defeat Agartoise, obtain the Agartite, and repair Calca & Brina BEFORE completing the Falcon/Luca departure event so both dolls unlock for The Crystals (and unlock Go! Calcabrina! Band).',
      'Endure the story confrontation with [[SPOILER:Mysterious Girl|Maenad]] and Titan to finish Rydia’s Tale.',
    ],
    pickups: [
      {
        id: 'pk-rydia-calca-brina',
        name: 'Calca & Brina Repaired (Permanent Roster Unlock)',
        location: 'Agart Mine B4 / Falcon repair before Agartite hand-in',
        missable: true,
        editionNote: '3D: 2 mandatory Mythril Springs. 2D: Spring (B4) + Bolt & Nut (Waxing Moon Quarto Puppets).',
        category: 'character',
      },
      {
        id: 'adam-02',
        name: 'Adamantite #2 (3D)',
        location: 'Agart Mine',
        editionNote: '3D Remake fixed pickup; in 2D farm Adamantite in Agart Village Challenge Dungeon.',
        category: 'adamantite',
      },
      {
        id: 'tail-green',
        name: 'Green Tail (Optional Early Farm)',
        location: 'Agart Mine B3/B4 — Green Dragon rare drop during Waning Moon',
        editionNote: 'Recommended early target or trade 7 Small Tails in The Crystals for Rare Band (V2).',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Quarto Puppet', 'Green Dragon', 'Agartoise', 'Titan'],
    boss: {
      name: 'Agartoise',
      hpNote: 'Agart Mine guardian boss',
      weaknesses: 'Ice / Water (high physical defense)',
      moonAdvice: 'Full Moon (+25% Black Magic) lets Rydia melt through its shell with Blizzara/Blizzaga.',
      strategy: [
        'Have Rydia lead with Ice spells while Luca tanks and uses Big Throw or items.',
        'Heal immediately after Earthquake/heavy physical counters; secure Calca & Brina parts right after before turning in Agartite.',
      ],
      rewards: 'Agartite & Tale 2 climax ("The Eidolons Shackled")',
    },
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 3: YANG'S TALE
  // =========================================================================
  {
    id: 'wt-05',
    order: 5,
    taleId: 'yang',
    taleLabel: "3. Yang's Tale",
    title: 'Fabul Castle, Mt. Hobs & Adamant Isle Forest',
    area: 'Fabul Castle → Mt. Hobs → Adamant Isle Forest',
    moonTip:
      'Waning Moon (+25% Attack & Kick) turns Yang and Ursula into wrecking balls since Kick is classified as Attack, not Skill!',
    editionDelta: {
      remake3d:
        'Be careful during Fabul defense later: defeat Captain BEFORE killing Baron Marines or he flees (3D Bestiary #38).',
      psp2d:
        'Post-clear unlocks Yang’s Challenge Dungeon in Fabul Castle Inn (Hell Claw, Cat Claw, Hyper Wrist, Adamantite).',
    },
    tags: ['Base Story'],
    summary:
      'Grab Lustful Lali-Ho #2 inside Fabul Castle’s East Tower, train Ursula on Mt. Hobs against Mom Bomb, and venture to Adamant Isle Forest.',
    steps: [
      'Inside Fabul Castle, enter the East Tower bottom floor and inspect the leftmost bed for Lustful Lali-Ho #2 (revisitable later in Yang’s Tale).',
      'Ascend Mt. Hobs with Yang, Ursula, and the Fabul Monks; stock up on elemental claws and Potions before the summit.',
      'Defeat Mom Bomb at Mt. Hobs Summit — brace with Defend / Ursula’s Chakra right before she explodes into Bombs & Gray Bombs, then sweep the adds with Kick.',
      'Unlock Five Star Crimson Palm (Yang + Ursula) during exploration and head to Adamant Isle Forest to fight Adamantoise.',
    ],
    pickups: [
      {
        id: 'llh-02',
        name: 'Lustful Lali-Ho #2',
        location: 'Fabul Castle — East Tower, bottom floor, leftmost bed',
        category: 'lali-ho',
      },
      {
        id: 'pk-yang-five-star',
        name: 'Five Star Crimson Palm (Band — Yang & Ursula)',
        location: 'Yang’s Tale battle unlock',
        category: 'band',
      },
    ],
    inlineEnemies: ['Mom Bomb', 'Adamantoise', 'Goblin'],
    inlineShops: [
      {
        shopName: 'Fabul Castle Armory & Provisions',
        location: 'Fabul Castle — 1F Courtyard',
        items: [
          { name: 'Bronze Breastplate / Iron Armlet', price: 'Regional stock', note: 'Early physical mitigation for Ursula' },
          { name: 'Elemental Claws (Fire / Ice / Lightning)', price: 'Regional stock', note: 'Exploit weaknesses on Mt. Hobs & Impact Crater' },
          { name: 'Hi-Potion / Cottage', price: 'Regional stock', note: 'Essential before Impact Crater Red Dragon farming' },
        ],
      },
    ],
    boss: {
      name: 'Mom Bomb',
      hpNote: 'Mt. Hobs Summit Boss',
      weaknesses: 'Dark / Ice; vulnerable to Kick AoE after splitting',
      moonAdvice: 'Waning Moon (+25% Attack/Kick) shreds both phases rapidly.',
      strategy: [
        'Focus-fire Mom Bomb with Yang’s Focus + Attack and Ursula’s melee strikes until she swells.',
        'Heal and Defend right before Big Bang triggers, then immediately wipe the spawned Bombs/Gray Bombs with Yang & Ursula’s Kick.',
      ],
      rewards: 'Path to Impact Crater & Adamant Isle progression',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-06',
    order: 6,
    taleId: 'yang',
    taleLabel: "3. Yang's Tale",
    title: 'Impact Crater & Fabul Castle Defense',
    area: 'Impact Crater (Floor) → Fabul Castle',
    moonTip:
      'Set Moon Phase to New Moon on the Impact Crater floor to encounter Red Dragon (recommended Lv 30+) for an early Red Tail (Level Band).',
    cutoffWarning:
      '3D Bestiary Watch: During the Baron assault on Fabul, defeat the Captain BEFORE knocking out the Baron Marines, or he will retreat and skip Bestiary entry #38!',
    editionDelta: {
      remake3d:
        'Fixed Adamantite pickup lies on the Impact Crater Floor. Challenge Dungeon removed.',
      psp2d:
        'Reload Clear Data at Fabul Castle Inn for Yang’s Challenge Dungeon (best 2D source for early Hyper Wrist, Cat Claw, and Adamantite).',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Loot the 3D Adamantite and optional New Moon Red Dragon on the Impact Crater floor, awaken Twin Wing Frenzy, and hold Fabul against Baron’s assault.',
    steps: [
      'Descend all the way to the Impact Crater Floor and pick up the fixed Adamantite (3D).',
      'Optionally rest to New Moon at the Crater save point (Lv 30+ recommended) to register and farm Red Dragon for a Red Tail (Level Band).',
      'Return to Fabul for the castle defense sequence; prioritize eliminating the Captain before his Baron Marines so he cannot flee (3D Bestiary completion).',
      'Unlock the story Band Twin Wing Frenzy (Yang + Ursula) and finish the cliffhanger confrontation against [[SPOILER:Hooded Man|Kain Highwind]] to complete Yang’s Tale (guaranteeing Ursula imports into The Crystals).',
    ],
    pickups: [
      {
        id: 'adam-03',
        name: 'Adamantite #3 (3D)',
        location: 'Impact Crater — Floor',
        editionNote: '3D Remake fixed pickup; in 2D farm Adamantite in Fabul Inn Challenge Dungeon.',
        category: 'adamantite',
      },
      {
        id: 'tail-red',
        name: 'Red Tail (Optional Early Farm)',
        location: 'Impact Crater Floor — Red Dragon rare drop during New Moon',
        editionNote: 'Also farmable in The Crystals Subterrane (B9 in 3D / B10 East Cave in 2D).',
        category: 'tail',
      },
      {
        id: 'pk-yang-twin-wing',
        name: 'Twin Wing Frenzy (Band — Yang & Ursula)',
        location: 'Yang’s Tale story event',
        category: 'band',
      },
    ],
    inlineEnemies: ['Red Dragon', 'Captain', 'Adamantoise'],
    boss: {
      name: 'Captain',
      hpNote: 'Fabul Defense Battle (Bestiary missable if Marines die first)',
      weaknesses: 'No special weakness; physical Focus/Kick burst',
      moonAdvice: 'Waning Moon (+25% Attack) allows Yang & Ursula to down Captain in 1–2 rounds.',
      strategy: [
        'Target Captain FIRST! If you wipe the accompanying Baron Marines before killing him, he flees the battle.',
        'Follow up with Twin Wing Frenzy and Chakra healing for the closing Fabul duel.',
      ],
      rewards: 'Completes Yang’s Tale ("The Master of Fabul") & imports Ursula',
    },
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 4: PALOM'S TALE
  // =========================================================================
  {
    id: 'wt-07',
    order: 7,
    taleId: 'palom',
    taleLabel: "4. Palom's Tale",
    title: "Troia, Tower of Trials & King's Bounty Pub VIP",
    area: 'Troia Town → Tower of Trials → Troia Pub (King’s Bounty / Queen’s Bounty / VIP)',
    moonTip:
      'Full Moon (+25% Black Magic) supercharges Palom’s Bluff + -ra/-ga casts inside the Tower of Trials.',
    cutoffWarning:
      'MISSABLE CHOICE & BAND GEAR: Inside Troia Pub (King’s Bounty dressing room), open the chest for Lustful Lali-Ho #3 and CHOOSE "NO" when Leonora asks about it! Then enter Queen’s Bounty right dressing room and buy Queen’s Whip (6,800 gil) — the ONLY whip Leonora can equip for the Call Me Queen Band!',
    editionDelta: {
      remake3d:
        'Pub passes are heavily discounted: Member’s Writ (2,500 gil) → Member’s Card (5,000 gil) → VIP Card (10,000 gil) = 17,500 gil total for the free Black Tail chest! Also buy Queen’s Whip (6,800 gil).',
      psp2d:
        'Pub passes cost 10,000 + 50,000 + 99,999 = 159,999 gil total for the VIP Black Tail chest (optional since Shadow Dragon drops it in The Crystals). Post-clear opens Troia upper-level Challenge Dungeon.',
      wiiware2d:
        'Same 159,999 gil VIP pass chain as 2D PSP.',
    },
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Tutor Leonora in the Tower of Trials, secure Lustful Lali-Ho #3 (answer NO!), buy Leonora’s Queen’s Whip, and claim the VIP Black Tail chest in Troia’s Pub.',
    steps: [
      'Take a Black Chocobo east from Troia to complete the Tower of Trials with Palom and Leonora, defeating the elemental Dolls (Thunder/Fire/Blizzard Dolls).',
      'Return to Troia Town’s Pub (King’s Bounty) and buy the Member’s Writ (3D: 2,500 gil / 2D: 10,000 gil) from the woman by the entrance, then talk to the north-wall NPC to open the secret passage and watch the show.',
      'Enter the upper-right dressing room and open the chest for Lustful Lali-Ho #3 — you MUST choose NO when Leonora asks about it! Buy the Member’s Card (3D: 5,000 gil / 2D: 50,000 gil) from the dancer here.',
      'Open the southeast secret passage into Queen’s Bounty and watch the show. In the RIGHT dressing room, buy Queen’s Whip (6,800 gil) so Leonora can participate in the Call Me Queen Band later.',
      'In the LEFT dressing room, optionally buy the VIP Card (3D: 10,000 gil — absolute steal! / 2D: 99,999 gil) and enter the east-desk VIP bar to open the chest holding a guaranteed Black Tail (trades for Twin Stars — Half MP!).',
    ],
    pickups: [
      {
        id: 'llh-03',
        name: 'Lustful Lali-Ho #3',
        location: "Troia Pub — King's Bounty upper-right dressing room chest (CHOOSE NO!)",
        missable: true,
        category: 'lali-ho',
      },
      {
        id: 'pk-palom-queens-whip',
        name: "Queen's Whip (Leonora Band Requirement)",
        location: "Troia Pub — Queen's Bounty right dressing room dancer (6,800 gil)",
        missable: true,
        editionNote: 'Only whip Leonora can equip; required for the Call Me Queen Band in The Crystals.',
        category: 'key-item',
      },
      {
        id: 'tail-black',
        name: 'Black Tail (VIP Pub Chest)',
        location: 'Troia Pub — VIP Room exit chest (17,500 gil total in 3D / 159,999 gil in 2D)',
        editionNote: 'Guaranteed shortcut for Twin Stars (Half MP); otherwise Waxing Moon Shadow Dragon drop in Subterrane B5.',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Thunder Doll', 'Ricardo Mage'],
    inlineShops: [
      {
        shopName: "Troia Pub — King's & Queen's Bounty VIP",
        location: 'Troia Town — NW Pub Secret Passages',
        items: [
          { name: "Member's Writ", price: '2,500 gil (3D) / 10,000 gil (2D)', note: 'Unlocks King’s Bounty & LLH #3' },
          { name: "Member's Card", price: '5,000 gil (3D) / 50,000 gil (2D)', note: 'Unlocks Queen’s Bounty' },
          { name: "Queen's Whip", price: '6,800 gil', note: 'Required for Leonora’s Call Me Queen Band' },
          { name: 'VIP Card', price: '10,000 gil (3D) / 99,999 gil (2D)', note: 'Unlocks guaranteed Black Tail chest' },
        ],
        editionNote: '3D dramatically lowered Troia Pub pass costs from 159,999 gil down to 17,500 gil.',
      },
    ],
    boss: {
      name: 'Thunder Doll',
      hpNote: 'Tower of Trials Trio (with Fire & Blizzard Dolls)',
      weaknesses: 'Counter-elemental Black Magic (Fire vs Blizzard, Ice vs Fire, Non-elemental/Bio vs Thunder)',
      moonAdvice: 'Full Moon (+25% Black Magic) lets Palom wipe the Dolls quickly after Bluff.',
      strategy: [
        'Have Palom use Bluff and cast opposite-element -ra spells while Leonora keeps Cure/Cura rolling.',
        'Watch for Mini Doll splits and finish the remaining dolls cleanly to graduate Leonora’s trial.',
      ],
      rewards: 'Story progression toward Troia Waterway & Lodestone Cavern',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-08',
    order: 8,
    taleId: 'palom',
    taleLabel: "4. Palom's Tale",
    title: 'Troia Waterway & Lodestone Cavern (Mindflayer Cutoff!)',
    area: 'Troia Waterway → Lodestone Cavern B1–B5',
    moonTip:
      'Full Moon (+25% Black Magic) supercharges Palom’s Fira sweeps while farming Mindflayer on B2 NE and accelerates Particle Bomb damage.',
    cutoffWarning:
      'CRITICAL PERMANENT MISSABLE: Mindflayer Summon ONLY drops in Palom’s Tale (Lodestone Cavern B2 Northeast Room)! It CANNOT be farmed in The Crystals. Do NOT clear Palom’s Tale until you hold the Mindflayer summon item (or keep a pre-clear save)!',
    editionDelta: {
      remake3d:
        'Lodestone Cavern B5 contains fixed Adamantite #4. Mindflayer summon is mandatory for "Say Hello to My Little Friends" achievement. No Challenge Dungeon.',
      psp2d:
        'Same permanent Mindflayer drop window on B2 NE. Post-clear unlocks Troia upper-level Challenge Dungeon (Single Star, Wizard’s Rod, Adamantite).',
    },
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Navigate Troia Waterway, farm the permanently missable Mindflayer summon in Lodestone Cavern B2 NE, grab B5 Adamantite (3D), learn Particle Bomb, and challenge Dark Elf / Dark Dragon.',
    steps: [
      'Traverse Troia Waterway (use Tier-2 Black Magic like Fira/Blizzara/Thundara on Ricardo Mage and later Lamage for clean Bestiary kills).',
      'Equip non-metallic gear before entering Lodestone Cavern so the magnetic field does not paralyze Palom and Leonora.',
      'STOP on Lodestone Cavern B2 — Northeast Room (Lv 30+ recommended): farm Mindflayer encounters with Fira until the rare Mindflayer summon item drops! This is the ONLY place in the entire game to obtain it.',
      'Descend to Lodestone Cavern B5 to grab the fixed Adamantite pickup (3D) before entering the Crystal Room.',
      'Unlock Particle Bomb (Palom + Leonora event Band — 20 MP premier non-elemental nuke) and defeat Dark Elf / Dark Dragon before the scripted [[SPOILER:Mysterious Girl|Maenad]] finale.',
    ],
    pickups: [
      {
        id: 'eid-mindflayer',
        name: 'Mindflayer (PERMANENTLY MISSABLE Summon Drop)',
        location: 'Lodestone Cavern B2 — Northeast Room (Palom’s Tale ONLY!)',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'adam-04',
        name: 'Adamantite #4 (3D)',
        location: 'Lodestone Cavern B5',
        editionNote: '3D Remake fixed pickup; in 2D farm Adamantite in Troia Challenge Dungeon.',
        category: 'adamantite',
      },
      {
        id: 'pk-palom-particle-bomb',
        name: 'Particle Bomb (Band — Palom & Leonora)',
        location: 'Lodestone Cavern story event',
        category: 'band',
      },
    ],
    inlineEnemies: ['Ricardo Mage', 'Mindflayer', 'Dark Elf', 'Dark Dragon', 'Mysterious Girl'],
    boss: {
      name: 'Dark Elf',
      hpNote: 'Lodestone Cavern B5 Crystal Guardian (transforms into Dark Dragon)',
      weaknesses: 'Fire / Holy; Particle Bomb tears through both forms',
      moonAdvice: 'Full Moon (+25% Black Magic) amplifies Bluff + Firaga/Fira and Particle Bomb.',
      strategy: [
        'Use non-metallic weapons/armor unless you want the magnetic field to lock your party.',
        'Blast Dark Elf with Palom’s Bluff + Fira/Particle Bomb while Leonora heals with Cura and Shell.',
        'When Dark Dragon appears, keep HP topped up against Dark Breath and finish with Particle Bomb.',
      ],
      rewards: 'Completes Palom’s Tale ("The Mage’s Voyage") & imports Leonora',
    },
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 5: EDGE'S TALE
  // =========================================================================
  {
    id: 'wt-09',
    order: 9,
    taleId: 'edge',
    taleLabel: "5. Edge's Tale",
    title: 'Eblan Castle & Eblan Four Solo Infiltrations',
    area: 'Eblan Castle → Izayoi (Troia) / Tsukinowa (Mysidia) / Zangetsu (Underworld) / Gekkou (Fabul)',
    moonTip:
      'Izayoi starts in Waxing Moon at Tower of Trials — the #1 best Cockatrice summon farm in the entire game (only 3 encounter formations; Cockatrice always spawns in groups of 3!).',
    cutoffWarning:
      '2D PERMANENT DEATH WARNING (PSP / WiiWare): Reset immediately if ANY of the Eblan Four dies during their solo mission! Save Gekkou for LAST and choose to HANG BACK when he sees the Mysterious Girl attacking Fabul’s monks (intervening triggers instant-kill Meteor!). In 3D, Continue prevents permanent death and Gekkou’s trap choice was removed.',
    editionDelta: {
      remake3d:
        'Eblan Four CANNOT permanently die in 3D: Title-screen Continue reloads before a lost fight and Gekkou’s fatal Meteor choice was removed.',
      psp2d:
        'Permadeath active for all 4 ninjas! If any die, they are permanently lost for Tower of Babil, The Crystals, and Wheel of Elements / Advent of Phoenix Bands.',
      wiiware2d:
        'Same permadeath & Gekkou Meteor dialogue trap as 2D PSP.',
    },
    tags: ['Base Story', 'Permanent Missable', '2D PSP / WiiWare', '3D Remake'],
    summary:
      'Snag Lustful Lali-Ho #4 under Edge’s bed, farm the Cockatrice summon with Izayoi, and bring all four ninja students safely back from their solo espionage missions.',
    steps: [
      'Before dispatching the ninjas (or when revisiting Eblan Castle), climb to the West Tower top floor and check under Edge’s bed for Lustful Lali-Ho #4.',
      'Run Izayoi (Tower of Trials — Waxing Moon): keep Illusions up and strongly consider farming the hidden Cockatrice summon drop here while Cockatrices spawn reliably in groups of 3 before fighting Zu.',
      'Run Tsukinowa (Mt. Ordeals — Full Moon): loot the chest encounters carefully for 3D Bestiary (Wraith, Sky Pupil, Zombie, Navy Moth, Wild Bat at summit) and use Steal/Ninjutsu speed to survive.',
      'Run Zangetsu (Dwarven Mine Path — Waning Moon): use Human Kite and Ninjutsu against Belphegor.',
      'Save Gekkou (Impact Crater / Fabul — New Moon) for LAST since he lacks a town shop. In 2D (PSP / WiiWare), when Gekkou witnesses [[SPOILER:Mysterious Girl|Maenad]] attacking Fabul’s monks, CHOOSE TO HANG BACK — intervening triggers an instant-kill Meteor permadeath!',
    ],
    pickups: [
      {
        id: 'llh-04',
        name: 'Lustful Lali-Ho #4',
        location: "Eblan Castle — West Tower, top floor, under Edge's bed",
        category: 'lali-ho',
      },
      {
        id: 'eid-cockatrice',
        name: 'Cockatrice (Hidden Summon Drop — Best Farm)',
        location: 'Tower of Trials (Izayoi solo section, Waxing Moon — 3-Cockatrice groups)',
        category: 'eidolon',
      },
      {
        id: 'pk-edge-eblan-four',
        name: 'All 4 Eblan Four Survive (Gekkou, Izayoi, Zangetsu, Tsukinowa)',
        location: 'Eblan Four solo missions',
        missable: true,
        editionNote: 'Permanent missable in 2D (PSP / WiiWare) only; safe via Continue in 3D.',
        category: 'character',
      },
    ],
    inlineEnemies: ['Cockatrice', 'Zu', 'Belphegor'],
    inlineShops: [
      {
        shopName: 'Eblan Castle Shinobi Provisioner',
        location: 'Eblan Castle — Main Hall',
        items: [
          { name: 'Shuriken', price: '200 gil', note: 'Moon-immune Throw burst for Edge & Gekkou' },
          { name: 'Hi-Potion / Phoenix Down / Smoke Bomb', price: 'Regional stock', note: 'Crucial survival safety for solo ninja runs' },
        ],
      },
    ],
    boss: {
      name: 'Zu',
      hpNote: 'Izayoi solo Tower of Trials boss',
      weaknesses: 'Wind / Ranged & Ninjutsu',
      moonAdvice: 'Izayoi’s mission takes place under Waxing Moon; use Illusions to blink physical swoops.',
      strategy: [
        'Cast Illusions on turn 1 so Zu’s physical attacks whiff completely.',
        'Chip down with Ninjutsu (Blaze/Blitz) and keep Hi-Potions ready.',
      ],
      rewards: 'Izayoi survives and rejoins Edge at Eblan / Tower of Babil',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-10',
    order: 10,
    taleId: 'edge',
    taleLabel: "5. Edge's Tale",
    title: 'Cave of Eblan & Tower of Babil',
    area: 'Cave of Eblan → Tower of Babil B1–B5',
    moonTip:
      'Set Moon Phase to New Moon in the Cave of Eblan (3rd area) to boost Ninjutsu (+25%) AND spawn Behemoth (Lv 30+ recommended) for an early Purple Tail (Treasure Hunter V2).',
    cutoffWarning:
      'Grab the Tower of Babil B3 upper-section Adamantite (3D) before finishing the Ifrit / Mysterious Girl sequence at B5.',
    editionDelta: {
      remake3d:
        'Fixed Adamantite #5 sits on Tower of Babil B3 (upper section). Bands including Wheel of Elements and Advent of Phoenix auto-unlock by battling with all 5 ninjas.',
      psp2d:
        'Search for Bands with all 5 ninjas alive (Edge Mug + Gekkou Shuriken + Izayoi Illusions + Zangetsu Human Kite + Tsukinowa Steal) to learn Ultimate Art: Advent of Phoenix. Post-clear unlocks Eblan Castle Inn Challenge Dungeon.',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Unite Edge with all four surviving students, hunt optional New Moon Behemoth in the Cave of Eblan, claim B3 Adamantite (3D), learn Advent of Phoenix, and face Ifrit.',
    steps: [
      'Cross the Cave of Eblan with Edge and the reunited Eblan Four; optionally shift to New Moon (3rd area, Lv 30+) to register and farm Behemoth for a Purple Tail (Treasure Hunter V2).',
      'Inside Tower of Babil B1–B2, clear Flamehound, Belphegor, and Proto Clockwork while leveling the ninja pair Bands (Wild Moon, Frozen Moon Dance, Gale Twin Break, Blazing Moon Ring).',
      'On Tower of Babil B3 (upper part), collect fixed Adamantite #5 (3D).',
      'Assemble all five ninjas to unlock Wheel of Elements and Ultimate Art: Advent of Phoenix (20 MP BDL Fire AoE that hits harder at lower party HP!).',
      'Confront Ifrit and [[SPOILER:Mysterious Girl|Maenad]] at the summit/B5 of Tower of Babil (use Ice Ninjutsu / Frozen Moon Dance against Ifrit) to complete Edge’s Tale.',
    ],
    pickups: [
      {
        id: 'tail-purple',
        name: 'Purple Tail (Optional Early Farm)',
        location: 'Cave of Eblan (3rd area) — Behemoth rare drop during New Moon',
        editionNote: 'Trades for Treasure Hunter V2; also farmable in Subterrane B7.',
        category: 'tail',
      },
      {
        id: 'adam-05',
        name: 'Adamantite #5 (3D)',
        location: 'Tower of Babil B3 — upper section',
        editionNote: '3D Remake fixed pickup; in 2D farm Adamantite in Eblan Inn Challenge Dungeon.',
        category: 'adamantite',
      },
      {
        id: 'pk-edge-advent-phoenix',
        name: 'Ultimate Art: Advent of Phoenix (Band — All 5 Ninjas)',
        location: 'Edge’s Tale (requires all 4 Eblan Four alive)',
        category: 'band',
      },
    ],
    inlineEnemies: ['Behemoth', 'Proto Clockwork', 'Ifrit', 'Mysterious Girl'],
    boss: {
      name: 'Ifrit',
      hpNote: 'Tower of Babil B5 Boss (controlled by Mysterious Girl)',
      weaknesses: 'Ice (absorbs Fire)',
      moonAdvice: 'New Moon (+25% Skill/Ninjutsu) powers up Flood/Ice Ninjutsu and Frozen Moon Dance.',
      strategy: [
        'Use Frozen Moon Dance (Edge + Izayoi) and Ice-element Ninjutsu/Shurikens; avoid Fire-element Advent of Phoenix against Ifrit!',
        'Keep Izayoi’s Illusions active and heal aggressively after Hellfire.',
      ],
      rewards: 'Completes Edge’s Tale ("The Pulse of Babil") & imports all surviving Eblan Four',
    },
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 6: POROM'S TALE
  // =========================================================================
  {
    id: 'wt-11',
    order: 11,
    taleId: 'porom',
    taleLabel: "6. Porom's Tale",
    title: 'Flashback, Mysidia & Mt. Ordeals',
    area: 'Underground Waterway (Flashback) → Passage of the Eidolons → Mysidia → Mt. Ordeals',
    moonTip:
      'Set Waxing Moon (+25% White Magic) both to strengthen Porom’s Cura/Holy AND to spawn White Dragon on the overworld northeast of Mt. Ordeals (White Tail → Rapid Ring V2).',
    editionDelta: {
      remake3d:
        'Mt. Ordeals Summit holds fixed Adamantite #6. No Lustful Lali-Ho exists in Porom’s Tale. Young Porom has no level cap in 3D.',
      psp2d:
        'Post-clear opens Porom’s Challenge Dungeon in Mysidia Village Inn 1F (Wave Staff, Rapid Ring, Adamantite).',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Play through the nostalgic flashback with Young Palom & Porom (Twincast), climb Mt. Ordeals for Adamantite #6 (3D), and optionally hunt Waxing Moon White Dragon.',
    steps: [
      'Complete the Underground Waterway / Lake flashback using Young Palom & Young Porom’s maxed Twincast against Cooler Mammoth (kill the 4 Cooler Leeches for 3D Bestiary completion).',
      'Pass through the Passage of the Eidolons with Rydia and Palom (unlocking Thunderstorm Band along the way).',
      'In the present day at Mysidia, prepare White Magic healing supplies and climb Mt. Ordeals.',
      'Defeat Skeleripper on Mt. Ordeals and collect fixed Adamantite #6 at Mt. Ordeals: Summit (3D).',
      'Before triggering the final Mysidia showdown, optionally wander the overworld northeast of Mt. Ordeals during a Waxing Moon to register and farm White Dragon for a White Tail (Rapid Ring V2).',
    ],
    pickups: [
      {
        id: 'pk-porom-twincast-young',
        name: 'Twincast (Young Palom & Porom — Starts Maxed in 3D)',
        location: 'Porom’s Tale flashback sequence',
        category: 'band',
      },
      {
        id: 'adam-06',
        name: 'Adamantite #6 (3D)',
        location: 'Mt. Ordeals — Summit',
        editionNote: '3D Remake fixed pickup; in 2D farm Adamantite in Mysidia Inn Challenge Dungeon.',
        category: 'adamantite',
      },
      {
        id: 'tail-white',
        name: 'White Tail (Optional Early Farm)',
        location: 'Overworld NE of Mt. Ordeals — White Dragon rare drop during Waxing Moon',
        editionNote: 'Trades for Rapid Ring V2; also farmable in Subterrane (Lunar Tunnel West in 3D / B8 in 2D).',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Cooler Mammoth', 'Skeleripper', 'White Dragon'],
    boss: {
      name: 'Cooler Mammoth',
      hpNote: 'Flashback Boss (Underground Lake)',
      weaknesses: 'Fire (absorbs Ice)',
      moonAdvice: 'Full Moon (+25% Black Magic) supercharges Young Palom’s Fire/Fira and Twincast.',
      strategy: [
        'Use Twincast or Fire spells to burn down Cooler Mammoth while keeping HP topped up with Cure.',
        'Clear all accompanying Cooler Leeches if chasing 100% 3D Bestiary.',
      ],
      rewards: 'Transitions smoothly into Porom’s present-day Mysidia arc',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-12',
    order: 12,
    taleId: 'porom',
    taleLabel: "6. Porom's Tale",
    title: 'Mysidia Defense & The Vanished Lunar Whale',
    area: 'Mysidia Town (Under Siege) → Hall of Prayer',
    moonTip:
      'Waxing Moon (+25% White Magic) maximizes Porom’s Curaga/Pray survival through the multi-encounter Mysidia siege.',
    cutoffWarning:
      '3D Bestiary Watch: During the Mysidia Showdown, sweep ALL town zones (near Armorer, north of Armorer, near Inn, near Devil’s Road) before walking up to the Hall of Prayer so you don’t miss Naga, Goblin Captain, Chimera, and Ogre!',
    editionDelta: {
      remake3d:
        'Check every street encounter in Mysidia during the siege for 100% Tale Bestiary ("A Tale to Tell" / "Beast Master").',
      psp2d:
        'After clearing Mysidia Defense, reload Clear Data at Mysidia Inn 1F for Porom’s Challenge Dungeon.',
    },
    tags: ['Base Story'],
    summary:
      'Defend Mysidia alongside the White/Black Mages and Elder against Steel Golem, Blood Eye, and Ramuh as the Lunar Whale disappears.',
    steps: [
      'Return to Mysidia when the siege begins and heal at the Inn/Hall before sweeping every street corner.',
      'For 100% Bestiary (3D), defeat the scattered invaders near the Armorer (Cave Naga/Naga), north of the Armorer (Ogre), near the Inn (Goblin Captain), and near Devil’s Road (Chimera).',
      'Defeat Steel Golem guarding the front of the Hall of Prayer with Black Magic + Slow/Protect support.',
      'Endure the climax battle against [[SPOILER:Mysterious Girl|Maenad]], Blood Eye, and Ramuh to complete Porom’s Tale.',
    ],
    pickups: [
      {
        id: 'pk-porom-mysidia-clear',
        name: 'Porom Tale Completion & Lunar Whale Climax',
        location: 'Mysidia — Hall of Prayer',
        category: 'key-item',
      },
    ],
    inlineEnemies: ['Steel Golem', 'Ramuh', 'Mysterious Girl'],
    boss: {
      name: 'Steel Golem',
      hpNote: 'Mysidia Hall of Prayer Gatekeeper',
      weaknesses: 'Magic burst (very high physical DEF)',
      moonAdvice: 'Waxing Moon (+25% White Magic) keeps the fragile mage party alive while Black Mages wear it down.',
      strategy: [
        'Cast Protect and Slow immediately, then have Porom maintain Cura/Pray while Black Mages cast -ra/-ga spells.',
        'Heal up right afterward before triggering the Hall of Prayer Ramuh sequence.',
      ],
      rewards: 'Completes Porom’s Tale ("The Vanished Lunar Whale")',
    },
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 7: EDWARD'S TALE
  // =========================================================================
  {
    id: 'wt-13',
    order: 13,
    taleId: 'edward',
    taleLabel: "7. Edward's Tale",
    title: "Damcyan Castle, Impact Crater & Antlion's Den",
    area: 'Damcyan Castle → Impact Crater → Antlion’s Den',
    moonTip:
      'CRITICAL MOON TRIGGERS: Enter Antlion’s Den under a FULL MOON to obtain the Sand Pearl! Also revisit the Antlion boulder under a NEW MOON for a hidden Silver Tail!',
    cutoffWarning:
      'Collecting the 10 fixed Bronze Tails + 2 fixed Silver Tails across Edward’s Tale makes obtaining a Gold Tail (Gil Band V2) effortless compared to endgame Gold Dragon farming!',
    editionDelta: {
      remake3d:
        'Fixed Adamantite #7 lies in Antlion’s Den (innermost room, outer ring left side). No Challenge Dungeon.',
      psp2d:
        'Post-clear unlocks Edward’s Challenge Dungeon in Kaipo — the primary 2D home of Moon-phase Gil Bird spawns (New/Waxing/Full/Waning).',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Collect Lustful Lali-Ho #5 and Damcyan’s Bronze Tails, rescue Harley at the Impact Crater, grab the Full Moon Sand Pearl and New Moon Silver Tail in Antlion’s Den, and secure Adamantite #7 (3D).',
    steps: [
      'At Damcyan Castle’s entrance, inspect the LEFT flower bed for Lustful Lali-Ho #5 and the top-right/eastern flower bed for Bronze Tail #1.',
      'Descend the south stairs from Edward’s room into the Damcyan Storehouse and walk south from the leftmost bookcase into a secret passage for Bronze Tail #2.',
      'Head to the Impact Crater to rescue Harley and grab Bronze Tail #3 from the steam vent right next to her (unlocks Feast of the Land Band — Edward + Harley).',
      'Inside Antlion’s Den: locate the secret passage on the west side of the innermost room for Bronze Tail #4, grab fixed Adamantite #7 on the left outer ring of the innermost room (3D), switch to FULL MOON to collect the Sand Pearl, and check the boulder amidst the Antlions during a NEW MOON for Silver Tail #1!',
    ],
    pickups: [
      {
        id: 'llh-05',
        name: 'Lustful Lali-Ho #5',
        location: 'Damcyan Castle — Entrance, left flower bed',
        category: 'lali-ho',
      },
      {
        id: 'pk-edward-sand-pearl',
        name: 'Sand Pearl (Full Moon Required)',
        location: "Antlion's Den — innermost chamber during Full Moon",
        category: 'key-item',
      },
      {
        id: 'adam-07',
        name: 'Adamantite #7 (3D)',
        location: "Antlion's Den — innermost room, outer ring left side",
        editionNote: '3D Remake fixed pickup; in 2D farm Adamantite in Kaipo Challenge Dungeon.',
        category: 'adamantite',
      },
    ],
    inlineEnemies: ['Antlion', 'Adamantoise', 'Sand Worm'],
    inlineShops: [
      {
        shopName: 'Damcyan Castle Supply Wing',
        location: 'Damcyan Castle — 1F West/East Wing',
        items: [
          { name: 'Hi-Potion / Remedy / Cottage', price: 'Regional stock', note: 'Use Cottages/Tents to toggle Full Moon (Sand Pearl) & New Moon (Silver Tail)' },
          { name: 'Harp & Whip upgrades', price: 'Regional stock', note: 'Boosts Edward’s Bardsong & Harley’s Piercing Sight' },
        ],
      },
    ],
    boss: {
      name: 'Antlion',
      hpNote: '5,000 HP (verified) — Antlion’s Den',
      weaknesses: 'Ice / Water; watch for Counter when eyes change',
      moonAdvice: 'Enter under Full Moon to harvest the Sand Pearl immediately; New Moon boosts Bardsong & Piercing Sight (+25% Skill).',
      strategy: [
        'Use Harley’s Piercing Sight to identify openings and Edward’s Salve (AoE Potion healing) to keep the party healthy.',
        'Avoid blind physical attacks when Counter stance is active; finish cleanly and verify you claimed both the Full Moon Sand Pearl and New Moon Silver Tail.',
      ],
      rewards: 'Sand Pearl & access to Underground Waterway / Baron',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-14',
    order: 14,
    taleId: 'edward',
    taleLabel: "7. Edward's Tale",
    title: 'Underground Waterway, Kaipo & Baron (Gold Tail Exchange)',
    area: 'Underground Waterway → Kaipo → Baron Town & Castle',
    moonTip:
      'New Moon (+25% Skill) boosts Edward’s Bardsong and Harley’s Gil Toss / Piercing Sight while farming the final 5 Bronze Tails.',
    editionDelta: {
      remake3d:
        'Completing the Gold Tail exchange in Edward’s Tale saves hours of Full Moon Gold Dragon farming in Subterrane B11 later!',
      psp2d:
        'Same 5:1 Bronze→Silver→Gold trader in the Underground Waterway (Kaipo entrance). Reload Clear Data in Kaipo for Edward’s Challenge Dungeon (Level Band, Muse Harp, Adamantite, Gil Birds).',
    },
    tags: ['Base Story'],
    summary:
      'Sweep the remaining 6 fixed Bronze Tails and Baron’s Silver Tail, farm 5 extra Bronze Tails, and trade 5:1 at the Waterway apprentice for a guaranteed Gold Tail (Gil Band V2)!',
    steps: [
      'In Underground Waterway — Behind the Falls 1F (SW secret passage): Bronze Tail #5. Underground Falls (left boulder): Bronze Tail #6. Waterway Entrance South (in water, center-left by bridge): Bronze Tails #7 and #8.',
      'In Kaipo: climb to the 2nd floor of the Inn (pub area) and check behind the NPC for Bronze Tail #9.',
      'In Baron Town: drop into the northern waterway from the sunbather and turn left at the bottom of the waterfall for Bronze Tail #10. Then enter Baron’s Weapon/Armor Shop, slip through the secret passage in front of the RIGHT vendor, walk all the way behind the LEFT vendor (do not let the right vendor kick you out!) and open the chest for Silver Tail #2.',
      'You now hold 10 Bronze Tails + 2 Silver Tails (5 Bronze short of a Gold Tail). Farm 5 more Bronze Tails (or 1 Silver Tail) from Alligator / Gigas Gator / Splasher in the Damcyan-side Waterway or Adamantoise / Sand Worm / Hundlegs in Antlion’s Den & Damcyan Desert.',
      'Speak to the Tail Collector’s apprentice at the Kaipo entrance of the Underground Waterway: trade 5 Bronze → 1 Silver (3 times) and 5 Silver → 1 Gold Tail! Then finish the Baron diplomatic climax to import Harley into The Crystals.',
    ],
    pickups: [
      {
        id: 'tail-gold',
        name: 'Gold Tail (5:1 Bronze/Silver Exchange)',
        location: 'Underground Waterway (Kaipo entrance trader) — 15 Bronze + 2 Silver total',
        editionNote: 'Trades for Gil Band V2 (2x Gil); far faster than Full Moon Gold Dragon drops.',
        category: 'tail',
      },
      {
        id: 'pk-edward-feast-land',
        name: 'Feast of the Land (Band — Edward & Harley)',
        location: 'Edward’s Tale battle unlock',
        category: 'band',
      },
    ],
    inlineEnemies: ['Gigas Gator', 'Hydra', 'Adamantoise'],
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 8: KAIN'S TALE
  // =========================================================================
  {
    id: 'wt-15',
    order: 15,
    taleId: 'kain',
    taleLabel: "8. Kain's Tale",
    title: 'Kaipo, Underground Waterway & Mist Cliff (Lali-Ho #6 Cutoff!)',
    area: "Baron → Devil's Road → Mist Cliff → Kaipo → Underground Waterway",
    moonTip:
      'Wait until AFTER Baron Castle / full party before hunting Waning Moon Gray Coeurl on the Mysidia side of Devil’s Road (Gray Tail → Reach/Rear Ring).',
    cutoffWarning:
      'PERMANENTLY MISSABLE COLLECTIBLE: Grab Lustful Lali-Ho #6 in Kaipo’s upper-right house (leftmost bed) BEFORE leaving Kaipo / completing Kain’s Tale — you CANNOT revisit Kaipo after clearing Kain’s Tale!',
    editionDelta: {
      remake3d:
        'TWO fixed Adamantites in Kain’s Tale: #8 in Underground Waterway AND extra #9 in Devil’s Road (Baron side, northeast corner)!',
      psp2d:
        'Post-clear unlocks Kain’s Challenge Dungeon in Baron Inn 2F Barroom (one of the best 2D Adamantite & Diamond gear farms).',
      wiiware2d:
        'Merged directly onto Ceodore’s Tale; Kain’s Challenge Dungeon inherits some of Ceodore’s items.',
    },
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Secure permanently missable Lustful Lali-Ho #6 in Kaipo, collect BOTH 3D Adamantites (Devil’s Road & Waterway), recruit Rosa and Cid, and defeat Octokraken.',
    steps: [
      'While passing through Devil’s Road (Baron side), sweep the northeast corner for Extra Adamantite #9 (3D). Leave the Mysidia-side Waning Moon Gray Coeurl until your party is stronger.',
      'Cross Mist Cliff (check the East Section for Mystery Egg & Medusa in 3D Bestiary) and arrive in Kaipo.',
      'IMMEDIATELY enter Kaipo’s upper-right corner house and search the leftmost bed for permanently missable Lustful Lali-Ho #6! Save right after to register it.',
      'Descend into the Underground Waterway and Lake with Ceodore, [[SPOILER:Hooded Man|Kain Highwind]], Rosa, and Cid; collect fixed Adamantite #8 (3D) and learn Divine Heal (Ceodore + Rosa).',
      'Defeat Octokraken (clearing all 4 Octoleeches for 3D Bestiary) using Lightning/physical Bands and Divine Heal.',
    ],
    pickups: [
      {
        id: 'llh-06',
        name: 'Lustful Lali-Ho #6 (PERMANENTLY MISSABLE)',
        location: 'Kaipo — upper-right corner house, leftmost bed (cannot revisit after Tale!)',
        missable: true,
        category: 'lali-ho',
      },
      {
        id: 'adam-08',
        name: 'Adamantite #8 (3D)',
        location: 'Underground Waterway (Kain’s Tale)',
        editionNote: '3D Remake fixed pickup; in 2D farm Adamantite in Baron Inn 2F Challenge Dungeon.',
        category: 'adamantite',
      },
      {
        id: 'adam-09',
        name: 'Adamantite #9 — Extra (3D)',
        location: "Devil's Road — Baron side, northeast corner",
        editionNote: '3D Remake bonus Adamantite pickup.',
        category: 'adamantite',
      },
    ],
    inlineEnemies: ['Octokraken', 'Gray Coeurl', 'Tunneler'],
    boss: {
      name: 'Octokraken',
      hpNote: 'Underground Lake Boss (with 4 Octoleeches)',
      weaknesses: 'Lightning',
      moonAdvice: 'Waxing Moon (+25% White Magic) turns Divine Heal (Ceodore + Rosa) into party-wide Curaja.',
      strategy: [
        'Use Ceodore + Rosa’s Divine Heal to shrug off Maelstrom/Water bursts while Cid and [[SPOILER:Hooded Man|Kain Highwind]] hammer Octokraken.',
        'Eliminate the Octoleeches along the way if tracking 100% 3D Bestiary.',
      ],
      rewards: 'Opens path back to Baron Castle & Mt. Ordeals climax',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-16',
    order: 16,
    taleId: 'kain',
    taleLabel: "8. Kain's Tale",
    title: 'Mt. Ordeals — Kain Highwind Redemption & Dark Kain',
    spoilerTitle: 'Mt. Ordeals Redemption & Baron Castle Showdown',
    area: "Mt. Ordeals → Baron Castle → Devil's Road (Gray Coeurl)",
    moonTip:
      'After the Baron Castle showdown, return to Devil’s Road (Mysidia side) under Waning Moon to hunt Gray Coeurl for a Gray Tail (Reach/Rear Ring).',
    editionDelta: {
      remake3d:
        'Unlocks Cross Slash Prime (Ceodore + Kain), Saint Dive (Rosa + Kain), and Aiming Trust (Cid + Kain — 100% Instant Death on non-immune foes!).',
      psp2d:
        'After completing Kain’s Tale, reload Clear Data at Baron Inn 2F Barroom for Kain’s Challenge Dungeon (Obelisk, Elven Bow, Diamond set, Adamantite).',
    },
    tags: ['Base Story'],
    summary:
      'Confront the dark reflection at Baron Castle / Mt. Ordeals, witness the Hooded Man’s true awakening as Holy Dragoon, unlock Cross Slash Prime, and hunt Gray Coeurl.',
    steps: [
      'Climb Mt. Ordeals and push into Baron Castle with Ceodore, Rosa, Cid, and the [[SPOILER:Hooded Man|Kain Highwind]].',
      'Face [[SPOILER:Kain?|Dark Kain]] in the climactic duel — use Jump timing, Rosa’s Cura/Protect, and Ceodore’s Awaken to overcome his dark counter-assaults.',
      'Witness the [[SPOILER:Hooded Man|Kain Highwind]] shed his disguise and gain White Magic + Holy Dragoon commands, upgrading Cross Slash into Cross Slash Prime.',
      'Unlock the core Baron Bands: Divine Heal (Ceodore + Rosa), Cross Slash Prime (Ceodore + [[SPOILER:Hooded Man|Kain Highwind]]), Saint Dive (Rosa + [[SPOILER:Hooded Man|Kain Highwind]]), and Aiming Trust (Cid + [[SPOILER:Hooded Man|Kain Highwind]]).',
      'Before importing Clear Data, optionally revisit Devil’s Road (Mysidia side) during a Waning Moon to defeat Gray Coeurl for Bestiary & Gray Tail.',
    ],
    pickups: [
      {
        id: 'pk-kain-cross-slash-prime',
        name: 'Cross Slash Prime & Divine Heal (Bands)',
        location: 'Kain’s Tale redemption / party unlocks',
        category: 'band',
      },
      {
        id: 'tail-gray',
        name: 'Gray Tail (Optional Early Farm)',
        location: "Devil's Road (Mysidia side) — Gray Coeurl rare drop during Waning Moon",
        editionNote: 'Trades for Reach Ring (3D) / Rear Ring (2D); also spawns on True Moon surface.',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Gray Coeurl', 'Skeleripper'],
    boss: {
      name: 'Dark Kain',
      spoilerAlias: 'Kain?',
      hpNote: 'Tale 8 Climax Boss (Baron Castle / Mt. Ordeals arc)',
      weaknesses: 'No elemental weakness; vulnerable to Jump & physical Bands',
      moonAdvice: 'Waning Moon (+25% Attack) powers up melee bursts; New Moon (+25% Skill) boosts Jump.',
      strategy: [
        'Keep Protect up via Rosa and watch for Jump landings that can one-shot unshielded casters.',
        'Heal immediately after AoE/Dark attacks and push with Cross Slash / Jump bursts until the redemption cutscene triggers.',
      ],
      rewards: 'Unlocks Holy Dragoon commands & completes Tale 8 ("Return of the Dragoon")',
    },
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 9: THE LUNARIANS' TALE
  // =========================================================================
  {
    id: 'wt-17',
    order: 17,
    taleId: 'lunarians',
    taleLabel: "9. The Lunarians' Tale",
    title: 'Chamber of Sleep, Lunar Surface & Lunar Tunnel (Lali-Ho #7 Cutoff!)',
    area: 'Chamber of Sleep → Crystal Palace → Lunar Surface → Lunar Tunnel (West)',
    moonTip:
      'Set Moon Phase to New Moon inside Lunar Tunnel — West (Lv 35+ recommended) to spawn Ebony Dragon; two casts of Holy take it down cleanly for an Ebony Tail (Provoke/Taunt Ring).',
    cutoffWarning:
      'PERMANENTLY MISSABLE COLLECTIBLE: At the VERY START of the Chamber of Sleep, walk down a few steps and inspect the sleeping male Lunarian on the left for Lustful Lali-Ho #7! You CANNOT return after completing The Lunarians’ Tale!',
    editionDelta: {
      remake3d:
        'All 10 Tales exist in 3D — The Lunarians’ Tale is NOT cut! A save point was added on Lunar Subterrane B12 in 3D.',
      psp2d:
        'Full Tale included with TWO post-clear Challenge Dungeons (Hummingway Home → Stone Face with Proof of Courage).',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Awaken as the Man in Black alongside Fusoya, immediately snatch permanently missable Lustful Lali-Ho #7 in the Chamber of Sleep, master Double Black Magic, and hunt Ebony Dragon.',
    steps: [
      'THE MOMENT you gain control in the Chamber of Sleep, walk south a few steps and check the sleeping male Lunarian on the left for permanently missable Lustful Lali-Ho #7! Save promptly.',
      'Pair [[SPOILER:Man in Black|Golbez]] and Fusoya to wield Double Black Magic (30 MP story Band — 30% each Twin -ga, 10% Twin Meteor; starts maxed in 3D and exclusive to this Tale!).',
      'Explore the Lunar Surface and East/West Impact Craters (note scripted Asura & [[SPOILER:Mysterious Girl|Maenad]] encounters in East Crater).',
      'In Lunar Tunnel — West, set Moon Phase to New Moon (Lv 35+ recommended) to battle Ebony Dragon — two Holy casts from Fusoya finish it quickly for an early Ebony Tail (Provoke/Taunt Ring).',
    ],
    pickups: [
      {
        id: 'llh-07',
        name: 'Lustful Lali-Ho #7 (PERMANENTLY MISSABLE)',
        location: 'Chamber of Sleep — sleeping male Lunarian on the left at the very start!',
        missable: true,
        category: 'lali-ho',
      },
      {
        id: 'pk-lunarians-double-black',
        name: 'Double Black Magic (Band — Man in Black & Fusoya)',
        location: 'The Lunarians’ Tale story Band (Lunarians’ Tale exclusive; maxed in 3D)',
        category: 'band',
      },
      {
        id: 'tail-ebony',
        name: 'Ebony Tail (Optional Early Farm)',
        location: 'Lunar Tunnel West — Ebony Dragon rare drop during New Moon',
        editionNote: 'Trades for Provoke Ring (3D) / Taunt Ring (2D); also spawns on Subterrane B4.',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Ebony Dragon', 'Asura', 'Mysterious Girl'],
    storyModeEssential: true,
  },
  {
    id: 'wt-18',
    order: 18,
    taleId: 'lunarians',
    taleLabel: "9. The Lunarians' Tale",
    title: 'Lair of the Father, Lunar Subterrane & Crystal Palace',
    area: 'Lair of the Father → Crystal Palace → Lunar Subterrane B1–B12',
    moonTip:
      'Full Moon (+25% Black Magic) supercharges Double Black Magic and Flare/Meteor throughout Lunar Subterrane; switch to Waxing Moon if you want extra Curaja safety on B12.',
    editionDelta: {
      remake3d:
        'Fixed Adamantite #10 (the final 3D character-tale ore!) is on Lunar Subterrane B10. B12 gains a convenient save point before Zeromus’s Malice.',
      psp2d:
        'After clearing, reload Clear Data at Hummingway Home for Lunarians’ Challenge Dungeon #1 (Proof of Courage), then enter Stone Face for Challenge Dungeon #2 (Adamantite, Defender, Aegis Shield, Rare Band, Megalixir).',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Clear Count Malboro in Lair of the Father, survive Leviathan at the Crystal Palace, collect the 10th and final 3D Adamantite on B10, and vanquish Zeromus’s Malice.',
    steps: [
      'Descend Lair of the Father, curing Bad Breath statuses promptly against Count Malboro.',
      'Return to the Crystal Palace for the story confrontation with Leviathan.',
      'Delve into Lunar Subterrane B1–B12 with [[SPOILER:Man in Black|Golbez]] and Fusoya; pick up fixed Adamantite #10 on B10 (3D).',
      'Use the B12 save point (added in 3D) before challenging Zeromus’s Malice — keep Fusoya on Curaja/Regen/Holy duty and [[SPOILER:Man in Black|Golbez]] alternating Double Black Magic, Bio/Flare, and Taunt.',
      'Save Clear Data to import [[SPOILER:Man in Black|Golbez]] into Tale 10: The Crystals (Fusoya remains behind as a temporary Tale-9 character).',
    ],
    pickups: [
      {
        id: 'adam-10',
        name: 'Adamantite #10 — Final 3D Tale Ore (3D)',
        location: 'Lunar Subterrane B10',
        editionNote: 'Completes all 10 fixed 3D Adamantites (enough for 3 Adamant Armors + 1 Shield/Gloves at Tradingway!).',
        category: 'adamantite',
      },
    ],
    inlineEnemies: ['Count Malboro', 'Leviathan', "Zeromus's Malice"],
    boss: {
      name: "Zeromus's Malice",
      hpNote: 'Tale 9 Finale Boss (Lunar Subterrane B12)',
      weaknesses: 'Holy / Non-elemental Flare & Double Black Magic',
      moonAdvice: 'Waxing Moon (+25% White Magic) boosts Fusoya’s Curaja and Holy; Full Moon boosts Black Magic bursts.',
      strategy: [
        'Keep Shell and Curaja up against Big Bang / Black Hole AoE pressure.',
        'Alternate Double Black Magic (30 MP) and Holy/Flare; top up MP with Ethers/Dry Ethers between waves.',
      ],
      rewards: 'Completes The Lunarians’ Tale ("The Blue Planet That Was")',
    },
    storyModeEssential: true,
  },

  // =========================================================================
  // TALE 10: THE CRYSTALS (4 STOPS)
  // =========================================================================
  {
    id: 'wt-19',
    order: 19,
    taleId: 'crystals',
    taleLabel: '10. The Crystals',
    title: 'Earth Gathering — 21 Small Tails, Chocobo & Non-Lethal Eidolons',
    area: 'Earth Overworld → West Damcyan Chocobo Forest → Mysidia → Agart → Eblan → Lodestone Cavern → Cave of Eblan',
    moonTip:
      'Keep Waxing Moon (+25% White Magic) while carefully chipping Ramuh and Shiva so you never accidentally overkill them with boosted Black Magic or Attack!',
    cutoffWarning:
      'TRIPLE MISSABLE ORDER & NON-LETHAL RULES: (1) Go to MYSIDIA FIRST for Ramuh BEFORE Agart/Titan! (2) DO NOT KILL Ramuh (cease all attacks when Rydia calls out!) or Shiva (hit until Blizzaga → cast Fira until Rydia says she stopped → take NO action!). (3) Collect ALL 21 Small Tails and trade 14 to the Cave of Eblan apprentice for the ONLY Rainbow Tail (Limit Ring) in the game (and 7 for a Green Tail → Rare Band V2)!',
    editionDelta: {
      remake3d:
        'Import ALL 9 Clear Data saves before starting so Ursula, Leonora, Harley, Calca & Brina, and all 4 Eblan Four join cleanly. In Kaipo, 3 Sylphs count for Bestiary — reload if you kill them or you lose the Sylph summon!',
      psp2d:
        'Import every character Tale Clear Data (especially any farmed Adamantite from Challenge Dungeons!). Same exact non-lethal Ramuh/Shiva/Titan order and 21 Small Tail spots.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Reunite the 22-hero cast across Earth, claim Chocobo summon, recover Ramuh, Titan, Ifrit, Shiva, and Odin without killing them, and exchange 21 Small Tails in Cave of Eblan for the unique Rainbow Tail.',
    steps: [
      'Fly to the Chocobo Forest west of Damcyan Castle to obtain the hidden Chocobo Eidolon.',
      'Visit MYSIDIA FIRST (before Agart!) to recruit Porom and confront Ramuh: equip Diamond gear for lightning mitigation, use Taunt on [[SPOILER:Man in Black|Golbez]], chip HP slowly with Sylph/small hits, and IMMEDIATELY CEASE ALL ATTACKS when Rydia calls out to Ramuh so he rejoins instead of dying!',
      'Next fly to Agart to recruit Titan cleanly (avoiding the early knock-down into Agart Subterrane) and pick up Small Tail #16 in Agart Observatory afterward.',
      'Head to Eblan for Ifrit & Rubicante (story encounter), then enter Lodestone Cavern for Shiva: damage her until she casts Blizzaga → STOP physical attacks → have Rydia or [[SPOILER:Man in Black|Golbez]] cast Fira until Rydia announces Shiva has stopped → TAKE NO ACTION until she recognizes Rydia! (If struck while stopped, she uses Diamond Dust; cast Fira again.) Grab Small Tail #19 by the Crystal Room skeleton and Small Tail #20 in Troia Castle’s secret passage after freeing Shiva.',
      'Sweep all 21 Small Tail locations across Earth (see Moon & Tails tab for #1–#21) and bring them to the Tail Collector’s apprentice in Cave of Eblan: trade 14 Small Tails for the ONLY Rainbow Tail (Limit Ring) and the remaining 7 Small Tails for a Green Tail (Rare Band V2) to accelerate all future tail farming! (3D Steam Reload Tip: if you want to save/reload non-Pink tail achievements, hold at least 7 Small Tails unspent until ??? unlocks after clearing the Subterrane in Stop #21, then use the 3D True Moon Surface Float Crystal to return to Earth → Cave of Eblan, save AFTER ??? is open, trade 7 Small Tails, teleport to ??? to pop each achievement, and reload — note that in 2D PSP/WiiWare you cannot return to Earth once on the True Moon.)',
      'Watch the Baron Castle Odin cutscene and board the Lunar Whale for the True Moon!',
    ],
    pickups: [
      {
        id: 'eid-chocobo',
        name: 'Chocobo (Hidden Eidolon)',
        location: 'Chocobo Forest west of Damcyan Castle',
        category: 'eidolon',
      },
      {
        id: 'eid-ramuh',
        name: 'Ramuh (Non-Lethal Recovery — Go to Mysidia FIRST!)',
        location: 'Mysidia (chip HP slowly; stop attacking when Rydia calls out)',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'eid-titan',
        name: 'Titan (Visit AFTER Mysidia)',
        location: 'Agart Village',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'eid-ifrit',
        name: 'Ifrit (Story Recovery)',
        location: 'Eblan Castle',
        category: 'eidolon',
      },
      {
        id: 'eid-shiva',
        name: 'Shiva (Non-Lethal Fira Recovery)',
        location: 'Lodestone Cavern (Blizzaga → Fira until stopped → take NO action)',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'eid-odin',
        name: 'Odin (Story Recovery)',
        location: 'Baron Castle cutscene',
        category: 'eidolon',
      },
      {
        id: 'tail-rainbow',
        name: 'Rainbow Tail (14 Small Tails — Unique Source!)',
        location: 'Cave of Eblan apprentice (trade 14 of 21 Small Tails → Limit Ring)',
        missable: true,
        category: 'tail',
      },
    ],
    inlineEnemies: ['Ramuh', 'Titan', 'Ifrit', 'Shiva', 'Mysterious Girl'],
    boss: {
      name: 'Shiva',
      hpNote: 'Non-Lethal Recovery Encounter (Lodestone Cavern)',
      weaknesses: 'Fire (used specifically to snap her out of mind control — DO NOT KILL!)',
      moonAdvice: 'Waxing Moon (+25% White Magic, -25% Black Magic) prevents accidental overkill with Fira!',
      partyRequirement: 'Rydia (plus Man in Black / Fire caster)',
      strategy: [
        'Chip Shiva carefully until she responds with Blizzaga.',
        'Halt all physical strikes; cast Fira (NOT Firaga!) until Rydia calls out that Shiva has stopped moving.',
        'Do NOTHING (Defend/Skip turns) until the recognition cutscene restores Shiva as an Eidolon.',
      ],
      rewards: 'Shiva Eidolon & unlocks Troia Castle secret passage (Small Tail #20)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-20',
    order: 20,
    taleId: 'crystals',
    taleLabel: '10. The Crystals',
    title: 'True Moon Arrival & Subterrane B1–B12 (True Ending Gate!)',
    area: 'True Moon Surface → Subterrane B1–B12 (Feymarch / Tower of Babil / B12)',
    moonTip:
      'Rest and save at EVERY SINGLE True Moon save point to trigger mandatory camp-scene Band unlocks ("Strength in Numbers") and shift Moon Phases for Subterrane tail farms (B5 SE Full Moon Flan Princess + Bomb summon!).',
    cutoffWarning:
      'FOUR CRITICAL CUTOFFS IN SUBTERRANE: (1) Rydia MUST be in the active party for Asura & Leviathan! (2) Bring Edge to Rubicante and ACCEPT his solo duel for Fire Scarf! (3) TRUE ENDING SURVIVAL GATE: Bring [[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore to the B12 [[SPOILER:Dark Knight|Dark Knight Cecil]] fight or [[SPOILER:Man in Black|Golbez]] PERMANENTLY DIES (locking True Ending, his Bands, and level achievements)! (4) Rest at EVERY save point!',
    editionDelta: {
      remake3d:
        'Subterrane bosses have dedicated FFIV-themed rooms (Tower of Babil, Mt. Ordeals, Tower of Zot, Giant of Babil, Feymarch); B8+ replaced with Lunar Tunnel & Lair of the Father. Float crystal allows returning to Earth anytime. Mutually exclusive Bestiary note: save before Rubicante (#185/#186) and Dark Knight (#150/#151) if chasing 100% 621-entry Bestiary!',
      psp2d:
        'Traditional 12-floor Subterrane cave layout. Same mandatory Rydia (Asura/Leviathan), Edge (Rubicante solo), and 4-hero ([[SPOILER:Man in Black|Golbez]]+Cecil+Rosa+Ceodore) True Ending survival requirements.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Descend Subterrane B1–B12, rest at every camp save point, farm Bomb summon & Pink Tail on B5, recover Asura & Leviathan with Rydia, duel Rubicante with Edge, and save [[SPOILER:Man in Black|Golbez]] & Cecil at B12.',
    steps: [
      'REST AT EVERY SAVE POINT across Subterrane B1–B12 to unlock save-point cutscene Bands (Twin Rush, Twincast, Ice Crush, Final Calcabrina, Oboro Strike, Spiral Blow, Double Jump).',
      'On Subterrane B5: farm the hidden Bomb summon drop in the Southeast Room (pair with Rare Band V1/V2; same room as Full Moon Flan Princess in 3D for Pink Tail → Pink Armor! Note: in 2D, Flan Princess is B5 SW Cave and Shadow Dragon is B5 SE Room).',
      'Swap Edge into your active party before the Tower of Babil B5 / Subterrane Rubicante encounter and ACCEPT Edge’s solo duel to win the missable Fire Scarf (3D Bestiary hunters: save beforehand to log both Rubicante #185 and #186 via reload, keeping the solo Fire Scarf victory).',
      'Swap Rydia into your active party before Feymarch / Subterrane B12 to recover Asura (cast Reflect on Asura so her Curaja bounces to your party!) and Leviathan (72,000 HP, weak to Lightning) — fighting without Rydia permanently loses both Eidolons!',
      'TRUE ENDING SURVIVAL GATE (B12): Before stepping into the [[SPOILER:Dark Knight|Dark Knight Cecil]] battle, assemble [[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore (5th slot flexible — Kain or Rydia recommended). Without ALL FOUR present, [[SPOILER:Man in Black|Golbez]] permanently dies and triggers the alternate Profound Darkness scene! (3D 100% Bestiary players: save before B12, log #150 if desired, then reload and KEEP the 4-hero survival victory #151!)',
    ],
    pickups: [
      {
        id: 'eid-bomb',
        name: 'Bomb (Hidden Summon Drop)',
        location: 'Subterrane B5 — Southeast Room (equip Rare Band V1/V2)',
        category: 'eidolon',
      },
      {
        id: 'tail-pink',
        name: 'Pink Tail (Flan Princess — Full Moon)',
        location: 'Subterrane B5 — SE Room (3D) / SW Cave (2D) during Full Moon',
        editionNote: 'Trades for Pink Armor (NOT Adamant Armor!). Cannot be obtained via Small Tails.',
        category: 'tail',
      },
      {
        id: 'pk-crystals-fire-scarf',
        name: 'Fire Scarf (Edge vs. Rubicante Solo Duel)',
        location: 'Subterrane / Tower of Babil B5 — bring Edge & accept solo duel',
        missable: true,
        category: 'key-item',
      },
      {
        id: 'eid-asura',
        name: 'Asura (Eidolon — Rydia REQUIRED)',
        location: 'Feymarch / Subterrane B12 (Rydia MUST be in active party)',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'eid-leviathan',
        name: 'Leviathan (Eidolon — Rydia REQUIRED)',
        location: 'Feymarch / Subterrane B12 (72,000 HP; weak to Lightning; Rydia REQUIRED)',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'pk-crystals-true-ending-gate',
        name: 'True Ending Survival Secured ([[SPOILER:Man in Black|Golbez]] Lives & Cecil Restored)',
        location: 'Subterrane B12 Dark Knight Battle ([[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore)',
        missable: true,
        category: 'character',
      },
    ],
    inlineEnemies: [
      'Ebony Dragon',
      'Shadow Dragon',
      'Flan Princess',
      'Bomb',
      'Behemoth',
      'White Dragon',
      'Green Dragon',
      'Thunder Dragon',
      'Red Dragon',
      'Gold Dragon',
      'Rubicante',
      'Asura',
      'Leviathan',
      'Dark Knight',
    ],
    boss: {
      name: 'Dark Knight',
      spoilerAlias: 'Dark Knight',
      hpNote: 'Subterrane B12 True Ending Gate Boss',
      weaknesses: 'Survival/Event battle — party composition is the real requirement',
      moonAdvice: 'Waxing Moon (+25% White Magic) boosts Rosa’s Curaja and Divine Heal.',
      partyRequirement: 'MANDATORY: [[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore (all 4 alive in active party!)',
      strategy: [
        'Verify ALL FOUR required heroes ([[SPOILER:Man in Black|Golbez]], Cecil, Rosa, Ceodore) are in the active party before triggering the battle!',
        'Without Cecil or [[SPOILER:Man in Black|Golbez]], Darkness drops HP to 1 and wipes the party; without Ceodore and Rosa, [[SPOILER:Man in Black|Golbez]] dies permanently.',
        'Heal steadily with Rosa & Divine Heal through the scripted phases until Cecil is restored and [[SPOILER:Man in Black|Golbez]] survives for the True Ending.',
      ],
      rewards: 'Cecil fully restored, Man in Black survives, unlocks Depths & ??? Teleport',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-21',
    order: 21,
    taleId: 'crystals',
    taleLabel: '10. The Crystals',
    title: 'The Depths, Bahamut Recovery & ??? Hub (Tail Collector / Tradingway)',
    area: 'Depths B1F Shop → ??? (Tail Collector & Tradingway) → Depths B4 (3D) / B20 (2D)',
    moonTip:
      'Equip 5 stacked Rare Bands / Rare Band V2s (bought from Shoppingway + Green Tail trades) and stock 99 Tents/Cottages at B1F Namingway before tail-farming Subterrane!',
    cutoffWarning:
      'INSTANT WIPE / PERMANENT EIDOLON LOSS: Rydia MUST be in your active party when confronting Bahamut on Depths B4 (3D) / B20 (2D), or Bahamut instantly wipes the party with Mega Flare (and cannot be recovered without her)!',
    editionDelta: {
      remake3d:
        'Depths compressed to 13 floors (Bahamut on B4); Developers’ Office removed from ??? (cannot trade LLHs for Discovery Books), though Lustful Lali-Ho #8 is still on the 2nd floor bed.',
      psp2d:
        'Full 29-floor Depths (Bahamut on B20) packed with retro FF I–VI bosses. ??? still houses the hidden Developers’ Office and post-clear Challengingway (Lost Babil).',
    },
    tags: ['Base Story', 'Permanent Missable', 'Postgame'],
    summary:
      'Unlock ??? via Lunar Whale teleporter page 2, grab Lustful Lali-Ho #8, trade Adamantite & Tails at Tradingway and Tail Collector, stock up at the B1F Hummingway Shop, and recover Bahamut with Rydia.',
    steps: [
      'After entering the Depths (B1F), stock up at the Namingway/Hummingway Shop (exact verified prices below) and use the Interdimensional Elevator back to the Lunar Whale.',
      'Open the Lunar Whale teleporter and flip to Page 2 to select ???: climb to the 2nd floor bed for Lustful Lali-Ho #8 (completes "I Read It for the Articles"!).',
      'Trade your 10 fixed 3D (or Challenge Dungeon 2D) Adamantite at Tradingway inside ???: 3 Adamantite → Adamant Armor ("It Doesn’t Get Any Better Than This" — DEF 50, M.DEF 20, +5 all stats), 2 → Adamant Helm, 1 → Adamant Shield or Adamant Gloves.',
      'Trade your Rainbow, Gold, Black, Green, and farmed colored/Pink Tails at the Tail Collector inside ??? (3D achievement tip: stack Rare Band V2 + 4 bought Rare Bands to boost rare tail drops from ~0.043% up toward ~8%!).',
      'Put Rydia in your active party and descend to Depths B4 (3D) / B20 (2D) to confront [[SPOILER:Mysterious Girl|Maenad]] and Bahamut — if Rydia recovered Leviathan & Asura earlier, Bahamut obliterates [[SPOILER:Mysterious Girl|Maenad]] and rejoins Rydia ("I Choose You!").',
    ],
    pickups: [
      {
        id: 'llh-08',
        name: 'Lustful Lali-Ho #8 (Final Magazine)',
        location: '??? (Lunar Whale teleporter page 2 after entering Depths) — 2nd floor bed',
        category: 'lali-ho',
      },
      {
        id: 'eid-bahamut',
        name: 'Bahamut (Eidolon — Rydia REQUIRED!)',
        location: 'Depths B4 (3D) / Depths B20 (2D) — instant Mega Flare wipe without Rydia!',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'pk-crystals-adamant-armor',
        name: 'Adamant Armor (Tradingway — 3x Adamantite)',
        location: '??? — Tradingway (3 Armor / 2 Helm / 1 Shield / 1 Gloves)',
        category: 'chest',
      },
    ],
    inlineEnemies: ['Bahamut', 'Mysterious Girl'],
    inlineShops: [
      {
        shopName: 'True Moon Depths B1F — Namingway / Hummingway Shop',
        location: 'Depths B1F (beside Interdimensional Elevator, Save Point & Healing Tile)',
        items: [
          { name: 'X-Potion', price: '3,000 gil' },
          { name: 'Ether', price: '10,000 gil' },
          { name: 'Dry Ether', price: '50,000 gil' },
          { name: 'Elixir', price: '100,000 gil', note: 'Best emergency sustain for Lunar Bahamut / Lost Babil' },
          { name: 'Phoenix Down', price: '100 gil' },
          { name: 'Remedy', price: '5,000 gil' },
          { name: 'Cottage', price: '500 gil', note: 'Buy 99 for Moon-phase rare tail farming' },
          { name: 'Emergency Exit', price: '180 gil' },
          { name: 'Gnomish Bread', price: '100 gil' },
          { name: 'Shuriken', price: '200 gil' },
          { name: 'Cross Shuriken', price: '20,000 gil', note: 'Moon-immune Throw DPS for Edge' },
          { name: 'Fuma Shuriken', price: '50,000 gil', note: 'Top Throw nuke for Edge' },
        ],
      },
    ],
    boss: {
      name: 'Bahamut',
      hpNote: 'Depths B4 (3D) / B20 (2D) Eidolon Recovery Battle',
      weaknesses: 'No weakness — Reflect Mega Flare or survive with Shell + Rydia present',
      moonAdvice: 'Waxing Moon (+25% White Magic) maximizes Curaja/Pure White Magic recovery.',
      partyRequirement: 'MANDATORY: Rydia in active party (instant Mega Flare wipe without her!)',
      strategy: [
        'Bring Rydia! If she already recovered Asura & Leviathan, Bahamut turns on [[SPOILER:Mysterious Girl|Maenad]] during the battle.',
        'Cast Reflect on your party (or keep Shell + Pure White Magic / Curaja up) before his Mega Flare countdown hits zero.',
      ],
      rewards: 'Bahamut Eidolon ("I Choose You!" / "Say Hello to My Little Friends" if all drops secured)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-22',
    order: 22,
    taleId: 'crystals',
    taleLabel: '10. The Crystals',
    title: 'Endgame Superbosses & The Creator (Bottommost Depths)',
    spoilerTitle: 'Endgame Superbosses & Bottommost Depths Finale',
    area: 'Lair of the Father B3 → Depths B10–B12 (3D) / B5–B15 (2D) → Bottommost Depths',
    moonTip:
      'Use Waning Moon (+25% Attack) for Limit-Ring physical Bands (Final Fantasy, Sky Grinder, Advanced Blade, Trinity Crusade), or Waxing Moon (+25% White Magic) for Dualcast Curaja/Arise endurance.',
    editionDelta: {
      remake3d:
        '4 Lunar Eidolons: Lunar Dragon (Lair of the Father B3, 105,000 HP Lv 99 → Dualcast; bring Palom/Porom/Leonora to claim!), Lunar Odin (Depths B10 chest, 95,000 HP Lv 99 → Ragnarok), Lunar Leviathan (Depths B11 chest → Hero’s Shield), Lunar Bahamut (Depths B12 chest, 500,000 HP Lv 99 → Ultima Weapon). NG+ carries over Levels, HP, MP & Dualcast!',
      psp2d:
        '29F Depths retro FF I–VI bosses (B5 Four Fiends, B9 King Behemoth/Iron Giant, B12 Cerberus/Echidna, B14 Omega/Gilgamesh/Nova Dragon/Atomos, B15 Ghost Train/Deathgaze/Ultima Weapon/Orthros) + PSP-exclusive post-clear Lost Babil (500,000 gil at Challengingway in ???, 3-party raid!).',
      wiiware2d:
        '29F Depths retro bosses (Omega, Nova Dragon, Deathgaze, Ultima Weapon); Lost Babil does NOT exist on WiiWare.',
    },
    tags: ['Base Story', 'Postgame', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Vanquish your edition’s ultimate superbosses (3D 4 Lunar Eidolons vs 2D Retro Depths Bosses & PSP Lost Babil) and defeat the Final Boss in the Bottommost Depths.',
    steps: [
      '3D REMAKE — Claim Dualcast first: backtrack to Subterrane / Lair of the Father B3 and defeat Lunar Dragon (105,000 HP, Lv 99) with Palom, Porom, or Leonora in the active party (or swap them in before interacting with the reward) to learn Dualcast ("Twofer" — carries over into 3D NG+!).',
      '3D REMAKE — Clear the three Depths chest superbosses: B10 Lunar Odin (95,000 HP, Lv 99 → Ragnarok, "To the Moon and Back"), B11 Lunar Leviathan (→ Hero’s Shield, "Bodacious Aegis"), and B12 Lunar Bahamut (500,000 HP, Lv 99 → Ultima Weapon, "This Is a Knife" — equip Limit Ring + Adamant/Pink/Blue Armor + Dualcast Curaja/Haste/Shell!).',
      '2D PSP / WIIWARE — Conquer the 29F Depths retro bosses: B14 Omega, Gilgamesh, Nova Dragon (monster-in-a-box), Atomos; B15 Deathgaze, Ultima Weapon, Ghost Train, Orthros. On PSP after clearing the game, pay Challengingway 500,000 gil in ??? with 15 geared heroes to challenge PSP-exclusive Lost Babil (3-party superboss).',
      'Descend to the Bottommost Depths (ensure every final-party hero has Ribbon / Adamant / Pink / Blue Armor and Limit Ring on your top striker) to face [[SPOILER:Final Boss|The Creator]] across all multi-phase transformations.',
      'Use Final Fantasy (Cecil + Rosa + Kain + Rydia + Edge), Advanced Blade ([[SPOILER:Man in Black|Golbez]] + Ceodore + Cecil), Pure White Magic (Rosa + Porom + Leonora), or Infinity to break past 9,999 damage and claim the True Ending ("Crystal Savior")!',
    ],
    pickups: [
      {
        id: 'sb-lunar-dragon',
        name: 'Lunar Dragon Defeated → Dualcast (3D)',
        location: 'Subterrane / Lair of the Father B3 (105,000 HP, Lv 99)',
        editionNote: '3D Remake exclusive; teach to Palom, Porom, or Leonora ("Twofer").',
        category: 'chest',
      },
      {
        id: 'sb-lunar-odin',
        name: 'Lunar Odin Defeated → Ragnarok (3D)',
        location: 'Depths B10 chest (95,000 HP, Lv 99)',
        editionNote: '3D Remake exclusive ("To the Moon and Back").',
        category: 'chest',
      },
      {
        id: 'sb-lunar-leviathan',
        name: "Lunar Leviathan Defeated → Hero's Shield (3D)",
        location: 'Depths B11 chest',
        editionNote: '3D Remake exclusive ("Bodacious Aegis").',
        category: 'chest',
      },
      {
        id: 'sb-lunar-bahamut',
        name: 'Lunar Bahamut Defeated → Ultima Weapon (3D)',
        location: 'Depths B12 chest (500,000 HP, Lv 99)',
        editionNote: '3D Remake exclusive ("This Is a Knife").',
        category: 'chest',
      },
      {
        id: 'sb-lost-babil',
        name: 'Lost Babil Defeated (2D PSP Postgame)',
        location: '??? via Challengingway (500,000 gil after game clear — 3 parties)',
        editionNote: '2D PSP Complete Collection exclusive; not in WiiWare or 3D.',
        category: 'chest',
      },
      {
        id: 'sb-creator',
        name: '[[SPOILER:Final Boss|The Creator]] Defeated — True Ending',
        location: 'Bottommost Depths',
        category: 'key-item',
      },
    ],
    inlineEnemies: [
      'Lunar Dragon',
      'Lunar Odin',
      'Lunar Leviathan',
      'Lunar Bahamut',
      'Omega',
      'Nova Dragon',
      'Deathgaze',
      'Ultima Weapon',
      'Gilgamesh',
      'Lost Babil',
    ],
    boss: {
      name: 'The Creator',
      spoilerAlias: 'Final Boss',
      hpNote: 'Multi-phase Finale Boss (Bottommost Depths — 5 Bestiary entries in 3D)',
      weaknesses: 'Shifts across phases; non-elemental BDL Bands (Final Fantasy, Advanced Blade, Sky Grinder) & Holy/Flare bypass barriers',
      moonAdvice: 'Waning Moon (+25% Attack) maximizes Limit-Ring physical Bands; Waxing Moon boosts Pure White Magic / Dualcast Curaja.',
      partyRequirement: 'All 4 True Ending survivors ([[SPOILER:Man in Black|Golbez]], Cecil, Rosa, Ceodore) preserved from B12',
      strategy: [
        'Phase 1–2: Buff with Haste, Shell, and Protect (or Pure White Magic / Effect Form) and burn through the opening forms with BDL Bands.',
        'Watch for counter barriers and status wipes — equip Ribbons and Adamant Armor to resist Petrify/Poison/instant-ailment sweeps.',
        'Final phase: hold back during defensive/charge cues, keep Rosa/Porom ready on Curaja/Arise, and close out with Final Fantasy, Advanced Blade, or Dualcast Flare/Holy.',
      ],
      rewards: 'True Ending ("Crystal Savior"), 3D NG+ unlock / 2D PSP Lost Babil unlock',
    },
    storyModeEssential: true,
  },
];
