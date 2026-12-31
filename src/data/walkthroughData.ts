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
    title: 'Prologue, Adamant Isle Grotto, Baron Castle & Mysidia',
    area: 'Red Wings Flagship → Mythril → Adamant Isle Grotto → Baron Castle → Mysidia',
    cutoffWarning:
      '2D equipment collection: remove Cecil’s Knight’s Armor and Rosa’s Rune Armlet before the last rampart fights; remove the Kingsword and Lustrous Shield during the scripted Bahamut loss. Returned gear goes into Ceodore’s inventory.',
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
      'Earn the Knight Emblem with Biggs and Wedge, defend Baron Castle with Cecil’s party, and recruit the two Mysidian mages before opening Devil’s Road.',
    steps: [
      'Flagship → Mythril: talk to all five soldiers to land. In town check the east grass for a Tent, behind the equipment shops for a Ruby Ring, and behind the house to their east for a Potion. Return the ring to the pig for 500 gil, or keep it. Buy a Longsword and Bronze Helm for Ceodore; the ship’s pot heals for free. Take the free inn stay to open the Grotto at Full Moon.',
      'Adamant Isle Grotto entrance and B1: collect Potion, Tent, Ether and Phoenix Down on the landing and speak to Biggs again. Take the stairs after Biggs and Wedge join. Clear the Moon and Vibra Edge tutorials (answer No to repeating the Band tutorial in 2D). On the right, go down for Potion, take the north ramp for Tent, then cross east and take the northwest spur for Ether before descending.',
      'Grotto B2: Biggs and Wedge leave temporarily; borrow their spare armor beforehand if you need it. Save, exit north, and walk through the west wall for Phoenix Down. Take the east path down; detour up the west steps for Bomb Fragment and down the southwest branch for Eye Drops, then take the southeast stairs.',
      'Grotto B3–B4: grab Bronze Hourglass at the foot of the entrance stairs, Tent across the east bridge, Antarctic Wind far south, and Echo Herbs on the west loop. Walk into the notch in the south wall for Iron Gloves. Save in the side room opposite the B4 stairs. Open the B4 chest and fight Sand Worm alone: attack and heal until its Whirlwind triggers Awaken, then finish it before the buff expires. Take the Knight Emblem.',
      'Backtrack to the Flagship. If collecting gear in 2D, take Biggs’s equipment before leaving the Grotto and Wedge’s before departure. On the ship, have Biggs use Fira, Wedge heal, and Ceodore assist against the two Belphegors. Save separate Tale files so later Clear Data can be imported.',
      'Baron Castle, east route: after the pair of Gargoyles, use the 1F wall switch for Tent, Decoy and Phoenix Down. Climb to the east rampart, kill the three Cockatrices before Zu, then descend past the save point; this second switch does not work. Go outside and through the northeast gate to the East Tower.',
      'East Tower: from 1F collect Red Fang, Hi-Potion and Hermes Sandals; take the west stairs down for a Remedy pot, then climb back for Ether. On 2F check the northeast and lower middle pots for Echo Herbs and Bacchus’s Wine, and open Heavenly Wrath and Hi-Potion. On 3F talk to the Ogre to save the woman and collect Bomb Crank, 500 gil and Remedy.',
      'Baron Castle, west route: return to the central hall, beat the Centaur Knight by the west stairs, then cross the western rampart. Rosa joins first and Cid joins near the tower. Learn Holy Blade (Cecil Attack + Rosa White Magic in 2D) and Machine Break (Cecil Attack + Cid Analyze in 2D); in 3D fight with the respective pairs. Save in the Barracks.',
      '2D equipment transfer, before climbing from the Barracks: move Cecil’s Knight’s Armor, Lustrous Helm and Gauntlets and Rosa’s Rune Armlet into inventory now if you can spare them. Substitute armor from Biggs and Wedge; keep the sword, shield and healing gear for the fights. Rosa and Cid leave after the next three battles.',
      'Upper rampart: take out two Belphegors, then Ahriman and three Spirits. Slow the enemy group; when Ahriman Hastes its Doomed target, Rosa can use Hold on that ally to stall the countdown. Against Strato Avis and three Cockatrices, kill the small birds first, Slow the boss and use single-target Cura immediately after Tornado.',
      'Scripted Bahamut fight — gear transfer trick (2D & 3D): when the countdown begins, choose Cecil’s Item → Up to enter the equipped gear pane and Remove Lustrous Shield (both 2D & 3D — Ceodore inherits and equips it!) plus Kingsword (2D item-completionist collectible; Ceodore cannot equip Knightsword in 3D). Only hand slots can be changed in battle, so Cecil’s Knight’s Armor/Helm/Gauntlets and Rosa’s Rune Armlet must already be removed before climbing the Barracks ramparts.',
      'Crash site → Meadow: speak to all survivors, then Biggs for his final order. Equip Ceodore with any saved armor and shield and head west past the save point. Beat Domovoi and Gatlinghog, then endure Flamehound until Blaze leaves him at 1 HP and the [[SPOILER:Hooded Man|Kain Highwind]] intervenes. Heal before crossing the overworld to Mysidia.',
      'Mysidia: take the main street north to the Hall of Prayers and speak to Porom to recruit the temporary White and Black Mages. In 2D the Healing Staff (480 gil) heals the party when used as an item; the Flame Rod (380 gil) and Ice Rod (220 gil) also cast for free. Buy two Feathered Caps, Gaia Gears and Iron Armlets if you do not have spare equipment. Enter the building southeast of the hall to open Devil’s Road.',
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
        shopName: 'Mysidia Weaponsmith',
        location: 'Mysidia — before crossing Devil’s Road',
        items: [
          { name: 'Healing Staff', price: '480 gil', note: 'Free group heal when used as an item in 2D' },
          { name: 'Flame Rod', price: '380 gil', note: 'Fire against undead; Spirits and Souls absorb it' },
          { name: 'Ice Rod', price: '220 gil', note: 'Use against Fire-resistant formations' },
        ],
      },
    ],
    boss: {
      name: 'Sand Worm',
      hpNote: 'Early Tale boss (Adamant Isle Grotto)',
      weaknesses: 'Story-triggered Awaken makes this a solo physical fight.',
      moonAdvice: 'Full Moon opens the Grotto; save and heal before the fight.',
      strategy: [
        'Attack solo and heal until the scripted Whirlwind knocks Ceodore to critical HP. Biggs and Wedge do not fight this boss.',
        'Awaken restores HP at the start of the second round. Finish the worm quickly and heal before backtracking if the buff has worn off.',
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
      'Devil’s Road, Mysidia side: use Waxing Moon for stronger heals; Thunder kills Yellow Jellies. Take the entrance pad. In the lava room go west through the north wall for Bomb Fragment before taking the east pad. In the long hall ignore the south return pad and take the east pad. Follow the next rooms to the room with matching lava-side pads; take the east one, not the west.',
      'Devil’s Road, 1F loot loop: take the secret passage west of the lava for Phoenix Down. The next room has Sage’s Surplice southeast and Silver Apple through a west secret wall. Take the north pad; take the east fork for Hi-Potion, Echo Herbs and Ether and warp back. Repeat the north pad, take the south fork this time, and follow the last pads to the save room.',
      'Devil’s Road, Baron side (2D directional pads): leave the save room to the west. Starting at the southeast entrance, approach the first pad from south, the next from east; then approach the successive pads from south, east, east, north, north and south. In order: L → H → C → B → F → J → M → I; the last pushes you north toward the exit. There are no 2D chests on this side in Ceodore’s Tale.',
      'Baron Town: get Potion from the upper pot by the armory and Hi-Potion by the inn. Press the back-room wall switch in the inn for Unicorn Horn, White Fang and Dry Ether. Take the steps by the sunbather into the stream; check the blocked water tiles for Arctic Wind and Spider Silk. One step west of the man by the northeast trees, walk north to the trees, then east into the passage to the northwest grass (Phoenix Down, Mallet, 500 gil). Inspect the top-left bookcase in Cid’s house for Lustful Lali-Ho #1.',
      'Buy Hi-Potions, Spider Silk and any needed Iron upgrades in Baron. Try the castle gates first, then ask Cid’s daughter for the Waterway Key and use it on the door downhill from his house.',
      'Old Waterway entrance/B4: the entrance east wall hides 2,000 gil. On B4 take the southern fork for Unicorn Horn, 600 gil and Phoenix Down, loop back north, then cross the bridges and islands to B3. Use Ice on gators and avoid Lightning on Electrofish.',
      'Old Waterway B3: walk south through the water-wall to Hi-Potion, then through the next south wall to the Black Lizard chest. Stop or Hold prevents its gradual-petrify counter; win the lightning-element Coral Blade. Step down one tile from the chest and go east through the wall, then east again to the central Remedy. Walk between the rocks on the east wall and north to the stairs.',
      'Old Waterway B2–B1: at the B2 exit enter the west wall and loop around for Soma Drop. On B1 use the save room and cross through the wall above its northeast rock for Silver Hourglass. In the castle moat check blocked tiles near the front and west of the tunnel for 1,000 gil and Bronze Hourglass. Unequip both temporary mages before entering the southwest hole in the castle wall.',
      'Castle escape: check the jail to the left, go to the throne room and turn back to trigger the scene, then leave with Ceodore to learn Cross Slash. At Mist Cave’s mouth defeat the Centaur Knight. For a safe crossing use a phase other than Full Moon; Full Moon is only for the optional Thunder Dragon/Blue Tail hunt.',
      'Mist Cave B1–B2-A: follow the east path up and back west across the ledges; open Steel Helm at the north dead end before the bridge collapses to B2-A. Left stairs lead to Silent Bell; right stairs lead past a north bridge to Phoenix Down and Remedy. Return to the north bridge, walk east into the wall halfway across and turn north into the hidden room (2D: Mythril Gloves; 3D: fixed Adamantite #1!). Follow the outside loop to Namingway and the save point.',
      'Mist Cave lower loop & Tunneler: in 2D, descend to B3 (NE Antidote, S X-Potion, E→N Arctic Wind) and climb back to B2-B (N Cottage & Chainmail room; E save point). In 3D, B2-A leads straight into B2-B (left path holds Cottage, X-Potion, Chainmail, Antidote; right path holds save point). At Lv 25+ Ceodore learns Float to negate Earthquake; open with Spider Silk and spam Cross Slash on Tunneler.',
      'Mist Cave B1 return: after Tunneler, ascend and loop northwest down for Hi-Potion, then back up the high stairs for Bomb Crank. Pick up Mallet by the B2 stairs and head north across the bridge to clear the Tale. Save Clear Data; WiiWare continues into Kain, while PSP and 3D return to Tale selection.',
      'PSP ONLY — Ceodore’s Challenge Dungeon: reload the clear save and enter the side room to the right on Mist Cave B1. Ask Challengingway to enter. B1: cross the bridge, take the upper path for Dry Ether, then climb to the exit. B2: save in the room, take X-Potion beyond it, and enter the gap between the two rocks to the east for Hermes Sandals, Bomb Core and Great Bow. The south branch off that hidden path leads to a trapped Mythril Sword chest; kill the hatched Lamia. Return to the main path and go southwest downstairs.',
      'PSP ONLY — Ceodore’s Challenge Dungeon B3–B4: cross the bridge, descend to the south dead end and enter the wall for Fire Arrows and Vampire Fang. Go back west to the save room and descend. Against Adamantite Golem, put both fighters in the back, use Slow and Protect, then Defend during its close-range three strikes. Use Cross Slash in its recovery window. Open the repeating random prize chest (Adamantite, Mythril gear, Flan Ring, stat boosters and other items); it sends you back to Challengingway.',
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
    title: 'Feymarch, Dwarven Castle, Sylph Cave & Sealed Cave',
    area: 'Feymarch → Passage of the Eidolons → Dwarven Castle → Tomra → Kokkol’s Forge → Sylph Cave → Sealed Cave',
    moonTip:
      'Use Full Moon (+25% Black Magic) when clearing Sealed Cave Trap Doors so Rydia can burst them before 9th Dimension kills.',
    cutoffWarning:
      'Underworld exit is one-way. Loot Sylph Cave and finish Kokkol’s forging before leaving. Remove Calca and Brina’s gear before returning to the Sealed Cave entrance. Do not confuse the petrified Sylph house in this Tale with the Sylph recovery in The Crystals.',
    editionDelta: {
      remake3d:
        'Goblin summon drops cleanly in Sylph Cave B2 (3-Goblin encounter) or Passage of the Eidolons B1 (4-Goblin encounter). No Lustful Lali-Ho exists in Rydia’s Tale.',
      psp2d:
        'Same Underworld lockout for Sylph Cave. Clear Data unlocks Agart Village Challenge Dungeon later.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Collect Kokkol Ore and forge equipment, explore both branches of Sylph Cave, and survive the Sealed Cave before taking the Falcon to Agart.',
    steps: [
      'Feymarch: circle the upper tier clockwise for Potion ×2, Tent and Phoenix Down. One step east of the Phoenix Down chest, go north into the shadows onto a hidden portal. Open the four lower-floor chests for Ice Rod, Dry Ether, 500 gil and Hi-Potion; ride the pad back. Use the normal pad near the Ether chest and step back onto it from below to reach that chest.',
      'Feymarch middle level: save in the house beside the inn. Enter the unsigned library west/downstairs from the shops for Kokkol Ore #1 (3D: library chest; 2D: basement bookcase one step north of the pad facing west). Take the basement pad to the royal chamber and speak to both statues, then return to the upper tier and use the exit pad near the starting point.',
      'Passage of the Eidolons B3 → B1: on B3 go behind the wall east of the arrival pad for Ether; loop south for two Potions and enter the east wall past the second for 500 gil, Phoenix Down and Tent. On B2 save to the right; take the left then north branch for Eye Drops and the southeast branch for Bronze Hourglass before the southwest stairs. B1 holds Ether on the east spur and Decoy in the northeast; check the hidden passage beside the Decoy chest for Feathered Cap. Go northwest to the surface and let Luca rescue Rydia.',
      'Dwarven Castle: see the king, then loot the east tower. 1F: Hi-Potion; 2F: skirt the pots for 600 gil and check the armor for Kokkol Ore; 3F: Iron Shield, Ether, Silver Apple and Phoenix Down. Use the roof to reach the west tower; check the 2F bottom pots for Bomb Crank and circle the 3F false walls for Spider Silk, Soma Drop, Potion and Hermes Sandals.',
      'Dwarven Castle services: check the inn-side pot for 500 gil. In the basement below the armor shop, inspect the infirmary desk for Kokkol Ore and the pots for two Potions and Warrior’s Clothes. Have the dwarf open the base passage; collect Phoenix Down, Tent and Bacchus’s Wine, then inspect the middle armor on the lower level for another Kokkol Ore. The west pot restores HP/MP and the cave exit provides a quick return. Buy Luca Iron equipment and get a Crescent Axe if forging one early.',
      'Board the Falcon to add Calca and Brina. Fight outside the castle’s west cave to learn Lightning Brain Buster (Rydia Black Magic + Luca Attack), Calca and Brina (Jive + Dance), and Go! Calcabrina! (Luca Analyze + Jive + Dance) by searching in 2D or battling with the participants in 3D.',
      'Tomra: get Bacchus’s Wine from the inn firewood and Phoenix Down from the weapon counter’s left pot. From in front of that counter walk east through the secret wall and check the armor for Kokkol Ore. Another ore is in a pot outside the northwest storehouse; go inside, check the southwest pot for Potion and slip below the pot row to the east wall for a third ore. Buy a Dagger for each Dancing Dagger you plan to forge, plus Wizard’s Hat or Silver Armlet if needed.',
      'Kokkol’s Forge (southeast Underworld, east of Tomra): search the fireplace for ore, the pots to its right for Hi-Potion, and the upstairs bookcase for Angel’s Clothes. The first eight ores are one in Feymarch, three at Dwarven Castle, three in Tomra and one here. A Dagger + 3 ore makes a Dancing Dagger; use it from the battle item menu as Rydia or Brina for repeatable non-elemental damage. Crescent Axe + 3 ore makes Battle Axe, then Battle Axe + 4 ore makes Tomahawk. Save 3 ore by using the free Battle Axe from Sealed Cave B2; Sylph Cave and Sealed Cave B3 supply two more ores each.',
      'Sylph Cave north loop: on B1 go east for Spider Silk and Potion, then take the south stairs. From B2 turn east to B3; enter the wall west of the steps for Echo Herbs and Phoenix Down, and continue east from those chests for Clown’s Clothes. Go back to the steps and through the opposite wall to a different B2 landing with Ether and Tent. Drop through the hole for Hi-Potion, Bronze Hourglass and 800 gil, then go north and through the west wall to the cache portal. Open Horned Helmet, Mythril Knife, Ether and Hi-Potion; use the exit pad and re-enter the cave.',
      'Sylph Cave south loop: from the first B2 split, go south back up to B1. From the save room branch, pass through the east wall north of the save point for 500 gil. Take the west spur for Dagger and the nearby stairs down for Phoenix Down. At the next fork go right and up for Hi-Potion and Silver Armlet, return to B2 and take the north path; before descending, walk east through the wall for Kokkol Ore. Follow B3 to the house and check its right pot for more ore. Inside take Mage’s Robe and Healing Rod, then exit through 2F. The Sylphs here are petrified; their summon is recovered in Stop 19.',
      'Sealed Cave B1: speak to the door with Luca, take the right rope for Potion and enter the adjacent door for Echo Herbs and Ether, then cross the west rope. Take Potion and Tent and fight the north Trap Door for Mage’s Clothes; the south passage descends. Doors target someone, cast Ninth Dimension and can summon a replacement at low HP. Use Stop where it lands or burst with Thundara and Luca; in 3D kill at least one outright for Bestiary, then let the first door east of the first save room summon Goblin Captain and the second northern door counting from the right summon Sorceress.',
      'Sealed Cave B2: take the left rope for Gold Needle and the east bridge for Phoenix Down. Along the north wall from east to west: empty room, trapped Battle Axe chest, Bomb Fragment/Zeus’s Wrath/Bomb Crank room, Hi-Potion room, trapped save room, Bronze Hourglass/Potion room. Take the Battle Axe to Kokkol with four ores if you want Tomahawk now. From the last door head south, take Ether through the arch and descend.',
      'Sealed Cave B3–B5: take Cottage and Phoenix Down at the landing and inspect the skeleton in the side room for ore. Outside, take the east spur for Hi-Potion; fight the door within the side room, then follow its hidden passage east, south, then east for Horned Armor. Descend the north-side rope into the pit, go east for Gold Needle and Dry Ether, and check the southeast crate for ore. Take the west stairs to the B4 save room, circle the pit to B5, and take the crystal across the bridge. On leaving the crystal room, Slow Demon Wall and use Bio or -ara spells, Luca’s Big Throw, and Brina’s Dance (Haste if it rolls).',
      'Before entering the Sealed Cave entrance hall on the return, use a save room and unequip Calca and Brina; reaching the entrance without doing so lets the dolls take their gear out of your inventory. Back aboard the Falcon, Rydia can only Defend in the doll fight. Put Luca in back with Tomahawk, Slow or focus one doll down at a time, then proceed to Agart.',
    ],
    pickups: [
      {
        id: 'eid-dragon',
        name: 'Eidolon: Dragon (Story — Recovered in Mist in Stop 19)',
        location: 'Mist Village in Stop 19 after freeing the captured Eidolons',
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
        'Agart Mine’s old B3 is gone. Collect 2 Mythril Springs from the mandatory pair of Quarto Puppets, with no rare-drop grind. Collect the fixed Adamantite before leaving; there is no Challenge Dungeon.',
      psp2d:
        'Requires 1 Mythril Spring (B4 chest/pot) + 1 Mythril Bolt (Quarto Puppet common drop) + 1 Mythril Nut (Quarto Puppet rare drop) in the empty B4 room during Waxing Moon. Post-clear unlocks Agart Village Challenge Dungeon.',
      wiiware2d:
        'Same 3-part Mythril repair (Spring + Bolt + Nut) during Waxing Moon before returning Agartite.',
    },
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Descend Agart Mine, gather the Mythril parts to repair Calca & Brina before the Agartite cutoff, grab the 3D Adamantite & optional Waning Moon Green Tail, and survive the scripted Titan clash.',
    steps: [
      'Agart: check the grass on the west shore of the pond for Potion. Buy status cures and a Rune Armlet for Rydia if needed. Enter the nearby mine. B1: descend the six ledges, opening Hi-Potion, Remedy and Arctic Wind along the stairs.',
      'Agart Mine B2: cross the east bridge to the free HP/MP pot. Take X-Potion in the room south of the pot and Cottage beyond the east stairs, then descend. 2D B3: take the south dead end for Phoenix Down; backtrack and take the northeast branch for Decoy, the curved south path for Plate Armor, and north at the final T for a save room. Take the south side of that T to B4. 3D skips this old B3.',
      'Agart Mine deepest floor (B4 in 2D): at the first fork go east then northeast for Mythril Gloves, or south then east for the Dry Ether pot. Return to the first fork and head north to the wider junction: west for Remedy, northeast for the side room, east to the next split. From that split go southeast to the 2D Mythril Spring pot, then north past the save room: northwest for Circlet, northeast for the Agartite chest and its guardian.',
      '2D repair parts: in the side room northeast of the Remedy junction, use Waxing Moon and farm pairs of Quarto Puppets for BOTH the Mythril Bolt and Mythril Nut, plus the Spring from the southeast pot. Stop or Toad limits their attacks. 3D: grab fixed Adamantite #2 in the B3 rock room before Agartoise, then defeat the mandatory pair of Quarto Puppets on B2 on the walk back to the Falcon for 2 Mythril Springs! For Green Tail, use Waning Moon on the encounter floors (and hit a Mystery Egg in 3D to register the alternate Green Dragon entry).',
      'Agartoise: open with Spider Silk. Luca attacks when the shell is not charged; keep Rydia’s turn ready. When it gathers fire, STOP physical attacks immediately (they trigger Blaze) and cast Blizzara to cancel the charge. A fast Blizzard or Ice item can cancel it even if Blizzard does no damage. Resume normal attacks only after the flames go out.',
      'Warp back through the mine or retrace to the free pot. Check your inventory for the edition’s complete repair set BEFORE boarding the Falcon with Agartite; the scene chooses whether both dolls survive for The Crystals. Against Titan, deal damage in the first exchange and stay alive until Earthquake leaves both party members at 1 HP in the second. Let the rescue play out and save Clear Data.',
      '2D ONLY — Rydia’s Challenge Dungeon entrance and 1F: reload Clear Data and speak to Challengingway in the house behind Agart’s inn. Cross the bridge and fight the middle entrance door. At the next trio take left for Chain Whip and right to the three Wall lanes; the middle chamber’s symbol between candles is a dead-end Demon Wall. Its west side door may open on later runs for the Mythril Helm chest. In the right branch, take only the central Trap Door/Wall pair to reach the save room.',
      '2D ONLY — Rydia’s Challenge Dungeon 2F: at the first wide room take right; left at the next split is Ether, right then straight leads to three chests (three Flamehounds guard Mythril Shield; also X-Potion and Light Curtain). Return to the first wide room and take left → right → middle → straight to the north chamber. Take the west-side south door for Bronze Hourglass, then fight the rightmost Demon Wall to reach the save point.',
      '2D ONLY — Rydia’s Challenge Dungeon 3F: across the first, second and third banks, safe ropes numbered west to east across the whole map are 2/4, 9/12/13 and 17/20/24. From entry take the right bridge then leftmost rope up, or left bridge then middle rope up. The center island holds Spider Silk, Remedy and Cottage. On the top row use the northwest stairs for Mythril Armor (Sleep the Mad Ogres) and middle stairs for Polymorph Rod (Fira on the Skulldiers first); the northeast Demon Wall guards the exit and save.',
      '2D ONLY — Rydia’s Challenge Dungeon 4F: kill exactly two Minion Gobbies, then focus Bio and Luca’s attacks on Bossy Gobby. Leaving one minion alive avoids his sustained Curaga and buffs. Kill the last minion after the boss and open the repeatable prize chest for a chance at Adamantite and other equipment; it returns you to Agart.',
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
      weaknesses: 'Ice cancels the fire charge; physical attacks during the charge trigger a dangerous counter.',
      moonAdvice: 'Full Moon boosts Blizzara. Waxing is for the 2D repair-part farm, not required for the boss.',
      strategy: [
        'Slow it and use Luca’s attacks while it is uncharged. Keep Rydia ready to cast when its fire charge starts.',
        'While the charge lasts, stop Luca’s attacks and use Blizzara, Blizzard or an Ice item to dispel it before resuming. Collect all repair parts before boarding the Falcon.',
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
    title: 'Fabul Castle & Mt. Hobs',
    area: 'Fabul Castle → Mt. Hobs → Impact Crater approach',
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
      'Loot both towers and the throne room in Fabul, train Ursula at Mt. Hobs, and descend the west slope to the Impact Crater approach.',
    steps: [
      'Defeat the three training monks, head toward the throne room and talk to the former king. In the previous hall go around the side and south onto the terrace. West Tower pots hold Hermes Sandals, two Potions and Phoenix Down; East Tower holds Lustful Lali-Ho #2 in the leftmost 1F bed, Bacchus’s Wine in a 2F pot and Hi-Potion on 3F.',
      'Fabul throne room: collect Bomb Fragment to the west and step on the circular floor switch to the east. Inside the passage take Potion, Tent and 500 gil. Use the inn save point and outfit Anderson and Brown with Feathered Caps, Iron Armlets and spare elemental claws, keeping Ice + Lightning pairs for the crater.',
      'Mt. Hobs East Slope and Trail: on the slope take the west Potion, return past the fork for the other Potion, then cross the west bridge to the tunnel. On the trail follow the uphill path, taking the east spur for Tent and the chest by the exit tunnel for Potion.',
      'Mt. Hobs East Vista: cross west and north to the east Tent branch. Take the southwest path for Hi-Potion, then the north bridge. East leads past a save point to Phoenix Down at the bridge end; return and take the west route, then north into the summit tunnel.',
      'Summit: collect Maiden’s Kiss and walk down the steps. Ursula can Kick the three Domovoi; heal her before Mom Bomb. Use attacks until Mom Bomb swells, use Chakra or items to heal, and Defend before the explosion, then clear all three Bombs and three Gray Bombs with Kick or individual hits. Pick up Hi-Potion below the summit steps and take the west tunnel.',
      'West Crossing → West Vista: follow the south spur around and up for Kenpo Gi; put it on Ursula and move her forward when her attacks are strong enough. Return to the main westbound path and take the short West Slope connection to West Vista for Potion, Phoenix Down, Decoy and Hi-Potion. Return to West Slope; Namingway sells supplies on the east spur and Power Armlet is in the west chest. Exit west for the Impact Crater, not Adamant Isle yet.',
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
        location: 'Adamant Isle Forest — after Ursula uses Tenketsu against Adamantoise (Stop 6)',
        category: 'band',
      },
    ],
    inlineEnemies: ['Mom Bomb', 'Goblin'],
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
      weaknesses: 'Use Kick to clear the six smaller bombs after the split.',
      moonAdvice: 'Waning Moon (+25% Attack/Kick) shreds both phases rapidly.',
      strategy: [
        'Focus-fire Mom Bomb with Yang’s Focus + Attack and Ursula’s melee strikes until she swells.',
        'Heal and Defend before her explosion, then clear the Bombs and Gray Bombs with Kick.',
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
    title: 'Impact Crater, Fabul Defense & Adamant Isle Forest',
    area: 'Impact Crater → Mt. Hobs return → Fabul Castle → Adamant Isle Forest',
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
      'Investigate the crater, defend Fabul, then find Palm Oil on Adamant Isle and bring Ursula into The Crystals.',
    steps: [
      'Before entering the crater, give Yang, Ursula and Anderson one Ice Claw and one Lightning Claw each to cover the aquatic enemies; keep Brown in back if short on claws. Upper Wall: take the east orange jump rock down, walk west to Maiden’s Kiss and jump down again; the far east rock changes areas.',
      'Middle Wall: go west down the slope and hop west for Tent. Return and take the southeast rock, then hop east and climb to Headband. Return to the three-rock ledge, jump southwest, and use the next west rock for the save point. Take the east rock instead to advance; the lower east rock pair leads to Metal Knuckle. Walk east past it, take the south slope and jump to the Lower Wall.',
      'Lower Wall: go west for Antarctic Wind and hop down. Loop around to jump up from the west to Silver Armlet; hop back down, loop south then east for Faerie Claws, then take the south rock and head all the way west to the Floor.',
      'Crater Floor: hop west to examine the grave. Collect the fixed Adamantite in 3D. Optional: under New Moon, fight Red Dragon here for the Red Tail (come back stronger rather than risking a wipe). Jump across the water south of the grave, go north for Hi-Potion and take the next rock outside. Retrace Mt. Hobs; the summit scene directs you to Fabul.',
      'Fabul Defense: enter the throne room. The Captain and two Baron Marines appear twice with other waves between them. In 3D kill the Captain FIRST for Bestiary #38; do not wipe the Marines with Kick first. Ursula fights [[SPOILER:Kain?|Dark Kain]] alone until Yang joins; use Chakra and heal through the duel. After the scene, board the ship at the dock and defeat the Sahagins and Splashers en route to Adamant Isle.',
      'Adamant Isle Forest: save in the ship cabin and buy stronger gear from the crew. Ursula’s first section: take the northeast fork for Cottage and Phoenix Down, then south to the next fork (southeast save, north exit). Yang’s first section: heal with the pot; east for Hi-Potion, west for Silver Breastplate, north to advance. Ursula’s second section: enter the northwest dead-end wall for Remedy. From the X-shaped fork take northeast through the east wall for Hermes Sandals; then take southeast, west for Hi-Potion, southeast to exit. Yang’s second section: northwest spur for Green Beret and east of the southern exit for Bomb Crank.',
      'Adamant Isle Forest maze: take the first east exit and check south and east of the save-point junction for Cottage. Leave east; take the north path for Phoenix Down, then the south path out and go east for Hell Claws. Loop back through the upper west exit, then go west twice into the next clearing for Rune Armlet. Use a southeast path to the next screen and immediately go south for Bronze Hourglass. Leave west twice, use the save point north of the next exit, then follow the last path north to the palms.',
      'Adamantoise: normal hits barely scratch it until the scene leaves Ursula standing. Use her new Tenketsu to expose its weak spot. When Yang arrives, use Five Star Crimson Palm (Yang Attack + Ursula Tenketsu in 2D) to damage and Slow it, then finish the fight. Twin Wing Frenzy unlocks afterward. Retrace the forest to the ship and save Clear Data.',
      '2D ONLY — Yang’s Challenge Dungeon: reload the clear save and speak to Challengingway in Fabul’s inn. You enter with Yang and Ursula. Each chamber starts with a guarded chest; choose the left exit door to leave or the right door to advance after the forced hallways. Chamber 1 has one forced hallway and Chamber 2 has two; both mostly give consumables. Chamber 3 has four and Chamber 4 six. Keep Ice Claws for Flamehounds, and level in 2 or 3 if the later rooms are too hard.',
      '2D ONLY — Yang’s Challenge Dungeon rewards: check Chamber 3’s occasional rare and Chamber 4’s final chest. Rare items do not repeat: Adamantite, Black Belt Gi, Black Cowl, Cat Claws, Chakra Headband, Hell Claws, Hyper Wrist, Rose Twine Dress, Elixir, Silver Apple and Soma Drop. X-Potions may repeat. Mad Ogres can drop Giant’s Gloves and Coeurls can drop Cat Claws outside the prize pool.',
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
        'Ursula can heal with Chakra in the closing duel. Twin Wing Frenzy unlocks later, after Adamantoise on Adamant Isle.',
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
      'Troia Town: enter the east pond and swim north, then cross the trees west into the hidden grass for Dry Ether, 1,000 gil, Ether and Decoy. In the northeast house go downstairs and slip into the southeast wall of the pen; speak to the chocobos and the keeper for an Ether. Troia Castle: take the right wing and middle stairs and step on the floor switch to open the eight-chest vault (Potion ×2, Antidote, Echo Herbs, Gold Needle, Maiden’s Kiss, 300 gil and Phoenix Down).',
      'After meeting Leonora, take a yellow chocobo south through the shallows to the southern path and cross to the Tower of Trials. If Leonora dies while learning spells, revive her before ending a lesson. Use the trial spells even when the first cast fails.',
      'Tower 1F–2F: use Fire? on Fire Doll and Mini Red to learn Fire. On 1F pick up Ether by the opening path, use the recovery pot, then take the side room’s Gold Needle and Echo Herbs. On 2F take Phoenix Down and Echo Herbs at the fork, then clear the group of Mini Reds at the stairs.',
      'Tower 3F–4F: use Blizzard? on Blizzard Doll, then Mini Blues on 4F. On 3F take the south spur for Phoenix Down, then turn east and take the south room for Holy Arrows and Tent. Use the pot west of the down stairs. On 4F follow the main path past the Ether and defeat the Mini Blues to keep Blizzard.',
      'Tower 5F–6F: cast Thunder? on Thunder Doll. Take the south Healing Staff on 5F, use the recovery pot upstairs and take the side path for Tent and Echo Herbs. On 6F give the nearby Sage’s Miter to Leonora and multicast Thunder? on the three Mini Yellows to complete the lesson.',
      'Tower 7F: enter the west switch room and step on southwest, southeast and northeast floor switches (northwest resets them). Open Remedy in southwest and Hermes Sandals and Cottage in southeast. Enter the northeast room and follow the secret corridor at its floor crack through to the northwest room for Dry Ether, Decoy and Sage’s Surplice. Retrace the tower to Troia. The pub detour below is optional but contains items unavailable later.',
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
      hpNote: 'Third solo lesson guardian, after Fire Doll and Blizzard Doll',
      weaknesses: 'Use Leonora’s Thunder? for the lesson rather than rushing it with Palom.',
      moonAdvice: 'Full Moon (+25% Black Magic) lets Palom wipe the Dolls quickly after Bluff.',
      strategy: [
        'Keep Palom on healing or Defend while Leonora retries the prompted lesson spell until it works.',
        'Use the same elemental lesson on the matching Minis when they guard a later staircase.',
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
      'Troia Castle escape: rest in the infirmary, go to the Epopts’ room and approach the Crystal. In the escape tunnel turn south; between the two stairs enter the west wall for Ice Arrows and Cottage. Save, stock items with the merchant and take the Waterway stairs.',
      'Waterway B1: go into the water, north under the bridge and up to the west fork. Take the south route for Hi-Potion on the high platform and wade south then east to Lightning Arrows and Great Bow. Return to the fork and cross west for Heavenly Wrath; the south exit is beside a free HP/MP pot.',
      'Waterway B2: hug the east wall from the first bridge for Hi-Potion and Arctic Wind. Return and cross south twice; take Ether on the east island and follow the south loop for Remedy, Bacchus’s Wine and Phoenix Down. Cross north then west, drop into the water and pass north under the bridge, then go east across the island to the save point and stairs.',
      'Waterway B3–B4: take Tent on the northeast ledge and Rune Armlet over the north bridge. Enter the water and walk between two rocks in the east wall for Echo Herbs, Lilith’s Kiss and Cottage; follow the water northwest and then east to the Spider Silk at its end. On B4 take the east Phoenix Down and west Ruby Ring; wade east then north to the exit. Use tier-two magic on the Ricardo Mages and Lamages.',
      'Resupply in Troia: two extra merchants appear after the escape. Psycho Spiral, Sage’s Miter/Surplice and Rune Armlet are useful upgrades. Take a black chocobo from the northern forest and land by Lodestone Cavern. Use robes and nonmetallic weapons rather than equipment that locks your turns in the magnetic field.',
      'Lodestone B1–B2: B1 has Hi-Potion and a free HP/MP pot across the east bridge. On B2 collect the two Ethers and check the northeast side room for Circlet and the only farmable Mindflayer summon drop. Use Fira or Bio (Palom learns Bio at Lv 30 in 2D), recover at the pot, and keep a pre-clear save until you have the item.',
      'Lodestone B3–B5: visit the B3 recovery/shop room for Polymorph Rod. At B4 let Leonora guide you through the fog to the lower stairs. On B5 the west bridge leads to Mage’s Robe. From the east platform walk due north over an invisible bridge to Hermes Sandals. Return west to the far ledge for Hi-Potion; step north off its northeast spur over another invisible bridge and turn east for Soma Drop. Collect 3D Adamantite on B5 before returning upstairs.',
      'Lodestone crystal approach: cross east to the save room and check around the outside wall for Dry Ether. Slow Dark Elf and use Fira or Bio; Dark Dragon is a survival phase, so heal, use Shell and hold out for Shiva instead of emptying your MP. Use the story Band Particle Bomb when available. Survive the scripted [[SPOILER:Mysterious Girl|Maenad]] sequence, then save Clear Data.',
      '2D ONLY — Palom’s Challenge Dungeon: reload Clear Data and speak to Challengingway in northern Troia. The entrance leads to three different random floors from the following eleven, then the last floor. Each room type has its own layout; use the matching instructions, not the order listed here.',
      '2D ONLY — Bridge: take the east bridge for Decoy, southern branch for Bestiary, and east ledge among the crates for Dry Ether. From that ledge’s junction go south, west, south and east across the bottom bridges; White Fang is north of the stairs. Convoy: first ship west → east for Gaia Drum; southeast route gives Cross and Gold Needle. Northeast route reaches Ether on the large ship. The lower east bridge leads to Bronze Hourglass; the upper east bridge via the north ship reaches the exit stairs.',
      '2D ONLY — Flan: use Fire on the puddings. Check the pot in the furnished room for Ether and the south wall by the corridor crack for Bomb Crank. At the north dead end enter the west wall at the crack and then the upper east wall to the clock (Elixir). Use the hidden wall immediately south of that passage to get back west; exit south, then west to the pillar hall. Take its northwest wall passage for 5,000 gil and weave southeast to the stairs. Flashback/Restorative: blue tile heals, white pad offers to leave the dungeon, north door advances.',
      '2D ONLY — Magic: circle to the north hall; the east spur is Mythril Staff and the long west loop ends with Soma Drop and the stairs. Maze: reach the northwest healing pot, follow the top path all the way east and at the next junction go south then east, then north and east to the stairs. Mountain: pass under the bridge for the stairs up to 3,000 gil, return below and loop round the stair ledges to the large bridge. Cross west then go south, up the stairs and over the long bridge to Mystic Veil; retrace across both bridges and go east to the exit. Full Moon can produce the 9,999-gil Gil Bird; Slow and attack immediately.',
      '2D ONLY — Perplexion: left and down from entry for Tent; farther west and south for Coeurl Whisker. Go north from its chest for Unicorn Horn and south from the three adjacent rocks for Potion. For exit, start at entry, follow the right wall down, turn left at the gap and continue south. Follow the bottom bend west to the southwest stairs. Strength: Killer Bow is straight north; weave behind the pillars for Hi-Potion and use the east wall crack for Silver Hourglass. The first north passage west of Killer Bow reaches the exit.',
      '2D ONLY — Strongarm: east from entry for Phoenix Down; take the north fork west for Lilith’s Kiss. Loop east and south; the east spur branches to Cottage and Silver Apple. Return and take the southern path, then its easternmost north branch to exit. Town: check dead-end grass for X-Potion, use the northwest building’s west-to-north hidden passage, then follow the street southeast to the healing well. Check northeast grass for Blue Fang, inside the building to the east for Silent Bell and north pots for Spider Silk and Ruby Ring. Through the wall west of the pots, follow the street north to Hermes Sandals and 6,800 gil; take its eastern side road and the hidden south tunnel near the second well to exit.',
      '2D ONLY — Last floor: save, go around either side and ask the hooded figure to fight Blade Dragon. It changes elemental weakness after being hit; its two current -ara spells tell you which third element to use. Neutral damage can trigger Venom Breath plus a self-heal, so avoid blind physical or Bio spam. Slow, Shell and keep Leonora healing. Opening the prize chest returns you to Troia; the rotating pool includes Adamantite, Single Star, Wizard’s Rod and other caster gear.',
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
        'When Dark Dragon appears, keep HP topped up against Dark Breath and survive until Shiva intervenes.',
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
      'Eblan Castle looting: in the West Tower, step back into the doorway and walk east through the wall for Ether. On 2F enter the west wall niche for hidden stairs down to Phoenix Down; climb to 3F and inspect under Edge’s bed for Lustful Lali-Ho #4. In the East Tower, enter the left wall on 1F for Eye Drops. On 2F flip the switch by the stairs, pass south around the stairs and loot Ether, Potion and Antidote; take the downstairs chest (Maiden’s Kiss) and upper chest (Phoenix Down).',
      'Recommended solo infiltration order: Izayoi → Tsukinowa → Zangetsu → Gekkou. Save Gekkou for last because his mission has no town shop; stock 30–40 Potions/Hi-Potions and pass shared armor (Green Beret, Shinobi Gear, Silver Armlet) between ninjas via your shared inventory before ending each mission. Save before every solo mission in 2D.',
      'Izayoi (Troia & Tower of Trials — Waxing Moon): in Troia check the top pot in the Pub for Ether, swim east→north to the hidden northwest grass (Potion, Ether, 300 gil, Hi-Potion), and use the northeast house basement southeast secret wall to speak with the chocobos and keeper for Ether. Ride a chocobo south to Tower of Trials. Section 1: jump up the wall; inside grab Ether, Crossbow and Bronze Hourglass (healing pot here!), then climb to the 6-chest room (Potion ×2, Ice Arrows, Tent, Eye Drops, Bronze Breastplate) and upstairs Ether.',
      'Izayoi Section 2 & Zu: climb to the save room for Thorn Whip (stick to Kodachi or Bow+Arrows if accuracy is low) and level to ~Lv 15 for Heal Salve. Farm 3-Cockatrice groups here for the hidden Cockatrice summon drop. Against Zu: cast Illusions on turn 1 (Entice can also confuse Zu) and heal with Heal Pill/Salve. Before leaving the roof, walk behind the top of the tower for hidden Hi-Potion (south) and White Fang (north), then board the ship.',
      'Tsukinowa (Mysidia & Mt. Ordeals — Full Moon): equip a Boomerang in the back row (ignores row). Mt. Ordeals chests are all Monster-in-a-Box fights (clear every one for 3D Bestiary!): Entrance — 2 Navy Moths (Hi-Potion; Gale one-shots) and Swordrat + 2 Spirits (Tent); Trail — 2 Navy Moths + 2 Larva (Hi-Potion) and Gargoyle + 2 Cliff Eagles (Green Beret); Crossing — west stairs 2 Zombies + Ghoul (Metal Boomerang — equip immediately!) and ramp down past the tunnel 2 Spirits + 2 Sky Pupils (Ether); Summit — east chest (Hi-Potion) and monument chest 2 Wild Bats + 2 Gargoyles (Shinobi Gear). Inspect the monument and ride a chocobo back to Mysidia.',
      'Zangetsu (Dwarven Castle & Mine Path — Waning Moon): loot West Tower (Shuriken), East Tower (Potion) and Basement T-pots east pot (Emergency Exit). Buy a Javelin if desired and 4 Headbands for Edge’s later 2D Challenge Dungeon. Dwarven Mine Path: descend from start for a save point; west bridge holds Potion and Zeus’s Wrath; south branch holds Maiden’s Kiss, Remedy, Cottage and Javelin; lower loop holds Shinobi Gear and Heavenly Wrath; upper east branch holds Potion, Hi-Potion, Ether (short/long stairs), another Ether, north spur Trident (Lightning spear — equip!), south bridge Headband, and a NW recovery pot before the east exit bridge. Defeat Belphegor with 2–3 Human Kites (or regular strikes) to finish.',
      'Gekkou (Impact Crater — New Moon): Floor holds Potion and Crescent Axe (equip!) across the water jump rock. Lower Wall: jump up twice east for Maiden’s Kiss; west→north holds Kenpo Gi (keep Shinobi Gear for speed), Steel Headplate and Shuriken. Middle Wall: north ledge holds Power Armlet (equip), lower west rock holds Hi-Potion, east rock leads to a save point; higher ramps hold Tent and Ether. Upper Wall: take Shuriken and Hi-Potion; unequip Green Beret and Power Armlet before the final jump rock. CRITICAL 2D PERMADEATH TRAP: when [[SPOILER:Mysterious Girl|Maenad]] attacks Fabul’s monks, choose to HANG BACK — intervening triggers an instant-kill Meteor!',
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
      'Cave of Eblan B1–B2: on B1 go east through the wall for Hi-Potion, continue east through the next wall and south for Cottage, cross west up the stairs for Mythril Gloves, then cross south and loop west→north for Silver Breastplate before taking the southwest stairs. On B2 grab Rune Armlet to the west and 500 gil southwest, then descend to the Path to the Tower of Babil.',
      'Path to Tower of Babil (South & North): South holds Hi-Potion, Cross Shuriken and a south secret wall Hi-Potion. North holds Emergency Exit, Echo Herbs and a southeast east-wall secret passage Dry Ether. Shift to New Moon here (3rd area, Lv 30+) if farming Behemoth for a Purple Tail (Treasure Hunter V2). Second South section: grab Ether, Hi-Potion, Phoenix Down, east secret wall (above first rock) Hi-Potion and Silver Apple, west Cottage and east Potion/Remedy/Hi-Potion. Final North section: enter the save room and go east above the rocks for Soma Drop; outside go west up the stairs for Kogarasu (equip on Edge), then check the west wall south of the exit for Cottage.',
      'Tower of Babil B1–B2: examine the west wall at the top of the entry stairs to leap through. B1 holds Hi-Potion, Great Bow, Battle Axe and east Ether; forced fights reunite surviving Tsukinowa (2 Belphegors — equip Mythril Gloves) and Izayoi (2 Flamehounds — equip Rune Armlet). B2 holds Cross Shuriken, south-bridge Potion and exit Hi-Potion; forced fights reunite surviving Zangetsu (3 Proto Clockworks) and Gekkou (2 Frostbeasts — equip Battle Axe). Practice pair Bands plus Wheel of Elements and Ultimate Art: Advent of Phoenix with all five ninjas alive.',
      'Tower of Babil B3–B5: B3 holds Ether past the elevator (and in 3D, collect fixed Adamantite #5 in the upper section!). On B4 go west→north for a second Kogarasu (pair Kogarasu + Metal Boomerang on Edge and Tsukinowa so they deal full damage from the back row) and Tent to the northwest; ride the elevator back to B3’s save/exit room, then take the adjacent elevator through B4 down to B5. On B5 head east and down the long stairs for Chain Whip (Izayoi) and grab middle-bridge Hi-Potion before approaching [[SPOILER:Mysterious Girl|Maenad]].',
      'Mysterious Girl & Ifrit + B8→B7→B6 Escape: attack [[SPOILER:Mysterious Girl|Maenad]] (Ifrit cannot be defeated here) until Hellfire triggers the escape fall. On B8, B7 and B6, EVERY random encounter is unbeatable Ifrit — FLEE IMMEDIATELY (use Smoke if needed)! Grab B8 north Ether, B7 Phoenix Down on the north path, and B6 east-bridge Elixir before taking the west door to the Airship Dock. Save Clear Data.',
      '2D ONLY — Edge’s Challenge Dungeon (Eblan Inn): talk to Challengingway; a visible timer starts at the 1F door. Reaching the final chest in under 5 minutes maximizes rare-pool odds (non-repeating: Adamantite, Blitz Whip, Flame Lance, Gaia Hammer, Goblin Mask, Kotetsu, Mist Wrap, Treasure Hunter, Wing Edge, Elixir, Silver Apple, Soma Drop). Use an Emergency Exit after winning Monster-in-a-Box gear (Ashura, Killer Bow, Black Belt Gi, Mythril Hammer, Black Cowl, Crimson Cherry, Chakram, Wind Spear) to bank it safely before doing speedruns.',
      '2D ONLY — Edge’s Challenge Dungeon speedrun route: 1F — cross south bridge, take east→south bridge, loop west→north→east to exit. 2F (AVOIDS ALL 3 FORCED FIGHTS!) — take the SOUTH secret passage (never east!), zigzag through the SE secret wall → east ledge secret passage → east-to-north secret corridor, and take the mid-corridor EAST branch all the way north to the exit (skipping the NE rock forced fight). Flee Blood Eyes with Smoke. 3F — equip Headbands on everyone (2D status-immunity bug blocks Malboro’s Bad Breath completely!); climb the Mist Cave layout east→north→southeast to exit. 4F — east tile heals HP/MP, west exits; clear the forced throne fight and final-floor forced fight to open the timed chest.',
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
      hpNote: 'Tower of Babil B5 Scripted Encounter (with Mysterious Girl)',
      weaknesses: 'Focus [[SPOILER:Mysterious Girl|Maenad]] — Ifrit cannot be defeated here; FLEE all B8–B6 Ifrit ambushes!',
      moonAdvice: 'New Moon (+25% Skill/Ninjutsu) boosts Ice Ninjutsu and Frozen Moon Dance.',
      strategy: [
        'Focus attacks and Frozen Moon Dance on [[SPOILER:Mysterious Girl|Maenad]] until Ifrit uses Hellfire to end the fight.',
        'During the B8→B7→B6 escape afterward, Flee/Smoke immediately from every random Ifrit encounter while grabbing Ether, Phoenix Down, and Elixir.',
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
      'Flashback — Kaipo & Underground Waterway: grab Potion in the top pot above Kaipo’s weapon shop and view Anna’s/Tellah’s graves. Waterway Entrance South B1: grab Lightning Arrows and Crossbow north (equip on Porom!), Tent southwest, Wizard’s Hat in the north under-bridge water (equip on Palom), and Dry Ether, Hi-Potion and Phoenix Down inside the waterfall grotto. B2 South: take Maiden’s Kiss off the west water steps, Ether west of the south stairs, save in the room, then take Gaia Gear east. B3: Tent and Thunder Rod. B2 North: Phoenix Down plus west secret wall loop for Hermes Sandals. Entrance North B1: Ether, Maiden’s Kiss ×2 and Cottage (aim for ~Lv 15).',
      'Flashback — Underground Lake & Cooler Mammoth: B2 holds Hi-Potion and Ether; B1 holds Hermes Sandals and Silver Armlet (equip on Porom). Approach the waterfall tentacles for Cooler Mammoth + 4 Cooler Leeches: Slow the group, burn Cooler Mammoth with ~6 Firas (or maxed Twincast), and clear all 4 Cooler Leeches for 3D Bestiary.',
      'Flashback — Mist, Dwarven Castle & Passage of the Eidolons: in Mist check the SE tree passage (2 Bomb Cranks), recruit Rydia, and walk through her fireplace for Silver Hourglass, Dry Ether, Cottage and south secret wall Soma Drop (give to Porom — never to temporary allies!). At Dwarven Castle loot inn pot (1,000 gil), West Tower (2F Hi-Potion; 3F secret walls Spider Silk, Dry Ether, Cottage, Hermes Sandals), East Tower (1F Hi-Potion, 2F Antidote, 3F Ether, Unicorn Horn, Bronze Hourglass, Tent) and basement pots. Passage of the Eidolons: learn Thunderstorm (Rydia + Palom); B1 holds Fire Arrows, west secret wall Ether and south Hi-Potion; B2 holds Hi-Potion, Cottage and save point; B3 secret walls hold Hermes Sandals, Sage’s Surplice (equip on Porom), Decoy, Echo Herbs, Hi-Potion and Dry Ether. Unequip Rydia and Palom before boarding the airship!',
      'Present Day — Mysidia & Mt. Ordeals: equip Porom and the White/Black Mages with Sage’s Miter, Sage’s Surplice and Rune Armlet (Wizard’s Hat on Black Mage). Climb Mt. Ordeals: Entrance holds Ether and Psycho Spiral; Crossing holds west Sage’s Miter and past-bridge Blinding Arrows; Summit holds a save point and in 3D fixed Adamantite #6! Inspect the monument, walk back east across the bridge for the undead ambush (including Skeleripper), and let Kain rescue and join your party.',
      'Descend Mt. Ordeals (Kain’s Jump clears Skelerippers cleanly) and ride a chocobo back to Mysidia. Optional: before entering the Mysidia siege, wander the overworld northeast of Mt. Ordeals under Waxing Moon to register and farm White Dragon for a White Tail (Rapid Ring V2).',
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
      'Return to Mysidia when the siege begins and heal at the Inn before sweeping every street corner.',
      'For 100% Bestiary (3D), defeat every street invader BEFORE walking up to the Hall of Prayer: near the Armorer (Cave Naga/Naga), near the White Mage north of the Armorer (3 Ogres), near the Inn (Goblin Captain), and near Devil’s Road (Chimera).',
      'Defeat Steel Golem guarding the Hall of Prayer with Protect + Slow + Black Magic, then step outside to save if desired. Enter the Hall, climb through the Crystal Room into the tower, and fight Blood Eye: cast Slow immediately, stack Protect up to 4×, and have Kain Jump.',
      'Mysterious Girl & Ramuh (Porom + Elder): the Elder knows every White spell except Holy. Shortcut: cast Haste + Berserk on both Porom and the Elder so they auto-trigger the damage-gated script rapidly until Ramuh casts Judgment Bolt and the Elder teleports Porom to safety. Save Clear Data.',
      '2D ONLY — Porom’s Challenge Dungeon (Mysidia Inn 1F): a 15-minute timer starts upon leaving the entry room in a fixed maze with randomized spawn/NPC spots. PREP BEFORE ENTERING: stock 10+ of every Mysidia consumable (Hi-Potion, Phoenix Down, Gold Needle, Tent, Echo Herbs) plus extra Healing Staves and Sage’s Surplices for Youth requests!',
      '2D ONLY — Porom’s Challenge Dungeon rescue loop: flee random fights (keep Porom’s MP for Old Men who ask for multiple Cura/Esuna casts; heal via the White Mage). Talk to the White Mage FIRST so her 3 roaming spirits spawn across the map, help the 3 Black Mages by using Stop on Evil Dreamer (2,800 HP) and Steel Golem (1,950 HP), open rare one-time chests (Power Staff, Killer Bow, Ice Arrows), and reach the NW warp panel. In the Last Room, use Stop on Mythril Golem / Flamehound (or Slow + Sleep rear Mad Ogre) and claim the final chest (Adamantite, Aura Staff, Luminous Robe, Mystic Veil, Rapid Ring, Elixir, Silver Apple, Soma Drop).',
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
      'Damcyan Castle opening: optionally visit Harley’s west room to read her diary, then rest in Edward’s east bedroom. Go downstairs to the storeroom (Spider Silk), descend to the shop floor and climb back up; from the storeroom stairs walk south into the wall → east → north for Bronze Tail #2. Grab Potion in the shop pot, head outside, inspect the LEFT entrance flower bed for Lustful Lali-Ho #5, and inspect the southern flower behind the east tower for Bronze Tail #1.',
      'Speak to the front gate guard to add Guards Ashley, Bruce and Campbell. Keep Edward in the BACK ROW with Gil Band equipped throughout the entire Tale (Harps ignore row!). Skirt the outside east wall of the castle to the Jail, flip the wall switch and loot 3 cells via secret passages (Hi-Potion, Phoenix Down, Longsword for Bruce) plus basement stairs (6 chests & 3 pots including Silver Armlet). Buy 2 Longswords and Iron Armor for the guards.',
      'EARLY DETOUR — Antlion’s Den (before Impact Crater!): B1 south loop holds Antarctic Wind & Spider Silk; east path under the bridge hides an east secret wall into the "O" rock holding Bronze Tail #4, plus north Tent and upper Gold Needle. B2: take Hi-Potion and enter the west treasure room for Lamia Harp (equip on Edward — Confuse turns Impact Crater Gargoyles and Cockatrices against their own allies!), plus Antarctic Wind and Hi-Potion. Visit the B1 save room (Bomb Fragment, Zeus’s Wrath, Decoy) and Tent to NEW MOON, then descend to B3 and inspect the southern boulder amidst the peaceful Antlions for Silver Tail #1! (In 3D, also collect fixed Adamantite #7 on the left outer ring of the innermost room.)',
      'Impact Crater: Upper Wall holds a free recovery pot, Potion, Hi-Potion and Iron Armor. Middle Wall holds Potion and north double-ramp Beret (equip on Edward). Lower Wall holds south Ether, save point, Tent and Stardust. Talk to Harley to recruit her (keep Harley in the BACK ROW — Whips ignore row! Equip Silver Armlet), search the SW steam vent right beside her for Bronze Tail #3, and learn Feast of the Land (Bardsong + Gil Toss — heals based on gil held, spends 0 gil!).',
      'Return to Damcyan Throne Room for the Baron emissary cutscene, buy Bronze Breastplates and Thorn Whip for Harley, and depart southeast toward the Underground Waterway (you will return to Antlion’s Den under FULL MOON later in this Tale to collect the Sand Pearl from the Antlions’ legs).',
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
      hpNote: 'Peaceful in Edward’s Tale (no boss fight here; hostile 5,000 HP version appears in The Crystals)',
      weaknesses: 'New Moon = Silver Tail #1 (south boulder); Full Moon = Sand Pearl (inspect Antlion legs)',
      moonAdvice: 'Set New Moon on your first visit for Silver Tail #1, then return under Full Moon after Harley collapses in Kaipo for the Sand Pearl!',
      strategy: [
        'Do not waste Tents prepping for a boss inside Edward’s Antlion’s Den — the Antlions do not attack you.',
        'Use Lamia Harp’s Confuse and Edward’s Salve/Feast of the Land to cruise through Impact Crater and the Waterway instead.',
      ],
      rewards: 'Silver Tail #1 (New Moon), Sand Pearl (Full Moon), and Adamantite #7 (3D)',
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
      'Underground Lake & Waterway (Damcyan → Kaipo): Lake B1 holds Antarctic Wind & Arctic Wind; B2 holds Hi-Potion & Cottage. Behind the Falls 1F SW wall secret passage holds Bronze Tail #5; Underground Falls rock left of exit holds Bronze Tail #6. Entrance North B1 holds Hi-Potion, Iron Sword (equip on Guard Bruce!), Bomb Crank and Hi-Potion. B2 North: take the west wall secret passage near the entrance (N→E→S→E→S) for 1,000 gil, plus Phoenix Down. B3 holds Heavenly Wrath and Zeus’s Wrath; B2 South holds Hi-Potion ×2, Zeus’s Wrath and a free story rest.',
      'Waterway Entrance South B1: wade east→north under the bridge for Ether; follow water SW to search under the bridge south of the waterfall for Bronze Tail #7 and the rock left of the west bridge for Bronze Tail #8; enter the waterfall grotto for Coeurl Whisker, Remedy and Chain Whip (equip on Harley!). Grab Bestiary, Silver Breastplate (Edward) and Hi-Potion near the exit, and note the Tail Collector’s apprentice here (5 Bronze → 1 Silver, 5 Silver → 1 Gold).',
      'Kaipo & Full Moon Sand Pearl trip: Harley collapses at the Inn. Buy Dark Harp for Edward, grab Potion above the Weapon Shop, and search behind the pub bar (right shelves, left side) for Bronze Tail #9. Trek solo back through the Waterway to Antlion’s Den, ensure FULL MOON, and inspect the Antlions’ legs on B3 for the Sand Pearl. On the return bridge in Underground Lake, bandits knock Edward straight back to Entrance South B1 — use the Sand Pearl on Harley’s bed in Kaipo’s NE house, buy 2 Iron Swords for Ashley & Campbell, and sail from Kaipo Docks to Baron.',
      'Baron Town & Gold Tail Exchange: grab Bronze Tail #10 by dropping into the north waterway from the sunbather and turning left below the waterfall. Inside Baron’s Weapon/Armor Shop, enter the SE secret passage in front of the right vendor and loop behind the LEFT vendor (avoid the right vendor) for Silver Tail #2! With 10 fixed Bronze + 2 fixed Silver Tails, farm 5 extra Bronze Tails (or 1 Silver) from Alligators/Gigas Gators/Hydras/Sand Worms and trade 5:1 at the Kaipo Waterway apprentice for a guaranteed Gold Tail (Gil Band V2) before finishing the Baron Castle climax. Save Clear Data.',
      '2D ONLY — Edward’s Challenge Dungeon (Kaipo NW — 50k Gil Route): keep Gil Band on Edward and enter at NEW MOON with ~5,000 gil (you cannot keep profit above your entry gil!). Route: (1) Loan the Girl 5,000 gil on Lobby 2F; (2) Go up to Tower 3F → Boss Room 3F and pay ONE toll while nearly broke; (3) Enter Chocobo Chamber 3F and stop talking to birds once you hit +8k or +10k (avoid losing 10k!); (4) Kill Flamehound in Boss Room 3F (4,500g + Bard’s Lyre) and sell Bard’s Lyre at Merchant Square 2F (5–6k); (5) Kill the New Moon Gil Bird in West Passage 2F (~1.5k + Gil Bird Egg) and sell the Egg at central Merchant Square 1F (10–15k).',
      '2D ONLY — Edward’s Challenge Dungeon finish: kill the Great Chamber bandit (3,000g), Boss Room B1 Steel Golem (9,000g, weak Ice — check west secret wall!), and Alcove 2F bandit (4,500g); sell Poet’s Notebook (west Merchant 1F) and Whisperweed Seed (east Merchant 1F); collect repayment from the Girl; ride the east elevator to Tower 4F → kill Belphegor in Boss Room 4F (7,500g, weak Holy) → open the 50,000 gil chest on the Last Floor (Adamantite, Level Band, Muse Harp, Ice Whip, Circular Hat, Exorcist Gown, Professor’s Robe). *(Gil Bird Moon Spawns: New = West Passage 2F; Waxing = Tower 2F East; Full = Boss Room 4F; Waning = Tower 4F.)*',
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
    title: "Mt. Ordeals, Devil's Road, Baron, Mist Cliff, Kaipo & Waterway (Lali-Ho #6 Cutoff!)",
    area: "Mt. Ordeals → Mysidia → Devil's Road → Baron Castle → Mist → Mist Cliff → Kaipo → Underground Waterway",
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
      'Follow the true chronological Tale flow: Mt. Ordeals → Devil’s Road (3D Adamantite #9) → Baron Castle (unequip trick!) → Mist (Blood Sword) → Mist Cliff (Sleep Blade!) → Kaipo (MISSABLE Lali-Ho #6) → Underground Waterway (3D Adamantite #8) & Octokraken.',
    steps: [
      'Mt. Ordeals & Mysidia (Kain solo): descend Crossing (Mythril Armor, Antarctic Wind) → Trail → Entrance (Cottage) → Summit cutscene, then enter Mysidia and step into Devil’s Road.',
      'Devil’s Road 1F & 2F: portals on 1F are now linear (A→K) and Kain takes ZERO lava damage! Follow [[SPOILER:Mysterious Girl|Maenad]], looting hidden walls for Decoy, Hi-Potion, Mythril Shield, Bronze Hourglass, Mythril Helm and Zeus’s Wrath (leave Waning Moon Gray Coeurl for after the climax!). On 2F (Baron side), use the same directional pad path (L→H→C→B→F→J→M→I→North); in 3D, sweep the Baron-side NE corner for Extra Adamantite #9!',
      'Baron Town & Castle (15 chests — UNEQUIP KAIN!): re-loot Baron Town pots, Inn switch room, waterfall pond and NE tree secret passage. Inside Baron Castle loot the 1F treasure room (X-Potion, Red Fang, Remedy), East Tower basement pot (Remedy), 1F (Hermes Sandals, Bronze Hourglass, Phoenix Down, Hi-Potion), 2F (Echo Herbs, Bacchus’s Wine, Hi-Potion, Heavenly Wrath), and 3F (White Fang, X-Potion, Cottage). CRITICAL: UNEQUIP KAIN completely (especially his Wind Spear!) before boarding the airship so Ceodore and the [[SPOILER:Hooded Man|Kain Highwind]] inherit his gear!',
      'Mist Village (Blood Sword): equip Ceodore with Kain’s stolen Wind Spear and Mythril gear. Check SE bushes (Heavenly Wrath, Arctic Wind) and pond bushes (Bomb Crank). Enter the NW house and walk straight through the FIREPLACE to 3 chests (Potion, Hi-Potion, Phoenix Down), then walk through the EAST WALL south to a hidden room holding Blood Sword!',
      'Mist Cliff (SLEEP BLADE!): West Bottom holds Hi-Potion and Bone Wrist; West Middle holds Cottage (left cliff) and Gaia Drum (right cliff); West Top — climb DOWN the EAST side for SLEEP BLADE (use as a battle item to multi-cast Sleep — enemies do NOT wake when physically struck; never sell it!). After Ceodore falls, cross East Top → East Middle for Ether, Hermes Sandals (west climb-down) and Flame Shield (east cliff; check East Section for Mystery Egg & Medusa in 3D Bestiary) before reuniting at East Bottom.',
      'Kaipo (PERMANENT MISSABLE CUTOFF!): IMMEDIATELY enter the upper-right corner house and inspect the leftmost bed for permanently missable Lustful Lali-Ho #6 (save to register it!). Buy Cross Helms for both and Flame Sword (14,000 gil) for [[SPOILER:Hooded Man|Kain Highwind]]; keep Sleep Blade on Ceodore. Rest at the free Inn → defeat 3 fire-weak Zombie Infantry (do NOT use Blood Sword on undead!).',
      'Underground Waterway & Lake (Ceodore + [[SPOILER:Hooded Man|Kain Highwind]]): Entrance South B1 holds Hi-Potion, Ice Shield (equip on Ceodore!), Maiden’s Kiss, under-bridge X-Potion and waterfall grotto (Spider Silk, Silent Bell, Ether). B2 South holds Spider Silk, Hi-Potion, forced camp scene, and east-bridge Mythril Golem MIB (put it to sleep with Sleep Blade!) → ICEBRAND (equip immediately!). B3 holds Zeus’s Wrath and Flame Mail (Ceodore); B2 North holds Hi-Potion and west secret wall Remedy; Entrance North B1 holds Tent, Bacchus’s Wine, Dry Ether and Phoenix Down (plus fixed 3D Adamantite #8 in the Waterway!). Jump the falls, fight the scripted Kain vs. Edward/Rosa scene, cross Lake B2/B1 (Heavenly Wrath, Potion, Phoenix Down, Hi-Potion), and defeat Octokraken + 4 Octoleeches (Spider Silk + Protect + Hermes Sandals + Cross Slash spam under Waxing or Waning Moon).',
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
      hpNote: 'Underground Lake Boss (~8,500 HP, with 4 Octoleeches — Ceodore & Hooded Man duo)',
      weaknesses: 'Lightning; vulnerable to Spider Silk + Hermes Sandals + Cross Slash spam',
      moonAdvice: 'Waxing Moon reduces Octoleech Fira/Blizzara damage (-25% Black Magic); Waning Moon (+25% Attack) speeds up Cross Slash.',
      strategy: [
        'Have [[SPOILER:Hooded Man|Kain Highwind]] open with Spider Silk while Ceodore multi-casts Protect, then pop Hermes Sandals and spam Cross Slash.',
        'Clear all 4 Octoleeches if tracking 100% 3D Bestiary (they can regenerate if left alive too long). Note: Rosa & Cid join afterward at Damcyan/Baron.',
      ],
      rewards: 'Opens path to Damcyan Castle & the Baron Castle showdown',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-16',
    order: 16,
    taleId: 'kain',
    taleLabel: "8. Kain's Tale",
    title: 'Damcyan, Baron Castle Showdown & Kain Highwind Redemption',
    spoilerTitle: 'Damcyan, Baron Castle Showdown & Redemption',
    area: "Damcyan Castle → Baron Town & Castle → Devil's Road (Gray Coeurl)",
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
      'Damcyan → Baron: enter Damcyan Throne Room to reunite with Edward, Rosa and Cid, then fly to Baron. Save outside Baron Town; when you briefly control Kain again, UNEQUIP him before entering the castle!',
      'Baron Castle Showdown vs. [[SPOILER:Kain?|Dark Kain]]: survive the opening exchange (keep HP >800 so Jump cannot KO you). Once [[SPOILER:Hooded Man|Kain Highwind]] awakens as Kain, duel [[SPOILER:Kain?|Dark Kain]] solo using Hermes Sandals, regular strikes / counter-timed Jumps and Hi-/X-Potions to ascend to Holy Dragoon and clear the Tale. Save Clear Data!',
      'Post-Climax Cleanup (reload Clear Data in Baron with Ceodore, Kain, Rosa & Cid): enter Baron’s Weapon/Armor Shop SE secret passage behind the counters to claim Ice Armor (Ceodore) and X-Potion! Unlock all 6 Baron Bands: Divine Heal (Ceodore + Rosa), Rocket Launcher (Ceodore + Cid), Cross Slash Prime (Ceodore + Kain), X-Chaser (Rosa Aim w/ Bow+Arrows + Cid Analyze), Saint Dive (Rosa + Kain), and Aiming Thrust (Cid + Kain — 100% Instant Death on non-immune foes!).',
      'Revisit Devil’s Road (Mysidia side) under Waning Moon with your full 4-hero party to register and farm Gray Coeurl for a Gray Tail (Reach/Rear Ring).',
      '2D ONLY — Kain’s Challenge Dungeon (Baron Inn 2F Barroom — 4-Min Repeatable Adamantite Farm): take the portal to Ancient Castle (keep Sleep Blade handy — enemies counter physicals, so Jump or Sleep them!). GUARANTEED ONE-TIME ADAMANTITE: go left up the ramparts stairs to the west Monster-in-a-Box chest! Choose North Path (Dry Ether → north tree secret passage to well → pot-ring Ogrekiller → underground Diamond Armlet) OR South Path (under-walkway Protect Staff; Interior 2F Angel Arrows; 1F secret wall Ice Shield, Ice Armor and bedroom pot Golden Apple → well → Gold Hairpin → Elixir).',
      '2D ONLY — Curse Dragon (Kain CD Boss): Phase 1 — Haste Kain, Slow Curse Dragon, and have Kain Jump (counters attacks with Blaze). Phase 2 — re-apply Slow and have Kain Jump with Dragoon Lance while Rosa/Ceodore/Cid hold standby to revive/re-Haste (counters EVERY action with Doom/Firaga/Black Fang/Dark Breath!). Repeatable final chest pool (12 items): Adamantite, Obelisk, Elven Bow, Diamond Helm/Armor/Shield/Gloves, Lustful Lali-Ho, Elixir, Silver Apple, Soma Drop.',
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
      'CRITICAL OPENING TRICK (Dream Battle vs. Cecil): during the scripted opening dream duel, immediately open Item → Up, select [[SPOILER:Man in Black|Golbez]]’s Ebony Blade, and choose REMOVE before Cecil defeats you! Ebony Blade grants +3 INT (and SPR) — swap it in during battle for stronger spells until you obtain Enhancement Sword.',
      'Chamber of Sleep (PERMANENT MISSABLE + ONE-TIME TENT SHOP): the moment you wake up, walk south a few steps and inspect the sleeping male Lunarian on the left for permanently missable Lustful Lali-Ho #7! BEFORE teleporting out, spend your 1,000 gil at the ghostly Namingway west of the teleporter for 10 TENTS — this is the ONLY Tent shop in the Tale (Hummingway Cave only sells 500g Cottages) and you cannot return!',
      'Reverse Lunar Subterrane Climb (B12 → B1): loot B10 (NW Hi-Potion, E Tent), B9 (Ether, X-Potion), B8 (Phoenix Down), B6 (U-room Phoenix Down, double-bridge Cottage, stairs Hi-Potion & Tent), B5 (east stairs free HP/MP recovery pot, Bronze Hourglass, Mythril Gloves, Unicorn Horn, mid-west wall secret passage Tent, outside Ether), B4 (Hi-Potion, X-Potion, White Fang, save room), B3 (NW recovery pot), B2 (Cottage, east secret walls looping to Mythril Helm — equip!), and B1 (east secret passage for Mythril Shield — equip!).',
      'Crystal Palace, Lunar Tunnels & Hummingway Cave: Fusoya joins and unlocks Double Black Magic (30 MP Tale-exclusive Band: 30% each Twin -ga, 10% Twin Meteor). Cross Lunar Tunnel East, then Lunar Tunnel West (grab Dry Ether and east Blood Sword; optionally set NEW MOON at Lv 35+ to kill Ebony Dragon with two Holy casts from Fusoya for an early Ebony Tail!). Stock supplies at Hummingway Cave.',
      'Impact Crater (East → Floor → West): descend East Wall (Upper/Middle/Lower — grab Phoenix Down, Echo Herbs, Mythril Sword [swap Ebony Blade in battle for spells!], Unicorn Horn, Hi-Potion, Cottage, Ether). On the Floor face [[SPOILER:Mysterious Girl|Maenad]] & Asura (Haste + optionally Reflect both, nuke with Firaga/Double Black Magic). Exit via the West Wall (Lower/Middle/Upper — Dry Ether ×3, Emergency Exit, X-Potion, Ether, Hi-Potion, Cottage, Diamond Armlet).',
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
      'Lair of the Father (B1–B3): B1 south bridge holds Aura Staff (+10 SPR for Fusoya!) and east secret wall Dry Ether. B2 holds west Ether and far-east Ice Shield (grab BEFORE crossing the thin middle land bridge!). Cross the middle bridge to defeat Count Malboro (Slow + Haste + Firaga; Esuna Paralysis), then visit B3 and return to Crystal Palace for [[SPOILER:Mysterious Girl|Maenad]] & Leviathan (do NOT cast Reflect — Tidal Wave ignores Reflect!).',
      'Lunar Subterrane Downward (B1–B7): B1 west secret wall teleporter leads to B2 X-Potion, then take B1 south stairs to B2→B3. B3: walk past the B4 stairs to the south dead-end east secret wall for Dry Ether, then continue east→south secret wall for Decoy and ICEBRAND (shreds Ice-weak Steel Golems!). B4 holds Elixir and a save room. B5 north-end double east secret walls lead to a south ledge holding ICE ARMOR (equip on [[SPOILER:Man in Black|Golbez]]!), plus Remedy. B6: cross the LEFT bridge and step onto the west rock outcrop’s INVISIBLE WALKWAY (W→N) for LUMINOUS ROBE (Fusoya), then take the east teleporter up to B5 for SOMA DROP (give to Fusoya to boost Bless MP regen!). Take the right bridge to B7 (Dry Ether, Remedy).',
      'Lunar Subterrane B8–B12 & Zeromus’s Malice: cross B8–B9, grab fixed Adamantite #10 on B10 (3D) and use the B10 end recovery tile, then save on B12 (save point added in 3D). Against Zeromus’s Malice, keep HP >1,000 with Shell + Curaja and nuke with Double Black Magic/Holy until Big Bang triggers the finale. WARNING: during [[SPOILER:Man in Black|Golbez]]’s solo flashback battles right after, fight normally — dying still causes Game Over! Save Clear Data to import [[SPOILER:Man in Black|Golbez]] into The Crystals.',
      '2D ONLY — Lunarians Challenge Dungeon #1 (Hummingway Cave): reload Clear Data and speak to Challengingway. B1 west wall = Ether; B2 east/north secret walls = Ether, X-Potion, south Hermes Sandals; B3 save room, south X-Potion, west secret wall Bacchus’s Wine; B4→B5 Dry Ether, east secret wall back down B4→B3 loop for Dry Ether and MASTER’S STAFF ([[SPOILER:Man in Black|Golbez]]-only!); B5 X-Potion & save. BOSS — Kirin: cast Float BEFORE talking (negates Quake!), equip Diamond Armlet, have [[SPOILER:Man in Black|Golbez]] TAUNT so Kirin’s magic-counter Holy hits him, then Fusoya casts Slow → Haste → BERSERK on [[SPOILER:Man in Black|Golbez]] while healing. Repeat until the chest drops PROOF OF COURAGE (also drops Enhancement Sword, +7 INT!).',
      '2D ONLY — Lunarians Challenge Dungeon #2 (Lunar Face — #1 FASTEST 2D ADAMANTITE FARM!): with Proof of Courage, go NW of Lair of the Father to the mountain-gap stairs (Lunar Face) and talk to Challengingway. B1–B3 secret walls hold Ether ×2, Coeurl Whisker, X-Potion ×3, Light Curtain ×2, Lunar Curtain, Dry Ether and a save room; B4 (randomized bridges — exit SE) and B5 (exit center) lead to B6 save point. BOSS — Armstrong: same strategy as Kirin (Taunt before Slow if using Slow, Haste + Blink + Berserk [[SPOILER:Man in Black|Golbez]], Curaga <1,400 HP). Only 5 non-repeating items in the rotating final chest (Adamantite, Defender, Aegis Shield, Rare Band, Megalixir) = ~25 min average per Adamantite!',
    ],
    pickups: [
      {
        id: 'adam-10',
        name: 'Adamantite #10 — Final 3D Tale Ore (3D)',
        location: 'Lunar Subterrane B10',
        editionNote: 'Completes all 10 fixed 3D Adamantites (verified 2D Tradingway costs: 3 Armor, 2 Helm, 2 Shield, 1 Gloves — e.g., 3 Armors + 1 Gloves).',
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
    title: 'Earth Gathering — Overworld Treasure Hunt, 21 Small Tails, Chocobo & Non-Lethal Eidolons',
    area: 'Baron → Overworld Chests → Fabul/Kaipo → Damcyan → Mysidia → Agart → Troia/Lodestone → Eblan/Cave → Mist → Baron Castle',
    moonTip:
      'Keep Waxing Moon (+25% White Magic, -25% Black Magic) while recovering Ramuh, Ifrit, Shiva and Titan — and before entering Baron Castle — so you never accidentally overkill an Eidolon!',
    cutoffWarning:
      'CRITICAL ORDER & NON-LETHAL CUTOFFS: (1) Visit FABUL before KAIPO and NEVER kill all 3 Sylphs (loses Sylph summon!). (2) Visit MYSIDIA FIRST for Ramuh & Porom BEFORE Agart/Titan! (3) DO NOT OVERKILL Ramuh, Ifrit (~95% damage taken), or Shiva (Blizzaga → Fira until stopped → take NO action!). (4) Trade 14 of 21 Small Tails in Cave of Eblan for the ONLY Rainbow Tail (Limit Ring) FIRST! (5) In 2D (PSP/WiiWare), entering Baron Castle after freeing all Eidolons is a PERMANENT ONE-WAY CUTOFF from Earth!',
    editionDelta: {
      remake3d:
        'Import ALL 9 Clear Data saves before starting so Ursula, Leonora, Harley, Calca & Brina, and all 4 Eblan Four join cleanly. In Kaipo, 3 Sylphs count for Bestiary — save beforehand if logging them, then reload so you do not lose Sylph! After reaching the True Moon, the Float Crystal allows returning to Earth anytime.',
      psp2d:
        'Import every character Tale Clear Data (especially Challenge Dungeon Adamantite!). Once you enter Baron Castle after freeing the Eidolons, you CANNOT return to Earth — finish all 21 Small Tails, Overworld chests, and Cave of Eblan trades beforehand!',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Loot Baron Town and 7+ Overworld Monster-in-a-Box treasures, claim Chocobo summon, wake Yang & Ursula in Kaipo to recover Sylph, reclaim Ramuh, Titan, Shiva, Ifrit, Dragon and Odin without overkilling them, and trade 21 Small Tails in Cave of Eblan.',
    steps: [
      'Baron Town (starting party: [[SPOILER:Man in Black|Golbez]], Rydia, Edge, Luca): remember the Falcon cabin is a free Inn! Speak to Namingway/Hummingway by the entrance for Flame Sword (14,000g), Icebrand (26,000g), Dwarven Axe (15,000g), and Bone Mail (37,500g). Loot Inn pot (Phoenix Down), Armory pot (Hi-Potion), Cid’s well (useless Small Tale), visit Rosa’s & Cid’s houses, kill Zombie Infantry blocking the waterfall stairs for SE pond X-Potion & Silver Hourglass, and kill the 4 Zombie Infantry by the NE arch to enter the tree secret passage to NW grass (Small Tail #1, Dry Ether, Cottage, X-Potion). Check the locked Castle gates, then launch the Falcon.',
      'Overworld Scavenger Hunt — Bonus Chests, Chocobo Summon & Overworld Small Tails (#2–#13): Baron region — lone tree east of Baron (Small Tail #2) and forest clearing NW of Baron near Mist Cave (Small Tail #3). Kaipo region — center of the 3-crater triangle south of Kaipo (Small Tail #4; NOT a Chocobo spot!) and SE C-shaped peninsula sand patch (Great Malboro MIB — equip Headbands/Stop → BLACK BELT GI + NE rock Small Tail #5). Damcyan region — large crater west of Damcyan (enter from south, inspect skeleton for Small Tail #6) and the island Chocobo Forest west/southwest of Damcyan (search grass for hidden CHOCOBO summon in BOTH 2D & 3D!).',
      'Overworld Scavenger Hunt (continued): Fabul/Mythril/Ordeals — forest clearing SE of Fabul (north bush Small Tail #7); forest clearing west of Fabul / east of Mt. Hobs (FAERIE ROD [+10 INT, item-use Confuse] + east secret tree path Small Tail #8); Mythril Town grass (Cottage, Heavenly Wrath, Remedy, well Small Tale); crater south of Mythril / north of Mt. Ordeals (free LUMINOUS ROBE); SE Cave SE of Mt. Ordeals (crate Small Tale, chest Elixir, archway east secret wall Small Tail #9); island clearing SW of Mt. Ordeals (Armor Construct MIB — avoid Lightning [Stop counter], use Stop/non-Lightning -aga/Quake → RIBBON!). Eblan/Troia/Agart — lone trees north (Small Tail #10) and east (Small Tail #11) of Eblan’s island; clearing east of Troia (Small Tail #12); clearing north of Troia (east secret trees → ICE WHIP + west bush Small Tail #13); 3-crater clearing south of Troia (3 Dark Sages MIB — Spider Silk/Stop → MAGE MASHER!); lone tree east of Agart (Fell Knight + 2 Mini Satans MIB — Stop Mini Satans → DIAMOND ARMOR!).',
      'Fabul → Kaipo (Yang, Ursula & SYLPH Recovery): visit Fabul Throne Room so Sheila gives you the FRYING PAN and LADLE (loot throne pot X-Potion, east floor switch Phoenix Down/Cottage/Decoy, West Tower Hermes Sandals/Cross/Phoenix Down/Bronze Hourglass, East Tower 2F Bacchus’s Wine & 3F Hi-Potion + Small Tail #15). Fly to Kaipo (buy Spider Silks at the Inn; DO NOT kill all Sylphs in 2D — in 3D, save before logging the 3 Bestiary Sylphs [#159–#161] and check Sylph recovery after waking Yang & Ursula, as 3D guides conflict on whether killing them blocks the summon), inspect the graves, and enter the NE house: use FRYING PAN on Yang and LADLE on Ursula to wake them and permanently recover the SYLPH Eidolon! Also visit Damcyan Castle (ignore or log Antlion; Harley boards Falcon; loot Jail & basement treasury for Diamond Shield, X-Potion ×3, Fangs, and Harley’s bookcase Small Tail #14).',
      'MYSIDIA FIRST (BEFORE Agart!) → Ramuh Recovery: equip Diamond gear for lightning mitigation, have [[SPOILER:Man in Black|Golbez]] use Taunt, chip Ramuh slowly with Firaga/Sylph/physicals (never Lightning!), and IMMEDIATELY CEASE ALL ATTACKS when Rydia calls out so Ramuh rejoins instead of dying! Recruit Porom inside the Hall of Prayers.',
      'Agart → Titan Recovery & Agart Subterrane: because Porom joined in Mysidia, she automatically casts Float mid-battle to negate Titan’s Gaia’s Wrath (fighting Titan before Mysidia knocks you into Agart Subterrane!). Chip carefully without overkilling to recover TITAN; afterward grab NW grass Gaia Drum, Observatory globe Small Tail #16, and descend the center well into Agart Subterrane (B1 Decoy, Diamond Armlet; B2 Ogrekiller + east secret wall Golden Apple in 2D!).',
      'Troia & Lodestone Cavern → Shiva Non-Lethal Recovery: loot Troia behind Armory (Small Tail #18) and NW pond grass (Ether, Dry Ether, Decoy, X-Potion), then check frozen Troia Castle. Enter Lodestone Cavern (magnetic field is GONE!): B1 Recovery Rod, Unicorn Horn; B2 Coeurl Whisker, Cottage, Hermes Sandals; B3 Silver Hourglass, Diamond Helm, Dry Ether, Cottage; B4 Diamond Gloves & Crystal Room skeleton Small Tail #19; B5 (via B4 bridge invisible path) Light Curtain, Remedy, White Fang. Against SHIVA: damage until she casts Blizzaga → STOP physical attacks → cast Fira (NOT Firaga!) until Rydia says Shiva has stopped → TAKE NO ACTION until she recognizes Rydia! Revisit Troia Castle’s western secret passage afterward for Small Tail #20.',
      'Eblan Castle (2 Melt Golems, Inferno Band & Ifrit): while the castle burns, FLEE all random Ifrit ambushes! Extinguish the flames by defeating TWO MELT GOLEMS — East Tower 2F (loot Cottage, Bacchus’s Wine, X-Potion) and West Tower 3F (via 2F south secret wall; armor holds Small Tale) using Spider Silk + Blizzaga. Heal/save outside, enter Throne Room: lose scripted solo Edge vs. Ifrit, then lose vs. Rubicante (Edge & Rydia learn INFERNO Band!), then fight real IFRIT (~28,600 HP in 2D; opens with Inferno; dispel his glowing Hellfire charge with Ice and ease off near ~95% damage taken so he comes to his senses instead of dying!). Post-fight loot West Tower (1F east wall Elixir; 2F west hidden stairs Boltslicer & secret pot Small Tail #17), East Tower (Red Fang, Silent Bell, Remedy), and main save room east secret wall (Decoy).',
      'Cave of Eblan, 21 Small Tails Exchange & Marquis Malboro: B1–B2 hold Remedy, Ether, Phoenix Down ×2, X-Potion, Hi-Potion, Spider Silk. Path to Tower of Babil 1: inspect the easternmost north rock for Small Tail #21, then trade with the Tail Collector’s apprentice — ALWAYS trade 14 Small Tails for the UNIQUE RAINBOW TAIL (Limit Ring) FIRST, then spend the remaining 7 on a Green Tail (Rare Band V2)! (3D Steam Reload Tip: hold 7 Small Tails until ??? unlocks in Stop #21, return via the True Moon Float Crystal, save, trade/pop achievements, and reload.) Loot Path to Babil secret walls including save-room NE wall KOTETSU, defeat MARQUIS MALBORO at the north barrier BEFORE boarding the Lunar Whale (Spider Silk + physicals once it casts Reflect → KIKU-ICHIMONJI; 3D Bestiary alert: it disappears if you return via the Float Crystal later!), and walk through the west wall for BLACK COWL.',
      'Mist Village (Dragon Eidolon) & Baron Castle Finale (Odin + Mysterious Girl): once Sylph, Ramuh, Titan, Shiva and Ifrit are resolved, visit Mist to clear the fog and reclaim DRAGON (loot Bomb Core & Bomb Crank ×2). Finish ALL Earth business (2D point of no return!), switch to WAXING MOON, and enter Baron Throne Room: target ODIN (20,001 HP; Cecil cannot be defeated — chip ~10k dmg off Odin while Rosa heals Cecil’s attacks on Kain until Odin recognizes the party and ends the fight!), then defeat [[SPOILER:Mysterious Girl|Maenad]] (45,600 HP; Slow + Shell + Holy Burst [Rosa + Rydia] & Thunder Wave [Ceodore + Rydia]; heal >1,000 HP for Leviathan, Bahamut, and glowing Meteor!). Board the Lunar Whale for the True Moon!',
    ],
    pickups: [
      {
        id: 'eid-chocobo',
        name: 'Chocobo (Hidden Eidolon)',
        location: 'Island Chocobo Forest west/southwest of Damcyan Castle (search grass — both 2D & 3D)',
        category: 'eidolon',
      },
      {
        id: 'eid-sylph',
        name: 'Sylph (Eidolon — Fabul Pan & Ladle → Kaipo)',
        location: 'Fabul Throne Room (Frying Pan + Ladle) → wake Yang & Ursula in Kaipo NE house (do NOT kill Sylphs!)',
        missable: true,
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
    inlineEnemies: ['Ramuh', 'Titan', 'Ifrit', 'Shiva', 'Antlion', 'Mysterious Girl'],
    inlineShops: [
      {
        shopName: 'Baron Town — Gathering Namingway / Hummingway Shop',
        location: 'Baron Town — Entrance (only open shop in Baron during Earth Gathering)',
        items: [
          { name: 'Flame Sword', price: '14,000 gil', note: 'Shreds Zombie Infantry around Baron' },
          { name: 'Icebrand', price: '26,000 gil', note: 'Strong midgame Ice sword' },
          { name: 'Dwarven Axe', price: '15,000 gil', note: 'High ATK for Luca (slight Speed penalty)' },
          { name: 'Bone Mail', price: '37,500 gil', note: 'Heavy physical DEF upgrade (check Undead tradeoffs)' },
          { name: 'X-Potion / Remedy / Cottage', price: '3,000 / 5,000 / 500 gil', note: 'Stock Cottages for Waxing Moon control' },
        ],
      },
    ],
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
    title: 'True Moon Arrival & Subterrane B1–B13/B12 (All Crystal Bosses & True Ending Gate!)',
    area: 'Lunar Whale → True Moon Surface → Subterrane B1–B13 (2D) / FFIV-Themed Floors & B12 (3D)',
    moonTip:
      'REST AT EVERY SINGLE SAVE POINT to unlock mandatory camp-scene Bands ("Strength in Numbers")! Note rare tail spawns ONLY drop tails when encountered ALONE under their Moon Phase.',
    cutoffWarning:
      'FOUR CRITICAL CUTOFFS IN SUBTERRANE: (1) Rydia MUST be in the active party for Asura & Leviathan! (2) Bring Edge to Rubicante and ACCEPT his solo duel for Fire Scarf! (3) TRUE ENDING SURVIVAL GATE (B13 in 2D / B12 in 3D): Bring [[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore to the [[SPOILER:Dark Knight|Dark Knight Cecil]] fight or [[SPOILER:Man in Black|Golbez]] PERMANENTLY DIES (locking True Ending, his Bands, and level achievements)! (4) Rest at EVERY save point!',
    editionDelta: {
      remake3d:
        'Subterrane bosses fight in dedicated FFIV-themed rooms (Tower of Babil B8/B5, Mt. Ordeals Summit, B8 Throne Room, Tower of Zot B6, Giant of Babil, Feymarch) and B8+ transitions through Lunar Tunnel & Lair of the Father (with Dark Knight on B12). Float crystal allows returning to Earth anytime. Mutually exclusive Bestiary: save before Rubicante (#185/#186) and Dark Knight (#150/#151)!',
      psp2d:
        'Traditional 13-floor Subterrane (B1–B12 bosses + B13 Dark Knight). All 2D floor chest/secret-wall callouts below follow the 2D layout; same mandatory Rydia, Edge, and 4-hero True Ending gates apply.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Conquer all 12 mandatory Subterrane crystal bosses (Baigan, Magus Sisters, Lugae/Barnabas, Eblan Royals, Four Archfiends, CPU, Leviathan, Asura, Dark Knight), collect the Genji & Dragon sets + Excalibur, farm Bomb/Pink Tail on B5, and clear the True Ending survival gate.',
    steps: [
      'Lunar Whale & True Moon Surface: leave Cecil benched until after Dark Knight (his stats are crippled until restored). Pick a balanced 5-hero squad with a healer and a BDL Band, stock up at holographic Tradingway outside, and head west into the Subterrane (Waning Moon lone Gray Coeurl spawns on the surface for Gray Tail). REST AT EVERY SAVE POINT inside for free healing and mandatory camp-scene Bands! (3D Floor Progression: B1–B3 [B3 side path = Blood Lance; B3 camp = Twin Rush] → Baron Castle 1F [Baigan] → B4 → Tower of Zot 5F [Magus Sisters] → B5 → Tower of Babil B7 [camp = Twincast] → B8 [Lugae/Barnabas] → B6 → Tower of Babil B5 [Eblan Royals] → B7 → Mt. Ordeals Summit [camp = Ice Crush; Scarmiglione] → Lunar Tunnel East → Throne Room Passage [camp = Final Calcabrina] → Throne Room [Cagnazzo] → Lunar Tunnel West → Tower of Zot 7F [Barbariccia] → Lair of the Father B1 → Tower of Babil B3 [camp = Oboro Strike] → B4–B5 [Rubicante] → Lair of the Father B2 → Giant of Babil [CPU] → Lair of the Father B3 [optional Lunar Dragon] → Feymarch Upper [camp = Spiral Blow], Lower [Asura] & Middle [Leviathan] → Subterrane B8–B11 [B11 Ribbon] → B12 [Dark Knight]. 2D Floor Chests & Bosses follow B1–B13 below.)',
      'B1–B3 — BAIGAN (20k HP, Arms 3k each): in 2D, B1 left secret wall → B2 Cottage → B3 GENJI SHIELD; B1 right wall Decoy; B1 south stairs → B2 SE secret wall (7N, 1W) GENJI ARMOR + X-Potion. On B3 (B4 in 3D) examine the crystal for BAIGAN: Slow + Haste, kill ONLY ONE Arm then focus the body (killing both makes him regenerate them; counters Black Magic with Reflect — Quake ignores Reflect!). Auto-camp unlocks TWIN RUSH and activates the Interdimensional Elevator. Grab B3 SW double secret walls (Dry Ether, Remedy, Ether).',
      'B4 — MAGUS SISTERS (Cindy 13.8k / Sandy 8.1k / Mindy 7.5k): grab White Fang, east cave Lustrous Sword, SW cave X-Potion & Red Fang, SE Blue Fang (New Moon lone Ebony Dragon spawns here). Against the Sisters: Slow all three, stack Protect/Shell, and kill CINDY FIRST (permanent Reflect — use physicals/Quake; she revives dead sisters!). Once Cindy falls, kill Mindy/Sandy — cast Reflect on Sandy so her Curaga bounces to your party!',
      'B5 — BOMB SUMMON, PINK TAIL & LUGAE/BARNABAS (25k / 22k): loot Silver Hourglass, west-wall GENJI GLOVES, X-Potion, Ether ×2, Unicorn Horn. Farm the hidden BOMB summon drop in the SE Room and Full Moon FLAN PRINCESS (Pink Tail → Pink Armor: SE Room in 3D / SW Cave in 2D; Waxing Moon Shadow Dragon is SW Room in 3D / SE Room in 2D). Against LUGAE & BARNABAS (Tower of Babil B8 in 3D): Slow + Protect, kill BARNABAS FIRST (heavy melee), then Esuna Lugae’s Sleeping Gas. Camp unlocks TWINCAST!',
      'B6 — KING & QUEEN OF EBLAN (3k HP each): grab Fuma Shuriken & Gaia Drum; right stairs hold FINAL OUTFIT, NE invisible walkway + west secret wall FLAME WHIP, and teleporter loop GENJI HELM & BLOOD LANCE; left stairs hold WHITE ROBE & the crystal (Tower of Babil B5 in 3D). Bring Edge for dialogue; deal 3,000 damage to either parent to end the fight cleanly.',
      'B7 — SCARMIGLIONE (22k → 35k Back Attack): rest at the first door’s save point for ICE CRUSH Band! Middle & west doors hold MURASAME, DRAGON SHIELD, and PROTECT RING (New Moon lone Behemoth spawns in Middle Room). At the crystal (Mt. Ordeals Summit in 3D), clear 4 Skulnants, then Phase 1 (22k + 6 Revenants — counters every hit with Thundaga, so cast REFLECT on your party!) → Phase 2 (35k Back Attack — weak Fire/Holy; Firaga/Cure melts him; DO NOT equip Blood Lance!) → STARDUST ROD!',
      'B8 — CAGNAZZO (40k HP): walk through the wall beside the east X-Potion for DRAGON MAIL; rest in the south cave for FINAL CALCABRINA Band (in 3D, Lunar Tunnel East/West host Waxing Moon White Dragon). Against CAGNAZZO (B8 Throne Room in 3D): Slow + Protect + Haste + dual Blizzaga; whenever he raises a water barrier, immediately hit him with THUNDAGA (cancels Tsunami), and finish fast before his <25% HP shell-heal loop (4,000–5,000 HP/turn!) → SAGE’S STAFF & SAGE’S ROBE!',
      'B9 — BARBARICCIA (60k HP): grab north-wall Ether, cave east-wall DRAGON GLOVES, Blue Fang, and west cave left secret wall DRAGON HELM (3D Lair of the Father B1 hosts Waning Moon Green Dragon). Bring KAIN (or Zangetsu) to BARBARICCIA (Tower of Zot B6 in 3D): Slow her, use Kain’s JUMP to break her Tornado form (which counters physicals with Tornado + Gradual Petrify), and land one final strike after she casts Tornado on herself → GUNGNIR!',
      'B10 — RUBICANTE (50k normal / 15k Edge solo — MISSABLE FIRE SCARF!): loot right cave GODHAND, south caves (Ether, X-Potion, Red Fang, Fuma Shuriken, SE APOLLO HARP, final east cave RED CAP), and rest for OBORO STRIKE Band. Put EDGE in your party and ACCEPT his 1v1 solo duel (Tower of Babil B5 in 3D) for FIRE SCARF (15k HP: Spider Silk + Hermes Sandals + X-Potions + Throw/physicals!). Cloak open absorbs Fire; cloak closed absorbs Ice (use Lightning/physicals; late-fight strike while cloak is closed to minimize self-heal counters). 3D 100% Bestiary: save beforehand to log both #185 (party) & #186 (solo), keeping the solo Fire Scarf victory!',
      'B11 — CPU (33k), DEFENSE NODE (5k) & STRIKE MODULE (5k): grab Poison Axe, Cottage, Ether, and MOONRING BLADE (3D Lair of the Father B2 hosts Full Moon Thunder Dragon). Against CPU (Giant of Babil in 3D): KILL DEFENSE NODE FIRST (heals CPU ~3,400/turn) and LEAVE STRIKE MODULE ALIVE (Slow it + Shell vs. Penetrating Laser — as long as one node lives, CPU stays passive casting Reflect instead of wiping you!). Burn CPU with physicals/ranged strikes, then finish Strike Module → YOICHI BOW & YOICHI ARROWS! (In 3D, optional Lunar Dragon on Lair of the Father B3 also unlocks here.)',
      'B12 — LEVIATHAN (72k) & ASURA (56,666 HP — RYDIA REQUIRED!): loot White Tiger Mask, Lunar Curtain ×2, Fuma Shuriken, Dry Ether, Cottage. Verify RYDIA is in your active party before fighting EITHER (or lose them permanently!). LEVIATHAN (Feymarch in 3D): Slow + Shell + Thundaga (weak Lightning) → MYSTIC WHIP. ASURA: counters every hit physically (Protect + Blink) and self-heals (cast REFLECT ON ASURA so her Curaja heals your party!) → MINERVA BUSTIER. (2D B12 North / 3D B11 hosts Full Moon lone Gold Dragon.)',
      'B13 (2D) / B12 (3D) — TRUE ENDING SURVIVAL GATE (DARK KNIGHT, 50k HP): MANDATORY ACTIVE PARTY — [[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore (+ 5th slot)! Without ALL FOUR, [[SPOILER:Man in Black|Golbez]] permanently dies! Survive Darkness & Black Fang phases (Rosa heals/Slows; Cecil cannot be revived mid-fight until he awakens; keep HP above 1 after Black Fang) to restore Cecil and preserve [[SPOILER:Man in Black|Golbez]]! Pick up EXCALIBUR from the floor to open the Depths & unlock ??? on the Lunar Whale elevator! (3D Bestiary: save beforehand if logging #150 via reload, then KEEP the 4-hero #151 win!)',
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
      hpNote: '50,000 HP — Subterrane B13 (2D) / B12 (3D) True Ending Gate Boss',
      weaknesses: 'Survival/Event battle — party composition is the real requirement',
      moonAdvice: 'Waxing Moon (+25% White Magic) boosts Rosa’s Curaja and Divine Heal.',
      partyRequirement: 'MANDATORY: [[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore (all 4 alive in active party!)',
      strategy: [
        'Verify ALL FOUR required heroes ([[SPOILER:Man in Black|Golbez]], Cecil, Rosa, Ceodore) are in the active party before triggering the battle!',
        'Without Cecil or [[SPOILER:Man in Black|Golbez]], Darkness drops HP to 1 and wipes the party; without Ceodore and Rosa, [[SPOILER:Man in Black|Golbez]] dies permanently.',
        'Heal steadily with Rosa & Divine Heal through the scripted phases until Cecil is restored and [[SPOILER:Man in Black|Golbez]] survives for the True Ending.',
      ],
      rewards: 'Excalibur, Cecil fully restored, Man in Black survives, unlocks Depths & ??? Teleport',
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
      wiiware2d:
        'Full 29-floor Depths (Bahamut on B20) with the retro bosses and the hidden Developers’ Office in ???. Lost Babil and Challengingway are exclusive to PSP.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Postgame'],
    summary:
      'Unlock ??? via Lunar Whale teleporter page 2, grab Lustful Lali-Ho #8, trade Adamantite & Tails at Tradingway and Tail Collector, stock up at the B1F Hummingway Shop, and recover Bahamut with Rydia.',
    steps: [
      'After entering Depths B1F, stock up at the Namingway/Hummingway Shop (99 X-Potions, 99 Cottages, Dry Ethers, Elixirs, Fuma Shurikens), use the B1F free healing glass tile, and ride the Interdimensional Elevator back to the Lunar Whale.',
      'Open the Lunar Whale elevator, flip to Page 2, and select ???: climb to the 2nd floor bed for Lustful Lali-Ho #8 (completes "I Read It for the Articles"!).',
      'Tradingway (??? 2F — Adamantite Exchange): trade Adamantite for Adamant gear! Verified 2D (WiiWare/PSP) costs: 3 Adamantite = Adamant Armor ("It Doesn’t Get Any Better Than This" — DEF 50, M.DEF 20, +5 all stats), 2 = Adamant Helm, 2 = Adamant Shield (usable by everyone except Calca & Brina!), 1 = Adamant Gloves. (3D Note: budget 2 Adamantite per Shield/Helm and 3 per Armor unless verified lower in-game — 10 fixed 3D ores yield e.g. 3 Armors + 1 Gloves or 2 Armors + 2 Shields/Helms.)',
      'Tail Collector (??? 1F): trade your Rainbow (Limit Ring!), Gold, Black, Green, and farmed colored/Pink Tails (3D tip: stack Rare Band V2 + 4 Rare Bands to push rare drop odds from ~0.043% up toward ~8%!).',
      '2D ONLY — ??? Developers’ Office (NW secret wall on 1F — removed in 3D): talk to the table soldier once for a bonus Lustful Lali-Ho; toss Lustful Lali-Hos into the northern pot to fight Game Designer Takashi Tokita for Discovery Books (+50 Max MP each!); speak repeatedly to Akira Oguro in the eastern room for 10× Hi-Potion; weave through the NW secret wall passage to the kitten for free HP/MP healing!',
      '2D ONLY — Depths B1–B19 Mandatory Path to B20 Bahamut & B5 Odin Farm: grab key chests along the descent — B2 Crystal Shield, B3 Cat-Ear Hood, B4 Protect Ring & east secret wall Brave Suit, B6 2× Great Malboro MIB → Hypnocrown, B7 Crystal Gloves, B8 Red Jacket, B9 Crystal Helm, B10 Black Garb, B11 Crystal Mail, B12 Ribbon, B14 NW Lunar Mail & south-arch invisible-bridge Lunar Shield, B15 North east-rock secret passage Lunar Gloves, and B18 south purple tile Lunar Helm. WIIWARE / 2D B5 ODIN FARM (verified in WiiWare 2D; test RNG seed on PSP): put Rydia in party, save at B5 save point → hard reset → reload and walk ~10 steps → guaranteed preemptive 2 Goblin Princes + 2 Sahagin Princes → skip straight to Rydia and summon Odin (40,000 gil, 11,000 EXP, X-Potion per reset; heal on B1 glass tile!).',
      '2D ONLY — Mandatory Retro Boss Gates BEFORE B20 Bahamut (full tactics in Stop 22!): you must clear all 4 crystal bosses on B5 (Lich, Marilith, Kraken, Tiamat), B9 (rest for SPIRAL BLOW; Astaroth, Beelzebub, King Behemoth, Iron Giant), and B12 (Cerberus, Twinhead Dragon, Echidna, Ahriman) to unlock each floor’s teleporter; on B14 defeat mandatory Gilgamesh (rest post-fight for DOUBLE JUMP Band!) & Atomos (skip optional Omega & Lord Dragon/Shinryu until ready); on B15 North rest for camp scene and defeat mandatory Ghost Train (Back Attack!) & Ultros/Orthros to unlock the center teleporter to B15 South (skip optional Ultima Weapon and optionally hunt roaming Deathgaze → secret blue-crystal Dualcast!).',
      '3D REMAKE — Depths B1–B4 Highlights: B1 chests hold HOLY LANCE & ROBE OF LORDS; B2 holds THOR’S HAMMER and is the premier 3D Lv 70 grind & Goblin summon spot (equip 5 Level Bands under Full Moon, cast Break on Goblin Princes, flee Blue Dragons!). On B4 rest at the save point for the final missable camp Band (DOUBLE JUMP — Ceodore + Kain)!',
      'Bahamut + [[SPOILER:Mysterious Girl|Maenad]] (Depths B4 in 3D / B20 in 2D — RYDIA REQUIRED!): put Rydia in your active party, set WAXING MOON, and cast FLOAT pre-battle! Mysterious Girl opens with Meteor (heal/revive fast). Cast Slow on Bahamut immediately (re-apply if she Hastes him). DO NOT waste turns stacking Shell/Reflect before Mega Flare because Mysterious Girl casts BLACK HOLE right before Mega Flare to erase all buffs! Instead top off HP before countdown 0 → revive your White Mage immediately after Mega Flare → cast FLOAT right away before her lethal follow-up QUAKE! (In 3D at Lv 54+, high-burst Double Jump + Leviathan + Haste via Masamune can finish Bahamut before the first Mega Flare!) With Rydia + recovered Asura & Leviathan, Bahamut turns on [[SPOILER:Mysterious Girl|Maenad]] and rejoins Rydia ("I Choose You!").',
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
        location: '??? — Tradingway (2D verified: 3 Armor / 2 Helm / 2 Shield / 1 Gloves)',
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
      hpNote: '120,000 HP (2D) — Depths B4 (3D) / B20 (2D) Eidolon Recovery (with Mysterious Girl)',
      weaknesses: 'Slow Bahamut; Mysterious Girl is untargetable and casts Black Hole right before Mega Flare!',
      moonAdvice: 'MANDATORY WAXING MOON (+25% White Magic, -25% Black Magic) to survive Turn-1 Meteor and Quake!',
      partyRequirement: 'MANDATORY: Rydia in active party (instant Mega Flare wipe without her; Asura + Leviathan recovered for best finish)',
      strategy: [
        'Survive Mysterious Girl’s opening Meteor (revive/X-Potion fast) and Slow Bahamut (re-apply whenever she Hastes him).',
        'Do NOT waste turns stacking Shell/Reflect before countdown 0 — Mysterious Girl casts Black Hole immediately before Mega Flare to strip all buffs!',
        'After Mega Flare hits, revive your White Mage first and cast FLOAT immediately before Mysterious Girl’s lethal follow-up Quake!',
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
      '3D REMAKE — Claim Dualcast first: backtrack to Subterrane / Lair of the Father B3 and defeat Lunar Dragon (105,000 HP, Lv 99) with Palom, Porom, or Leonora in the active party (or swap them in before claiming) to learn Dualcast ("Twofer" — carries into 3D NG+!).',
      '3D REMAKE — Clear the 3 Depths blue-chest superbosses (recommend Lv 70+): B10 LUNAR ODIN (95,000 HP, Lv 99, weak Lightning → Ragnarok, "To the Moon and Back" — Blink party immediately, apply Spider Silk while his sword arm is raised so he does not counter with Haste, hit with Thundaga/Double Jump); B11 LUNAR LEVIATHAN (weak Lightning → Hero’s Shield, "Bodacious Aegis" — open Turn 1 with Zeus’s/Heavenly Wrath to disrupt his opening water-rise Tidal Wave, then Dualcast Shell + Thundaga); B12 LUNAR BAHAMUT (500,000 HP, Lv 99 → Ultima Weapon, "This Is a Knife" — his Mega Flare countdown drops by 1 every time he is hit! Cast Reflect/Lunar Curtains to bounce Mega Flare back, re-apply after Black Hole, and keep Edge on Remedy/X-Potion/Elixir support instead of poking the counter!).',
      '2D ONLY — Mandatory Depths B5, B9 & B12 Retro Boss Teleporter Locks: all 4 crystal bosses on each floor MUST be defeated to activate that floor’s exit teleporter! B5 FFI Fiends (Lich [cast Float! → Assassin Dagger], Marilith [→ Rising Sun], Kraken [Shell vs Tidal Wave → Triton Dagger], Tiamat [→ Dragon Claws]). B9 FFII Bosses (rest at save point for SPIRAL BLOW Band! Astaroth [→ Seraphim Mace], Beelzebub [→ Loki’s Harp], KING BEHEMOTH [95k HP — counters EVERY hit physically so keep Blink on all 5 heroes, AND casts DEATH-COUNTER METEOR so stack Shell ×4 + Waxing Moon + full HP before the killing blow! → Tiger Fang], IRON GIANT [counters magic/summons with Meteor → Gigant Axe]). B12 FFIII Bosses (Cerberus [→ Thor Hammer], Twinhead Dragon [→ Holy Lance], Echidna [Float! → Perseus Bow & Arrows], Ahriman [kill+revive 1 doomed hero to break the party-Doom loop! → Masamune]).',
      '2D ONLY — Depths B14 Mandatory & Optional FFV Bosses: grab NW Lunar Mail. OPTIONAL SUPERBOSS — OMEGA (165k HP, south path → Hero’s Shield): starts with Reflect and heavily counters items/Bands — apply Spider Silks one at a time, spam X-Potions against Laser+Sap/Maelstrom, use Rydia’s Bahamut summon (rarely countered!), and whenever Omega raises OMEGUARD (1 dmg), hit it TWICE with any attack to shatter the barrier! MANDATORY — GILGAMESH (Ruins crystal → Excalipoor; rest at the post-fight save point to unlock DOUBLE JUMP Band!). Walk due south off the arch over an invisible walkway for Lunar Shield; OPTIONAL SUPERBOSS — LORD DRAGON / SHINRYU (180k HP west platform chest → Ragnarok): opens Turn 1 with ~4,000-dmg TIDAL WAVE (revive/X-Potion immediately!), absorbs Holy, and casts DEATH-COUNTER METEOR (keep Shell + full HP!). MANDATORY — ATOMOS (Maze horror-door → Twisted Space crystal; Slow + Shell vs Meteor → Interior ROBE OF LORDS).',
      '2D ONLY — Depths B15–B19 FFVI Bosses & SECRET DUALCAST UNLOCK: B15 North — rest at save point for camp scene; east rock-tile secret passage holds Lunar Gloves; Worst Malboro MIBs ×2 → Elixir ×2; MANDATORY to unlock the B15 South teleporter — Ghost Train (110k HP, starts as Back Attack so swap rows beforehand; weak Holy/Curaja → Mutsunokami) & Ultros/Orthros (Float for Quake; Phase 1 weak Firaga, counters male attacks with Constrict/Bile; Phase 2 "changed" absorbs Holy/elements & counters Fire with Tidal Wave → bounce Flare off a Reflected Black Mage! → Knife; watch Shell vs potential death Meteor). B15 South — defeat optional roaming DEATHGAZE (120k HP; opens with party Death, retains HP after Retreat, weak Fire/Holy/Thrown), then walk SE through the room (Remedy → east outside Light Curtain) and PASS BETWEEN THE TWO BLUE CRYSTALS onto the hidden bridge to touch the secret crystal and teach DUALCAST to Palom, Porom, or Leonora! OPTIONAL SUPERBOSS — ULTIMA WEAPON (230k HP glowing crystal → Ultima Weapon): cast FLOAT pre-battle (Quake!), Slow + Blink + quad-Shell vs charged Meteor, and cast REFLECT ON ULTIMA WEAPON after Slow so its Haste/Protect/Shell buffs bounce to your party! Take the SW teleporter through B16–B19 (on B18 step on the south purple tile for LUNAR HELM) to B20.',
      '2D PSP ONLY — Postgame Lost Babil: after clearing the game, pay Challengingway 500,000 gil in ??? with 15 geared heroes split into 3 balanced 5-hero parties (Party 1: Giant’s Torso & Right Arm; Party 2: Giant’s Chest, Left Arm & Head; Party 3: Defense System Ψ, Counter System X & Control System Ω) → 3× Silver Apple, 2× Soma Drop.',
      'Depths Finale Preparation: on B24 (2D) / B8 (3D), inspect the flashing pod left of the north door to free the young Maenad and open the central door; on B25 (2D) / B9 (3D), INSPECT ALL 8 EARTH CRYSTALS (mandatory for Phase 3 of the final boss!), then save at B29 (2D) / B13 (3D) before descending to the Bottommost Depths.',
      '[[SPOILER:Final Boss|The Creator]] (4-Fight Breakdown): (1) Shell (???, 30k HP) — passive until turning white (Drain/Osmose), burst down. (2) Phase 1 (42k HP) — puts up Reflect, copies attacks + Binding Glare, and COUNTERS SUMMONS WITH MEGA FLARE in 2D (use physicals/BDL Bands!). (3) Phase 2 (51k HP) — opens with Flare/Mega Flare + Holy; Slow + Shell ×4 + Haste. (4) Scripted approach → Phase 3 (200k HP) — immune until you USE A CRYSTAL ITEM from the bottom of your inventory! Stack Slow ×4 + Shell + Float (re-apply after Black Hole); watch Split (~5k single), Multiply (massive AoE — heal immediately!), Regenerate (9,999 heal), and PURPLE GLOW = Explode + Sap! Avoid elemental Bands (Transform shifts weakness); finish with non-elemental BDL Bands (Final Fantasy, Advanced Blade, Sky Grinder, Double Jump) and Bahamut/Meteor.',
      'Final Escape (B29 → B20 in 2D / B13 → B4 in 3D): immediately SWAP your front and back rows in the menu before running (every Creator ambush is a Back Attack!). Fend off Creator ambushes as you sprint back up through the Depths until the Maenads join and finish it with Meteor on B20 (2D) / B4 (3D) to unlock the True Ending ("Crystal Savior")!',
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
      hpNote: 'Shell 30k → Phase 1 42k → Phase 2 51k → Phase 3 200k (2D verified; 5 Bestiary entries in 3D)',
      weaknesses: 'Phase 3 starts immune — USE a Crystal item! Avoid elemental Bands (Transform shifts weakness); use non-elemental BDL Bands.',
      moonAdvice: 'Waxing Moon (+25% White Magic) stabilizes Explode/Multiply/Meteor healing; Waning Moon (+25% Attack) powers Limit-Ring physical Bands.',
      partyRequirement: 'All 4 True Ending survivors ([[SPOILER:Man in Black|Golbez]], Cecil, Rosa, Ceodore) preserved + Earth Crystals collected on B25',
      strategy: [
        'Shell (30k): burst down. Phase 1 (42k): casts Reflect and counters Summons with Mega Flare — use BDL Bands/physicals. Phase 2 (51k): Slow + Shell ×4 against Flare/Mega Flare/Holy.',
        'Phase 3 (200k): USE a Crystal item from your inventory to break invulnerability! Stack Slow ×4, Shell, and Float (re-apply after Black Hole) and heal immediately after Split (~5k), Multiply (huge AoE), and purple-glow Explode + Sap.',
        'Escape (B29 → B20): swap front/back rows before running so Back Attacks hit your tanks instead of casters; fend off ambushes until Maenads finish it on B20.',
      ],
      rewards: 'True Ending ("Crystal Savior"), 3D NG+ unlock / 2D PSP Lost Babil unlock',
    },
    storyModeEssential: true,
  },
];
