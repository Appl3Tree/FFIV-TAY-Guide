import type { WalkthroughStep, WalkthroughStop } from '../types/guide';

const REMAKE = ['remake-3d'] as const;
const PSP = ['psp-2d'] as const;
const TWO_D = ['psp-2d', 'wiiware-2d'] as const;

const in3d = (text: string): WalkthroughStep => ({ text, editions: REMAKE });
const in2d = (text: string): WalkthroughStep => ({ text, editions: TWO_D });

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
      'Take Cecil’s Lustrous Shield during the Bahamut battle if you want Ceodore to use it. In 2D, also take Cecil’s spare armor and Rosa’s Rune Armlet before leaving the Barracks. The steps below show you when to remove each piece.',
    systemIntros: [
      {
        title: 'Moon Phases',
        body: 'The moon changes certain moves by 25% for both your party and enemies: New Moon boosts special abilities and weakens White Magic, Waxing Moon boosts White Magic and weakens Black Magic, Full Moon boosts Black Magic and weakens Attack, and Waning Moon boosts Attack and weakens special abilities. The phases repeat in that order; stay at an inn or use a Tent or Cottage to move to the next phase, or wait 30 minutes of play time.',
      },
      {
        title: 'Bands',
        body: 'A Band combines the turns of two or more characters into one team attack, spell, or heal. Biggs and Wedge teach you how it works in the Grotto: choose Band in battle to use Vibra Edge, their attack that hits every enemy.',
      },
    ],
    moonTip: 'Try a Waning Moon for stronger attacks from Cecil’s party at Baron Castle, or a Waxing Moon if you need stronger healing spells.',
    editionDelta: {
      remake3d: 'Ceodore and the Hooded Man can keep leveling up without a cap in this tale.',
      psp2d: 'Ceodore has a level cap in this tale.',
      wiiware2d: 'Ceodore has a level cap. His story continues into Kain’s without going back to tale selection.',
    },
    tags: ['Base Story'],
    summary:
      'Earn the Knight Emblem with Biggs and Wedge, defend Baron Castle with Cecil’s party, and recruit the two Mysidian mages before opening Devil’s Road.',
    steps: [
      'On the flagship, talk to all five soldiers to land at Mythril. Search the grass on the east side for a Tent, behind the equipment shops for a Ruby Ring, and behind the house east of the shops for a Potion. You can keep the ring or give it to the pig for 500 gil.',
      'Buy Ceodore a Longsword and Bronze Helm. You can heal for free at the pot on the ship. Take the free inn stay to reach Full Moon and open the Grotto.',
      'At the Grotto entrance, open the chests for Potion, Tent, Ether and Phoenix Down. Talk to Biggs again and head downstairs once he and Wedge join. Play the tutorials for Moon Phases and Vibra Edge. In 2D, you can answer No when asked if you want to repeat the Band lesson.',
      'On B1, go down the right path for a Potion and take the north ramp for a Tent. Cross east and take the northwest branch for an Ether before heading down.',
      'On B2, Biggs and Wedge leave for a while. Borrow spare armor before they go if you need it. Save, go north, and walk through the west wall for a Phoenix Down. Take the east path down, with detours up the west steps for a Bomb Fragment and down the southwest path for Eye Drops. Leave by the southeast stairs.',
      'On B3, take the Bronze Hourglass at the foot of the stairs, the Tent across the east bridge, the Antarctic Wind far south and the Echo Herbs on the west loop. Walk into the notch in the south wall for Iron Gloves. Save in the room opposite the B4 stairs.',
      'On B4, open the chest and fight Sand Worm as Ceodore. Attack and heal until Whirlwind nearly knocks him out and triggers Awaken. Awaken restores his HP and briefly makes him stronger. Finish the worm before it wears off, then take the Knight Emblem.',
      'Return to the flagship. In 2D, remove Biggs’s gear before leaving the Grotto and Wedge’s before the ship leaves if you want to keep it. Against the two Belphegors on board, have Biggs cast Fira and Wedge heal while Ceodore attacks. Keep a separate save for this tale.',
      'At Baron Castle, defeat the two Gargoyles on the east route and flip the 1F wall switch for Tent, Decoy and Phoenix Down. Cross the east rampart and take out the three Cockatrices before Zu. Go downstairs past the save point and ignore the broken switch. Go outside and through the northeast gate to the East Tower.',
      'In the East Tower, take Red Fang, Hi-Potion and Hermes Sandals on 1F. Go down the west stairs to find a Remedy in a pot, then return for Ether. On 2F, check the northeast and lower middle pots for Echo Herbs and Bacchus’s Wine and open the two chests for Heavenly Wrath and Hi-Potion. On 3F, talk to the Ogre to save the woman and take Bomb Crank, 500 gil and Remedy.',
      'Return to the central hall, defeat the Centaur Knight at the west stairs and cross the west rampart. Rosa joins first, then Cid near the tower. In 2D, choose Search for Bands from the Band menu and use Cecil’s Attack with Rosa’s White Magic for Holy Blade or Cid’s Analyze for Machine Break. In 3D, fight battles with the right pair in the party to learn each Band. Save in the Barracks.',
      in2d('Before climbing from the Barracks, remove Cecil’s Knight’s Armor, Lustrous Helm and Gauntlets and Rosa’s Rune Armlet if you can spare them. Put on armor from Biggs and Wedge instead, but keep your sword, shield and other gear for the fights. Rosa and Cid leave after the next three battles.'),
      'On the upper rampart, beat two Belphegors, then Ahriman and three Spirits. Cast Slow on the group. If Ahriman casts Haste on an ally with Doom, have Rosa cast Hold on that ally to stall the countdown. In the next fight, take out all three Cockatrices first, cast Slow on Strato Avis and heal the target with Cura right after Tornado.',
      'When Bahamut starts counting down, open Cecil’s Item menu, press Up to see his equipment and choose Remove on the Lustrous Shield. Ceodore can use this shield in both 2D and 3D. In 2D, you can also take the Kingsword for your collection; Ceodore cannot equip the Knightsword in 3D. Only hand slots can be changed in this fight, so remove any other gear you plan to keep before climbing from the Barracks.',
      'At the crash site, speak to every survivor, then talk to Biggs for his last order. Give Ceodore any armor and shield you saved and head west past the save point. Beat Domovoi and Gatlinghog, then hold out against Flamehound until Blaze leaves Ceodore at 1 HP and the [[SPOILER:Hooded Man|Kain Highwind]] steps in. Heal before crossing to Mysidia.',
      'In Mysidia, follow the main street north to the Hall of Prayers. Speak to Porom to bring the White and Black Mages along. In 2D, use the Healing Staff as an item for free party healing, or use the Flame Rod or Ice Rod for free spells. If short on gear, buy two Feathered Caps, Gaia Gears and Iron Armlets. Enter the building southeast of the hall to open Devil’s Road.',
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
      hpNote: '350 HP after Awaken (2D)',
      weaknesses: 'Ice and Water are effective, but Ceodore can win with regular attacks.',
      moonAdvice: 'Full Moon opens the Grotto. Save and heal before opening the chest.',
      strategy: [
        'Biggs and Wedge sit this fight out. Attack and heal until Whirlwind drops Ceodore to very low HP.',
        'Awaken restores his HP at the start of the second round. Finish Sand Worm while Ceodore is stronger, then heal before walking back.',
      ],
      rewards: 'Knight Emblem',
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
    moonTip: 'Full Moon can bring out Thunder Dragon on Mist Cave B1. If you only want to reach the exit, a different phase lets you avoid this tough fight.',
    cutoffWarning: 'Before escaping Baron Castle, remove both temporary mages’ gear. In 3D, also check Mist Cave’s second floor for a hidden pickup before you finish.',
    editionDelta: {
      remake3d: 'The bridge skips the old B3, so you go straight between the two sides of B2.',
      psp2d: 'The two sides of B2 are connected through B3.',
      wiiware2d: 'Use B3 to get between the two sides of B2. When you finish Mist Cave, the next part of the story starts right away.',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary: 'Escape Baron through the Old Waterway, learn Cross Slash with the Hooded Man and defeat Tunneler in Mist Cave.',
    steps: [
      'Enter Devil’s Road from Mysidia. Waxing Moon makes your heals stronger, and Thunder kills Yellow Jellies. After the first pad, walk west through the lava room’s north wall for a Bomb Fragment, then take the east pad. In the long hall take the east pad, not the south return pad. When you reach the room with two matching pads by the lava, use the east one.',
      'On 1F, take the secret passage west of the lava for a Phoenix Down. In the next room find Sage’s Surplice in the southeast and a Silver Apple through a secret west wall. Take the north pad, then the east fork for Hi-Potion, Echo Herbs and Ether, and warp back. Take the north pad again and use the south fork to reach the save room.',
      in2d('On the Baron side of Devil’s Road, leave the save room to the west. Starting at the southeast entrance, approach the pads from these directions in order: south, east, south, east, east, north, north, south (L → H → C → B → F → J → M → I). The last pad sends you north toward the exit. There are no chests on this side in Ceodore’s Tale.'),
      'In Baron Town, check the top pot by the armory for a Potion and the pot by the inn for a Hi-Potion. Flip the switch in the inn’s back room for Unicorn Horn, White Fang and Dry Ether. Take the steps by the sunbather into the stream and check the blocked spots for Arctic Wind and Spider Silk.',
      'Stand one step west of the man near the northeast trees, walk north to the trees, then east through the passage. The northwest grass hides Phoenix Down, Mallet and 500 gil. Check the top-left bookcase in Cid’s house for Lustful Lali-Ho #1.',
      'Buy Hi-Potions, Spider Silk and any Iron gear you need. Try the castle gates, then ask Cid’s daughter for the Waterway Key. Use it on the door downhill from her house.',
      'Walk through the east wall at the entrance to the Old Waterway for 2,000 gil. On B4, take the south fork for Unicorn Horn, 600 gil and Phoenix Down. Loop north and cross the bridges and islands to B3. Use Ice on the gators, but avoid Lightning against Electrofish.',
      'On B3, walk south through the wall in the water for a Hi-Potion, then south through the next wall to the Black Lizard chest. Stop or Hold keeps it from slowly turning your party to stone. Win the Coral Blade, then step down one tile from the chest and go east through the wall. Continue east to the Remedy and go between the rocks on the east wall, then north to the stairs.',
      'At the B2 exit, go through the west wall and loop around for a Soma Drop. On B1, save, then walk through the wall above the save room’s northeast rock for a Silver Hourglass. Check the blocked moat tiles near the front and west of the tunnel for 1,000 gil and a Bronze Hourglass. Remove both temporary mages’ gear before going through the southwest hole in the castle wall.',
      'Check the jail on the left, approach the throne room, then turn back to start the escape scene. Ceodore and the Hooded Man learn Cross Slash as they leave. Beat the Centaur Knight outside Mist Cave.',
      'In Mist Cave, follow the east path up, then go west across the ledges. Open the Steel Helm chest at the north dead end before the bridge collapses to B2. The left stairs lead to a Silent Bell; the right stairs lead past a north bridge to a Phoenix Down and a Remedy.',
      'Go back to the north bridge. Halfway across, walk east into the wall, then turn north into the hidden room. In 2D it contains Mythril Gloves. In 3D it contains Adamantite, a rare ore worth keeping for better gear later. Follow the outside path to Namingway and the save point.',
      'On Mist Cave B1 at Full Moon, you can look for a lone Thunder Dragon to try for a rare Blue Tail. Rest at the save point with Tents if you need to change the moon. Keep the tail if you get one. Avoid Lightning attacks against the dragon and skip the fight if it is too strong.',
      in2d('Descend to B3 and take the Antidote to the northeast, X-Potion to the south and Arctic Wind up the east path. Climb to the other side of B2. The north room has Cottage and Chainmail; the east path has a save point.'),
      in3d('Follow B2 straight to its other side. Take the left path for Cottage, X-Potion, Chainmail and Antidote, then follow the right path to the save point.'),
      'Against Tunneler, use Spider Silk to slow it and keep using Cross Slash. If Ceodore has learned Float at Lv. 25, cast it to avoid Earthquake.',
      'After Tunneler, climb back to B1. Follow the northwest path down for a Hi-Potion, then climb the high stairs for a Bomb Crank. Take the Mallet by the B2 stairs and cross the north bridge. Save your Clear Data if prompted. WiiWare continues into Kain’s story; PSP and 3D return to tale selection.',
    ],
    bonusRoute: {
      title: 'After the Tale: Ceodore’s Challenge Dungeon',
      editions: PSP,
      intro: 'A Challenge Dungeon is an optional dungeon that opens after you finish a tale. Reload your Clear Data, enter the side room on the right of Mist Cave B1 and ask Challengingway to let you in.',
      steps: [
        'On B1, cross the bridge and take the upper path for a Dry Ether, then climb to the exit. On B2, save, take the X-Potion just beyond the room, and enter the gap between two rocks to the east for Hermes Sandals, a Bomb Core and a Great Bow. Take the south branch off the hidden path for a Mythril Sword guarded by Lamia. Return to the main path and use the southwest stairs.',
        'On B3, cross the bridge and go down to the south dead end. Walk through the wall for Fire Arrows and Vampire Fang. Go west to save, then head down to B4.',
        'Put both fighters in the back row against Adamantite Golem. Cast Slow and Protect, Defend through its three close-range strikes, then use Cross Slash while it recovers. The prize chest sends you back to Challengingway and has a different reward on repeat runs, such as the rare ore Adamantite, Mythril gear, a Flan Ring or items that raise stats. Save any Adamantite you find.',
      ],
    },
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
        location: 'Mist Cave B2, in the hidden room off the north bridge',
        category: 'adamantite',
      },
      {
        id: 'tail-blue',
        name: 'Blue Tail (Optional)',
        location: 'Mist Cave B1 — rare drop from a lone Thunder Dragon during Full Moon',
        category: 'tail',
      },
      {
        id: 'llh-01',
        name: 'Lustful Lali-Ho #1',
        location: "Baron Town — Cid's house, top-left bookcase",
        category: 'lali-ho',
      },
    ],
    inlineEnemies: ['Thunder Dragon', 'Tunneler', 'Goblin'],
    boss: {
      name: 'Tunneler',
      hpNote: '7,000 HP (2D)',
      weaknesses: 'Lightning and Water. Cross Slash also works well.',
      moonAdvice: 'Waning Moon boosts Attack by 25%, which makes Cross Slash stronger.',
      strategy: [
        'Use Spider Silk, then have Ceodore and the [[SPOILER:Hooded Man|Kain Highwind]] use Cross Slash together.',
        'Save Awaken for later in the fight when Ceodore is low on HP. Keep the [[SPOILER:Hooded Man|Kain Highwind]] healthy so they can keep using Cross Slash.',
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
    moonTip: 'Full Moon makes Rydia’s Black Magic 25% stronger. Use it to defeat Trap Doors before they cast Ninth Dimension.',
    cutoffWarning: 'You cannot return to the Underworld after leaving. Explore Sylph Cave and finish any forging with Kokkol first. On your way out of the Sealed Cave, remove Calca and Brina’s gear before reaching the entrance hall.',
    systemIntros: [
      {
        title: 'Eidolons',
        body: 'Eidolons are creatures Rydia can call in battle with Summon. Some enemies, like Goblin, can drop an item that teaches her a new summon.',
      },
    ],
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Collect Kokkol Ore and forge equipment, explore both branches of Sylph Cave, and survive the Sealed Cave before taking the Falcon to Agart.',
    steps: [
      'Circle Feymarch’s upper level clockwise for two Potions, a Tent and a Phoenix Down. One step east of the Phoenix Down chest, walk north into the shadows to find a hidden portal. Open the four chests below for Ice Rod, Dry Ether, 500 gil and Hi-Potion, then ride the pad back. Step onto the regular pad near the Ether chest from below to reach that chest.',
      'On the middle level, save in the house beside the inn. Find Kokkol Ore #1 in the unmarked library down the stairs west of the shops. In 3D it is in a chest; in 2D, stand one step north of the basement pad, face west and check the bookcase. Ride the basement pad to the royal chamber, talk to both statues and leave via the upper level’s exit pad near the start.',
      'In Passage of the Eidolons B3, enter the wall east of the arrival pad for an Ether. Loop south for two Potions and walk into the east wall beyond the second chest for 500 gil, Phoenix Down and Tent. On B2, save on the right. Take the left branch north for Eye Drops and the southeast branch for Bronze Hourglass before going up the southwest stairs.',
      'On B1, take the east branch for an Ether and the northeast path for a Decoy. The hidden passage by that chest has a Feathered Cap. To try for the Goblin summon, fight packs of four Goblins here or packs of three on Sylph Cave B2. Leave by the northwest exit so Luca can rescue Rydia.',
      'Talk to the king at Dwarven Castle, then search the East Tower. Take a Hi-Potion on 1F, look around the pots for 600 gil and check the armor for Kokkol Ore on 2F, then take Iron Shield, Ether, Silver Apple and Phoenix Down on 3F. Cross the roof to the West Tower. Check the lower pots on 2F for a Bomb Crank and walk through the false walls on 3F for Spider Silk, Soma Drop, Potion and Hermes Sandals.',
      'Check the pot by the inn for 500 gil. In the basement below the armor shop, inspect the infirmary desk for Kokkol Ore and the pots for two Potions and Warrior’s Clothes. Ask the dwarf to open the base passage. Take Phoenix Down, Tent and Bacchus’s Wine, then check the middle suit of armor on the lower level for another ore. Heal at the west pot and use the cave exit for a shortcut back. Buy Iron gear for Luca and a Crescent Axe if you want to upgrade one early.',
      'Board the Falcon to recruit Calca and Brina. In 2D, search for Bands outside the castle’s west cave. Combine Rydia’s Black Magic and Luca’s Attack for Lightning Brain Buster, Jive and Dance for Calca and Brina, or add Luca’s Analyze to Jive and Dance for Go! Calcabrina! In 3D, fight battles with the right characters in the party instead.',
      'In Tomra, check the inn firewood for Bacchus’s Wine and the pot to the left of the weapon counter for Phoenix Down. From in front of the counter, walk through the east wall and check the armor for Kokkol Ore. Look in the pot outside the northwest storehouse for another ore, then check the southwest pot inside for a Potion. Slip below the row of pots to the east wall for a third ore. Buy a Dagger for every Dancing Dagger you plan to make. A Wizard’s Hat or Silver Armlet may also help.',
      'Find Kokkol’s Forge east of Tomra. Check the fireplace for Kokkol Ore, the pots to its right for a Hi-Potion and the upstairs bookcase for Angel’s Clothes. You can have eight ores by now: one from Feymarch, three from Dwarven Castle, three from Tomra and one here.',
      'Give Kokkol a Dagger and three ores to make a Dancing Dagger. Rydia or Brina can use it from the Items menu in battle to deal damage without an element. A Crescent Axe and three ores make a Battle Axe, and a Battle Axe and four ores make a Tomahawk. You can save three ores by taking the free Battle Axe on Sealed Cave B2. Sylph Cave and Sealed Cave B3 each have two more ores.',
      'For the north side of Sylph Cave, go east on B1 for Spider Silk and a Potion, then take the south stairs. From B2, turn east to reach B3. Walk through the wall west of the steps for Echo Herbs and Phoenix Down, then east from those chests for Clown’s Clothes. Return to the same steps and go through the opposite wall to a B2 landing with Ether and Tent.',
      'Drop through the hole for Hi-Potion, Bronze Hourglass and 800 gil. Go north through the west wall to find a portal and four chests with Horned Helmet, Mythril Knife, Ether and Hi-Potion. Take the exit pad and re-enter the cave for the other side.',
      'To explore the south side of Sylph Cave, go south from the first B2 split to return to B1. Walk through the east wall north of the save point for 500 gil. Take the west branch for a Dagger, then the nearby stairs for a Phoenix Down. At the next fork go right and up for a Hi-Potion and a Silver Armlet.',
      'Back on B2, follow the north path and walk east through the wall for Kokkol Ore before heading down. On B3, follow the path to the house and check the pot on its right for more ore. Take Mage’s Robe and Healing Rod inside and leave through 2F. The Sylphs here are turned to stone; there is no summon to pick up in this cave.',
      'At the Sealed Cave, have Luca speak to the door. On B1, take the right rope for a Potion, then enter the door next to it for Echo Herbs and Ether. Cross the west rope for Potion and Tent. Beat the north Trap Door for Mage’s Clothes, then go down the south passage.',
      'Trap Doors pick a target and cast Ninth Dimension. They can also call another monster when low on HP. Cast Stop if it works, or defeat them quickly with Thundara and Luca’s attacks. In 3D, defeat at least one Trap Door before it summons anything for the Bestiary. Let the first door east of the first save room summon Goblin Captain and the second northern door from the right summon Sorceress.',
      'On B2, take the left rope for a Gold Needle and the east bridge for a Phoenix Down. Check the north rooms from east to west: an empty room, a guarded Battle Axe, Bomb Fragment with Zeus’s Wrath and Bomb Crank, a Hi-Potion, a guarded save room, and Bronze Hourglass with Potion. Take the Battle Axe and four ores back to Kokkol if you want Tomahawk now. From the last door, head south, take the Ether through the arch, then go downstairs.',
      'On B3, take Cottage and Phoenix Down at the landing and check the skeleton in the side room for Kokkol Ore. Go outside and east for a Hi-Potion. Defeat the door inside the side room, then follow its hidden path East → South → East to Horned Armor. Climb down the north rope, go east for Gold Needle and Dry Ether, and check the southeast crate for ore.',
      'Take the west stairs to the B4 save room, then circle the pit to B5. Cross the bridge and take the crystal. When Demon Wall attacks on your way out, cast Slow. Use Bio, spells like Thundara, Luca’s Big Throw and Brina’s Dance, which can cast Haste.',
      'On the way back, save and remove Calca and Brina’s gear before entering the Sealed Cave entrance hall, or they take it with them. When you fight the dolls on the Falcon, Rydia can only Defend. Keep Luca in the back row with Tomahawk. Slow the dolls or attack them one at a time, then head to Agart.',
    ],
    pickups: [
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
      hpNote: '8,000 HP (2D)',
      weaknesses: 'No elemental weakness, but Slow buys you time.',
      moonAdvice: 'Full Moon makes Rydia’s Black Magic 25% stronger.',
      strategy: [
        'Use Slow or Spider Silk right away to delay the wall.',
        'Have Luca use Big Throw or Attack while Rydia casts her strongest Black Magic. You can also use Lightning Brain Buster with both of them.',
        'Keep Phoenix Downs handy in case the wall gets close enough to use Crush Down.',
      ],
      rewards: 'Take the crystal out of the Sealed Cave and return to the surface.',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-04',
    order: 4,
    taleId: 'rydia',
    taleLabel: "2. Rydia's Tale",
    title: 'Agart Village, Agart Mine & the Doll Repair',
    area: 'Agart Village, Agart Mine and the Falcon',
    moonTip: 'Green Dragon can appear under Waning Moon on the lower floors. It rarely drops a Green Tail.',
    cutoffWarning: 'Get every repair part for Calca and Brina before returning to the Falcon with the Agartite and talking to Luca. If you miss the repair now, the two never rejoin the party.',
    editionDelta: {
      remake3d: 'Agart Mine skips the old B3. The required Quarto Puppet fight on the way back gives you both Mythril Springs for the repair.',
      psp2d: 'You need one Mythril Spring, one Mythril Bolt and one Mythril Nut. The Spring is at B4; Quarto Puppets in the empty B4 room drop the Bolt and Nut during Waxing Moon.',
    },
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary: 'Find Agartite in Agart Mine. On the way back, gather the parts to repair Calca and Brina before returning to the Falcon.',
    steps: [
      'In Agart, check the grass on the west side of the pond for a Potion. Buy items that cure status effects and a Rune Armlet for Rydia if needed. Enter the nearby mine and go down the six ledges on B1, opening the chests for Hi-Potion, Remedy and Arctic Wind.',
      'On B2, cross the east bridge to a pot that restores HP and MP for free. Take the X-Potion in the room south of the pot and the Cottage beyond the east stairs, then head down.',
      in2d('On B3, take the south dead end for Phoenix Down. Go back for the northeast branch to Decoy and the curved south path to Plate Armor. At the last T-junction, go north to save, then go south to B4.'),
      'On the deepest floor, take the east and then northeast path from the first fork for Mythril Gloves. The south and then east path takes you to a pot with Dry Ether. Go back to the fork and head north. The west path has a Remedy, the northeast path has a side room, and the east path leads to a second fork.',
      in2d('At the second fork, take the southeast path to find a Mythril Spring in a pot. Go back to the side room northeast of the Remedy, and use a Tent or Cottage until Waxing Moon. Fight pairs of Quarto Puppets there until you have both the common Mythril Bolt and the rare Mythril Nut. Stop or Toad limits their attacks.'),
      in3d('Pick up Adamantite in the rock room on B3 before fighting Agartoise. If you see a Mystery Egg here, hit it to record the other Green Dragon entry in the Bestiary.'),
      'From the second fork, go north and save. The northwest path has a Circlet. The northeast path leads to Agartite and Agartoise. Use Spider Silk, then have Luca attack while Rydia waits. When Agartoise gathers fire, stop physical attacks so it does not counter with Blaze. Put the fire out with Blizzara, Blizzard or an Ice item, even if it deals no damage. Resume attacks once the flames are gone.',
      in3d('On the way back, defeat the two Quarto Puppets on B2 to get both Mythril Springs. You do not need to wait for a particular moon phase.'),
      'Warp out if you already have every repair part, or retrace the route through the mine. Check your inventory before boarding the Falcon with Agartite: this is your last chance to secure the repair. Deal damage in the first Titan fight, then stay alive in the second until Earthquake puts both characters at 1 HP. Let the rescue scene play and save your Clear Data.',
    ],
    bonusRoute: {
      title: 'After the Tale: Rydia’s Challenge Dungeon',
      editions: TWO_D,
      intro: 'Challenge Dungeons are optional dungeons that open after you finish a tale. Reload your Clear Data and speak to Challengingway in the house behind Agart’s inn. Keep any Adamantite you win; this rare ore buys better gear later.',
      steps: [
        'On 1F, cross the bridge and fight the middle entrance door. At the next three doors, go left for Chain Whip and right for three lanes with Demon Walls. The symbol between candles in the middle lane is a dead end. Its west door may open on a later run for a Mythril Helm. In the right lane, fight only the middle Trap Door and Demon Wall to reach the save room.',
        'On 2F, turn right at the first wide room, then left for Ether or right and straight for three chests. Three Flamehounds guard the Mythril Shield; the other chests hold X-Potion and Light Curtain. Go back to the first wide room and take Left → Right → Middle → Straight to the north chamber. Use the south door on the west side for a Bronze Hourglass. Fight the rightmost Demon Wall to reach the save point.',
        'On 3F, count the ropes from west to east across the map. The safe ropes on the three banks are 2 and 4; 9, 12 and 13; then 17, 20 and 24. From the entrance, take the right bridge and leftmost rope up, or the left bridge and middle rope up. The center island holds Spider Silk, Remedy and Cottage.',
        'At the top of 3F, go northwest for Mythril Armor and cast Sleep on the Mad Ogres guarding it. The middle stairs lead to the Polymorph Rod; cast Fira on the Skulldiers first. Beat the northeast Demon Wall to reach the exit and save.',
        'On 4F, defeat exactly two Minion Gobbies. Leaving one alive keeps Bossy Gobby from repeatedly casting Curaga and other spells to strengthen himself. Use Bio and Luca’s attacks on Bossy Gobby, then defeat the last minion. Open the prize chest for a chance at Adamantite or other gear and return to Agart.',
      ],
    },
    pickups: [
      {
        id: 'pk-rydia-calca-brina',
        name: 'Calca & Brina Repaired',
        location: 'Find the parts in Agart Mine before bringing the Agartite to the Falcon.',
        missable: true,
        category: 'character',
      },
      {
        id: 'adam-02',
        name: 'Adamantite #2 (3D)',
        location: 'Agart Mine B3 — rock room',
        category: 'adamantite',
      },
      {
        id: 'tail-green',
        name: 'Green Tail (Optional)',
        location: 'Lower Agart Mine — rare drop from a lone Green Dragon during Waning Moon',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Quarto Puppet', 'Green Dragon', 'Agartoise', 'Titan'],
    boss: {
      name: 'Agartoise',
      hpNote: '6,000 HP (2D)',
      weaknesses: 'Ice cancels the fire charge. Physical attacks during the charge trigger Blaze.',
      moonAdvice: 'Full Moon makes Blizzara stronger, but you can cancel the fire charge in any phase.',
      strategy: [
        'Slow it and use Luca’s attacks while it is uncharged. Keep Rydia ready to cast when its fire charge starts.',
        'While the charge lasts, stop Luca’s attacks and use Blizzara, Blizzard or an Ice item to dispel it before resuming. Collect all repair parts before boarding the Falcon.',
      ],
      rewards: 'Agartite',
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
    moonTip: 'Waning Moon makes both Attack and Kick 25% stronger. Kick counts as an attack, not a special ability.',
    tags: ['Base Story'],
    summary:
      'Loot both towers and the throne room in Fabul, train Ursula at Mt. Hobs, and descend the west slope to the Impact Crater approach.',
    steps: [
      'Beat the three training monks and talk to the former king by the throne room. Return to the previous hall, go around the side and head south onto the terrace. In the West Tower, check the pots for Hermes Sandals, two Potions and Phoenix Down. In the East Tower, look in the leftmost bed on 1F for Lustful Lali-Ho #2, a pot on 2F for Bacchus’s Wine and 3F for a Hi-Potion.',
      'Take the Bomb Fragment on the west side of the throne room and step on the round switch to the east. Inside the passage, take Potion, Tent and 500 gil. Save at the inn and give Anderson and Brown Feathered Caps, Iron Armlets and spare claws. Save Ice and Lightning Claws for the crater.',
      'On the East Slope of Mt. Hobs, take the Potion to the west, then double back past the fork for another Potion. Cross the west bridge to the tunnel. Follow the uphill trail, taking the east branch for a Tent and the chest by the exit tunnel for a Potion.',
      'At East Vista, cross west and go north to reach the east branch with a Tent. Take the southwest path for a Hi-Potion, then cross the north bridge. Go east past the save point to take a Phoenix Down, then go back, take the west route and head north into the summit tunnel.',
      'On the summit, take Maiden’s Kiss and go down the steps. Use Ursula’s Kick against the three Domovoi and heal her before Mom Bomb. Attack until Mom Bomb swells, heal with Chakra or items, then choose Defend before she explodes. Use Kick or regular attacks on the three Bombs and three Gray Bombs. Take the Hi-Potion below the steps and leave by the west tunnel.',
      'At West Crossing, follow the south path around and up for Kenpo Gi. Give it to Ursula and move her to the front row once she can handle it. Return to the main westbound path and take the short West Slope path to West Vista for Potion, Phoenix Down, Decoy and Hi-Potion. Back on West Slope, buy supplies from Namingway to the east and take Power Armlet from the west chest. Exit west to the Impact Crater.',
    ],
    pickups: [
      {
        id: 'llh-02',
        name: 'Lustful Lali-Ho #2',
        location: 'Fabul Castle — East Tower, bottom floor, leftmost bed',
        category: 'lali-ho',
      },
    ],
    inlineEnemies: ['Mom Bomb', 'Goblin'],
    inlineShops: [
      {
        shopName: 'Fabul Castle Armory & Provisions',
        location: 'Fabul Castle — 1F Courtyard',
        items: [
          { name: 'Bronze Breastplate / Iron Armlet', price: 'Regional stock', note: 'Helps Ursula take less damage from physical attacks' },
          { name: 'Elemental Claws (Fire / Ice / Lightning)', price: 'Regional stock', note: 'Exploit weaknesses on Mt. Hobs & Impact Crater' },
          { name: 'Hi-Potion / Cottage', price: 'Regional stock', note: 'Essential before Impact Crater Red Dragon farming' },
        ],
      },
    ],
    boss: {
      name: 'Mom Bomb',
      hpNote: '11,000 HP (2D)',
      weaknesses: 'Use Kick to hit all six smaller bombs after she splits.',
      moonAdvice: 'Waning Moon boosts Attack and Kick by 25% for both parts of the fight.',
      strategy: [
        'Have Yang use Focus and then Attack while Ursula deals damage. Stop to heal as soon as Mom Bomb swells.',
        'Choose Defend before she explodes. Then use Kick to clear all three Bombs and three Gray Bombs.',
      ],
      rewards: 'The path to the Impact Crater opens.',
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
    moonTip: 'Under New Moon, a lone Red Dragon on the crater floor can drop a Red Tail. Aim for Lv. 30 or higher if you want to try this fight.',
    cutoffWarning: 'In 3D, defeat the Captain before the Baron Marines when defending Fabul. The Captain runs away if both Marines fall, and you will miss Bestiary entry #38.',
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary: 'Explore the crater, return to defend Fabul and look for Palm Oil on Adamant Isle.',
    steps: [
      'Give Yang, Ursula and Anderson one Ice Claw and one Lightning Claw each to handle the enemies in the water. Keep Brown in the back row if you are short on claws. On the Upper Wall, jump down at the orange rock to the east, head west for a Maiden’s Kiss and jump down again. The far east rock leads to the next area.',
      'On the Middle Wall, go west down the slope and jump west for a Tent. Return to the slope and take the southeast rock, then jump east and climb to a Headband. Go back to the ledge with three rocks, jump southwest and take the west rock to save. Take the east rock to move on. Jump via the lower east rock pair to get Metal Knuckle, then continue east, take the south slope and jump to the Lower Wall.',
      'On the Lower Wall, head west for Antarctic Wind and jump down. Loop around and jump up from the west for Silver Armlet. Jump down again, loop south and east for Faerie Claws, then take the south rock. Head all the way west to the crater floor.',
      'On the crater floor, jump west and inspect the grave. Pick up Adamantite here in 3D. A lone Red Dragon can drop a Red Tail under New Moon, but come back stronger if it is too tough. Jump across the water south of the grave, head north for a Hi-Potion and take the next rock outside. Return to Mt. Hobs, where the summit scene sends you back to Fabul.',
      'In Fabul’s throne room, you fight the Captain and two Baron Marines twice, with other groups between them. In 3D, defeat the Captain first both times. Avoid Kick if it would defeat the Marines before him. When Ursula fights [[SPOILER:Kain?|Dark Kain]] alone, use Chakra and items to keep her alive until Yang joins. Then board the ship and defeat the Sahagins and Splashers on the way to Adamant Isle.',
      'Save in the ship’s cabin and buy stronger gear. As Ursula, take the northeast fork for Cottage and Phoenix Down, then head south to the next fork. The southeast path has a save point and the north path leaves this area. As Yang, heal at the pot, take the Hi-Potion to the east and Silver Breastplate to the west, then head north.',
      'The next time you control Ursula, enter the northwest dead-end wall for a Remedy. From the X-shaped fork, go northeast through the east wall for Hermes Sandals. Return to the fork, head southeast, turn west for a Hi-Potion, then leave to the southeast. As Yang, take the northwest branch for a Green Beret and look east of the southern exit for a Bomb Crank.',
      'In the forest maze, take the first east exit. Check south and east of the save-point junction for a Cottage. Leave east, take the north path for a Phoenix Down, then go south and east for Hell Claws. Go back through the upper west exit and head west twice into the clearing with a Rune Armlet. Take the southeast exit and turn south for a Bronze Hourglass. Leave west twice, save north of the next exit, and follow the last path north to the palms.',
      'Regular attacks barely hurt Adamantoise at first. When the scene leaves Ursula on her own, use her new Tenketsu to expose its weak spot. After Yang joins, use Five Star Crimson Palm to damage and slow the boss. In 2D the commands are Yang’s Attack and Ursula’s Tenketsu. Twin Wing Frenzy opens after the fight. Return to the ship and save your Clear Data.',
    ],
    bonusRoute: {
      title: 'After the Tale: Yang’s Challenge Dungeon',
      editions: TWO_D,
      intro: 'Reload your Clear Data and speak to Challengingway in Fabul’s inn. You enter with Yang and Ursula.',
      steps: [
        'Each chamber starts with a guarded chest. Clear the hallways, then take the left door to leave or the right door to keep going. Chambers 1 and 2 have one and two required hallways and mostly give supplies. Chambers 3 and 4 have four and six. Bring Ice Claws for Flamehounds, and level up in Chamber 2 or 3 if needed.',
        'Look for rare rewards in Chamber 3 and in Chamber 4’s last chest. These do not repeat: Adamantite, Black Belt Gi, Black Cowl, Cat Claws, Chakra Headband, Hell Claws, Hyper Wrist, Rose Twine Dress, Elixir, Silver Apple and Soma Drop. X-Potions may repeat. Mad Ogres can also drop Giant’s Gloves and Coeurls can drop Cat Claws.',
      ],
    },
    pickups: [
      {
        id: 'adam-03',
        name: 'Adamantite #3 (3D)',
        location: 'Impact Crater — Floor',
        category: 'adamantite',
      },
      {
        id: 'tail-red',
        name: 'Red Tail (Optional)',
        location: 'Impact Crater Floor — rare drop from a lone Red Dragon during New Moon',
        category: 'tail',
      },
      {
        id: 'pk-yang-five-star',
        name: 'Five Star Crimson Palm (Band — Yang & Ursula)',
        location: 'Adamant Isle Forest — use Ursula’s Tenketsu against Adamantoise first',
        category: 'band',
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
      weaknesses: 'No special weakness. Have Yang use Focus and then Attack.',
      moonAdvice: 'Waning Moon boosts Attack by 25%. Yang and Ursula can win in one or two rounds.',
      strategy: [
        'Attack the Captain first. If you defeat both Baron Marines before him, he runs away.',
        'In the duel afterward, have Ursula heal herself with Chakra until Yang joins.',
      ],
      rewards: 'Bestiary entry #38 in 3D.',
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
      'Use Full Moon for 25% stronger Black Magic. Have Palom use Bluff before casting his strongest spell.',
    cutoffWarning:
      'Open the chest in the King’s Bounty dressing room and answer No when Leonora asks about Lustful Lali-Ho #3. Buy Queen’s Whip for 6,800 gil from the right dressing room in Queen’s Bounty. It is the only whip Leonora can equip for Call Me Queen.',
    editionDelta: {
      remake3d:
        'The three pub passes cost 2,500, 5,000 and 10,000 gil, for a total of 17,500 gil. They get you into the room with the Black Tail chest. Queen’s Whip costs a separate 6,800 gil.',
      psp2d:
        'The three pub passes cost 10,000, 50,000 and 99,999 gil, for a total of 159,999 gil. The Black Tail chest is optional; there is another way to get the tail later.',
    },
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Help Leonora learn spells in the Tower of Trials. Then look for Lustful Lali-Ho #3, Queen’s Whip and the Black Tail at Troia Pub.',
    steps: [
      'In Troia, swim north in the east pond and walk west through the trees into the hidden grass. Pick up Dry Ether, 1,000 gil, Ether and Decoy. Go downstairs in the northeast house and walk through the southeast wall of the pen. Speak to the chocobos and their keeper for an Ether.',
      'In Troia Castle, take the middle stairs in the right wing and step on the floor switch. Open all eight chests for two Potions, Antidote, Echo Herbs, Gold Needle, Maiden’s Kiss, 300 gil and Phoenix Down.',
      'After meeting Leonora, take a yellow chocobo south through the shallows to the southern path and cross to the Tower of Trials. If Leonora dies while learning spells, revive her before ending a lesson. Use the trial spells even when the first cast fails.',
      'Tower 1F–2F: use Fire? on Fire Doll and Mini Red to learn Fire. On 1F pick up Ether by the opening path, use the recovery pot, then take the side room’s Gold Needle and Echo Herbs. On 2F take Phoenix Down and Echo Herbs at the fork, then clear the group of Mini Reds at the stairs.',
      'Tower 3F–4F: use Blizzard? on Blizzard Doll, then Mini Blues on 4F. On 3F take the south spur for Phoenix Down, then turn east and take the south room for Holy Arrows and Tent. Use the pot west of the down stairs. On 4F follow the main path past the Ether and defeat the Mini Blues to keep Blizzard.',
      'On 5F, cast Thunder? on Thunder Doll and take the Healing Staff to the south. Use the recovery pot upstairs and take the side path for Tent and Echo Herbs. On 6F, give the nearby Sage’s Miter to Leonora. Cast Thunder? on all three Mini Yellows to finish the lesson.',
      'Tower 7F: enter the west switch room and step on southwest, southeast and northeast floor switches (northwest resets them). Open Remedy in southwest and Hermes Sandals and Cottage in southeast. Enter the northeast room and follow the secret corridor at its floor crack through to the northwest room for Dry Ether, Decoy and Sage’s Surplice. Retrace the tower to Troia. The pub detour below is optional but contains items unavailable later.',
      'At Troia Pub, buy the Member’s Writ from the woman at the entrance (2,500 gil in 3D, 10,000 in 2D). Talk to the person at the north wall to open the passage into King’s Bounty, then watch the show.',
      'Open the chest in the upper-right dressing room for Lustful Lali-Ho #3. Answer No when Leonora asks about it to keep the magazine. Buy the Member’s Card from the dancer (5,000 gil in 3D, 50,000 in 2D).',
      'Open the southeast passage to Queen’s Bounty and watch the show. In the right dressing room, buy Queen’s Whip for 6,800 gil. Leonora needs that whip to use Call Me Queen later.',
      'To get the Black Tail now, buy the VIP Card in the left dressing room (10,000 gil in 3D, 99,999 in 2D). Enter the VIP bar by the east desk and open the chest. It always holds a Black Tail; keep it for later.',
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
        editionNote: 'The only whip Leonora can equip. Keep it for Call Me Queen.',
        category: 'key-item',
      },
      {
        id: 'tail-black',
        name: 'Black Tail (VIP Pub Chest)',
        location: 'Troia Pub — VIP Room exit chest (17,500 gil total in 3D / 159,999 gil in 2D)',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Thunder Doll', 'Ricardo Mage'],
    inlineShops: [
      {
        shopName: "Troia Pub — King's & Queen's Bounty VIP",
        location: 'Troia Town — NW Pub Secret Passages',
        items: [
          { name: "Member's Writ", price: '2,500 gil (3D) / 10,000 gil (2D)', note: 'Opens King’s Bounty and the room with Lustful Lali-Ho #3' },
          { name: "Member's Card", price: '5,000 gil (3D) / 50,000 gil (2D)', note: 'Unlocks Queen’s Bounty' },
          { name: "Queen's Whip", price: '6,800 gil', note: 'Required for Leonora’s Call Me Queen Band' },
          { name: 'VIP Card', price: '10,000 gil (3D) / 99,999 gil (2D)', note: 'Unlocks guaranteed Black Tail chest' },
        ],
        editionNote: '3D dramatically lowered Troia Pub pass costs from 159,999 gil down to 17,500 gil.',
      },
    ],
    boss: {
      name: 'Thunder Doll',
      weaknesses: 'Use Leonora’s Thunder? so she learns the spell before you finish the fight.',
      moonAdvice: 'Full Moon makes Palom’s spells 25% stronger. Let Leonora finish her lesson first.',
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
      'Full Moon makes Palom’s Black Magic 25% stronger. It helps when using Fira to fight Mindflayers and when using Particle Bomb.',
    cutoffWarning:
      'The Mindflayer summon only drops in the northeast room of Lodestone Cavern B2 during Palom’s Tale. Keep a save from before the end of the tale and do not move on until you have it. You need it for the 3D achievement “Say Hello to My Little Friends.”',
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Escape through Troia Waterway, pick up the Mindflayer summon in Lodestone Cavern and learn Particle Bomb before leaving the cavern.',
    steps: [
      'Troia Castle escape: rest in the infirmary, go to the Epopts’ room and approach the Crystal. In the escape tunnel turn south; between the two stairs enter the west wall for Ice Arrows and Cottage. Save, stock items with the merchant and take the Waterway stairs.',
      'Waterway B1: go into the water, north under the bridge and up to the west fork. Take the south route for Hi-Potion on the high platform and wade south then east to Lightning Arrows and Great Bow. Return to the fork and cross west for Heavenly Wrath; the south exit is beside a free HP/MP pot.',
      'Waterway B2: hug the east wall from the first bridge for Hi-Potion and Arctic Wind. Return and cross south twice; take Ether on the east island and follow the south loop for Remedy, Bacchus’s Wine and Phoenix Down. Cross north then west, drop into the water and pass north under the bridge, then go east across the island to the save point and stairs.',
      'Waterway B3–B4: take Tent on the northeast ledge and Rune Armlet over the north bridge. Enter the water and walk between two rocks in the east wall for Echo Herbs, Lilith’s Kiss and Cottage; follow the water northwest and then east to the Spider Silk at its end. On B4 take the east Phoenix Down and west Ruby Ring; wade east then north to the exit. Use tier-two magic on the Ricardo Mages and Lamages.',
      'Resupply in Troia: two extra merchants appear after the escape. Psycho Spiral, Sage’s Miter/Surplice and Rune Armlet are useful upgrades. Take a black chocobo from the northern forest and land by Lodestone Cavern. Use robes and nonmetallic weapons rather than equipment that locks your turns in the magnetic field.',
      'Lodestone B1–B2: B1 has Hi-Potion and a free HP/MP pot across the east bridge. On B2 collect the two Ethers and check the northeast side room for Circlet and the only farmable Mindflayer summon drop. Use Fira or Bio (Palom learns Bio at Lv 30 in 2D), recover at the pot, and keep a pre-clear save until you have the item.',
      'Lodestone B3–B5: visit the B3 recovery/shop room for Polymorph Rod. At B4 let Leonora guide you through the fog to the lower stairs. On B5 the west bridge leads to Mage’s Robe. From the east platform walk due north over an invisible bridge to Hermes Sandals. Return west to the far ledge for Hi-Potion; step north off its northeast spur over another invisible bridge and turn east for Soma Drop. Collect 3D Adamantite on B5 before returning upstairs.',
      'Cross east to the save room and check around the outside wall for Dry Ether. Cast Slow on Dark Elf and use Fira or Bio. When Dark Dragon appears, heal and cast Shell until Shiva steps in instead of spending all your MP. Use Particle Bomb once it becomes available. Get through the scene with [[SPOILER:Mysterious Girl|Maenad]], then save your Clear Data.',
    ],
    bonusRoute: {
      title: 'After the Tale: Palom’s Challenge Dungeon',
      editions: TWO_D,
      intro: 'Reload your Clear Data and speak to Challengingway in northern Troia. You get three random floors and then the last floor. Follow the directions for the floor you are on.',
      steps: [
        'Bridge: take the east bridge for a Decoy, the south branch for Bestiary and the east ledge with crates for Dry Ether. From that ledge’s junction, go South → West → South → East across the lower bridges. Take the White Fang north of the stairs.',
        'Convoy: cross the first ship from west to east for Gaia Drum. The southeast path has Cross and Gold Needle. The northeast path reaches an Ether on the large ship. The lower east bridge leads to Bronze Hourglass. Take the upper east bridge by way of the north ship to reach the exit stairs.',
        'Flan: use Fire against the puddings. Check the furnished room’s pot for Ether and the cracked south wall for Bomb Crank. At the north dead end, go west through the crack, then through the upper east wall to the clock for Elixir. Walk through the wall just south of that passage to get back west. Leave south and then west to the hall with pillars. Use its northwest wall passage for 5,000 gil and head southeast to the stairs.',
        'Flashback or Restorative: the blue tile heals you, the white pad offers to let you leave, and the north door goes to the next floor.',
        'Magic: circle around to the north hall. Take the east branch for Mythril Staff and the long west loop for Soma Drop and the stairs. Maze: find the northwest healing pot and follow the upper path all the way east. From the next junction, go South → East → North → East to the stairs.',
        'Mountain: pass under the bridge and go up the stairs for 3,000 gil. Return below and follow the stairs and ledges around to the large bridge. Cross west, go south and up the stairs, then cross the long bridge to Mystic Veil. Go back over both bridges and exit east. Under Full Moon, you may meet the Gil Bird worth 9,999 gil. Use Slow and attack right away.',
        'Perplexion: go left and down for a Tent. Continue west and south for Coeurl Whisker. Head north from its chest for Unicorn Horn and south from the three rocks for a Potion. To reach the exit from the entrance, follow the right wall down, turn left at the gap, continue south and follow the bottom bend west to the southwest stairs.',
        'Strength: go straight north for Killer Bow. Weave behind the pillars for a Hi-Potion and check the crack in the east wall for Silver Hourglass. The first north passage west of Killer Bow leads out.',
        'Strongarm: go east for Phoenix Down, then take the north fork west for Lilith’s Kiss. Loop east and south to the east branch for Cottage and Silver Apple. Return to the south path and take its easternmost north branch to the exit.',
        'Town: look in the dead-end grass for X-Potion. Take the hidden passage that goes west then north in the northwest building and follow the street southeast to the healing well. Check the northeast grass for Blue Fang, the building east of it for Silent Bell, and the north pots for Spider Silk and Ruby Ring.',
        'Still in Town, walk through the wall west of the pots and follow the street north to Hermes Sandals and 6,800 gil. Take the eastern side road, then use the hidden south tunnel near the second well to get out.',
        'On the last floor, save and go around either side to speak to the hooded figure. Blade Dragon changes its weakness after each hit. Watch which two elemental spells it uses, then attack with the third element. Avoid physical attacks and Bio, which can make it counter with Venom Breath and heal itself.',
        'Use Slow, keep Shell up and have Leonora heal. The last chest returns you to Troia. Rewards vary and include Adamantite, Single Star, Wizard’s Rod and other mage gear.',
      ],
    },
    pickups: [
      {
        id: 'eid-mindflayer',
        name: 'Mindflayer Summon',
        location: 'Lodestone Cavern B2 — northeast room, only during Palom’s Tale',
        missable: true,
        category: 'eidolon',
      },
      {
        id: 'adam-04',
        name: 'Adamantite #4 (3D)',
        location: 'Lodestone Cavern B5',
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
      hpNote: '25,000 HP (2D)',
      weaknesses: 'Fire and Holy. Use Particle Bomb once you learn it.',
      moonAdvice: 'Full Moon boosts Black Magic by 25%. Use Bluff before Palom casts Fira or Firaga.',
      strategy: [
        'Wear robes and use nonmetal weapons. The magnetic field stops characters in metal gear from taking turns.',
        'Have Palom use Bluff and cast Fira while Leonora uses Cura and Shell. Use Particle Bomb when available.',
        'When Dark Dragon appears, heal after Dark Breath and stay alive until Shiva helps.',
      ],
      rewards: 'Completes Palom’s Tale (“The Mage’s Voyage”).',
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
      'Izayoi’s mission in the Tower of Trials runs under Waxing Moon and is the best place in the game to get the Cockatrice summon drop, because Cockatrices appear constantly in groups of three.',
    cutoffWarning:
      'In 2D (PSP / WiiWare), reload immediately if any of the Eblan Four falls during their solo mission — fallen ninjas are gone for the rest of the game! Save Gekkou for last and choose to hang back when he sees the [[SPOILER:Mysterious Girl|Maenad]] attacking Fabul’s monks, or Meteor kills him instantly. (In 3D, Continue lets you retry lost fights and Gekkou’s fatal choice was removed.)',
    editionDelta: {
      remake3d:
        'None of the Eblan Four can permanently die in 3D: Continue reloads right before a lost fight, and Gekkou’s fatal Fabul choice was removed.',
      psp2d:
        'Permanent death is active for all four ninjas. If anyone dies, they are lost for the rest of the game along with the 5-ninja Bands.',
    },
    tags: ['Base Story', 'Permanent Missable', '2D PSP / WiiWare', '3D Remake'],
    summary:
      'Pick up Lustful Lali-Ho #4 under Edge’s bed, hunt the Cockatrice summon drop with Izayoi, and bring all four ninja students safely home from their solo missions.',
    steps: [
      'In Eblan Castle’s West Tower, step back into the doorway and walk east through the wall for an Ether. On 2F, enter the west wall niche for hidden stairs down to a Phoenix Down, then climb to 3F and check under Edge’s bed for Lustful Lali-Ho #4. In the East Tower, enter the left wall on 1F for Eye Drops. On 2F, flip the switch by the stairs, walk south around the stairs for Ether, Potion and Antidote, and open the downstairs chest (Maiden’s Kiss) and upper chest (Phoenix Down).',
      'Play the four solo missions in this order: Izayoi → Tsukinowa → Zangetsu → Gekkou. Save Gekkou for last because his route has no town shop. Stock 30–40 Potions and Hi-Potions, and move shared armor (Green Beret, Shinobi Gear, Silver Armlet) back into your inventory before finishing each ninja’s mission so the next ninja can wear it. In 2D, save before every mission.',
      'Izayoi (Troia & Tower of Trials — Waxing Moon): check the top pot in Troia’s pub for an Ether, swim east and north to the hidden northwest grass (Potion, Ether, 300 gil, Hi-Potion), and walk through the southeast wall of the northeast house’s basement pen to speak with the chocobos and keeper for another Ether. Ride a chocobo south to the Tower of Trials. Jump up the wall; inside, take Ether, Crossbow and Bronze Hourglass near the healing pot, then climb to the six-chest room (two Potions, Ice Arrows, Tent, Eye Drops, Bronze Breastplate) and the upstairs Ether.',
      'Climb to the save room for Thorn Whip (keep Kodachi or Bow and Arrows if the whip misses too often) and reach about Lv. 15 for Heal Salve. Fight 3-Cockatrice groups here until the hidden Cockatrice summon item drops. Against Zu, cast Illusions on turn 1 so its physical dives miss (Entice can also confuse it) and heal with Heal Pill or Heal Salve. Before leaving the roof, walk behind the top of the tower for a hidden Hi-Potion (south) and White Fang (north), then board the ship.',
      'Tsukinowa (Mysidia & Mt. Ordeals — Full Moon): put Tsukinowa in the back row with a Boomerang for full-strength hits. Every chest on Mt. Ordeals is a monster-in-a-box fight — open all of them if you are completing the 3D Bestiary. Entrance: 2 Navy Moths (Hi-Potion; Gale wipes them) and Swordrat + 2 Spirits (Tent). Trail: 2 Navy Moths + 2 Larva (Hi-Potion) and Gargoyle + 2 Cliff Eagles (Green Beret). Crossing: west stairs 2 Zombies + Ghoul (Metal Boomerang — equip right away) and the ramp past the tunnel 2 Spirits + 2 Sky Pupils (Ether). Summit: east chest (Hi-Potion) and monument chest 2 Wild Bats + 2 Gargoyles (Shinobi Gear). Check the monument and ride a chocobo back to Mysidia.',
      'Zangetsu (Dwarven Castle & Mine Path — Waning Moon): take the Shuriken in the West Tower, Potion in the East Tower, and Emergency Exit in the east pot of the basement T-shaped pot group. Buy a Javelin if you want one, plus up to four Headbands for status protection later. On the Dwarven Mine Path, go down from the start to save. The west bridge holds Potion and Zeus’s Wrath; the south branch holds Maiden’s Kiss, Remedy, Cottage and Javelin; the lower loop holds Shinobi Gear and Heavenly Wrath.',
      'Follow the upper east branch of the Mine Path for Potion, Hi-Potion, two Ethers, a Trident on the north branch (Lightning spear — equip it), a Headband on the south bridge, and a healing pot to the northwest before the east exit bridge. Defeat Belphegor with two or three uses of Human Kite, or regular spear attacks.',
      'Gekkou (Impact Crater — New Moon): on the Floor, jump across the water rock for Potion and Crescent Axe (equip it). On the Lower Wall, jump up twice to the east for Maiden’s Kiss, then go west and north for Kenpo Gi (keep Shinobi Gear for speed), Steel Headplate and Shuriken. On the Middle Wall, take Power Armlet on the north ledge, Hi-Potion by the lower west rock, the save point by the east rock, and Tent and Ether up the higher ramps. On the Upper Wall, take Shuriken and Hi-Potion, then remove Green Beret and Power Armlet before the final jump rock.',
      in2d('When Gekkou sees [[SPOILER:Mysterious Girl|Maenad]] attacking Fabul’s monks, choose to hang back. Stepping in triggers an unavoidable Meteor that kills Gekkou permanently.'),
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
      weaknesses: 'Wind, bows, and Ninjutsu.',
      moonAdvice: 'Izayoi’s mission stays on Waxing Moon. Use Illusions to dodge physical dives.',
      strategy: [
        'Cast Illusions on turn 1 so Zu’s physical attacks miss.',
        'Wear it down with Blaze or Blitz and heal with Heal Salve or Hi-Potions.',
      ],
      rewards: 'Izayoi returns safely to Eblan.',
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
      'New Moon boosts Ninjutsu and ninja special skills by 25%. In the third area of Cave of Eblan, New Moon can also spawn a lone Behemoth (Lv. 30+ recommended) for a rare Purple Tail.',
    cutoffWarning:
      'In 3D, pick up the Adamantite in the upper section of Tower of Babil B3 before stepping up to Ifrit and the [[SPOILER:Mysterious Girl|Maenad]] on B5.',
    editionDelta: {
      remake3d:
        'Adamantite #5 is in the upper section of Tower of Babil B3. Pair Bands and 5-ninja Bands unlock automatically by fighting battles together.',
      psp2d:
        'With all five ninjas alive, choose Search for Bands and combine Edge’s Mug + Gekkou’s Shuriken + Izayoi’s Illusions + Zangetsu’s Human Kite + Tsukinowa’s Steal to learn Ultimate Art: Advent of Phoenix.',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Reunite Edge with his four students in the Tower of Babil, learn their team Bands, and escape after confronting Ifrit.',
    steps: [
      'In Cave of Eblan B1, walk east through the wall for a Hi-Potion, then east through the next wall and south for a Cottage. Cross west up the stairs for Mythril Gloves, then go south and loop west and north for Silver Breastplate before taking the southwest stairs. On B2, take Rune Armlet to the west and 500 gil to the southwest, then head to the Path to the Tower of Babil.',
      'In the first south section of the Path to Babil, get Hi-Potion, Cross Shuriken and a Hi-Potion behind the south secret wall. In the north section, take Emergency Exit, Echo Herbs and a Dry Ether through the east secret wall in the southeast. Switch to New Moon here (Lv. 30+ recommended) only if you want to hunt a lone Behemoth for an optional Purple Tail.',
      'In the second south section, open Ether, Hi-Potion and Phoenix Down, enter the east wall above the first rock for Hi-Potion and Silver Apple, then grab the west Cottage and east Potion, Remedy and Hi-Potion. In the final north section, enter the save room and go east above the rocks for a Soma Drop. Outside, climb the west stairs for Kogarasu (equip it on Edge) and check the west wall south of the exit for a Cottage.',
      'At Tower of Babil B1, examine the west wall at the top of the entry stairs to jump inside. B1 holds Hi-Potion, Great Bow, Battle Axe and an east Ether; forced battles reunite Tsukinowa (2 Belphegors — give him Mythril Gloves) and Izayoi (2 Flamehounds — give her Rune Armlet). B2 holds Cross Shuriken, a Potion on the south bridge and a Hi-Potion near the exit; forced battles reunite Zangetsu (3 Proto Clockworks) and Gekkou (2 Frostbeasts — give him Battle Axe). With all five ninjas together, unlock their pair Bands plus Wheel of Elements and Ultimate Art: Advent of Phoenix.',
      'On B3, take the Ether past the elevator; in 3D, also pick up Adamantite #5 in the upper section. On B4, go west and north for a second Kogarasu (give Kogarasu and Metal Boomerang to Edge and Tsukinowa so both hit at full strength from the back row) and a Tent to the northwest. Ride the elevator back to B3’s save room, then take the next elevator down through B4 to B5. On B5, head east down the long stairs for Chain Whip (for Izayoi) and grab the Hi-Potion on the middle bridge.',
      'Against [[SPOILER:Mysterious Girl|Maenad]] and Ifrit, aim your attacks at [[SPOILER:Mysterious Girl|Maenad]] — Ifrit cannot be defeated here — until Hellfire knocks the party down to B8. On B8, B7 and B6, every random battle is an unbeatable Ifrit: run away immediately or use Smoke! Grab the north Ether on B8, the north Phoenix Down on B7 and the east-bridge Elixir on B6 before escaping through the west door to the airship dock. Save your Clear Data.',
    ],
    bonusRoute: {
      title: 'After the Tale: Edge’s Challenge Dungeon',
      editions: TWO_D,
      intro: 'Reload your Clear Data and speak to Challengingway in Eblan’s inn. A visible timer starts at the 1F door — reaching the final chest in under 5 minutes gives the best shot at one-time rare prizes.',
      steps: [
        'If you open Monster-in-a-Box chests along the way (Ashura, Killer Bow, Black Belt Gi, Mythril Hammer, Black Cowl, Crimson Cherry, Chakram, Wind Spear), use an Emergency Exit once to keep that gear safely before doing fast timed runs.',
        'Speed route: on 1F, cross the south bridge, take the east-to-south bridge, and loop West → North → East to the exit. On 2F, take the south secret passage (not east) to skip all three forced fights: follow the southeast secret wall → east ledge passage → east-to-north secret hall, then take the middle east branch north to the exit. Use Smoke if Blood Eyes appear.',
        'On 3F, equip Headbands on everyone to block all of Malboro’s Bad Breath effects. Climb East → North → Southeast to the exit. On 4F, step on the east tile to heal HP and MP or the west tile to leave. Clear the battles in the throne room and on the last floor to open the chest (Adamantite, Blitz Whip, Flame Lance, Gaia Hammer, Goblin Mask, Kotetsu, Mist Wrap, Treasure Hunter, Wing Edge, Elixir, Silver Apple or Soma Drop).',
      ],
    },
    pickups: [
      {
        id: 'tail-purple',
        name: 'Purple Tail (Optional)',
        location: 'Cave of Eblan (3rd area) — rare drop from a lone Behemoth during New Moon',
        category: 'tail',
      },
      {
        id: 'adam-05',
        name: 'Adamantite #5 (3D)',
        location: 'Tower of Babil B3 — upper section',
        category: 'adamantite',
      },
      {
        id: 'pk-edge-advent-phoenix',
        name: 'Ultimate Art: Advent of Phoenix (Band — All 5 Ninjas)',
        location: 'Edge’s Tale (requires all 4 Eblan Four alive)',
        category: 'band',
      },
    ],
    inlineEnemies: ['Behemoth', 'Proto Clockwork', 'Ifrit'],
    boss: {
      name: 'Ifrit',
      weaknesses: 'Aim at [[SPOILER:Mysterious Girl|Maenad]] — Ifrit cannot be defeated here.',
      moonAdvice: 'New Moon boosts Ninjutsu by 25%, strengthening Ice Ninjutsu and Frozen Moon Dance.',
      strategy: [
        'Focus regular attacks and Frozen Moon Dance on [[SPOILER:Mysterious Girl|Maenad]] until Ifrit casts Hellfire to end the battle.',
        'During the escape from B8 to B6 afterward, run away or use Smoke in every random Ifrit battle while picking up the Ether, Phoenix Down and Elixir.',
      ],
      rewards: 'Completes Edge’s Tale (“The Pulse of Babil”).',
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
      'Waxing Moon boosts Porom’s White Magic by 25% and can also spawn a lone White Dragon on the overworld northeast of Mt. Ordeals for a rare White Tail.',
    cutoffWarning:
      'During the flashback, give permanent stat items like Soma Drop only to Porom, and remove Rydia and Palom’s gear before boarding the airship at Dwarven Castle.',
    editionDelta: {
      remake3d:
        'Adamantite #6 is on the Mt. Ordeals Summit, and Porom has no level cap.',
      psp2d:
        'Porom has a tale level cap; unequip temporary flashback allies before they leave so Porom keeps their gear.',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Play through Porom’s flashback with young Palom and Rydia, then climb Mt. Ordeals in the present day to bring Kain back to Mysidia.',
    steps: [
      'In flashback Kaipo, take the Potion from the top pot above the weapon shop and check Anna and Tellah’s graves. In Waterway Entrance South B1, grab Lightning Arrows and Crossbow to the north (equip them on Porom), a Tent to the southwest, a Wizard’s Hat in the water under the north bridge (for Palom), and Dry Ether, Hi-Potion and Phoenix Down inside the waterfall cave.',
      'On B2 South, take Maiden’s Kiss off the west water steps, an Ether west of the south stairs, save in the side room, and open Gaia Gear to the east. Take Tent and Thunder Rod on B3, Phoenix Down and Hermes Sandals (via the west secret wall loop) on B2 North, and Ether, two Maiden’s Kisses and Cottage on Entrance North B1. Aim for about Lv. 15.',
      'In the Underground Lake, open Hi-Potion and Ether on B2 and Hermes Sandals and Silver Armlet (for Porom) on B1. Approach the tentacles by the waterfall to fight Cooler Mammoth and four Cooler Leeches: Slow the group, hit Cooler Mammoth with about six Firas or Twincast, and defeat all four Cooler Leeches if you are filling out the 3D Bestiary.',
      'In Mist, check the southeast tree path for two Bomb Cranks, recruit Rydia, and walk through her fireplace for Silver Hourglass, Dry Ether, Cottage and a Soma Drop through the south secret wall — use the Soma Drop on Porom, never on a temporary ally! At Dwarven Castle, check the inn pot (1,000 gil), West Tower (2F Hi-Potion; 3F secret walls for Spider Silk, Dry Ether, Cottage and Hermes Sandals), East Tower (1F Hi-Potion; 2F Antidote; 3F Ether, Unicorn Horn, Bronze Hourglass and Tent) and the basement pots.',
      'In the Passage of the Eidolons, learn Thunderstorm with Rydia and Palom. Open Fire Arrows, a west-wall Ether and south Hi-Potion on B1; Hi-Potion, Cottage and the save point on B2; and Hermes Sandals, Sage’s Surplice (for Porom), Decoy, Echo Herbs, Hi-Potion and Dry Ether behind B3’s secret walls. Remove Rydia and Palom’s equipment before boarding the airship.',
      'Back in present-day Mysidia, outfit Porom and the White and Black Mages with Sage’s Miter, Sage’s Surplice and Rune Armlet (Wizard’s Hat on the Black Mage). Climb Mt. Ordeals: take Ether and Psycho Spiral at the Entrance, Sage’s Miter and Blinding Arrows at the Crossing, and save at the Summit (pick up Adamantite #6 here in 3D). Check the monument, walk back east across the bridge into the undead ambush, and let Kain rescue and join you.',
      'Walk back down Mt. Ordeals using Kain’s Jump on Skelerippers and ride a chocobo toward Mysidia. Before entering town, you can roam the overworld northeast of Mt. Ordeals under Waxing Moon to fight a lone White Dragon for an optional White Tail.',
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
        category: 'adamantite',
      },
      {
        id: 'tail-white',
        name: 'White Tail (Optional)',
        location: 'Overworld NE of Mt. Ordeals — rare drop from a lone White Dragon during Waxing Moon',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Cooler Mammoth', 'Skeleripper', 'White Dragon'],
    boss: {
      name: 'Cooler Mammoth',
      weaknesses: 'Fire (absorbs Ice).',
      moonAdvice: 'Full Moon makes Palom’s Fire, Fira and Twincast stronger.',
      strategy: [
        'Use Twincast or Fire spells against Cooler Mammoth. Have Porom heal the party with Cure.',
        'For the 3D Bestiary, defeat all four Cooler Leeches that appear with the boss.',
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
      'Waxing Moon boosts White Magic by 25%, helping Porom keep the party healthy during the fights in Mysidia.',
    cutoffWarning:
      '3D Bestiary Watch: During the Mysidia Showdown, sweep ALL town zones (near Armorer, north of Armorer, near Inn, near Devil’s Road) before walking up to the Hall of Prayer so you don’t miss Naga, Goblin Captain, Chimera, and Ogre!',
    editionDelta: {
      remake3d:
        'Clear every street battle in Mysidia before entering the Hall of Prayer so you do not miss any 3D Bestiary entries.',
      psp2d:
        'Keep spare gil before saving Clear Data if you plan to stock supplies for Porom’s optional post-tale dungeon.',
    },
    tags: ['Base Story'],
    summary:
      'Defend Mysidia’s streets and Hall of Prayer against Steel Golem, Blood Eye, and Ramuh.',
    steps: [
      'Return to Mysidia when the attack begins and heal at the inn before checking the streets.',
      'In 3D, defeat all four street groups before climbing to the Hall of Prayer so you record every Bestiary entry: Cave Naga near the armory, three Ogres north of the armory, Goblin Captain near the inn, and Chimera near Devil’s Road. These count toward “A Tale to Tell” and “Beast Master.”',
      'Defeat the Steel Golem outside the Hall of Prayer using Protect, Slow and Black Magic, then step back out to save if needed. Inside the Hall, climb past the Crystal Room into the tower to fight Blood Eye: cast Slow right away, stack Protect up to four times, and let Kain use Jump.',
      'Against [[SPOILER:Mysterious Girl|Maenad]] and Ramuh, you only need to deal enough damage to advance the scene. The Elder knows White Magic except Holy. Cast Haste and Berserk on both Porom and the Elder so their staff hits move the fight along until Ramuh casts Judgment Bolt and the Elder sends Porom to safety. Save your Clear Data.',
    ],
    bonusRoute: {
      title: 'After the Tale: Porom’s Challenge Dungeon',
      editions: TWO_D,
      intro: 'Reload your Clear Data and speak to Challengingway on 1F of Mysidia’s inn. Before entering, buy 10 or more Hi-Potions, Phoenix Downs, Gold Needles, Tents and Echo Herbs, plus extra Healing Staves and Sage’s Surplices for townsfolk requests. A 15-minute timer starts when you leave the entry room.',
      steps: [
        'Run from random encounters so Porom saves her MP for Old Men who ask for Cura or Esuna. Speak to the White Mage first so her three spirits appear around the maze, help the three Black Mages by casting Stop on Evil Dreamer (2,800 HP) and Steel Golem (1,950 HP), and open the one-time chests (Power Staff, Killer Bow, Ice Arrows) on your way to the northwest warp pad.',
        'In the final room, cast Stop on Mythril Golem or Flamehound (or Slow and Sleep on the back-row Mad Ogre) and open the prize chest for Adamantite, Aura Staff, Luminous Robe, Mystic Veil, Rapid Ring, Elixir, Silver Apple or Soma Drop.',
      ],
    },
    pickups: [
      {
        id: 'pk-porom-mysidia-clear',
        name: 'Porom Tale Completion & Lunar Whale Climax',
        location: 'Mysidia — Hall of Prayer',
        category: 'key-item',
      },
    ],
    inlineEnemies: ['Steel Golem', 'Ramuh'],
    boss: {
      name: 'Steel Golem',
      weaknesses: 'Black Magic (very high physical defense).',
      moonAdvice: 'Waxing Moon makes Porom’s healing spells 25% stronger.',
      strategy: [
        'Cast Protect and Slow right away. Use Cura or Pray with Porom while your Black Mages use their strongest spells.',
        'Heal before going up to the Hall of Prayer to face Ramuh.',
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
      'Visit Antlion’s Den under New Moon first to grab Silver Tail #1 from the south boulder, then return later under Full Moon to collect the Sand Pearl.',
    cutoffWarning:
      'Pick up the hidden Bronze and Silver Tails as you go through Damcyan, Antlion’s Den, the Waterway, Kaipo and Baron so you can easily complete the Gold Tail trade before finishing Edward’s Tale.',
    editionDelta: {
      remake3d:
        'Adamantite #7 sits on the left outer ring of the innermost room in Antlion’s Den.',
      psp2d:
        'Keep Edward’s Gil Band equipped to build gil steadily throughout the Tale.',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Pick up Lustful Lali-Ho #5 and Damcyan’s first Bronze Tails, visit Antlion’s Den early for Lamia Harp and Silver Tail #1, and recruit Harley at the Impact Crater.',
    steps: [
      'In Damcyan Castle, you can read Harley’s diary in her west room before resting in Edward’s east bedroom. Head down to the storeroom for Spider Silk. Go down to the shop floor and back up. From the storeroom stairs, walk South → East → North through the wall for Bronze Tail #2. Take the Potion in the shop pot, then check the left flower bed by the entrance for Lustful Lali-Ho #5 and the flower bed behind the east tower for Bronze Tail #1.',
      'Speak to the front gate guard so Guards Ashley, Bruce and Campbell join. Keep Edward in the back row with Gil Band equipped for the whole Tale — harps deal full damage from the back row. Follow the outside east wall around to the jail, flip the wall switch, and open all three cells via secret passages (Hi-Potion, Phoenix Down and a Longsword for Bruce) plus the basement stairs (six chests and three pots, including Silver Armlet). Buy Longswords and Iron Armor for the other guards.',
      'Take a quick detour to Antlion’s Den before the Impact Crater. On B1, pick up Antarctic Wind and Spider Silk on the south loop; go east under the bridge and through the east secret wall into the ring-shaped rock for Bronze Tail #4, plus Tent and Gold Needle. On B2, take Hi-Potion and enter the west treasure room for Lamia Harp (equip it on Edward — its Confuse effect makes crater monsters attack each other), Antarctic Wind and Hi-Potion.',
      'Stop at the B1 save room (Bomb Fragment, Zeus’s Wrath, Decoy) and use Tents until New Moon. Head down to B3 — the Antlions here are peaceful and will not attack — and inspect the southern boulder for Silver Tail #1. In 3D, also pick up Adamantite #7 on the left outer ring of this room.',
      'At the Impact Crater, grab Potion, Hi-Potion and Iron Armor near the recovery pot on the Upper Wall, Potion and Beret (for Edward) on the Middle Wall, and Ether, Tent and Stardust near the save point on the Lower Wall. Speak to Harley to recruit her (keep her in the back row with a whip and Silver Armlet), check the southwest steam vent right beside her for Bronze Tail #3, and learn Feast of the Land (Edward’s Bardsong + Harley’s Gil Toss — heals the party based on your gil without spending any).',
      'Return to Damcyan’s throne room for the envoy scene, buy Bronze Breastplates and a Thorn Whip for Harley, and set out southeast toward the Underground Waterway. You will come back to Antlion’s Den under Full Moon later in this Tale for the Sand Pearl.',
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
    storyModeEssential: true,
  },
  {
    id: 'wt-14',
    order: 14,
    taleId: 'edward',
    taleLabel: "7. Edward's Tale",
    title: 'Underground Waterway, Kaipo & Baron (Gold Tail Exchange)',
    area: 'Underground Waterway → Kaipo → Baron Town & Castle',
    systemIntros: [
      {
        title: 'Bronze, Silver & Gold Tail Trading',
        body: 'The apprentice by the Kaipo end of the Underground Waterway trades 5 Bronze Tails for 1 Silver Tail, or 5 Silver Tails for 1 Gold Tail. Find the 10 hidden Bronze Tails and 2 hidden Silver Tails, then get 5 more Bronze Tails or 1 more Silver Tail from enemies to make the swaps.',
      },
    ],
    moonTip:
      'New Moon boosts Edward’s Bardsong and Harley’s Gil Toss and Piercing Sight by 25%, which helps while looking for extra Bronze Tails.',
    tags: ['Base Story'],
    summary:
      'Gather the remaining six fixed Bronze Tails and Baron’s Silver Tail, cure Harley with the Full Moon Sand Pearl, and trade for a Gold Tail at the Waterway apprentice.',
    steps: [
      'Cross the Underground Lake and Waterway toward Kaipo: take Antarctic Wind and Arctic Wind on Lake B1, Hi-Potion and Cottage on Lake B2, Bronze Tail #5 via the southwest secret wall in Behind the Falls 1F, and Bronze Tail #6 in the rock left of the Underground Falls exit. On Entrance North B1, open Hi-Potion, Iron Sword (for Bruce), Bomb Crank and Hi-Potion. On B2 North, follow the west secret wall near the entrance (North → East → South → East → South) for 1,000 gil, plus Phoenix Down. Grab Heavenly Wrath and Zeus’s Wrath on B3, then two Hi-Potions and Zeus’s Wrath on B2 South.',
      'On Waterway Entrance South B1, wade east and north under the bridge for an Ether, then follow the water southwest: check under the bridge south of the waterfall for Bronze Tail #7 and the rock left of the west bridge for Bronze Tail #8. Enter the waterfall cave for Coeurl Whisker, Remedy and Chain Whip (for Harley). Pick up Bestiary, Silver Breastplate and Hi-Potion near the exit, where the apprentice trader waits.',
      'In Kaipo, Harley collapses at the inn. Buy a Dark Harp for Edward, grab the Potion above the weapon shop, and search behind the pub bar (left side of the right shelves) for Bronze Tail #9. Walk solo back through the Waterway to Antlion’s Den, make sure the moon is on Full Moon, and inspect the Antlions’ legs on B3 for the Sand Pearl. On the return bridge in the Underground Lake, bandits knock Edward right back to Entrance South B1 — use the Sand Pearl on Harley in Kaipo’s northeast house, buy two Iron Swords for Ashley and Campbell, and sail from Kaipo Docks to Baron.',
      'In Baron Town, step into the north waterway by the sunbather and turn left below the waterfall for Bronze Tail #10. Inside Baron’s weapon and armor shop, walk into the southeast secret passage in front of the right clerk and loop behind the left clerk (do not talk to the right clerk) for Silver Tail #2! With 10 Bronze and 2 Silver Tails found, defeat Alligators, Gigas Gators, Hydras or Sand Worms for 5 more Bronze Tails (or 1 Silver Tail) and trade 5:1 at the Kaipo Waterway apprentice for a Gold Tail before finishing Baron Castle. Save your Clear Data.',
    ],
    bonusRoute: {
      title: 'After the Tale: Edward’s Challenge Dungeon',
      editions: TWO_D,
      intro: 'Reload your Clear Data and enter the Challenge Dungeon in northwest Kaipo under New Moon with Gil Band equipped and about 5,000 gil on hand (any profit above your starting gil resets when you leave). Your goal is 50,000 gil inside one run to open the top chest.',
      steps: [
        'Lend the girl 5,000 gil on Lobby 2F. Climb to Tower 3F and enter Boss Room 3F to pay one cheap toll while nearly broke. In Chocobo Chamber 3F, stop talking to the birds once you have gained 8,000 or 10,000 gil so you do not risk losing 10,000.',
        'Defeat Flamehound in Boss Room 3F for 4,500 gil and Bard’s Lyre. Sell the lyre on Merchant Square 2F for 5,000–6,000 gil. Under New Moon, fight Gil Bird in the 2F Left Corridor. Depending on the bird, the base payout is 999 or 9,999 gil. Take any Gil Bird Egg you get to the buyer on Merchant Square 1F for 10,000–15,000 gil.',
        'Defeat the Great Chamber bandit (3,000 gil), Boss Room B1 Steel Golem via the west secret wall (9,000 gil, weak to Ice), and Alcove 2F bandit (4,500 gil). Sell Poet’s Notebook and Whisperweed Seed on Merchant Square 1F, collect your repayment from the girl, ride the east elevator to Boss Room 4F to defeat Belphegor (7,500 gil, weak to Holy), and open the 50,000-gil chest for Adamantite, Level Band, Muse Harp, Ice Whip, Circular Hat, Exorcist Gown or Professor’s Robe. (2D/PSP Gil Bird rooms by phase: New Moon = 2F Left Corridor; Waxing Moon = 2F Tower in front of right elevator; Full Moon = 4F Boss Room; Waning Moon = 4F Tower in front of right elevator.)',
      ],
    },
    pickups: [
      {
        id: 'tail-gold',
        name: 'Gold Tail (5:1 Bronze/Silver Trade)',
        location: 'Underground Waterway (Kaipo entrance trader) — 15 Bronze + 2 Silver total',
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
      'Wait until you have a full four-character party in Stop 16 before hunting Waning Moon Gray Coeurl on Devil’s Road. Use Waxing or Waning Moon against Octokraken.',
    cutoffWarning:
      'Pick up Lustful Lali-Ho #6 in Kaipo’s upper-right house (leftmost bed) before leaving Kaipo or finishing Kain’s Tale — you cannot return to Kaipo afterward! Also remove Kain’s equipment before he boards the airship at Baron Castle.',
    editionDelta: {
      remake3d:
        'Kain’s Tale has two fixed Adamantite pickups: #9 in the northeast corner of Devil’s Road (Baron side) and #8 in the Underground Waterway.',
      psp2d:
        'Removing Kain’s Wind Spear and armor at Baron Castle hands them straight over to Ceodore and the [[SPOILER:Hooded Man|Kain Highwind]].',
      wiiware2d:
        'Continues directly from Ceodore’s Tale as one combined chapter.',
    },
    tags: ['Base Story', 'Permanent Missable', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Cross Devil’s Road and Baron Castle, pick up the Blood Sword in Mist and Sleep Blade on Mist Cliff, grab missable Lustful Lali-Ho #6 in Kaipo, and defeat Octokraken.',
    steps: [
      'Walk down Mt. Ordeals with Kain (take Mythril Armor and Antarctic Wind at the Crossing and a Cottage at the Entrance), watch the Summit scene, then head through Mysidia into Devil’s Road.',
      'On Devil’s Road 1F, the warp pads now run in a straight path and Kain takes no lava damage. Follow [[SPOILER:Mysterious Girl|Maenad]], checking hidden walls for Decoy, Hi-Potion, Mythril Shield, Bronze Hourglass, Mythril Helm and Zeus’s Wrath. On 2F (Baron side), use the same pad directions as in Stop 2 (L → H → C → B → F → J → M → I → North); in 3D, check the northeast corner of the Baron side for Adamantite #9.',
      'In Baron Town, re-loot the town pots, inn switch room, waterfall stream and northeast tree passage. Inside Baron Castle, open the 1F treasure room (X-Potion, Red Fang, Remedy) and the East Tower chests (basement Remedy; 1F Hermes Sandals, Bronze Hourglass, Phoenix Down, Hi-Potion; 2F Echo Herbs, Bacchus’s Wine, Hi-Potion, Heavenly Wrath; 3F White Fang, X-Potion, Cottage). Before boarding the airship, remove all of Kain’s gear — especially his Wind Spear — so Ceodore and the [[SPOILER:Hooded Man|Kain Highwind]] inherit it!',
      'In Mist Village, equip Ceodore with the Wind Spear and Mythril armor. Check the southeast bushes (Heavenly Wrath, Arctic Wind) and pond bushes (Bomb Crank). Enter the northwest house, walk straight through the fireplace to three chests (Potion, Hi-Potion, Phoenix Down), then walk through the east wall and south to a hidden room holding the Blood Sword.',
      'On Mist Cliff, pick up Hi-Potion and Bone Wrist on West Bottom, Cottage and Gaia Drum on West Middle, and climb down the east side from West Top for the Sleep Blade (keep it forever — using it as an item in battle puts enemy groups to sleep, and physical hits will not wake them in this game). After Ceodore falls, cross East Top and East Middle for Ether, Hermes Sandals and Flame Shield (in 3D, check the East Section for Mystery Egg and Medusa) before reuniting at East Bottom.',
      'As soon as you enter Kaipo, walk into the upper-right house and check the leftmost bed for Lustful Lali-Ho #6, then save right away! Buy Cross Helms for both heroes and a Flame Sword (14,000 gil) for the [[SPOILER:Hooded Man|Kain Highwind]], keeping Sleep Blade on Ceodore. Rest at the free inn and defeat the three fire-weak Zombie Infantry (do not use the Blood Sword against undead).',
      'In Underground Waterway Entrance South B1, take Hi-Potion, Ice Shield (for Ceodore), Maiden’s Kiss, X-Potion under the bridge, and Spider Silk, Silent Bell and Ether inside the waterfall cave. On B2 South, grab Spider Silk and Hi-Potion, watch the camp scene, and open the east-bridge chest — use Sleep Blade as an item to put the Mythril Golem to sleep and win Icebrand! Take Zeus’s Wrath and Flame Mail on B3, Hi-Potion and a west-wall Remedy on B2 North, and Tent, Bacchus’s Wine, Dry Ether and Phoenix Down on Entrance North B1 (plus Adamantite #8 in 3D). Jump the falls, cross the Underground Lake (Heavenly Wrath, Potion, Phoenix Down, Hi-Potion), and defeat Octokraken.',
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
    inlineEnemies: ['Octokraken', 'Gray Coeurl'],
    boss: {
      name: 'Octokraken',
      hpNote: '~8,500 HP (with 4 Octoleeches)',
      weaknesses: 'Lightning.',
      moonAdvice: 'Waxing Moon weakens the Octoleeches’ Fira and Blizzara by 25%. Waning Moon boosts the Attack damage in Cross Slash by 25%.',
      strategy: [
        'Have the [[SPOILER:Hooded Man|Kain Highwind]] use Spider Silk while Ceodore casts Protect on both characters. Use Hermes Sandals, then keep using Cross Slash.',
        'Defeat all four Octoleeches for the 3D Bestiary. They can grow back if you leave them alive too long.',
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
      'After clearing Baron Castle, reload your Clear Data and visit Devil’s Road (Mysidia side) under Waning Moon with your full party to hunt a lone Gray Coeurl for a Gray Tail.',
    editionDelta: {
      remake3d:
        'Unlocks Cross Slash Prime (Ceodore + Kain), Saint Dive (Rosa + Kain), and Aiming Thrust (Cid + Kain — instant KO on non-immune enemies).',
      psp2d:
        'Reload your Clear Data to regroup in Baron and unlock the six Baron Bands.',
      wiiware2d: 'When you reload your Clear Data, you can find some extra rewards in the bonus dungeon for this combined tale.',
    },
    tags: ['Base Story'],
    summary:
      'Reunite at Damcyan, win the Baron Castle showdown to awaken the Holy Dragoon, unlock the six Baron Bands, and optionally hunt Gray Coeurl.',
    steps: [
      'Enter Damcyan’s throne room to rejoin Edward, Rosa and Cid, then fly to Baron. Save outside Baron Town; when you briefly control [[SPOILER:Kain?|Dark Kain]] again, remove all of his equipment before stepping into the castle.',
      'In the Baron Castle showdown against [[SPOILER:Kain?|Dark Kain]], keep HP above 800 during the opening phase so Jump cannot knock anyone out. Once the [[SPOILER:Hooded Man|Kain Highwind]] awakens, win the solo duel using Hermes Sandals, regular strikes or timed Jumps, and Hi-Potions or X-Potions to become a Holy Dragoon. Save your Clear Data.',
      'Reload your Clear Data in Baron with Ceodore, Kain, Rosa and Cid. Walk behind the counters via the southeast secret passage in Baron’s weapon and armor shop for Ice Armor and X-Potion, then unlock all six Baron Bands: Divine Heal (Ceodore + Rosa), Rocket Launcher (Ceodore + Cid), Cross Slash Prime (Ceodore + Kain), X-Chaser (Rosa’s Aim with Bow and Arrows + Cid’s Analyze), Saint Dive (Rosa + Kain), and Aiming Thrust (Cid + Kain — instant KO on non-immune enemies).',
      'Optional: walk onto Devil’s Road (Mysidia side) under Waning Moon with all four heroes to record Gray Coeurl and try for a rare Gray Tail.',
    ],
    bonusRoute: {
      title: 'After the Tale: Kain’s Challenge Dungeon',
      editions: TWO_D,
      intro: 'Speak to Challengingway in the 2F barroom of Baron’s inn to warp to the Ancient Castle. Bring the Sleep Blade — regular monsters here counter physical attacks unless asleep or hit by Jump.',
      steps: [
        'For a guaranteed one-time Adamantite, climb the left rampart stairs right away and open the west Monster-in-a-Box chest! Then take either the North Path (Dry Ether → north tree secret passage into the well → Ogrekiller inside the ring of pots → underground Diamond Armlet) or the South Path (Protect Staff under the walkway; Angel Arrows on 2F; Ice Shield, Ice Armor and a bedroom-pot Golden Apple via the 1F secret wall → well → Gold Hairpin → Elixir).',
        'Against Curse Dragon: in Phase 1, cast Haste on Kain and Slow on Curse Dragon, then have Kain Jump (it counters regular hits with Blaze). In Phase 2, re-cast Slow and let Kain Jump with Dragoon Lance while Rosa, Ceodore and Cid wait on standby to heal or revive, because it counters every single action with Doom, Firaga, Black Fang or Dark Breath. The repeatable final chest holds Adamantite, Obelisk, Elven Bow, Diamond Helm/Armor/Shield/Gloves, Lustful Lali-Ho, Elixir, Silver Apple or Soma Drop.',
      ],
    },
    pickups: [
      {
        id: 'pk-kain-cross-slash-prime',
        name: 'Cross Slash Prime & Divine Heal (Bands)',
        location: 'Kain’s Tale redemption / party unlocks',
        category: 'band',
      },
      {
        id: 'tail-gray',
        name: 'Gray Tail (Optional)',
        location: "Devil's Road (Mysidia side) — rare drop from a lone Gray Coeurl during Waning Moon",
        category: 'tail',
      },
    ],
    inlineEnemies: ['Gray Coeurl', 'Skeleripper'],
    boss: {
      name: 'Dark Kain',
      spoilerAlias: 'Kain?',
      weaknesses: 'No elemental weakness; vulnerable to Jump and physical Bands.',
      moonAdvice: 'Waning Moon boosts Attack. New Moon boosts Jump, but weakens White Magic.',
      strategy: [
        'In the opening fight, use Protect with Rosa and keep party HP above 800 to survive Jump. Heal right away after dark attacks that hit everyone.',
        'For the solo fight, use Hermes Sandals and time Jump or regular attacks between heals. Keep Hi-Potions and X-Potions ready.',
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
      'Set New Moon inside Lunar Tunnel West (Lv. 35+ recommended) to encounter a lone Ebony Dragon; two casts of Fusoya’s Holy defeat it cleanly for a rare Ebony Tail.',
    cutoffWarning:
      'Right at the start of the Chamber of Sleep, walk south a few steps and check the sleeping male Lunarian on the left for Lustful Lali-Ho #7, and buy 10 Tents from the ghostly Namingway before stepping onto the teleporter — you cannot return!',
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Wake up in the Chamber of Sleep, grab missable Lustful Lali-Ho #7 and 10 Tents right away, recruit Fusoya for Double Black Magic, and cross the Red Moon’s Impact Crater.',
    steps: [
      in2d('During the opening dream battle against Cecil, open Item → Up right away, select [[SPOILER:Man in Black|Golbez]]’s Ebony Blade, and choose Remove before the fight ends. Ebony Blade adds +3 Intellect and Spirit when swapped in during battle for spellcasting.'),
      'As soon as you wake up in the Chamber of Sleep, walk south a few steps and inspect the sleeping male Lunarian on your left for Lustful Lali-Ho #7! Before stepping onto the teleporter, spend your 1,000 gil at the ghostly Namingway to the west on 10 Tents — Hummingway Cave only sells 500-gil Cottages, and you can never come back here.',
      'Climb up Lunar Subterrane from B12 to B1: open Hi-Potion and Tent on B10; Ether and X-Potion on B9; Phoenix Down on B8; Phoenix Down, Cottage, Hi-Potion and Tent on B6; Bronze Hourglass, Mythril Gloves, Unicorn Horn, a west-wall Tent and outside Ether near B5’s free recovery pot; Hi-Potion, X-Potion and White Fang near B4’s save room; a recovery pot on B3; Cottage and east-wall Mythril Helm on B2; and Mythril Shield via B1’s east secret passage.',
      'At the Crystal Palace, Fusoya joins and unlocks Double Black Magic. For 30 MP, it has a 30% chance each of casting Twin Firaga, Twin Blizzaga or Twin Thundaga, and a 10% chance of casting Twin Meteor. Cross Lunar Tunnel East, then Lunar Tunnel West for Dry Ether and Blood Sword. Under New Moon, you can also look for Ebony Dragon here. Restock at Hummingway Cave.',
      'Cross the Red Moon’s Impact Crater from East to West: pick up Phoenix Down, Echo Herbs, Mythril Sword, Unicorn Horn, Hi-Potion, Cottage and Ether down the East Wall. On the Floor, fight [[SPOILER:Mysterious Girl|Maenad]] and Asura using Haste, Double Black Magic and Firaga (casting Reflect on Asura bounces her heals). Climb out up the West Wall for three Dry Ethers, Emergency Exit, X-Potion, Ether, Hi-Potion, Cottage and Diamond Armlet.',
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
        name: 'Ebony Tail (Optional)',
        location: 'Lunar Tunnel West — rare drop from a lone Ebony Dragon during New Moon',
        category: 'tail',
      },
    ],
    inlineEnemies: ['Ebony Dragon', 'Asura'],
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
        'Adamantite #10 (the last of the 10 fixed 3D ores) sits on Lunar Subterrane B10, and B12 adds a save point right before Zeromus’s Malice.',
      psp2d:
        'There is no save point on B12 in 2D, so heal fully on B10’s recovery tile before descending.',
    },
    tags: ['Base Story', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Defeat Count Malboro in Lair of the Father, survive Leviathan at the Crystal Palace, descend Lunar Subterrane for Icebrand, Luminous Robe and Adamantite #10 (3D), and defeat Zeromus’s Malice.',
    steps: [
      'In Lair of the Father, take the Aura Staff (+10 Spirit for Fusoya) on B1’s south bridge and a Dry Ether behind the east secret wall. On B2, grab the west Ether and far-east Ice Shield before crossing the narrow middle bridge to defeat Count Malboro (use Slow, Haste and Firaga, and cure Paralysis with Esuna). Visit B3, then return to the Crystal Palace for [[SPOILER:Mysterious Girl|Maenad]] and Leviathan (do not bother with Reflect — Tidal Wave ignores it).',
      'Head back down Lunar Subterrane from B1 to B7: take B1’s west secret teleporter to an X-Potion on B2, then use the south stairs to reach B3. On B3, walk past the B4 stairs into the south dead-end’s east secret wall for Dry Ether, then continue East → South through the wall for Decoy and Icebrand (great against Ice-weak Steel Golems). Save and grab the Elixir on B4.',
      'On B5, take the double east secret walls at the north end to a south ledge holding Ice Armor (for [[SPOILER:Man in Black|Golbez]]), plus Remedy. On B6, cross the left bridge and step onto the invisible walkway off the west rock outcrop (West → North) for Luminous Robe (for Fusoya), then ride the east teleporter up to B5 for a Soma Drop (give it to [[SPOILER:Man in Black|Golbez]] if you want it to carry into the final Tale, or to Fusoya for stronger Bless MP recovery now). Take B6’s right bridge down to B7 for Dry Ether and Remedy.',
      'Cross B8 and B9, pick up Adamantite #10 on B10 (in 3D) and heal on B10’s recovery tile, then save on B12 (in 3D). Against Zeromus’s Malice, keep HP above 1,000 with Shell and Curaja and attack with Double Black Magic and Holy until Big Bang triggers the ending scene. Stay alert during [[SPOILER:Man in Black|Golbez]]’s solo flashback fights right afterward — losing there still causes a Game Over! Save your Clear Data.',
    ],
    bonusRoute: {
      title: 'After the Tale: The Lunarians’ Two Challenge Dungeons',
      editions: TWO_D,
      intro: 'Reload your Clear Data and speak to Challengingway in Hummingway Cave for Dungeon #1. Winning Proof of Courage from Dungeon #1 opens Dungeon #2 at the Stone Face northwest of Lair of the Father — the fastest repeatable Adamantite source in 2D.',
      steps: [
        'Dungeon #1 (Hummingway Cave): pick up Ether behind B1’s west wall; Ether, X-Potion and Hermes Sandals on B2; X-Potion and a west-wall Bacchus’s Wine near B3’s save room; and Dry Ether plus Master’s Staff (for [[SPOILER:Man in Black|Golbez]]) via B5’s east secret wall loop back to B3. Cast Float before speaking to Kirin on B5 (blocks Quake), have [[SPOILER:Man in Black|Golbez]] use Taunt with Diamond Armlet equipped, and let Fusoya cast Slow, Haste and Berserk on [[SPOILER:Man in Black|Golbez]] while healing. Repeat until the chest gives Proof of Courage (Enhancement Sword is here too).',
        'Dungeon #2 (Stone Face): check B1–B3 secret walls for two Ethers, Coeurl Whisker, three X-Potions, two Light Curtains, Lunar Curtain, Dry Ether and a save room, then exit B4 southeast and B5 center to B6. Beat Armstrong with the same Taunt + Haste + Blink + Berserk setup on [[SPOILER:Man in Black|Golbez]]. Its final chest only has five non-repeating prizes (Adamantite, Defender, Aegis Shield, Rare Band, Megalixir), making it the quickest way to stock Adamantite before importing into Tale 10.',
      ],
    },
    pickups: [
      {
        id: 'adam-10',
        name: 'Adamantite #10 — Final Character-Tale Ore (3D)',
        location: 'Lunar Subterrane B10',
        category: 'adamantite',
      },
    ],
    inlineEnemies: ['Count Malboro', 'Leviathan', "Zeromus's Malice"],
    boss: {
      name: "Zeromus's Malice",
      hpNote: '65,498 HP (2D; ends around 30,000 damage)',
      weaknesses: 'Holy, Flare and Double Black Magic.',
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
    title: 'Gather the Party on Earth, Rescue Eidolons & Trade Small Tails',
    area: 'Baron, Fabul, Kaipo, Damcyan, Mysidia, Agart, Troia, Eblan and Mist',
    systemIntros: [
      {
        title: 'Small Tails',
        body: 'Small Tails are hidden around Earth in this tale. The apprentice in the Cave of Eblan trades 14 for the only Rainbow Tail or 7 for a colored tail, so get the Rainbow Tail before spending the rest.',
      },
      {
        title: 'Rescuing Eidolons',
        body: 'Some Eidolons rejoin Rydia only if you stop attacking when she calls out or when they start to recognize her. Take these fights slowly and follow the steps below so you do not lose a summon.',
      },
    ],
    moonTip: 'Use Waxing Moon for stronger healing and weaker Black Magic. That makes it easier to control damage against Eidolons you are trying to rescue.',
    cutoffWarning: 'Go to Fabul before Kaipo. In 2D, spare the Sylphs. Visit Mysidia for Ramuh and Porom before Agart. Stop attacking Ramuh, Shiva and Ifrit when the steps below tell you to. Save 14 Small Tails for the Rainbow Tail before buying any other tail.',
    editionDelta: {
      remake3d: 'Fight Marquis Malboro before leaving Earth, even if you plan to return later. In Kaipo, beat the Sylphs for Bestiary #159–#161, not for EXP: they give none. The iOS and Steam routes report that Rydia can still learn Sylph afterward. Keep a save before the fights in case you need to reload.',
      psp2d: 'After you free the Eidolons, entering Baron Castle is the point of no return for Earth. Finish your searches and trades in the Cave of Eblan first.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary: 'Bring the party together, rescue Rydia’s summons and finish your item trades before leaving Earth.',
    steps: [
      'Load all your earlier Clear Data before starting. Bring over your repaired Calca and Brina, Ursula, Leonora, Harley and the surviving Eblan Four, along with the gear and items you collected. In 2D, this includes Adamantite from any Challenge Dungeons you finished.',
      'You start in Baron with [[SPOILER:Man in Black|Golbez]], Rydia, Edge and Luca. The Falcon’s cabin heals you for free. At the entrance, Namingway sells Flame Sword (14,000 gil), Icebrand (26,000 gil), Dwarven Axe (15,000 gil) and Bone Mail (37,500 gil). Check the inn pot for Phoenix Down, the armory pot for Hi-Potion and Cid’s well for a Small Tale. Visit Rosa’s and Cid’s houses.',
      'Defeat the Zombie Infantry at the waterfall stairs and collect X-Potion and Silver Hourglass in the southeast pond. Defeat the four Zombie Infantry by the northeast arch, then follow the hidden tree path to the northwest grass for Small Tail #1, Dry Ether, Cottage and X-Potion. Try the castle gates, then take the Falcon.',
      'Near Baron, search the lone tree to the east for Small Tail #2 and the clearing northwest near Mist Cave for #3. Near Kaipo, land at the center of the three craters to the south for #4. At the C-shaped peninsula to the southeast, look for a patch of sand. Use Headbands and Stop against the Great Malboro in the chest to win Black Belt Gi, then search the northeast rock for #5.',
      'Enter the crater west of Damcyan from the south and check the skeleton for Small Tail #6. Search the grass in the island Chocobo Forest west or southwest of Damcyan for the Chocobo summon in either edition.',
      'Near Fabul, search the north bush in the southeast clearing for Small Tail #7. In the clearing west of Fabul and east of Mt. Hobs, take Faerie Rod (+10 Intellect and casts Confuse as an item), then walk east through the hidden tree path for #8. In Mythril, check the grass for Cottage, Heavenly Wrath and Remedy, and the well for a Small Tale.',
      'Take Luminous Robe from the crater south of Mythril and north of Mt. Ordeals. In the cave southeast of Mt. Ordeals, check the crate for a Small Tale, open the Elixir chest and walk through the east wall under the archway for Small Tail #9. In the island clearing southwest of Mt. Ordeals, open the chest for a fight with Armor Construct and a Ribbon. Use Stop, Quake or strong spells other than Lightning, which it counters with Stop.',
      'Search the lone trees north and east of Eblan’s island for Small Tails #10 and #11. Search clearings east and north of Troia for #12 and #13. In the north clearing, Ice Whip is through the hidden trees to the east and the tail is in the west bush. In the clearing south of Troia between three craters, use Spider Silk and Stop against the three Dark Sages in the chest for Mage Masher. At the lone tree east of Agart, cast Stop on the two Mini Satans accompanying Fell Knight to win Diamond Armor.',
      'Visit the Fabul throne room first. Sheila gives you the Frying Pan and Ladle. Check the throne-room pot for X-Potion and the east floor switch for Phoenix Down, Cottage and Decoy. Take Hermes Sandals, Cross, Phoenix Down and Bronze Hourglass from the West Tower. In the East Tower, take Bacchus’s Wine on 2F and Hi-Potion and Small Tail #15 on 3F.',
      'Fly to Kaipo, buy Spider Silks at the inn and inspect the graves. In 2D, leave the Sylphs alive. Go to the northeast house and use the Frying Pan on Yang and the Ladle on Ursula. Waking them teaches Rydia Sylph, which damages one enemy and heals all allies without draining HP, even against undead. Visit Damcyan Castle next. You can fight or bypass the Antlion; Harley boards the Falcon. Search the jail and basement for Diamond Shield, three X-Potions and Fangs. Check Harley’s bookcase for Small Tail #14.',
      'Go to Mysidia before Agart. Wear Diamond gear for Lightning resistance and have [[SPOILER:Man in Black|Golbez]] use Taunt. Deal a little damage at a time to Ramuh with Firaga, Sylph or regular attacks, but never use Lightning. Stop all attacks the moment Rydia calls out so he rejoins. Recruit Porom in the Hall of Prayers.',
      'Fly to Agart after recruiting Porom. She casts Float during the fight to protect everyone from Titan’s Gaia’s Wrath. If you go to Agart first, Titan knocks you down into Agart Subterrane. Deal damage carefully so you can recover Titan rather than defeat him. Take Gaia Drum from the northwest grass and Small Tail #16 from the observatory globe. The central well leads to Agart Subterrane: take Decoy and Diamond Armlet on B1, and Ogrekiller and, in 2D, the Golden Apple behind the east wall on B2.',
      'At Troia, take Small Tail #18 behind the armory. Search the northwest grass by the pond for Ether, Dry Ether, Decoy and X-Potion, then check the frozen castle. In Lodestone Cavern the magnetic field is gone. Take Recovery Rod and Unicorn Horn on B1, Coeurl Whisker, Cottage and Hermes Sandals on B2, and Silver Hourglass, Diamond Helm, Dry Ether and Cottage on B3. On B4, take Diamond Gloves and check the Crystal Room skeleton for Small Tail #19. Use the invisible path off the B4 bridge to B5 for Light Curtain, Remedy and White Fang.',
      'Damage Shiva until she casts Blizzaga. Stop physical attacks and use Fira, not Firaga, until Rydia says Shiva has stopped. Then take no action until she recognizes Rydia. Afterward, walk through Troia Castle’s west secret passage for Small Tail #20.',
      'At burning Eblan Castle, run from every random Ifrit fight. Defeat the Melt Golem on East Tower 2F and the one on West Tower 3F using Spider Silk and Blizzaga. Pick up Cottage, Bacchus’s Wine and X-Potion in the East Tower. Reach the West Tower golem through the south secret wall on 2F and check the armor for a Small Tale. Heal and save outside.',
      'In the throne room, Edge loses the story duels against Ifrit and Rubicante, then learns Inferno with Rydia. In the real fight, Ifrit has about 28,600 HP in 2D and opens with Inferno. Use Ice to stop his glowing Hellfire charge. Ease off near 95% damage so he comes to his senses instead of dying.',
      'After Ifrit, walk through the east wall on West Tower 1F for an Elixir. On 2F, take the hidden west stairs for Boltslicer and check the secret pot for Small Tail #17. Take Red Fang, Silent Bell and Remedy in the East Tower and a Decoy through the save room’s east wall.',
      'In Cave of Eblan B1 and B2, take Remedy, Ether, two Phoenix Downs, X-Potion, Hi-Potion and Spider Silk. On the first Path to the Tower of Babil screen, check the easternmost rock on the north side for Small Tail #21. Trade 14 Small Tails to the apprentice for Rainbow Tail and keep it for the Limit Ring trade. You can spend the other 7 on a colored tail such as Green Tail, or save them for later.',
      'Walk through the northeast wall of the save room for Kotetsu. Defeat Marquis Malboro at the north barrier now for Kiku-ichimonji. Use Spider Silk, then attack with weapons once it casts Reflect. Walk through the west wall for Black Cowl. In 3D, this enemy disappears after you leave Earth, even if you return.',
      'Once Sylph, Ramuh, Titan, Shiva and Ifrit are settled, go to Mist and clear the fog to get Dragon back. Pick up Bomb Core and two Bomb Cranks. Finish everything you want to do on Earth before entering Baron Castle in 2D.',
      'Set Waxing Moon before entering Baron’s throne room. Attack Odin (20,001 HP) until you have dealt about 10,000 damage and he recognizes the party. Do not target Cecil; he cannot be defeated here. Have Rosa heal Kain through Cecil’s attacks.',
      'Then fight [[SPOILER:Mysterious Girl|Maenad]] (45,600 HP). Use Slow, Shell, Holy Burst (Rosa and Rydia) and Thunder Wave (Ceodore and Rydia). Keep HP above 1,000 to survive Leviathan, Bahamut and the glowing Meteor. Board the Lunar Whale when you are done.',
    ],
    pickups: [
      {
        id: 'eid-dragon',
        name: 'Dragon Summon',
        location: 'Mist Village after you free the other captured Eidolons on Earth',
        category: 'eidolon',
      },
      {
        id: 'eid-chocobo',
        name: 'Chocobo (Hidden Eidolon)',
        location: 'Island Chocobo Forest west/southwest of Damcyan Castle (search grass — both 2D & 3D)',
        category: 'eidolon',
      },
      {
        id: 'eid-sylph',
        name: 'Sylph (Eidolon — Fabul Pan & Ladle → Kaipo)',
        location: 'Fabul throne room (Frying Pan and Ladle), then wake Yang and Ursula in Kaipo’s northeast house. Spare the Sylphs in 2D.',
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
        name: 'Shiva Summon',
        location: 'In Lodestone Cavern, use Fira after Blizzaga, then wait when Rydia calls out.',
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
      hpNote: '24,800 HP (2D)',
      weaknesses: 'Fire. Use it to bring Shiva to her senses, not to defeat her.',
      moonAdvice: 'Waxing Moon boosts White Magic and weakens Black Magic by 25%. Weaker Fira is safer here.',
      partyRequirement: 'Rydia (plus Man in Black / Fire caster)',
      strategy: [
        'Deal a little damage at a time until Shiva casts Blizzaga.',
        'Stop all weapon attacks. Cast Fira, not Firaga, until Rydia says Shiva has stopped moving.',
        'Defend or skip your turns. Do not attack again. Wait until Shiva recognizes Rydia and rejoins.',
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
    title: 'The True Moon, Subterrane Bosses & the True Ending',
    area: 'True Moon Surface and Subterrane',
    systemIntros: [
      {
        title: 'True Ending',
        body: 'To get the True Ending, start the fight with [[SPOILER:Dark Knight|Dark Knight Cecil]] with [[SPOILER:Man in Black|Golbez]], Cecil, Rosa and Ceodore all in your active party; the fifth spot is up to you. If anyone from that group is missing, [[SPOILER:Man in Black|Golbez]] can die for good, costing you the ending, his Bands and the chance to level him for achievements.',
      },
      {
        title: 'Bands from Resting',
        body: 'Use a Tent or Cottage at every save point in the Subterrane. Some rest scenes teach Bands that you cannot learn just by fighting, and you need them all for “Strength in Numbers.”',
      },
    ],
    moonTip: 'When hunting colored tails here, fight the rare enemy on its own during the right Moon Phase. Groups with the same enemy do not drop the tail.',
    cutoffWarning: 'Bring Rydia to Asura and Leviathan so you can keep both summons. Bring Edge to Rubicante and accept the solo duel for Fire Scarf. Save before the Dark Knight on B12 (3D) or B13 (2D), and bring Cecil, Rosa, Ceodore and [[SPOILER:Man in Black|Golbez]].',
    editionDelta: {
      remake3d: 'Bosses wait in rooms based on places from Final Fantasy IV. Take the Float Crystal if you need to return to Earth. Keep separate saves before Rubicante (#185 and #186) and the Dark Knight (#150 and #151) to see both Bestiary entries for each fight.',
      psp2d: 'Follow the Subterrane’s 13 floors. The Dark Knight is on B13.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary: 'Defeat the twelve crystal bosses, collect equipment along the way and make sure the four required heroes survive the Dark Knight battle.',
    steps: [
      'On the True Moon surface, stock up at the hologram of Tradingway by the Lunar Whale, then enter the Subterrane to the west. Until the Dark Knight fight, Cecil is weaker than usual. Build a five-person party with a healer and a Band that can deal more than 9,999 damage. You can hunt a lone Gray Coeurl outside under Waning Moon for Gray Tail.',
      in2d('On B1, explore both secret walls. The left path goes to a Cottage on B2 and Genji Shield on B3. The right wall hides a Decoy. Follow the south stairs to B2 and use the southeast wall passage (7 steps north, 1 west) for Genji Armor and X-Potion. Check the double secret walls in the southwest of B3 for Dry Ether, Remedy and Ether.'),
      in3d('Follow B1 through B3, taking the side path on B3 for Blood Lance. Rest on B3 to learn Twin Rush. Go to the Baron Castle room to fight Baigan.'),
      'At Baigan’s crystal, cast Slow and Haste. In 2D, he has 20,000 HP and each arm has 3,000 HP. Defeat only one arm, then attack his body. If you defeat both arms, he grows them back. He counters Black Magic with Reflect, but Quake still hits. Rest for Twin Rush and use the Interdimensional Elevator to return if needed.',
      in2d('On B4, take White Fang, Lustrous Sword in the east cave, X-Potion and Red Fang in the southwest cave, and Blue Fang in the southeast. Under New Moon, a lone Ebony Dragon can appear here.'),
      in3d('Continue through B4 into Tower of Zot 5F for the Magus Sisters.'),
      'Slow all three Magus Sisters and use Protect and Shell. Defeat Cindy first (13,800 HP in 2D) so she cannot revive the others. She has permanent Reflect, so use physical attacks or Quake. Then defeat Mindy (7,500 HP in 2D) and Sandy (8,100 HP in 2D). Cast Reflect on Sandy so her Curaga heals your party.',
      in2d('On B5, take Silver Hourglass, Genji Gloves through the west wall, X-Potion, two Ethers and Unicorn Horn.'),
      'Look for the Bomb summon drop in the southeast room of B5. Under Full Moon, hunt Flan Princess for Pink Tail in the southeast room in 3D or southwest cave in 2D. Under Waxing Moon, Shadow Dragon can drop Black Tail in the southwest room in 3D or southeast room in 2D.',
      in3d('Follow the B5 exit to Tower of Babil B7 and rest for Twincast. Go up to Tower of Babil B8 for Lugae and Barnabas.'),
      'Fight Lugae and Barnabas at their crystal (25,000 and 22,000 HP in 2D, respectively). Cast Slow and Protect, defeat Barnabas first to stop his heavy physical hits, then use Esuna to wake anyone put to sleep by Lugae’s Sleeping Gas. Rest at the save point for Twincast if you have not learned it yet.',
      in2d('On B6, pick up Fuma Shuriken and Gaia Drum. Go right for Final Outfit, then use the invisible walkway in the northeast and the western secret wall for Flame Whip. The teleporter path leads to Genji Helm and Blood Lance. The left stairs lead to White Robe and the next crystal.'),
      in3d('Continue through B6 to the Tower of Babil B5 room with the King and Queen of Eblan.'),
      'Bring Edge to the King and Queen of Eblan for extra dialogue. Deal 3,000 damage to either parent to finish the fight in 2D.',
      in2d('On B7, rest at the first door’s save point to learn Ice Crush. The middle and west doors hold Murasame, Dragon Shield and Protect Ring. Look for a lone Behemoth in the middle room under New Moon for Purple Tail.'),
      in3d('After B7, reach the Mt. Ordeals Summit and rest to learn Ice Crush before fighting Scarmiglione.'),
      'Defeat four Skulnants at Scarmiglione’s crystal. In his first form (22,000 HP in 2D), he has six Revenants and counters every hit with Thundaga. Cast Reflect on your party. His second form (35,000 HP in 2D) attacks from behind and is weak to Fire and Holy. Use Firaga or Cure, but do not equip Blood Lance. Win Stardust Rod.',
      in2d('On B8, check the wall beside the east X-Potion for Dragon Mail. Rest in the south cave to learn Final Calcabrina.'),
      in3d('Cross Lunar Tunnel East and rest in Throne Room Passage for Final Calcabrina, then enter the throne room for Cagnazzo. Check the Lunar Tunnels for a lone White Dragon during Waxing Moon.'),
      'Against Cagnazzo (40,000 HP in 2D), use Slow, Protect, Haste and two casts of Blizzaga. Every time he raises his water barrier, use Thundaga right away to stop Tsunami. Finish him quickly once he drops below 25% HP, or he can heal 4,000–5,000 HP per turn. Win Sage’s Staff and Sage’s Robe.',
      in2d('On B9, take the north-wall Ether and Blue Fang, then look through the east wall of the cave for Dragon Gloves. The left secret wall in the west cave hides Dragon Helm.'),
      in3d('Cross Lunar Tunnel West and enter the Tower of Zot room for Barbariccia. Beyond it, visit Lair of the Father B1 for a chance to fight a lone Green Dragon under Waning Moon.'),
      'Bring Kain or Zangetsu to Barbariccia (60,000 HP in 2D). Slow her and use Jump to break her Tornado form. Regular hits on the tornado can make her counter with Tornado and Gradual Petrify. Land one more hit after she casts Tornado on herself to get Gungnir.',
      in2d('On B10, open the right cave for Godhand. Search the south caves for Ether, X-Potion, Red Fang, Fuma Shuriken, Apollo Harp in the southeast and Red Cap in the final east cave. Rest for Oboro Strike.'),
      in3d('Follow Lair of the Father B1 into Tower of Babil B3 and rest to learn Oboro Strike. Then go through B4 to B5 for Rubicante.'),
      'Bring Edge to Rubicante and accept the duel to win Fire Scarf. In 2D, Rubicante has 15,000 HP in the duel or 50,000 HP against the full party. Have Edge use Spider Silk, Hermes Sandals, X-Potions and Throw or regular attacks. Rubicante absorbs Fire with his cloak open and Ice with it closed. Use Lightning or weapons; late in the fight, attack with the cloak closed to cut down on healing counters. For 3D Bestiary #185 and #186, save first, fight him once each way, and keep the solo win save.',
      in2d('On B11, take Poison Axe, Cottage, Ether and Moonring Blade.'),
      in3d('Continue to Lair of the Father B2, where a lone Thunder Dragon can appear under Full Moon. Enter the Giant of Babil for the CPU.'),
      'Defeat the Defense Node first, since it heals the CPU by about 3,400 HP each turn. Leave the Strike Module alone until the CPU falls. With one node alive, the CPU uses Reflect instead of its deadliest attacks. Cast Slow on the Strike Module and use Shell against Penetrating Laser. In 2D, the CPU has 33,000 HP and each node has 5,000 HP. Use weapons to defeat the CPU, then destroy the Strike Module for Yoichi Bow and Yoichi Arrows.',
      in2d('On B12, take White Tiger Mask, two Lunar Curtains, Fuma Shuriken, Dry Ether and Cottage. A lone Gold Dragon can appear in the north passage during Full Moon.'),
      in3d('Go through Lair of the Father B3 after the CPU. You can fight the optional Lunar Dragon there now or return later. Continue to upper Feymarch and rest to learn Spiral Blow. Asura is in lower Feymarch and Leviathan is in middle Feymarch.'),
      'Put Rydia in your active party before fighting Asura or Leviathan, or you lose their summons. Against Asura (56,666 HP in 2D), use Protect and Blink against her physical counters. Cast Reflect on Asura so her Curaja heals your team instead. Win Minerva Bustier. Against Leviathan (72,000 HP in 2D), use Slow, Shell and Thundaga. Win Mystic Whip.',
      in3d('After both summons rejoin, cross Subterrane B8 to B11. Look for a Ribbon on B11 and an optional lone Gold Dragon under Full Moon.'),
      'Save before the Dark Knight on B13 in 2D or B12 in 3D. Start the fight with [[SPOILER:Man in Black|Golbez]], Cecil, Rosa and Ceodore in the active party. The Dark Knight has 50,000 HP in 2D. Use Rosa to heal through Darkness and get everyone above 1 HP after Black Fang. Cecil cannot be revived before he awakens. In 3D, you can record Bestiary #150 on a separate attempt, but keep the four-hero win for #151 and the True Ending. Pick up Excalibur from the floor after the fight to open the Depths and add ??? to the Lunar Whale elevator.',
    ],
    pickups: [
      {
        id: 'eid-bomb',
        name: 'Bomb (Hidden Summon Drop)',
        location: 'Subterrane B5 — southeast room. Equip Rare Band or Rare Band V2.',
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
        name: 'True Ending Party Survives',
        location: 'Dark Knight on Subterrane B12 (3D) or B13 (2D). Bring [[SPOILER:Man in Black|Golbez]], Cecil, Rosa and Ceodore.',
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
      hpNote: '50,000 HP (2D)',
      weaknesses: 'Focus on keeping the required characters alive, not dealing damage quickly.',
      moonAdvice: 'Waxing Moon (+25% White Magic) boosts Rosa’s Curaja and Divine Heal.',
      partyRequirement: 'Start with [[SPOILER:Man in Black|Golbez]], Cecil, Rosa and Ceodore in the active party.',
      strategy: [
        'Without Cecil or [[SPOILER:Man in Black|Golbez]], Darkness drops the party to 1 HP and ends the fight in a loss. If you leave out Rosa or Ceodore, [[SPOILER:Man in Black|Golbez]] dies for good.',
        'Heal with Rosa and Divine Heal until Cecil recovers and [[SPOILER:Man in Black|Golbez]] survives the fight.',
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
    title: 'The Depths, Bahamut & the ??? Trader Hub',
    area: 'Depths B1F → ??? Hub → Depths B4 (3D) or B20 (2D)',
    systemIntros: [
      {
        title: 'The ??? Trader Hub (Tail Collector & Tradingway)',
        body: 'Visit ??? from page 2 of the Lunar Whale elevator once you enter the Depths. The Tail Collector trades colored Tails and the Rainbow Tail for gear on 1F, and Tradingway trades Adamantite for Adamant gear on 2F.',
      },
    ],
    moonTip:
      'Stock up on Cottages at the B1F shop before hunting rare Tails in the Subterrane. Equipping Rare Band V2 (from a Green Tail) and four extra Rare Bands speeds up rare drops dramatically. Switch to Waxing Moon before fighting Bahamut!',
    cutoffWarning:
      'Rydia MUST be in your active party when you face Bahamut on Depths B4 (3D) or B20 (2D), or Bahamut instantly wipes your party with Mega Flare and cannot be recovered.',
    editionDelta: {
      remake3d:
        'The Depths has 13 floors (Bahamut is on B4). The 2D Developers’ Office is not in ???, though Lustful Lali-Ho #8 is still on the 2F bed.',
      psp2d:
        'The Depths has 29 floors (Bahamut is on B20) with retro Final Fantasy I–VI bosses on the way down, and ??? also holds a hidden Developers’ Office.',
      wiiware2d:
        'The Depths has 29 floors (Bahamut is on B20) with retro Final Fantasy I–VI bosses and the hidden Developers’ Office in ???.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Postgame'],
    summary:
      'Stock up at Depths B1F, unlock ??? to grab Lustful Lali-Ho #8 and trade your Tails and Adamantite, then descend with Rydia to recover Bahamut.',
    steps: [
      'On Depths B1F, stock up at the Namingway/Hummingway shop (X-Potions, Cottages, Dry Ethers, Elixirs and Fuma Shurikens), heal on the free glass tile, and ride the Interdimensional Elevator back to the Lunar Whale.',
      'Open the Lunar Whale elevator, flip to Page 2, and teleport to ???. Climb to the 2nd floor bed for Lustful Lali-Ho #8 (completing the set of 8 magazines).',
      'In both 2D and 3D, Tradingway charges 3 Adamantite for Adamant Armor (50 Defense, 20 Magic Defense, +5 to all stats), 2 each for the Adamant Helm and Adamant Shield, and 1 for Adamant Gloves. Everyone except Calca and Brina can equip the shield.',
      'Trade Rainbow Tail for Limit Ring, which lets the wearer deal more than 9,999 damage. Trade Pink Tail for Pink Armor, not Adamant Armor. The Tail Collector also takes Gold, Black, Green and other colored Tails.',
      in3d('If you saved 7 Small Tails for achievements, return to Earth through the Float Crystal now that ??? is open. Save, buy a colored tail from the apprentice, take it to the Tail Collector to earn its achievement, then reload the same save to try a different tail. Pink Tail cannot be bought this way.'),
      in2d('Optional 2D Secret — Developers’ Office (northwest secret wall on ??? 1F): talk to the soldier at the table once for a spare Lustful Lali-Ho, toss Lustful Lali-Hos into the north pot to challenge Takashi Tokita for Discovery Books (+50 Max MP each), talk repeatedly to Akira Oguro in the east room for 10 Hi-Potions, and weave through the northwest secret wall to the kitten for free full healing.'),
      in3d('In 3D Depths B1–B4, open Holy Lance and Robe of Lords on B1 and Thor’s Hammer on B2. B2 is also the best spot to grind characters to Lv. 70 (and grab the Goblin summon if still missing): equip Level Bands under Full Moon, cast Break on Goblin Princes, and run from Blue Dragons. Rest at the B4 save point to unlock the final camp Band, Double Jump (Ceodore and Kain).'),
      in2d('In 2D Depths B1–B19, pick up Crystal Shield (B2), Cat-Ear Hood (B3), Protect Ring and east-wall Brave Suit (B4), Hypnocrown from two Great Malboros in a trapped chest (B6), Crystal Gloves (B7), Red Jacket (B8), Crystal Helm (B9), Black Garb (B10), Crystal Mail (B11), Ribbon (B12), Lunar Mail and south-arch invisible-bridge Lunar Shield (B14), Lunar Gloves via B15 North’s east-rock secret path, and Lunar Helm on B18’s south purple tile.'),
      {
        text: 'To earn gil and EXP on B5, put Rydia in the party and save. Restart the game, load that save and walk about 10 steps to get the first turn against two Goblin Princes and two Sahagin Princes. Skip to Rydia’s turn and summon Odin for 40,000 gil, 11,000 EXP and an X-Potion. Heal on the glass tile on B1 when needed.',
        editions: ['wiiware-2d'],
      },
      in2d('Mandatory 2D Boss Locks before B20 Bahamut (full fight tips in Stop 22): clear all four crystal bosses on B5 (Lich, Marilith, Kraken, Tiamat), B9 (rest for Spiral Blow; Astaroth, Beelzebub, King Behemoth, Iron Giant) and B12 (Cerberus, Twinhead Dragon, Echidna, Ahriman). On B14, defeat Gilgamesh (rest afterward for Double Jump!) and Atomos. On B15 North, rest at the save point and defeat Ghost Train and Ultros/Orthros to open the center teleporter to B15 South.'),
      'Before confronting Bahamut and [[SPOILER:Mysterious Girl|Maenad]] on B4 (3D) or B20 (2D), put Rydia in your active party, set Waxing Moon, and cast Float before the fight. Survive the opening Meteor and cast Slow on Bahamut right away (re-cast it if she Hastes him). Do not waste turns stacking Shell or Reflect before countdown 0, because [[SPOILER:Mysterious Girl|Maenad]] casts Black Hole right before Mega Flare to erase all buffs! Instead, keep HP full before Mega Flare hits, revive your White Mage first, and immediately cast Float before her follow-up Quake. (At Lv. 54+ in 3D, Haste plus Double Jump and Leviathan can even finish Bahamut before Mega Flare.) With Rydia, Asura and Leviathan recovered, Bahamut turns on [[SPOILER:Mysterious Girl|Maenad]] and rejoins Rydia.',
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
        location: '??? 2F — give Tradingway 3 Adamantite for Adamant Armor.',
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
          { name: 'Elixir', price: '100,000 gil', note: 'Restores HP and MP in an emergency during long boss fights' },
          { name: 'Phoenix Down', price: '100 gil' },
          { name: 'Remedy', price: '5,000 gil' },
          { name: 'Cottage', price: '500 gil', note: 'Buy 99 for Moon-phase rare tail farming' },
          { name: 'Emergency Exit', price: '180 gil' },
          { name: 'Gnomish Bread', price: '100 gil' },
          { name: 'Shuriken', price: '200 gil' },
          { name: 'Cross Shuriken', price: '20,000 gil', note: 'Edge’s Throw is unaffected by the Moon Phase' },
          { name: 'Fuma Shuriken', price: '50,000 gil', note: 'Edge’s strongest shuriken for Throw' },
        ],
      },
    ],
    boss: {
      name: 'Bahamut',
      hpNote: '120,000 HP (2D)',
      weaknesses: 'Vulnerable to Slow. [[SPOILER:Mysterious Girl|Maenad]] cannot be targeted and erases buffs with Black Hole right before Mega Flare.',
      moonAdvice: 'Use Waxing Moon (+25% White Magic, -25% Black Magic) to soften turn-1 Meteor and strengthen your heals.',
      partyRequirement: 'Rydia must be in the active party (instant Mega Flare wipe without her; having Asura and Leviathan recovered triggers the best ending to the fight).',
      strategy: [
        'Survive the opening Meteor with fast revives and X-Potions, then cast Slow on Bahamut (re-apply if she Hastes him).',
        'Skip Shell and Reflect right before countdown 0 — Black Hole strips every buff immediately before Mega Flare.',
        'After Mega Flare hits, revive your White Mage first and cast Float immediately before the follow-up Quake.',
      ],
      rewards: 'Bahamut Summon.',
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
    area: 'Lair of the Father B3 → Depths → Bottommost Depths',
    moonTip:
      'Use Waning Moon (+25% Attack) for Limit Ring physical Bands that break 9,999 damage (Final Fantasy, Sky Grinder, Advanced Blade, Trinity Crusade), or Waxing Moon (+25% White Magic) if you want safer Curaja and Arise healing.',
    editionDelta: {
      remake3d:
        'Four optional Lunar Eidolon superbosses guard Dualcast, Ragnarok, Hero’s Shield and Ultima Weapon. Clearing the game unlocks New Game+, carrying over Levels, HP, MP and Dualcast.',
      psp2d:
        'In the 29-floor Depths, you can fight bosses from Final Fantasy I–VI and find a secret Dualcast crystal on B15 South.',
    },
    tags: ['Base Story', 'Postgame', '3D Remake', '2D PSP / WiiWare'],
    summary:
      'Take down the optional superbosses, learn Dualcast, collect the Earth Crystals, and defeat the Final Boss in the Bottommost Depths.',
    steps: [
      in3d('Claim Dualcast first: head back to Subterrane / Lair of the Father B3 and defeat Lunar Dragon (105,000 HP, Lv. 99) with Palom, Porom or Leonora in your active party (or swap one in before claiming) so they learn Dualcast (“Twofer” — carries into New Game+!).'),
      in3d('Depths B10 chest — Lunar Odin (95,000 HP, Lv. 99, weak to Lightning → Ragnarok): cast Blink on your party right away, use Spider Silk while his sword arm is raised so he does not counter with Haste, and burst him down with Dualcast Thundaga and Double Jump before Zantetsuken.'),
      in3d('Depths B11 chest — Lunar Leviathan (Lv. 99, well over 100,000 HP — roughly 110,000–215,000 HP, ignore tables listing 1 HP; weak to Lightning → Hero’s Shield): open Turn 1 with Zeus’s Wrath or Heavenly Wrath to disrupt his rising-water Tidal Wave, then keep Shell up and hammer him with Dualcast Thundaga and 9,999+ Bands.'),
      in3d('Depths B12 chest — Lunar Bahamut (500,000 HP, Lv. 99 → Ultima Weapon): his Mega Flare countdown drops by 1 every time you hit him! Cast Reflect or use Lunar Curtains to bounce Mega Flare back, re-apply Reflect right after Black Hole, and keep Edge on Remedy, X-Potion and Elixir duty instead of poking the countdown.'),
      in2d('On B5, B9 and B12, defeat all four crystal bosses on each floor to turn on its exit teleporter. On B5, cast Float against Lich to win Assassin Dagger. Marilith gives Rising Sun. Use Shell against Kraken’s Tidal Wave to win Triton Dagger. Tiamat gives Dragon Claws.'),
      in2d('On B9, rest to learn Spiral Blow. Astaroth gives Seraphim Mace and Beelzebub gives Loki’s Harp. Against King Behemoth (95,000 HP), use Blink on all five heroes to dodge its counters. Set Waxing Moon, cast Shell up to four times and heal to full HP before the last hit so you can survive its Meteor counter. Win Tiger Fang. Use weapons against Iron Giant, since it counters magic and summons with Meteor. Win Gigant Axe.'),
      in2d('On B12, Cerberus gives Thor Hammer and Twinhead Dragon gives Holy Lance. Cast Float against Echidna to win Perseus Bow and Arrows. If Ahriman keeps casting Doom on everyone, knock out and revive one ally with Doom to break the loop. Win Masamune.'),
      in2d('On B14, take Lunar Mail in the northwest. Defeat Gilgamesh at the Ruins crystal for Excalipoor, then rest for Double Jump. Walk south from the arch over the invisible path to take Lunar Shield. Enter the maze door to fight Atomos at the Twisted Space crystal. Use Slow and Shell to handle Meteor, then take Robe of Lords in the Interior.'),
      in2d('Optional on B14: Follow the south path to Omega (165,000 HP) for Hero’s Shield. It starts with Reflect and often counters items and Bands, but rarely counters Bahamut. Use Spider Silk one at a time and heal with X-Potions after Laser, Sap or Maelstrom. When Omega raises Omeguard and hits only deal 1 damage, hit it twice with any attack to break the shield.'),
      in2d('Optional on B14: Open the chest on the west platform to fight Nova Dragon, also called Lord Dragon or Shinryu (180,000 HP). Its first Tidal Wave hits for about 4,000 damage. Revive and use X-Potions right away. It absorbs Holy, and it casts Meteor when defeated. Keep Shell up and heal to full before the last hit to win Ragnarok.'),
      in2d('On B15 North, rest at the save point. Take Lunar Gloves through the secret path at the east rock and fight the two Worst Malboros guarding Elixirs. Defeat Ghost Train and Ultros/Orthros to open the center teleporter to B15 South. Ghost Train (110,000 HP) attacks from behind, so swap your rows before the fight. Cast Holy or Curaja to win Mutsunokami.'),
      in2d('Against Ultros/Orthros, cast Float for Quake. In the first phase use Firaga. He counters male attackers with Constrict or Bile. In his second form, he absorbs elemental damage and Holy and counters Fire with Tidal Wave. Cast Reflect on a Black Mage and bounce Flare off them instead. Use Shell in case he casts Meteor at the end. Win Knife.'),
      in2d('On B15 South, look for the roaming Deathgaze (120,000 HP). Bring characters whose levels are not multiples of five, and be ready for Death at the start of the fight. Use Fire, Holy or Throw. If you flee, it keeps the damage you dealt. After winning, go southeast, take the Remedy and then the Light Curtain outside to the east. Walk between the two blue crystals onto a hidden bridge and touch the crystal to teach Dualcast to Palom, Porom or Leonora.'),
      in2d('Optional on B15 South: Touch the glowing crystal for Ultima Weapon (230,000 HP). Cast Float before the fight. Use Slow and Blink, and cast Shell up to four times for charged Meteor. Cast Reflect on Ultima Weapon after Slow so its Haste, Protect and Shell bounce to your party. Take the southwest teleporter through B16–B19, stopping at the south purple tile on B18 for Lunar Helm.'),
      'Before entering the Bottommost Depths: on B24 (2D) or B8 (3D), inspect the flashing pod left of the north door to free the young Maenad and open the center door. On B25 (2D) or B9 (3D), inspect all 8 Earth Crystals (you MUST have them for Phase 3 of the final boss!), then save at B29 (2D) or B13 (3D).',
      'Against [[SPOILER:Final Boss|The Creator]], defeat the Shell (30,000 HP in 2D). It waits until it turns white to use Drain and Osmose. In Phase 1 (42,000 HP in 2D), it casts Reflect and copies attacks with Binding Glare. Summons trigger a Mega Flare counter in 2D. Use weapon attacks and Bands that can deal more than 9,999 damage.',
      'In Phase 2 (51,000 HP in 2D), cast Slow, use Shell up to four times and keep Haste up against Flare, Mega Flare and Holy.',
      'After the scene, Phase 3 (200,000 HP in 2D) starts immune to damage. Use a Crystal from the bottom of your inventory before you attack. Stack Slow up to four times and use Shell and Float. Apply them again after Black Hole. Heal after Split (about 5,000 damage to one character) or Multiply (heavy damage to the party). A purple glow warns of Explode and Sap. The boss can heal itself for 9,999 HP with Regenerate. Use non-elemental Bands such as Final Fantasy, Advanced Blade, Sky Grinder or Double Jump, plus Bahamut or Meteor.',
      'As soon as the escape starts, open the menu and swap your front and back rows. Every ambush on the way up is a Back Attack, so this puts your tougher characters where they can take the hits. Fight through the ambushes from B29 to B20 in 2D or B13 to B4 in 3D, where the Maenads join you and finish the fight with Meteor.',
    ],
    bonusRoute: {
      title: 'After Clearing the Game: Lost Babil (PSP)',
      editions: PSP,
      intro: 'After clearing the game on PSP, pay Challengingway 500,000 gil in ??? to enter Lost Babil. This optional battle uses three teams of five characters each, so bring 15 well-equipped heroes and put a healer on every team.',
      steps: [
        'The first party faces Giant’s Torso and Right Arm. The second faces Giant’s Chest, Left Arm and Head. The third faces Defense System Ψ, Counter System X and Control System Ω. Keep Shell, Protect and Haste up. Use Bands that deal more than 9,999 damage, such as Final Fantasy, Makeshift Cannon and Advent of Phoenix. Win 3 Silver Apples and 2 Soma Drops.',
      ],
    },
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
      hpNote: 'Shell 30,000 → Phase 1 42,000 → Phase 2 51,000 → Phase 3 200,000 HP (2D)',
      weaknesses: 'Phase 3 starts immune — use a Crystal item from your inventory! Stick to non-elemental 9,999+ Bands because Transform shifts elemental weaknesses.',
      moonAdvice: 'Waxing Moon (+25% White Magic) helps heal through Explode, Multiply and Meteor; Waning Moon (+25% Attack) boosts Limit Ring physical Bands.',
      partyRequirement: 'For the True Ending, keep [[SPOILER:Man in Black|Golbez]], Cecil, Rosa and Ceodore alive through the Dark Knight fight. Inspect all 8 Earth Crystals on B25 (2D) or B9 (3D) before fighting this boss.',
      strategy: [
        'Use weapons and high-damage Bands against the Shell and Phase 1. Phase 1 reflects magic and, in 2D, counters summons with Mega Flare. In Phase 2, cast Slow and stack Shell up to four times to survive Flare, Mega Flare and Holy.',
        'In Phase 3, use a Crystal from your inventory to make the boss vulnerable. Keep Slow, Shell and Float active and recast them after Black Hole. Heal after Split (about 5,000 damage to one hero), Multiply (heavy damage to the party) and Explode (purple glow, followed by Sap).',
        'Escape: swap your front and back rows before running so Back Attacks hit your tough frontliners instead of casters, and hold out until the Maenads finish it on B20 (2D) or B4 (3D).',
      ],
      rewards: 'True Ending if all four heroes survived the Dark Knight fight (“Crystal Savior” in 3D).',
    },
    storyModeEssential: true,
  },
];
