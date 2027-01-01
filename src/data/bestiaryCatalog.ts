import type { NumberedBestiary2DEntry, NumberedBestiary3DEntry } from '../types/guide';

/**
 * Complete 2D PSP Complete Collection numbered Bestiary (#001-#363).
 * WiiWare shares #001-#352 (no in-game Bestiary menu); #353-#363 are PSP-exclusive Lost Babil entries.
 * Cross-verified across GameFAQs Caldor #62210, Macuelos #67884, gamingrat #63680, mynockx #57019, FF Wiki, and ff4afterpsp.
 */
export const BESTIARY_2D_363: NumberedBestiary2DEntry[] = [
  {
    "id": "b2d-001",
    "number": 1,
    "name": "Goblin1",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Adamant Isle Overworld; Ceodore: Adamant Isle Grotto B1F/B2F/B3F; Ceodore: Baron Castle — Outside; Ceodore: Mysidia Overworld; Ceodore: Baron Overworld (+30 more zones)",
    "hp": "6",
    "exp": "28",
    "gil": "5",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-002",
    "number": 2,
    "name": "Basilisk",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "edward"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "7. Edward's Tale"
    ],
    "location": "Rydia: Underworld; Rydia: Sylph Cave B1F; Rydia: Agart Overworld; Yang: Fabul Overworld; Yang: Mt. Hobs Overworld (+5 more zones)",
    "hp": "90",
    "exp": "110",
    "gil": "30",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-003",
    "number": 3,
    "name": "Helldiver",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "palom",
      "edge"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale"
    ],
    "location": "Ceodore: Adamant Isle Overworld; Palom: Troia Overworld; Edge: (Izayoi) Tower of Trials — First Area; Edge: (Izayoi) Tower of Trials — Second Area",
    "hp": "18",
    "exp": "40",
    "gil": "5",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon)",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-004",
    "number": 4,
    "name": "Floating Eye",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "palom",
      "edge"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale"
    ],
    "location": "Ceodore: Adamant Isle Overworld; Rydia: Passage of the Eidolons B3F/B2F/B1F; Palom: Troia Overworld; Edge: (Izayoi) Tower of Trials — First Area; Edge: (Izayoi) Tower of Trials — Second Area",
    "hp": "20",
    "exp": "42",
    "gil": "9",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-005",
    "number": 5,
    "name": "Larva",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale"
    ],
    "location": "Ceodore: Adamant Isle Grotto B1F/B2F/B3F; Ceodore: Mysidia Overworld; Rydia: Passage of the Eidolons B3F/B2F/B1F; Yang: Mt. Hobs — East Slope; Yang: Mt. Hobs — West Slope (+8 more zones)",
    "hp": "28",
    "exp": "49",
    "gil": "8",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-006",
    "number": 6,
    "name": "Cave Bat",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "edward"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "7. Edward's Tale"
    ],
    "location": "Ceodore: Baron Castle — Outside; Ceodore: Baron Castle — East Tower 1F/2F/3F; Ceodore: Mist Cave B1F/B2F(A)/B3F/B2F(B); Rydia: Sealed Cave B1F/B2F/B3F/B4F; Rydia: Agart Mine B1F/B2F/B3F/B4F (+10 more zones)",
    "hp": "334",
    "exp": "598",
    "gil": "82",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-007",
    "number": 7,
    "name": "Treant",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "porom",
      "edward",
      "crystals"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "10. The Crystals"
    ],
    "location": "Rydia: Agart Mine B1F/B2F/B3F/B4F; Porom: Passage of the Eidolons B1F/B2F; Edward: Baron Overworld; Crystals: Baron Overworld; Crystals: Mist Overworld",
    "hp": "335",
    "exp": "687",
    "gil": "148",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal: Diet Ration",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-008",
    "number": 8,
    "name": "Sword Rat",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Adamant Isle Overworld; Ceodore: Adamant Isle Grotto B1F/B2F/B3F; Ceodore: Baron Castle — East Tower 1F–B2F; Ceodore: Mysidia Overworld; Ceodore: Baron Overworld (+19 more zones)",
    "hp": "30",
    "exp": "66",
    "gil": "13",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal: Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-009",
    "number": 9,
    "name": "Tiny Mage",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "porom"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale"
    ],
    "location": "Ceodore: Mysidia Overworld; Rydia: Underworld; Rydia: Sylph Cave B1F; Rydia: Agart Overworld; Yang: Fabul Overworld (+10 more zones)",
    "hp": "69",
    "exp": "132",
    "gil": "63",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-010",
    "number": 10,
    "name": "Desert Sahagin",
    "category": "Regular",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Damcyan Overworld; Kaipo Overworld",
    "hp": "20",
    "exp": "70",
    "gil": "17",
    "weaknesses": "Weak: Ice",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-011",
    "number": 11,
    "name": "Eyewing Moth",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale"
    ],
    "location": "Ceodore: Adamant Isle Grotto B3F; Ceodore: Mysidia Overworld; Rydia: Passage of the Eidolons B3F/B2F/B1F; Yang: Mt. Hobs — East Slope; Yang: Mt. Hobs — West Slope (+7 more zones)",
    "hp": "40",
    "exp": "74",
    "gil": "18",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-012",
    "number": 12,
    "name": "Hundlegs",
    "category": "Regular",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Damcyan Overworld; Impact Crater — Upper Wall; Impact Crater — Middle Wall; Kaipo Overworld",
    "hp": "60",
    "exp": "79",
    "gil": "20",
    "weaknesses": "Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-013",
    "number": 13,
    "name": "Sand Worm1",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "edward"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "7. Edward's Tale"
    ],
    "location": "Rydia: Passage of the Eidolons B2F/B1F; Edward: Damcyan Overworld; Edward: Impact Crater — Upper Wall; Edward: Impact Crater — Middle Wall; Edward: Kaipo Overworld",
    "hp": "75",
    "exp": "82",
    "gil": "22",
    "weaknesses": "Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Potion, Hi-Potion, Remedy, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-014",
    "number": 14,
    "name": "Gigantoad",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale"
    ],
    "location": "Rydia: Sylph Cave B1F; Yang: Impact Crater — Upper Wall; Yang: Impact Crater — Floor; Yang's Challenge Dungeon (Passage to Second Chamber); Palom: Troia Castle Waterway B1F/B2F/B3F/B4F (+8 more zones)",
    "hp": "47",
    "exp": "89",
    "gil": "24",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-015",
    "number": 15,
    "name": "Fangshell",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "porom"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "6. Porom's Tale"
    ],
    "location": "Ceodore: Old Waterway B4F/B3F; Yang: Impact Crater — Upper Wall; Yang: Impact Crater — Middle Wall; Yang: Impact Crater — Lower Wall; Yang: Impact Crater — Floor (+6 more zones)",
    "hp": "58",
    "exp": "101",
    "gil": "28",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-016",
    "number": 16,
    "name": "Zombie",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale"
    ],
    "location": "Ceodore: Devil's Road (Baron); Yang: Mt. Hobs — East Slope; Yang: Mt. Hobs — East Trail; Yang: Mt. Hobs — West Slope; Yang: Adamant Isle Forest — Yang 1 (+29 more zones)",
    "hp": "52",
    "exp": "112",
    "gil": "31",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-017",
    "number": 17,
    "name": "Killer Fish",
    "category": "Regular",
    "taleIds": [
      "yang",
      "palom",
      "porom"
    ],
    "taleLabels": [
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale"
    ],
    "location": "Yang: Impact Crater — Upper Wall; Yang: Impact Crater — Middle Wall; Yang: Impact Crater — Lower Wall; Yang: Impact Crater — Floor; Yang's Challenge Dungeon (Passage to Second Chamber) (+3 more zones)",
    "hp": "65",
    "exp": "119",
    "gil": "30",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-018",
    "number": 18,
    "name": "Blood Flower",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "edge"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "5. Edge's Tale"
    ],
    "location": "Rydia: Sealed Cave B1F/B2F; Edge's Challenge Dungeon (Second Floor); Edge's Challenge Dungeon (Third Floor); Edge's Challenge Dungeon (Fourth Floor); Edge's Challenge Dungeon (Last Floor)",
    "hp": "370",
    "exp": "1,204",
    "gil": "32",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal: Diet Ration",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-019",
    "number": 19,
    "name": "Toadgre",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "kain"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale"
    ],
    "location": "Rydia: Sylph Cave B1F; Yang: Impact Crater — Middle Wall; Yang's Challenge Dungeon (Passage to Second Chamber); Palom's Challenge Dungeon (Bridge Floor); Palom's Challenge Dungeon (Convoy Floor) (+10 more zones)",
    "hp": "59",
    "exp": "127",
    "gil": "34",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-020",
    "number": 20,
    "name": "Red Mousse",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "palom",
      "edge",
      "porom",
      "edward",
      "lunarians"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Rydia: Sealed Cave B2F/B3F; Palom: Tower of Trials 1F–7F; Palom's Challenge Dungeon (Flan Floor); Edge: (Gekkou) Impact Crater — Lower Wall; Edge: (Gekkou) Impact Crater — Middle Wall (+5 more zones)",
    "hp": "35",
    "exp": "134",
    "gil": "36",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "editionTag": "2d-both",
    "enemyType": "Flan"
  },
  {
    "id": "b2d-021",
    "number": 21,
    "name": "Yellow Jelly",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain",
      "lunarians"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Ceodore: Devil's Road (Mysidia); Ceodore: Devil's Road (Baron); Ceodore: Mist Cave B1F; Rydia: Passage of the Eidolons B2F/B1F; Rydia: Underworld (+17 more zones)",
    "hp": "55",
    "exp": "144",
    "gil": "33",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "editionTag": "2d-both",
    "enemyType": "Flan"
  },
  {
    "id": "b2d-022",
    "number": 22,
    "name": "Sahagin",
    "category": "Regular",
    "taleIds": [
      "yang",
      "palom",
      "edge",
      "porom",
      "edward"
    ],
    "taleLabels": [
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale"
    ],
    "location": "Yang: Fabul Overworld; Yang: Ship Overworld; Yang's Challenge Dungeon (Passage to Second Chamber); Palom: Troia Castle Waterway B1F/B2F/B3F/B4F; Palom's Challenge Dungeon (Bridge Floor) (+12 more zones)",
    "hp": "64",
    "exp": "136",
    "gil": "38",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: None · Steal: X-Potion",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-023",
    "number": 23,
    "name": "Leshy",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "edward",
      "lunarians"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "7. Edward's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Rydia: Underworld; Rydia: Sylph Cave B1F; Rydia: Agart Overworld; Yang: Fabul Overworld; Yang: Mt. Hobs Overworld (+12 more zones)",
    "hp": "130",
    "exp": "157",
    "gil": "42",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Ghoul"
  },
  {
    "id": "b2d-024",
    "number": 24,
    "name": "Caterpillar",
    "category": "Regular",
    "taleIds": [
      "edge",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (Second Floor); Edge's Challenge Dungeon (Third Floor); Edge's Challenge Dungeon (Fourth Floor); Edge's Challenge Dungeon (Last Floor); Lunarians: Moon Overworld (+2 more zones)",
    "hp": "986",
    "exp": "2,822",
    "gil": "39",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-025",
    "number": 25,
    "name": "Goblin Captain",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Rydia: Sealed Cave B1F–B5F (Trap Door); Rydia: Challenge Dungeon (A) 1F (Trap Door); Rydia: Challenge Dungeon (B) 1F (Trap Door); Rydia's Challenge Dungeon 2F (Trap Door); Yang's Challenge Dungeon (Passage to Final Chamber) (+21 more zones)",
    "hp": "199",
    "exp": "1,930",
    "gil": "45",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-026",
    "number": 26,
    "name": "Black Lizard1",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B3F/B4F; Edge: Tower of Babil B4F/B5F; Kain: Baron Overworld; Kain: Mist Cliff — Third Area (West, Top); Kain: Mist Cliff — Fourth Area (East, Top) (+11 more zones)",
    "hp": "792",
    "exp": "1,298",
    "gil": "43",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle, Medusa Arrows, Stoneblade · Steal: Gold Needle",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-027",
    "number": 27,
    "name": "Adamantoise1",
    "category": "Regular",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Antlion's Den B1F/B2F/B3F; Antlion's Den — Treasure Room B2F; Impact Crater — Upper Wall; Impact Crater — Middle Wall; Impact Crater — Lower Wall",
    "hp": "190",
    "exp": "234",
    "gil": "46",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-028",
    "number": 28,
    "name": "Domovoi",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "edge",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Baron Castle — Outside; Ceodore: Meadow; Ceodore: Baron Overworld; Rydia: Passage of the Eidolons B3F/B2F/B1F; Rydia: Underworld (+26 more zones)",
    "hp": "37",
    "exp": "184",
    "gil": "48",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-029",
    "number": 29,
    "name": "Purple Bavarois",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Mist Cave B1F; Ceodore's Challenge Dungeon B4F; Rydia: Sealed Cave B2F/B3F/B4F/B5F; Rydia: Challenge Dungeon (B) 1F; Palom's Challenge Dungeon (Flan Floor) (+18 more zones)",
    "hp": "105",
    "exp": "750",
    "gil": "50",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Flan"
  },
  {
    "id": "b2d-030",
    "number": 30,
    "name": "Gatlinghog1",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "edge",
      "edward"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "5. Edge's Tale",
      "7. Edward's Tale"
    ],
    "location": "Ceodore: Baron Castle — East Tower 1F–B2F; Ceodore: Baron Overworld; Rydia: Underworld; Rydia: Agart Overworld; Yang: Fabul Overworld (+8 more zones)",
    "hp": "115",
    "exp": "335",
    "gil": "53",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-031",
    "number": 31,
    "name": "Mortblossom",
    "category": "Regular",
    "taleIds": [
      "porom",
      "edward",
      "crystals"
    ],
    "taleLabels": [
      "6. Porom's Tale",
      "7. Edward's Tale",
      "10. The Crystals"
    ],
    "location": "Porom: Passage of the Eidolons B2F/B3F; Edward: Baron Overworld; Crystals: Baron Overworld; Crystals: Mist Overworld",
    "hp": "440",
    "exp": "650",
    "gil": "210",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal: Diet Ration",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-032",
    "number": 32,
    "name": "Spirit",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Baron Castle — Observation Platform; Ceodore: Mysidia Overworld; Ceodore: Devil's Road — Mysidia; Ceodore: Devil's Road — Baron; Rydia: Sylph Cave B1F (+28 more zones)",
    "hp": "86",
    "exp": "278",
    "gil": "66",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Ghoul"
  },
  {
    "id": "b2d-033",
    "number": 33,
    "name": "Skeleton",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Devil's Road — Mysidia; Rydia: Sylph Cave B1F/B2F/B3F; Yang: Mt. Hobs — East Slope; Yang: Mt. Hobs — East Trail; Yang: Mt. Hobs — Summit (+24 more zones)",
    "hp": "135",
    "exp": "238",
    "gil": "126",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-034",
    "number": 34,
    "name": "Cockatrice",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Baron Castle — Eastern Courtyard; Ceodore: Baron Castle — Outside; Ceodore: Baron Castle — Observation Platform; Ceodore: Mysidia Overworld; Ceodore: Baron Overworld (+19 more zones)",
    "hp": "149",
    "exp": "275",
    "gil": "45",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal: Phoenix Down",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-035",
    "number": 35,
    "name": "Gargoyle",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Adamant Isle Overworld; Ceodore: Baron Castle; Ceodore: Baron Castle — Outside; Ceodore: Baron Castle — East Tower 1F–B2F; Ceodore: Mysidia Overworld (+25 more zones)",
    "hp": "160",
    "exp": "315",
    "gil": "61",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-036",
    "number": 36,
    "name": "Fledgling Rukh",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Mythril Overworld; Mysidia Overworld; Agart Overworld",
    "hp": "50",
    "exp": "1,004",
    "gil": "81",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon)",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-037",
    "number": 37,
    "name": "Belphegor1",
    "category": "Regular",
    "taleIds": [
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Kain's Challenge Dungeon (Underground Cavern (Exterior)); Kain's Challenge Dungeon (Underground Cavern (Interior)); Lunarians: Lunar Subterrane B8F/B9F/B10F/B11F; Lunarians: Challenge Dungeon #2 — First Room; Lunarians: Challenge Dungeon #2 — Third Room (+3 more zones)",
    "hp": "2,200",
    "exp": "4,088",
    "gil": "484",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Ghoul"
  },
  {
    "id": "b2d-038",
    "number": 38,
    "name": "Zu1",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "porom",
      "edward",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Baron Castle — Eastern Courtyard; Ceodore: Baron Overworld; Rydia: Leaving the Passage of Eidolons Overworld; Yang: Mt. Hobs — West Crossing; Yang: Mt. Hobs — West Vista (+8 more zones)",
    "hp": "941",
    "exp": "432",
    "gil": "281",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-039",
    "number": 39,
    "name": "Amoeba",
    "category": "Regular",
    "taleIds": [
      "yang",
      "edge",
      "porom"
    ],
    "taleLabels": [
      "3. Yang's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale"
    ],
    "location": "Yang: Impact Crater — Upper Wall; Yang: Impact Crater — Middle Wall; Yang: Impact Crater — Lower Wall; Yang: Impact Crater — Floor; Yang's Challenge Dungeon (Passage to Second Chamber) (+3 more zones)",
    "hp": "125",
    "exp": "225",
    "gil": "79",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent · Steal: Antidote",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-040",
    "number": 40,
    "name": "Alligator",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "palom",
      "porom",
      "edward"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale"
    ],
    "location": "Ceodore: Old Waterway B4F/B3F; Yang: Impact Crater — Upper Wall; Yang: Impact Crater — Middle Wall; Yang: Impact Crater — Lower Wall; Yang: Impact Crater — Floor (+17 more zones)",
    "hp": "175",
    "exp": "236",
    "gil": "40",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-041",
    "number": 41,
    "name": "Splasher",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "palom",
      "porom"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale"
    ],
    "location": "Ceodore: Old Waterway B4F/B3F; Yang: Impact Crater — Middle Wall; Yang: Impact Crater — Lower Wall; Yang: Impact Crater — Floor; Yang: Ship (+6 more zones)",
    "hp": "180",
    "exp": "430",
    "gil": "63",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-042",
    "number": 42,
    "name": "Baron Marine",
    "category": "Regular",
    "taleIds": [
      "yang"
    ],
    "taleLabels": [
      "3. Yang's Tale"
    ],
    "location": "Fabul",
    "hp": "65",
    "exp": "400",
    "gil": "100",
    "weaknesses": "Resists: Confuse, Dark, Holy",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-043",
    "number": 43,
    "name": "Captain",
    "category": "Regular",
    "taleIds": [
      "yang"
    ],
    "taleLabels": [
      "3. Yang's Tale"
    ],
    "location": "Fabul",
    "hp": "320",
    "exp": "600",
    "gil": "152",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "note": "Defeat the Captain BEFORE clearing the Baron Marines, or he flees and is missed."
  },
  {
    "id": "b2d-044",
    "number": 44,
    "name": "Soul",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Baron Castle — Outside; Ceodore: Devil's Road — Mysidia; Ceodore: Devil's Road — Baron; Rydia: Sylph Cave B1F/B2F/B3F; Yang: Mt. Hobs — East Vista (+26 more zones)",
    "hp": "200",
    "exp": "460",
    "gil": "59",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Ghoul"
  },
  {
    "id": "b2d-045",
    "number": 45,
    "name": "Bloodbones",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Baron Castle — Outside; Ceodore: Devil's Road — Mysidia; Ceodore: Devil's Road — Baron; Ceodore's Challenge Dungeon B3F; Rydia: Sylph Cave B2F/B3F (+35 more zones)",
    "hp": "210",
    "exp": "315",
    "gil": "81",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal: Eye Drops",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-046",
    "number": 46,
    "name": "Wraith",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Baron Castle — East Tower 1F–B2F; Ceodore: Devil's Road — Mysidia; Ceodore: Devil's Road — Baron; Rydia: Sylph Cave B2F/B3F; Yang: Adamant Isle Forest — Ursula 1 (+32 more zones)",
    "hp": "222",
    "exp": "505",
    "gil": "43",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Undead",
    "note": "Called \"Ghoul\" in 2D WiiWare guides; renamed \"Wraith\" in PSP and 3D."
  },
  {
    "id": "b2d-047",
    "number": 47,
    "name": "Skuldier",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B3F; Rydia: Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 3F (Chest); Rydia: Challenge Dungeon (Ropes) 3F; Yang's Challenge Dungeon (Passage to Final Chamber) (+13 more zones)",
    "hp": "740",
    "exp": "1,577",
    "gil": "116",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-048",
    "number": 48,
    "name": "Revenant",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Baron Castle — East Tower 1F–B2F; Ceodore: Devil's Road — Mysidia; Ceodore: Devil's Road — Baron; Rydia: Sylph Cave B3F; Yang: Adamant Isle Forest — Ursula 1 (+17 more zones)",
    "hp": "250",
    "exp": "575",
    "gil": "47",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-049",
    "number": 49,
    "name": "Succubus",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "edward"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "7. Edward's Tale"
    ],
    "location": "Ceodore: Mist Cave (A) B2F; Ceodore: Mist Cave B3F; Ceodore: Mist Cave (B) B2F; Rydia: Agart Mine B1F/B2F/B3F/B4F; Yang's Challenge Dungeon (Passage to Fourth Chamber) (+6 more zones)",
    "hp": "270",
    "exp": "810",
    "gil": "133",
    "weaknesses": "Weak: Fire, Holy · Resists: Death · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Vampire Fang, Lilith's Kiss · Steal: Vampire Fang",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-050",
    "number": 50,
    "name": "Cave Naga",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Mist Cave B1F/B3F; Ceodore: Mist Cave (A) B2F; Ceodore: Mist Cave (B) B2F; Rydia: Sealed Cave B1F/B3F; Rydia: Agart Mine B1F/B2F/B3F/B4F (+15 more zones)",
    "hp": "285",
    "exp": "740",
    "gil": "141",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal: Antidote",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-051",
    "number": 51,
    "name": "Bone Dragon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "C-Peninsula Overworld; Subterrane — Passage to B12F B11F; Subterrane — Exterior B12F; Subterrane — Interior B12F; Depths B2F/B4F (+1 more zone)",
    "hp": "12,000",
    "exp": "14,000",
    "gil": "6,750",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: Red Fang, Cursed Ring · Steal: Red Fang",
    "editionTag": "2d-both",
    "enemyType": "Dragon Undead"
  },
  {
    "id": "b2d-052",
    "number": 52,
    "name": "Electrofish",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "palom"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale"
    ],
    "location": "Ceodore: Old Waterway B4F/B3F; Yang: Impact Crater — Lower Wall; Yang: Impact Crater — Floor; Palom: Troia Castle Waterway 1F/2F/3F/4F; Palom's Challenge Dungeon (Convoy Floor)",
    "hp": "284",
    "exp": "640",
    "gil": "82",
    "weaknesses": "Resists: Pig, Mini · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-053",
    "number": 53,
    "name": "Gigas Gator",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "palom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Old Waterway B4F/B3F/B2F/B1F; Yang: Impact Crater — Lower Wall; Yang: Impact Crater — Floor; Yang: Adamant Isle Forest — Ursula 1; Yang: Adamant Isle Forest — Yang 1 (+9 more zones)",
    "hp": "292",
    "exp": "660",
    "gil": "101",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-054",
    "number": 54,
    "name": "Hydra",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "palom",
      "edward"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "7. Edward's Tale"
    ],
    "location": "Ceodore: Old Waterway B2F/B1F; Yang: Adamant Isle Forest — Ursula 1; Yang: Adamant Isle Forest — Forest Maze; Palom: Troia Castle Waterway 2F/3F/4F; Palom: Lodestone Cavern — Treasure Room 3F (+5 more zones)",
    "hp": "257",
    "exp": "670",
    "gil": "98",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-055",
    "number": 55,
    "name": "Flood Worm",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "palom"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale"
    ],
    "location": "Ceodore: Old Waterway B4F/B3F/B2F/B1F; Ceodore: Mist Cave B3F; Yang: Impact Crater — Floor; Palom: Troia Castle Waterway 2F/3F/4F; Palom: Lodestone Cavern — Treasure Room 2F/3F (+4 more zones)",
    "hp": "638",
    "exp": "690",
    "gil": "128",
    "weaknesses": "Weak: Lightning · Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Potion, Hi-Potion, Remedy, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-056",
    "number": 56,
    "name": "Baron Guardsman",
    "category": "Regular",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Old Waterway B2F/B1F; Mist Cave B1F",
    "hp": "280",
    "exp": "710",
    "gil": "153",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-057",
    "number": 57,
    "name": "Lamia",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B1F/B3F (Mystery Egg); Rydia: Challenge Dungeon (A) 1F (Mystery Egg); Rydia: Challenge Dungeon (B) 1F (Mystery Egg); Rydia's Challenge Dungeon 2F/3F; Rydia: Challenge Dungeon (Ropes) 3F (Mystery Egg) (+19 more zones)",
    "hp": "1,200",
    "exp": "2,059",
    "gil": "143",
    "weaknesses": "Resists: Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lamia Harp, Ruby Ring, Light Curtain, Angel Arrows · Steal: Lamia Harp",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-058",
    "number": 58,
    "name": "Needlehog",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Mist Cave (A) B2F; Ceodore: Mist Cave B3F; Ceodore: Mist Cave (B) B2F; Rydia: Sealed Cave B1F/B3F/B4F/B5F; Rydia: Agart Mine B1F/B2F/B3F/B4F (+16 more zones)",
    "hp": "398",
    "exp": "700",
    "gil": "119",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal: Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-059",
    "number": 59,
    "name": "Ettin Snake",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Mist Cave B1F/B3F; Ceodore: Mist Cave (A) B2F; Ceodore: Mist Cave (B) B2F; Rydia: Sealed Cave B1F/B3F; Rydia: Agart Mine B1F/B2F/B3F/B4F (+16 more zones)",
    "hp": "108",
    "exp": "720",
    "gil": "126",
    "weaknesses": "Weak: Ice, Holy · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn · Steal: Antidote",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-060",
    "number": 60,
    "name": "Storm Anima",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "palom",
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Rydia's Challenge Dungeon 3F; Rydia: Challenge Dungeon (Ropes) 3F; Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall) (+15 more zones)",
    "hp": "1,400",
    "exp": "2,459",
    "gil": "149",
    "weaknesses": "Weak: Holy · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal: Lightning Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-061",
    "number": 61,
    "name": "Mindflayer",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "edward"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "7. Edward's Tale"
    ],
    "location": "Ceodore: Mist Cave (A) B2F; Ceodore: Mist Cave B3F; Ceodore: Mist Cave (B) B2F; Rydia: Agart Mine B1F/B2F/B3F/B4F; Yang's Challenge Dungeon (Passage to Fourth Chamber) (+10 more zones)",
    "hp": "300",
    "exp": "1,000",
    "gil": "162",
    "weaknesses": "Resists: Poison, Death, Paralyze",
    "dropsOrSteal": "Drops: Hi-Potion, Unicorn Horn, Gold Hourglass, Mindflayer (Summon)",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-062",
    "number": 62,
    "name": "Naga",
    "category": "Regular",
    "taleIds": [
      "yang",
      "palom",
      "porom",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall); Palom's Challenge Dungeon (Town Floor); Porom: Mysidia (+9 more zones)",
    "hp": "320",
    "exp": "1,118",
    "gil": "150",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal: Antidote",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-063",
    "number": 63,
    "name": "Ogre",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Baron Castle — East Tower 1F/2F/3F; Ceodore: Mist Cave B1F/B3F; Ceodore: Mist Cave (A) B2F; Ceodore: Mist Cave (B) B2F; Rydia: Sealed Cave B4F/B5F (+19 more zones)",
    "hp": "865",
    "exp": "800",
    "gil": "134",
    "weaknesses": "Weak: Holy · Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal: Bacchus's Wine",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-064",
    "number": 64,
    "name": "Cait Sith",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Mist Cave (A) B2F; Ceodore: Mist Cave B3F; Ceodore: Mist Cave (B) B2F; Rydia: Sealed Cave B2F/B3F/B4F/B5F; Rydia: Agart Mine B1F/B2F/B3F/B4F (+14 more zones)",
    "hp": "342",
    "exp": "820",
    "gil": "147",
    "weaknesses": "Weak: Holy · Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal: Unicorn Horn",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-065",
    "number": 65,
    "name": "Black Knight",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "palom",
      "kain",
      "lunarians"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Rydia: Challenge Dungeon (A) 1F; Rydia: Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 2F; Yang's Challenge Dungeon (Passage to Fourth Chamber); Yang's Challenge Dungeon (Fourth Chamber) (Chest) (+17 more zones)",
    "hp": "360",
    "exp": "840",
    "gil": "175",
    "weaknesses": "Weak: Fire, Holy · Resists: Death, Dark",
    "dropsOrSteal": "Drops: Tent, Cottage",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-066",
    "number": 66,
    "name": "Centaur Knight",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "kain",
      "lunarians"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Ceodore: Baron Castle; Ceodore: Mist Cave — Entrance; Ceodore's Challenge Dungeon B1F/B2F/B4F; Rydia: Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 2F (+18 more zones)",
    "hp": "380",
    "exp": "860",
    "gil": "172",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-067",
    "number": 67,
    "name": "Vampiress",
    "category": "Regular",
    "taleIds": [
      "edge",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (Third Floor); Edge's Challenge Dungeon (Last Floor); Lunarians: Challenge Dungeon #1 — First Room; Crystals: Lodestone Cavern B3F/B4F/B5F; Crystals: Cave of Eblan B1F/B2F (+3 more zones)",
    "hp": "2,375",
    "exp": "3,582",
    "gil": "188",
    "weaknesses": "Weak: Fire, Holy",
    "dropsOrSteal": "Drops: Vampire Fang, Lilith's Kiss · Steal: Vampire Fang",
    "editionTag": "2d-both",
    "enemyType": "Mage Undead"
  },
  {
    "id": "b2d-068",
    "number": 68,
    "name": "Devil's Castanet",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "palom"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "4. Palom's Tale"
    ],
    "location": "Ceodore: Old Waterway B4F/B3F; Palom: Troia Castle Waterway 1F/2F/3F/4F",
    "hp": "380",
    "exp": "1,030",
    "gil": "98",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-069",
    "number": 69,
    "name": "Lesser Marilith",
    "category": "Regular",
    "taleIds": [
      "edge",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (First Floor); Lunarians: Lunar Subterrane B6F/B7F; Lunarians: Challenge Dungeon #2 — Second Room; Lunarians: Challenge Dungeon #2 — Third Room; Lunarians: Challenge Dungeon #2 — Fifth Room (+1 more zone)",
    "hp": "1,400",
    "exp": "3,082",
    "gil": "205",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal: Lightning Arrows",
    "editionTag": "2d-both",
    "enemyType": "Machine Giant"
  },
  {
    "id": "b2d-070",
    "number": 70,
    "name": "Fell Knight",
    "category": "Regular",
    "taleIds": [
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Kain's Challenge Dungeon (Underground Cavern (Exterior)); Kain's Challenge Dungeon (Underground Cavern (Interior)); Lunarians: Lunar Subterrane B8F/B9F/B10F/B11F; Lunarians: Challenge Dungeon #2 — Fourth Room; Crystals: Tree E of Agart Overworld (Chest) (+1 more zone)",
    "hp": "2,900",
    "exp": "4,288",
    "gil": "575",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Tent, Cottage",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-071",
    "number": 71,
    "name": "Armadillo",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "edge",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "5. Edge's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B3F; Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall); Edge: Tower of Babil B4F/B5F (+6 more zones)",
    "hp": "325",
    "exp": "1,555",
    "gil": "194",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Mythril Shield, Mythril Hammer, Hi-Potion, X-Potion · Steal: Mythril Shield",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-072",
    "number": 72,
    "name": "Soldieress",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "lunarians"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Ceodore's Challenge Dungeon B1F/B2F/B4F; Rydia: Challenge Dungeon (A) 1F; Rydia: Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 2F; Yang's Challenge Dungeon (Passage to Fourth Chamber) (+9 more zones)",
    "hp": "425",
    "exp": "1,050",
    "gil": "200",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-073",
    "number": 73,
    "name": "Ghost Knight",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "palom",
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Rydia's Challenge Dungeon 3F; Rydia: Challenge Dungeon (Ropes) 3F; Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall) (+14 more zones)",
    "hp": "1,050",
    "exp": "2,559",
    "gil": "211",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Tent, Cottage · Steal: Tent",
    "editionTag": "2d-both",
    "enemyType": "Ghoul"
  },
  {
    "id": "b2d-074",
    "number": 74,
    "name": "Nagaraja",
    "category": "Regular",
    "taleIds": [
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (First Floor); Kain's Challenge Dungeon (Ancient Castle Interior) 2F; Kain's Challenge Dungeon (Underground Cavern (Interior)); Lunarians: Lunar Subterrane B5F/B6F/B7F; Lunarians: Challenge Dungeon #2 — Fifth Room (+5 more zones)",
    "hp": "1,480",
    "exp": "3,582",
    "gil": "238",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal: Antidote",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-075",
    "number": 75,
    "name": "Medusa",
    "category": "Regular",
    "taleIds": [
      "palom",
      "kain",
      "lunarians"
    ],
    "taleLabels": [
      "4. Palom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Palom's Challenge Dungeon (Town Floor); Kain: Mist Cliff — Third Area (West, Top); Kain: Mist Cliff — Fourth Area (East, Top); Kain: Mist Cliff — Fifth Area (East, Middle); Kain: Mist Cliff — Sixth Area (East, Bottom) (+1 more zone)",
    "hp": "490",
    "exp": "1,208",
    "gil": "225",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Medusa Arrows, Stoneblade",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-076",
    "number": 76,
    "name": "Dinozombie",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B7F; Subterrane — West Room B7F",
    "hp": "12,000",
    "exp": "15,000",
    "gil": "8,100",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: Red Fang, Cursed Ring · Steal: Red Fang",
    "editionTag": "2d-both",
    "enemyType": "Dragon Undead"
  },
  {
    "id": "b2d-077",
    "number": 77,
    "name": "Magma Tortoise",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B3F/B4F; Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall); Edge: Tower of Babil B4F/B5F (+6 more zones)",
    "hp": "435",
    "exp": "1,666",
    "gil": "234",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Mythril Shield, Mythril Hammer, Hi-Potion, X-Potion",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-078",
    "number": 78,
    "name": "Evil Dreamer",
    "category": "Regular",
    "taleIds": [
      "porom",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "6. Porom's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Porom's Challenge Dungeon; Kain's Challenge Dungeon (Underground Cavern (Exterior)); Kain's Challenge Dungeon (Underground Cavern (Interior)); Crystals: Subterrane B1F/B2F/B3F; Crystals: Subterrane — Exterior B4F/B5F/B6F/B10F (+7 more zones)",
    "hp": "2,800",
    "exp": "3,141",
    "gil": "362",
    "weaknesses": "Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-079",
    "number": 79,
    "name": "Bomb",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Baron Castle — Outside; Ceodore: Mysidia Overworld; Ceodore: Baron Overworld; Rydia: Underworld; Rydia: Sylph Cave B2F (+15 more zones)",
    "hp": "55",
    "exp": "361",
    "gil": "54",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-080",
    "number": 80,
    "name": "Gray Bomb",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore: Baron Castle — Outside; Ceodore: Mysidia Overworld; Ceodore: Baron Overworld; Rydia: Underworld; Rydia: Sylph Cave B2F (+14 more zones)",
    "hp": "111",
    "exp": "445",
    "gil": "67",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-081",
    "number": 81,
    "name": "Chimera",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "yang",
      "porom",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "3. Yang's Tale",
      "6. Porom's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B2F; Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall); Porom: Mysidia (+9 more zones)",
    "hp": "700",
    "exp": "1,708",
    "gil": "228",
    "weaknesses": "Resists: Pig, Mini, Toad, Death, Sleep, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal: Fire Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-082",
    "number": 82,
    "name": "Fell Turtle",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "palom",
      "kain",
      "lunarians"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "4. Palom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Ceodore: Mist Cave (A) B2F; Ceodore: Mist Cave B3F; Ceodore: Mist Cave (B) B2F; Palom's Challenge Dungeon (Convoy Floor); Kain: Baron Overworld (+9 more zones)",
    "hp": "700",
    "exp": "920",
    "gil": "224",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Mythril Knife, Mythril Shield",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-083",
    "number": 83,
    "name": "Ironback",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B2F/B3F/B4F; Rydia: Challenge Dungeon (A) 1F; Rydia: Challenge Dungeon (Ropes) 3F; Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall) (+7 more zones)",
    "hp": "100",
    "exp": "1,077",
    "gil": "233",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Mythril Knife, Mythril Helm · Steal: Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-084",
    "number": 84,
    "name": "Flamehound1",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "porom",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "6. Porom's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Rydia's Challenge Dungeon 2F (Chest); Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall); Porom's Challenge Dungeon (Boss Room) (+6 more zones)",
    "hp": "1,221",
    "exp": "1,708",
    "gil": "244",
    "weaknesses": "Weak: Ice · Resists: Mini, Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal: Fire Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-085",
    "number": 85,
    "name": "Gorgon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Fabul Overworld",
    "hp": "2,550",
    "exp": "3,003",
    "gil": "248",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Medusa Arrows, Stoneblade · Steal: Medusa Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-086",
    "number": 86,
    "name": "Stone Golem",
    "category": "Regular",
    "taleIds": [
      "yang",
      "edge",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "3. Yang's Tale",
      "5. Edge's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall); Edge's Challenge Dungeon (First Floor); Edge's Challenge Dungeon (Fourth Floor) (+6 more zones)",
    "hp": "2,560",
    "exp": "2,908",
    "gil": "238",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Mini, Toad, Petrify, Death",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Medusa Arrows · Steal: Hi-Potion",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-087",
    "number": 87,
    "name": "Lilith",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore: Baron Castle — Outside; Ceodore: Baron Castle — East Tower 1F–B2F; Ceodore: Devil's Road — Mysidia; Ceodore: Devil's Road — Baron; Ceodore: Old Waterway B4F/B3F/B2F/B1F (+29 more zones)",
    "hp": "466",
    "exp": "1,235",
    "gil": "150",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal: Lilith's Kiss",
    "editionTag": "2d-both",
    "enemyType": "Demon Undead"
  },
  {
    "id": "b2d-088",
    "number": 88,
    "name": "Lamia Matriarch",
    "category": "Regular",
    "taleIds": [
      "yang",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "3. Yang's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall); Kain's Challenge Dungeon (Ancient Castle); Kain's Challenge Dungeon (Ancient Castle Interior) 1F/2F (Sorcerer summon) (+6 more zones)",
    "hp": "1,100",
    "exp": "2,859",
    "gil": "247",
    "weaknesses": "Resists: Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lamia Harp, Ruby Ring, Light Curtain, Angel Arrows · Steal: Lamia Harp",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-089",
    "number": 89,
    "name": "Bog Toad",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "C-Peninsula Overworld",
    "hp": "600",
    "exp": "1,841",
    "gil": "335",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss · Steal: Maiden's Kiss",
    "editionTag": "2d-both",
    "enemyType": "Demon Mage"
  },
  {
    "id": "b2d-090",
    "number": 90,
    "name": "Mors",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "lunarians"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Ceodore's Challenge Dungeon B2F/B3F; Rydia's Challenge Dungeon 2F; Yang's Challenge Dungeon (Passage to Fourth Chamber); Palom's Challenge Dungeon (Convoy Floor); Lunarians: Moon Overworld (+1 more zone)",
    "hp": "695",
    "exp": "1,504",
    "gil": "253",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-091",
    "number": 91,
    "name": "Rukh",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Mythril Overworld; Mysidia Overworld; Agart Overworld",
    "hp": "500",
    "exp": "1,404",
    "gil": "150",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-092",
    "number": 92,
    "name": "Sorcerer",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "kain",
      "lunarians"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Rydia's Challenge Dungeon 3F; Rydia: Challenge Dungeon (Ropes) 3F; Kain's Challenge Dungeon (Ancient Castle); Kain's Challenge Dungeon (Ancient Castle Interior) 1F/2F; Lunarians: Lunar Subterrane B4F/B5F (+4 more zones)",
    "hp": "1,000",
    "exp": "2,359",
    "gil": "272",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Healing Staff, Rune Armlet, Rune Staff",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-093",
    "number": 93,
    "name": "Mad Ogre",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Rydia: Challenge Dungeon (B) 1F (Chest); Rydia's Challenge Dungeon 2F/3F (Chest); Rydia: Challenge Dungeon (Ropes) 3F; Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Final Chamber) (Chest) (+24 more zones)",
    "hp": "2,000",
    "exp": "2,359",
    "gil": "270",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal: Bacchus's Wine",
    "editionTag": "2d-both",
    "enemyType": "Giant Mage"
  },
  {
    "id": "b2d-094",
    "number": 94,
    "name": "Blood Bat",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore's Challenge Dungeon B1F/B2F/B4F; Rydia: Sealed Cave B3F/B4F/B5F; Rydia: Challenge Dungeon (A) 1F; Rydia's Challenge Dungeon 3F; Rydia: Challenge Dungeon (Ropes) 3F (+11 more zones)",
    "hp": "439",
    "exp": "1,977",
    "gil": "262",
    "weaknesses": "Weak: Fire, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-095",
    "number": 95,
    "name": "Arachne",
    "category": "Regular",
    "taleIds": [
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Kain's Challenge Dungeon (Underground Cavern (Exterior)); Kain's Challenge Dungeon (Underground Cavern (Interior)); Lunarians: Challenge Dungeon #2 — Fourth Room; Lunarians: Challenge Dungeon #2 — Fifth Room; Crystals: Agart Subterrane (+4 more zones)",
    "hp": "3,650",
    "exp": "4,388",
    "gil": "585",
    "weaknesses": "Weak: Ice",
    "dropsOrSteal": "Drops: Spider Silk, Gaia Drum, Gaia Hammer",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-096",
    "number": 96,
    "name": "Flame Knight",
    "category": "Regular",
    "taleIds": [
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Lunarians: Lunar Subterrane B6F; Lunarians: Challenge Dungeon #1 — First Room; Crystals: Eblan Overworld; Crystals: Eblan",
    "hp": "579",
    "exp": "1,708",
    "gil": "300",
    "weaknesses": "Weak: Ice · Absorbs: Fire",
    "dropsOrSteal": "Drops: Flame Lance, Flame Sword, Flame Shield, Flame Mail · Steal: Flame Lance",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-097",
    "number": 97,
    "name": "Beam Cannon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — East Area B11F; Subterrane — Center Area B11F; Subterrane — West Area B11F",
    "hp": "3,000",
    "exp": "3,199",
    "gil": "890",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Tent, Heavenly Wrath · Steal: Tent",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-098",
    "number": 98,
    "name": "Balloon",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "palom",
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Rydia's Challenge Dungeon 3F; Rydia: Challenge Dungeon (Ropes) 3F; Palom's Challenge Dungeon (Perplexion Floor); Edge's Challenge Dungeon (Second Floor); Edge's Challenge Dungeon (Third Floor) (+12 more zones)",
    "hp": "697",
    "exp": "2,459",
    "gil": "315",
    "weaknesses": "Weak: Throw · Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Bomb Fragment, Antarctic Wind, Bomb Core, Bomb (Summon) · Steal: Bomb Fragment",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-099",
    "number": 99,
    "name": "Dark Grenade1",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B1F/B2F/B3F; Subterrane — Exterior B4F/B5F/B6F; Subterrane — Interior B4F/B6F; Subterrane — North Room B5F; Subterrane — Southeast Room B5F (+1 more zone)",
    "hp": "1,820",
    "exp": "2,644",
    "gil": "630",
    "weaknesses": "Weak: Throw · Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Bomb Fragment, Antarctic Wind, Bomb Core, Bomb (Summon) · Steal: Bomb Fragment",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-100",
    "number": 100,
    "name": "Coeurl",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B2F/B4F; Rydia: Challenge Dungeon (B) 1F (Chest); Rydia's Challenge Dungeon 2F/3F; Rydia: Challenge Dungeon (Ropes) 3F; Yang's Challenge Dungeon (Passage to Final Chamber) (+25 more zones)",
    "hp": "593",
    "exp": "2,759",
    "gil": "345",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal: Unicorn Horn",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-101",
    "number": 101,
    "name": "Clockwork Dragon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — West Area B11F",
    "hp": "12,000",
    "exp": "33,800",
    "gil": "2,550",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Heavenly Wrath, Gold Hourglass, Gold Hairpin, Golden Apple · Steal: Heavenly Wrath",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-102",
    "number": 102,
    "name": "Alraune",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Fabul Overworld",
    "hp": "2,315",
    "exp": "2,744",
    "gil": "598",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Spider Silk, Gaia Drum, Gaia Hammer · Steal: Spider Silk",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-103",
    "number": 103,
    "name": "Gremlin",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "kain",
      "lunarians"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Ceodore's Challenge Dungeon B1F/B4F; Rydia: Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 2F; Yang's Challenge Dungeon (Passage to Fourth Chamber); Palom's Challenge Dungeon (Perplexion Floor) (+13 more zones)",
    "hp": "410",
    "exp": "1,221",
    "gil": "275",
    "weaknesses": "Weak: Fire",
    "dropsOrSteal": "Drops: Silent Bell, Unicorn Horn, Bronze Hourglass, Ether",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-104",
    "number": 104,
    "name": "Tunneler1",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Kaipo Overworld; Damcyan Overworld; Agart Subterrane",
    "hp": "655",
    "exp": "2,714",
    "gil": "342",
    "weaknesses": "Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Spider Silk, Gaia Drum, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-105",
    "number": 105,
    "name": "Abyss Worm",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Kaipo Overworld; Damcyan Overworld; Subterrane — Middle Room B7F; Subterrane — West Room B7F",
    "hp": "7,000",
    "exp": "6,303",
    "gil": "310",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Arctic Wind, Ether · Steal: Arctic Wind",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-106",
    "number": 106,
    "name": "Blood Eye1",
    "category": "Regular",
    "taleIds": [
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (Second Floor); Edge's Challenge Dungeon (Third Floor); Edge's Challenge Dungeon (Fourth Floor); Edge's Challenge Dungeon (Last Floor); Kain's Challenge Dungeon (Underground Cavern (Exterior)) (+14 more zones)",
    "hp": "2,400",
    "exp": "3,444",
    "gil": "465",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-107",
    "number": 107,
    "name": "Ice Lizard",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B1F/B2F/B4F; Rydia: Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 2F; Yang's Challenge Dungeon (Passage to Fourth Chamber); Yang's Challenge Dungeon (Fourth Chamber) (Chest) (+17 more zones)",
    "hp": "480",
    "exp": "1,331",
    "gil": "289",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, Antarctic Wind, Arctic Wind, White Fang · Steal: Ice Arrows",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-108",
    "number": 108,
    "name": "Hellflapper",
    "category": "Regular",
    "taleIds": [
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (Third Floor); Edge's Challenge Dungeon (Fourth Floor); Edge's Challenge Dungeon (Last Floor); Kain: Baron Overworld; Lunarians: Challenge Dungeon #1 — First Room (+8 more zones)",
    "hp": "900",
    "exp": "3,114",
    "gil": "312",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle · Steal: Eye Drops",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-109",
    "number": 109,
    "name": "Vampire Bat",
    "category": "Regular",
    "taleIds": [
      "edge",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (Third Floor); Edge's Challenge Dungeon (Last Floor); Crystals: Fabul Overworld; Crystals: Lodestone Cavern B1F–B5F; Crystals: Cave of Eblan B1F/B2F (+5 more zones)",
    "hp": "1,014",
    "exp": "2,306",
    "gil": "355",
    "weaknesses": "Weak: Fire, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-110",
    "number": 110,
    "name": "Frostbeast1",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "porom",
      "kain",
      "lunarians"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Ceodore's Challenge Dungeon B1F/B2F/B4F; Rydia: Challenge Dungeon (A) 1F; Rydia's Challenge Dungeon 2F; Yang's Challenge Dungeon (Passage to Fourth Chamber); Yang's Challenge Dungeon (Fourth Chamber) (Chest) (+15 more zones)",
    "hp": "520",
    "exp": "1,441",
    "gil": "276",
    "weaknesses": "Weak: Fire · Resists: Mini, Toad · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, Antarctic Wind, Arctic Wind, White Fang · Steal: Ice Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-111",
    "number": 111,
    "name": "Summoner",
    "category": "Regular",
    "taleIds": [
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Kain's Challenge Dungeon (Ancient Castle Interior) 2F; Kain's Challenge Dungeon (Underground Cavern (Exterior)); Crystals: Cave of Eblan B1F/B2F; Crystals: Path to the Tower of Babil — South; Crystals: Path to the Tower of Babil — North",
    "hp": "3,600",
    "exp": "3,688",
    "gil": "475",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Healing Staff, Rune Armlet, Rune Staff",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-112",
    "number": 112,
    "name": "Sorceress",
    "category": "Regular",
    "taleIds": [
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "edward",
      "lunarians"
    ],
    "taleLabels": [
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "7. Edward's Tale",
      "9. The Lunarians' Tale"
    ],
    "location": "Rydia: Sealed Cave B1F/B2F/B3F (Trap Door); Rydia: Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 2F; Yang's Challenge Dungeon (Passage to Fourth Chamber); Yang's Challenge Dungeon (Fourth Chamber) (Chest) (+11 more zones)",
    "hp": "350",
    "exp": "1,551",
    "gil": "329",
    "weaknesses": "Resists: Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal: Rod",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-113",
    "number": 113,
    "name": "Bog Witch",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "C-Peninsula Overworld",
    "hp": "2,960",
    "exp": "3,441",
    "gil": "598",
    "weaknesses": "Resists: Pig, Mini, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Maiden's Kiss, Dry Ether, Soma Drop, Ribbon · Steal: Maiden's Kiss",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-114",
    "number": 114,
    "name": "Elder Treant",
    "category": "Regular",
    "taleIds": [
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Kain's Challenge Dungeon (Underground Cavern (Exterior)); Kain's Challenge Dungeon (Underground Cavern (Interior)); Crystals: Subterrane — Middle Room B7F; Crystals: Subterrane — West Room B7F",
    "hp": "3,900",
    "exp": "5,041",
    "gil": "525",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal: Diet Ration",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-115",
    "number": 115,
    "name": "Chimera Brain",
    "category": "Regular",
    "taleIds": [
      "edge",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (First Floor); Edge's Challenge Dungeon (Second Floor); Edge's Challenge Dungeon (Fourth Floor); Edge's Challenge Dungeon (Last Floor); Lunarians: Lunar Subterrane B8F/B9F/B10F/B11F (+12 more zones)",
    "hp": "3,400",
    "exp": "5,500",
    "gil": "1,200",
    "weaknesses": "Resists: Pig, Mini, Toad, Death, Sleep, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal: Fire Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-116",
    "number": 116,
    "name": "Lunar Virus",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "True Moon",
    "hp": "980",
    "exp": "3,237",
    "gil": "1,100",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Ether, Stardust, Lunar Curtain, Artemis Arrows · Steal: Ether",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-117",
    "number": 117,
    "name": "White Mousse",
    "category": "Regular",
    "taleIds": [
      "palom",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "4. Palom's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Palom's Challenge Dungeon (Flan Floor); Lunarians: Moon Overworld; Lunarians: Lunar Tunnel; Lunarians: Lair of the Father B1F/B2F/B3F; Lunarians: Lunar Subterrane B5F/B6F/B7F (+11 more zones)",
    "hp": "298",
    "exp": "1,808",
    "gil": "384",
    "weaknesses": "Weak: Ice · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Flan"
  },
  {
    "id": "b2d-118",
    "number": 118,
    "name": "Black Flan",
    "category": "Regular",
    "taleIds": [
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Lunarians: Moon Overworld; Lunarians: Lunar Tunnel; Lunarians: Lunar Subterrane B5F/B6F/B7F; Lunarians: Challenge Dungeon #1 — Third Room; Lunarians: Challenge Dungeon #1 — Fourth Room (+8 more zones)",
    "hp": "1,357",
    "exp": "3,044",
    "gil": "1,300",
    "weaknesses": "Resists: Confuse",
    "dropsOrSteal": "Drops: Ether, Stardust, Lunar Curtain, Artemis Arrows · Steal: Ether",
    "editionTag": "2d-both",
    "enemyType": "Flan"
  },
  {
    "id": "b2d-119",
    "number": 119,
    "name": "Mythril Golem",
    "category": "Regular",
    "taleIds": [
      "yang",
      "edge",
      "porom",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "3. Yang's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall); Edge's Challenge Dungeon (First Floor); Edge's Challenge Dungeon (Third Floor) (+18 more zones)",
    "hp": "2,900",
    "exp": "3,659",
    "gil": "383",
    "weaknesses": "Resists: Poison, Blind, Silence, Mini, Toad, Death",
    "dropsOrSteal": "Drops: Mythril Knife, Mythril Shield, Mythril Armor, Mythril Sword · Steal: Mythril Knife",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-120",
    "number": 120,
    "name": "Flan Princess",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Southwest Room B5F",
    "hp": "20,000",
    "exp": "10,000",
    "gil": "55,555",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Hi-Potion, Elixir, Fuma Shuriken, Pink Tail · Steal: Hi-Potion",
    "editionTag": "2d-both",
    "moonPhase": "full",
    "enemyType": "Flan"
  },
  {
    "id": "b2d-121",
    "number": 121,
    "name": "Clockwork Soldier",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — East Area B11F; Subterrane — Center Area B11F; Subterrane — West Area B11F",
    "hp": "4,900",
    "exp": "7,999",
    "gil": "985",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal: Lightning Arrows",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-122",
    "number": 122,
    "name": "Armor Construct",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Clearing SE of Mount Ordeals Overworld; C-Peninsula Overworld; Subterrane — East Area B11F",
    "hp": "10,000",
    "exp": "31,000",
    "gil": "1,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Cottage, Ogrekiller, Poison Axe, Rune Axe · Steal: Cottage",
    "editionTag": "2d-both",
    "enemyType": "Machine Giant"
  },
  {
    "id": "b2d-123",
    "number": 123,
    "name": "Moonmaiden",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Passage to B12F B11F; Subterrane — Exterior B12F; Subterrane — Interior B12F; Subterrane — North Room B12F; Depths B2F/B3F/B4F (+1 more zone)",
    "hp": "4,000",
    "exp": "13,000",
    "gil": "3,500",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Holy Arrows, Lunar Curtain, Minerva Bustier, Artemis Bow",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-124",
    "number": 124,
    "name": "Malboro",
    "category": "Regular",
    "taleIds": [
      "edge",
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "5. Edge's Tale",
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Edge's Challenge Dungeon (Third Floor); Edge's Challenge Dungeon (Fourth Floor); Kain's Challenge Dungeon (Underground Cavern (Exterior)); Kain's Challenge Dungeon (Underground Cavern (Interior)); Crystals: Subterrane — Southwest Room B5F (+2 more zones)",
    "hp": "4,200",
    "exp": "5,641",
    "gil": "458",
    "weaknesses": "Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: Remedy, Bacchus's Wine, Poison Arrows, Soma Drop · Steal: Remedy",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-125",
    "number": 125,
    "name": "Silver Dragon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B12F; Depths B2F/B3F/B4F/B8F; Depths — Rooms B5F/B6F; Depths — Exterior B7F",
    "hp": "7,500",
    "exp": "15,000",
    "gil": "19,000",
    "weaknesses": "Resists: Blind, Silence, Pig, Toad, Petrify, Death, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Light Curtain, Lunar Curtain, Silver Apple · Steal: Stardust",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-126",
    "number": 126,
    "name": "Mini Satana",
    "category": "Regular",
    "taleIds": [
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Kain's Challenge Dungeon (Underground Cavern (Exterior)); Crystals: Tree E of Agart Overworld (Chest); Crystals: Path to the Tower of Babil — South; Crystals: Subterrane — Exterior B10F; Crystals: Subterrane — East Room B10F (+3 more zones)",
    "hp": "3,480",
    "exp": "6,388",
    "gil": "650",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Silent Bell, Unicorn Horn, Bronze Hourglass, Ether",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-127",
    "number": 127,
    "name": "Eukaryote",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B1F/B2F/B3F; Subterrane — Exterior B4F/B5F/B6F; Subterrane — Interior B4F; Subterrane — North Room B5F; Subterrane — Southwest Room B5F",
    "hp": "1,700",
    "exp": "6,999",
    "gil": "1,560",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Lunar Curtain · Steal: Stardust",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-128",
    "number": 128,
    "name": "Deathmask",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B10F–B19F; Depths — First Area B12F",
    "hp": "37,000",
    "exp": "50,000",
    "gil": "65,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Helm · Steal: Light Curtain",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-129",
    "number": 129,
    "name": "Centaurion",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — East Area B11F; Subterrane — Center Area B11F; Subterrane — West Area B11F",
    "hp": "3,500",
    "exp": "9,699",
    "gil": "1,220",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage · Steal: Tent",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-130",
    "number": 130,
    "name": "Armored Fiend",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Passage to B12F B11F; Subterrane — Exterior B12F; Subterrane — Interior B12F; Subterrane — North Room B12F; Depths B2F/B3F/B4F (+1 more zone)",
    "hp": "14,000",
    "exp": "18,500",
    "gil": "7,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Cottage, Ogrekiller, Poison Axe, Rune Axe · Steal: Cottage",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-131",
    "number": 131,
    "name": "Steel Golem1",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "porom",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "6. Porom's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B1F/B3F/B4F (Chest); Rydia's Challenge Dungeon 3F (Chest); Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall) (+17 more zones)",
    "hp": "1,950",
    "exp": "703",
    "gil": "445",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Mini, Toad, Death",
    "dropsOrSteal": "Drops: Wooden Hammer, Giant's Gloves · Steal: Wooden Hammer",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-132",
    "number": 132,
    "name": "Dark Sage",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Clearing S of Troia Overworld (Chest); Subterrane — Passage to B12F B11F; Subterrane — Exterior B12F; Subterrane — Interior B12F; Subterrane — North Room B12F (+2 more zones)",
    "hp": "5,100",
    "exp": "17,003",
    "gil": "2,400",
    "weaknesses": "Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss, Dry Ether, Soma Drop, Ribbon · Steal: Maiden's Kiss",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-133",
    "number": 133,
    "name": "Prokaryote",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B1F/B2F/B3F; Subterrane — Exterior B4F/B5F/B6F; Subterrane — Interior B4F; Subterrane — North Room B5F",
    "hp": "2,600",
    "exp": "7,999",
    "gil": "1,850",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Lunar Curtain · Steal: Stardust",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-134",
    "number": 134,
    "name": "Blue Dragon",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B3F/B4F/B9F; Depths — Exterior B5F/B6F/B7F; Depths — Rooms B5F/B7F",
    "hp": "15,000",
    "exp": "36,000",
    "gil": "40,200",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Lightning, Dark, Holy",
    "dropsOrSteal": "Drops: White Fang, Shuriken, Dragon Whisker, Wyvern Lance · Steal: White Fang",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-135",
    "number": 135,
    "name": "Gold Dragon1",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B12F; Subterrane — North Room B12F; Depths B2F/B3F/B4F/B8F; Depths — Rooms B5F/B6F; Depths — Exterior B7F",
    "hp": "8,200",
    "exp": "10,095",
    "gil": "20,000",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Zeus's Wrath, Heavenly Wrath, Blue Fang, Silver Apple · Steal: Zeus's Wrath",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-136",
    "number": 136,
    "name": "Thunder Dragon1",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Mist Cave B1F/B3F; Mist Cave (A) B2F; Mist Cave (B) B2F",
    "hp": "3,000",
    "exp": "4,800",
    "gil": "800",
    "weaknesses": "Weak: Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Heavenly Wrath, Silver Hourglass, Silver Apple, Blue Tail · Steal: Heavenly Wrath",
    "editionTag": "2d-both",
    "moonPhase": "full",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-137",
    "number": 137,
    "name": "Red Dragon1",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — East Room B10F; Subterrane — Interior B10F; Subterrane — South B10F; Depths B3F/B4F/B9F; Depths — Exterior B6F/B7F (+1 more zone)",
    "hp": "12,500",
    "exp": "12,000",
    "gil": "7,100",
    "weaknesses": "Weak: Ice · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Confuse, Paralyze · Absorbs: Fire",
    "dropsOrSteal": "Drops: Red Fang, Dragon Gloves, Wyvern Lance, Crystal Ring · Steal: Red Fang",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-138",
    "number": 138,
    "name": "Behemoth1",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B7F; Subterrane — Middle Room B7F; Subterrane — West Room B7F; Depths — Rooms B5F; Depths B9F",
    "hp": "15,000",
    "exp": "13,500",
    "gil": "7,600",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Headband, Power Armlet, Power Sash · Steal: Headband",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-139",
    "number": 139,
    "name": "Mom Bomb",
    "category": "Boss",
    "taleIds": [
      "yang"
    ],
    "taleLabels": [
      "3. Yang's Tale"
    ],
    "location": "Mt. Hobs — Summit (Boss)",
    "hp": "11,000",
    "exp": "1,900",
    "gil": "1,200",
    "weaknesses": "Weak: Dark · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-140",
    "number": 140,
    "name": "Skulnant",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B7F (Boss)",
    "hp": "1,111",
    "exp": "503",
    "gil": "100",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Dark",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-141",
    "number": 141,
    "name": "Mystery Egg",
    "category": "Regular",
    "taleIds": [
      "ceodore",
      "rydia",
      "yang",
      "palom",
      "edge",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "2. Rydia's Tale",
      "3. Yang's Tale",
      "4. Palom's Tale",
      "5. Edge's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Ceodore's Challenge Dungeon B1F/B3F; Rydia: Agart Mine B1F/B2F/B3F; Rydia: Challenge Dungeon (A) 1F; Rydia: Challenge Dungeon (B) 1F; Rydia: Challenge Dungeon (Ropes) 3F (+14 more zones)",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted/hatches) · Steal: Gold Needle, Lamia Harp, Lilith's Kiss",
    "editionTag": "2d-both",
    "note": "Hatches into a stronger monster if hit without defeating it in one blow (in Rydia's Agart Mine during Waning Moon, hatches #180 Green Dragon1)."
  },
  {
    "id": "b2d-142",
    "number": 142,
    "name": "Great Malboro",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Desert patch SE of Kaipo Overworld; C-Peninsula Overworld; Depths — Exterior B5F/B6F/B7F; Depths — Rooms B5F/B6F/B7F; Depths B8F",
    "hp": "12,180",
    "exp": "22,000",
    "gil": "20,000",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: Remedy, Bacchus's Wine, Soma Drop, Megalixir · Steal: Remedy",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-143",
    "number": 143,
    "name": "Dust Mousse",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B9F/B10F/B11F; Depths — First Area B12F",
    "hp": "8,882",
    "exp": "21,000",
    "gil": "20,000",
    "weaknesses": "Weak: Holy · Resists: Toad, Confuse · Absorbs: Dark",
    "dropsOrSteal": "Drops: Dry Ether, Elixir, Fuma Shuriken, Soma Drop · Steal: Dry Ether",
    "editionTag": "2d-both",
    "enemyType": "Flan Mage"
  },
  {
    "id": "b2d-144",
    "number": 144,
    "name": "Lamia Queen",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Exterior B5F; Depths — Rooms B5F/B7F; Depths B8F",
    "hp": "9,330",
    "exp": "15,500",
    "gil": "12,500",
    "weaknesses": "Resists: Pig, Mini, Toad, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Dry Ether, Lilith's Kiss, Lilith Rod, Potion · Steal: Dry Ether",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-145",
    "number": 145,
    "name": "Elite Trooper",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Exterior B5F/B6F/B7F; Depths — Rooms B5F/B7F; Depths B8F",
    "hp": "9,633",
    "exp": "17,000",
    "gil": "14,000",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: X-Potion, Fuma Shuriken, Minerva Bustier, Golden Apple · Steal: X-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-146",
    "number": 146,
    "name": "Bomb King",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B9F/B10F/B11F; Depths — First Area B12F",
    "hp": "11,100",
    "exp": "20,000",
    "gil": "16,000",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Bomb Fragment, Bomb Crank, Bomb Core, Bomb (Summon) · Steal: Bomb Fragment",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-147",
    "number": 147,
    "name": "Crystal Dragon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F/B15F; Depths B13F/B14F; Depths — First Area B15F",
    "hp": "14,120",
    "exp": "21,000",
    "gil": "32,000",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: White Fang, Dragon Shield, Wyvern Lance, Crystal Ring",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-148",
    "number": 148,
    "name": "Fiend Dragon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F/B15F; Depths B13F/B14F; Depths — First Area B15F",
    "hp": "16,830",
    "exp": "21,500",
    "gil": "32,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Blue Fang, Dragon Whisker, Protect Ring, Golden Apple · Steal: Blue Fang",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-149",
    "number": 149,
    "name": "Malboro Menace",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B9F/B10F/B11F; Depths — First Area B12F; Depths — Second Area B15F (Chest)",
    "hp": "18,428",
    "exp": "23,000",
    "gil": "22,000",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Death",
    "dropsOrSteal": "Drops: Remedy, Soma Drop, Ribbon",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-150",
    "number": 150,
    "name": "Coeurl Regina",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F/B15F; Depths B13F/B14F; Depths — First Area B15F",
    "hp": "13,935",
    "exp": "19,000",
    "gil": "16,500",
    "weaknesses": "Resists: Silence, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws, Golden Apple · Steal: Unicorn Horn",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-151",
    "number": 151,
    "name": "Chaos Knight",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Exterior B5F/B6F/B7F; Depths — Rooms B5F/B6F/B7F; Depths B8F",
    "hp": "16,019",
    "exp": "23,000",
    "gil": "21,000",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Remedy, Cottage, Soma Drop · Steal: Remedy",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-152",
    "number": 152,
    "name": "Catoblepas",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F/B15F; Depths B13F/B14F; Depths — First Area B15F",
    "hp": "22,556",
    "exp": "29,000",
    "gil": "31,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Gold Needle, Medusa Arrows, Aegis Shield, Stoneblade · Steal: Gold Needle",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-153",
    "number": 153,
    "name": "Chimera Geist",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F/B15F; Depths B13F/B14F; Depths — First Area B15F",
    "hp": "19,415",
    "exp": "27,000",
    "gil": "28,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Red Fang, White Fang, Blue Fang, Cursed Ring · Steal: Red Fang",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-154",
    "number": 154,
    "name": "Sahagin Prince",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Exterior B5F/B6F/B7F; Depths — Rooms B5F/B6F/B7F; Depths B8F",
    "hp": "10,902",
    "exp": "18,000",
    "gil": "14,000",
    "weaknesses": "Weak: Lightning · Resists: Ice",
    "dropsOrSteal": "Drops: X-Potion, Cottage, Bestiary, Megalixir",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-155",
    "number": 155,
    "name": "Goblin Prince",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "C-Peninsula Overworld; Depths — Exterior B5F/B6F/B7F; Depths — Rooms B5F/B6F/B7F; Depths B8F",
    "hp": "8,929",
    "exp": "11,000",
    "gil": "6,000",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, X-Potion, Gold Hourglass, Goblin (Summon) · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-156",
    "number": 156,
    "name": "Proto Deathmask",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F/B15F; Depths B13F–B19F; Depths — First Area B15F",
    "hp": "31,415",
    "exp": "31,000",
    "gil": "31,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Lunar Curtain, Glass Mask · Steal: Light Curtain",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-157",
    "number": 157,
    "name": "Belphegor2",
    "category": "Boss",
    "taleIds": [
      "ceodore",
      "edge"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "5. Edge's Tale"
    ],
    "location": "Ceodore: The Airship; Ceodore: Baron Castle — Observation Platform; Edge: (Zangetsu) Dwarven Mine Path (Boss)",
    "hp": "950",
    "exp": "1,500",
    "gil": "500",
    "weaknesses": "Weak: Holy, Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Ghoul"
  },
  {
    "id": "b2d-158",
    "number": 158,
    "name": "Ahriman1",
    "category": "Boss",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Baron Castle — Observation Platform",
    "hp": "1,000",
    "exp": "1,250",
    "gil": "550",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-159",
    "number": 159,
    "name": "Strato Avis",
    "category": "Boss",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Baron Castle — Observation Platform",
    "hp": "2,500",
    "exp": "1,400",
    "gil": "333",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-160",
    "number": 160,
    "name": "Tunneler2",
    "category": "Boss",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Mist Cave (B) B2F (Boss)",
    "hp": "7,000",
    "exp": "3,000",
    "gil": "1,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-161",
    "number": 161,
    "name": "Sand Worm2",
    "category": "Boss",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Adamant Isle Grotto B4F (Boss)",
    "hp": "350",
    "exp": "500",
    "gil": "22",
    "weaknesses": "Resists: Blind, Pig, Mini, Poison, Silence, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-162",
    "number": 162,
    "name": "Flamehound2",
    "category": "Boss",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Meadow",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal: Fire Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-163",
    "number": 163,
    "name": "Goblin2",
    "category": "Regular",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Adamant Isle Grotto B1F",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-164",
    "number": 164,
    "name": "Fire Doll",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Tower of Trials 1F",
    "hp": "100",
    "exp": "40",
    "gil": "10",
    "weaknesses": "Weak: Fire · Absorbs: Ice, Lightning",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-165",
    "number": 165,
    "name": "Gatlinghog2",
    "category": "Regular",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Meadow",
    "hp": "115",
    "exp": "335",
    "gil": "53",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-166",
    "number": 166,
    "name": "Blizzard Doll",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Tower of Trials 3F",
    "hp": "100",
    "exp": "50",
    "gil": "12",
    "weaknesses": "Weak: Ice · Absorbs: Fire, Lightning",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-167",
    "number": 167,
    "name": "Thunder Doll",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Tower of Trials 5F",
    "hp": "100",
    "exp": "60",
    "gil": "14",
    "weaknesses": "Weak: Lightning · Absorbs: Fire, Ice",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-168",
    "number": 168,
    "name": "Adamantite Golem",
    "category": "Boss",
    "taleIds": [
      "ceodore",
      "kain"
    ],
    "taleLabels": [
      "1. Ceodore's Tale",
      "8. Kain's Tale"
    ],
    "location": "Ceodore's Challenge Dungeon B4F (Boss); Kain's Challenge Dungeon (Ancient Castle) (Chest)",
    "hp": "8,500",
    "exp": "3,500",
    "gil": "1,000",
    "weaknesses": "Resists: Blind, Pig, Mini, Poison, Silence, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Wooden Hammer, Giant's Gloves",
    "editionTag": "2d-both",
    "enemyType": "Giant",
    "removedIn3d": true,
    "note": "2D-only boss (Ceodore's Challenge Dungeon on PSP; Kain's Challenge Dungeon on WiiWare). Cut from 3D."
  },
  {
    "id": "b2d-169",
    "number": 169,
    "name": "Black Lizard2",
    "category": "Regular",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Old Waterway B3F (Chest)",
    "hp": "2,400",
    "exp": "1,298",
    "gil": "43",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: None · Steal: Gold Needle",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-170",
    "number": 170,
    "name": "Cooler Mammoth",
    "category": "Boss",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "4,000",
    "exp": "3,000",
    "gil": "2,000",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-171",
    "number": 171,
    "name": "Cooler Leech1",
    "category": "Boss",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "400",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad, Petrify, Death, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-172",
    "number": 172,
    "name": "Cooler Leech2",
    "category": "Boss",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "400",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad, Petrify, Death, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-173",
    "number": 173,
    "name": "Cooler Leech3",
    "category": "Boss",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "400",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad, Petrify, Death, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-174",
    "number": 174,
    "name": "Cooler Leech4",
    "category": "Boss",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "400",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad, Petrify, Death, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-175",
    "number": 175,
    "name": "Blood Eye2",
    "category": "Boss",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Mysidia (Boss)",
    "hp": "6,666",
    "exp": "6,000",
    "gil": "3,000",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-176",
    "number": 176,
    "name": "Titan1",
    "category": "Boss",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Falcon",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-177",
    "number": 177,
    "name": "Demon Wall",
    "category": "Boss",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Sealed Cave B5F (Boss); Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 2F/3F",
    "hp": "8,000",
    "exp": "2,500",
    "gil": "1,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-178",
    "number": 178,
    "name": "Trap Door",
    "category": "Regular",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Sealed Cave B1F/B2F/B3F; Challenge Dungeon (A) 1F; Challenge Dungeon (B) 1F; Rydia's Challenge Dungeon 2F",
    "hp": "1,700",
    "exp": "1,620",
    "gil": "450",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-179",
    "number": 179,
    "name": "Quarto Puppet",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Agart Mine — Empty Room B4F",
    "hp": "1,800",
    "exp": "50",
    "gil": "50",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Mythril Bolt, Mythril Nut · Steal: Potion",
    "editionTag": "2d-both",
    "moonPhase": "waxing",
    "note": "2D-only Waxing Moon rare spawn in Agart Mine B4 empty room (drops Mythril Bolt & Mythril Nut to repair Calca & Brina). Mandatory non-Moon boss in 3D."
  },
  {
    "id": "b2d-180",
    "number": 180,
    "name": "Green Dragon1",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Agart Mine B1F/B2F/B3F/B4F (Mystery Egg)",
    "hp": "4,400",
    "exp": "4,759",
    "gil": "368",
    "weaknesses": "Resists: Pig, Mini, Toad, Sleep",
    "dropsOrSteal": "Drops: Blue Fang, Green Tail · Steal: Blue Fang",
    "editionTag": "2d-both",
    "moonPhase": "waning",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-181",
    "number": 181,
    "name": "Agartoise",
    "category": "Boss",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Agart Mine B4F (Chest)",
    "hp": "6,000",
    "exp": "2,700",
    "gil": "1,500",
    "weaknesses": "Weak: Lightning · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: X-Potion, Bestiary, Lunar Curtain, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-182",
    "number": 182,
    "name": "Boss Gobby",
    "category": "Boss",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Rydia's Challenge Dungeon 4F (Boss)",
    "hp": "4,500",
    "exp": "2,500",
    "gil": "798",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only Rydia Challenge Dungeon boss. Defeat two Minion Gobbys to lower its defenses."
  },
  {
    "id": "b2d-183",
    "number": 183,
    "name": "Minion Gobby",
    "category": "Boss",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Rydia's Challenge Dungeon 4F (Boss)",
    "hp": "1,000",
    "exp": "800",
    "gil": "198",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-184",
    "number": 184,
    "name": "Mysterious Girl1",
    "category": "Boss",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Impact Crater — Floor (Boss)",
    "hp": "20,000",
    "exp": "6,655",
    "gil": "2,300",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Holy",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-185",
    "number": 185,
    "name": "Mysterious Girl2",
    "category": "Boss",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Crystal Palace (Boss)",
    "hp": "20,000",
    "exp": "5,985",
    "gil": "1,610",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Holy",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-186",
    "number": 186,
    "name": "Adamantoise2",
    "category": "Boss",
    "taleIds": [
      "yang"
    ],
    "taleLabels": [
      "3. Yang's Tale"
    ],
    "location": "Adamant Isle Forest — Forest Maze (Boss)",
    "hp": "6,700",
    "exp": "2,000",
    "gil": "1,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-187",
    "number": 187,
    "name": "Frostbeast2",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "Tower of Babil B2F",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal: Ice Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-188",
    "number": 188,
    "name": "Proto Clockwork1",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "Tower of Babil B2F",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal: Lightning Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-189",
    "number": 189,
    "name": "Flamehound3",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "Tower of Babil B1F",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal: Fire Arrows",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-190",
    "number": 190,
    "name": "Belphegor3",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "Tower of Babil B1F",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-191",
    "number": 191,
    "name": "Red Dragon2",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "yang"
    ],
    "taleLabels": [
      "3. Yang's Tale"
    ],
    "location": "Impact Crater — Floor",
    "hp": "8,000",
    "exp": "6,000",
    "gil": "1,200",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Red Fang, Red Tail · Steal: Red Fang",
    "editionTag": "2d-both",
    "moonPhase": "new",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-192",
    "number": 192,
    "name": "Dark Elf",
    "category": "Boss",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Lodestone Cavern — Crystal Room (Boss)",
    "hp": "25,000",
    "exp": "2,500",
    "gil": "2,000",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-193",
    "number": 193,
    "name": "Dark Dragon",
    "category": "Boss",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Lodestone Cavern — Crystal Room (Boss)",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-194",
    "number": 194,
    "name": "Leviathan1",
    "category": "Boss",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Crystal Palace (Boss)",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-195",
    "number": 195,
    "name": "Asura1",
    "category": "Boss",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Impact Crater — Floor (Boss)",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-196",
    "number": 196,
    "name": "Ricardo Mage",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Troia Castle Waterway 1F/2F/3F/4F; Lodestone Cavern 3F/4F/5F; Lodestone Cavern — Treasure Room 3F; Lodestone Cavern — Recovery Room 3F; Palom's Challenge Dungeon (Bridge Floor) (+3 more zones)",
    "hp": "235",
    "exp": "480",
    "gil": "231",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Rod, Flame Rod, Ether, Rune Armlet · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-197",
    "number": 197,
    "name": "Will Priest",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Troia Castle Waterway 1F/2F/3F/4F; Lodestone Cavern 2F/4F/5F; Lodestone Cavern — Treasure Room 2F/3F; Lodestone Cavern — Recovery Room 3F; Palom's Challenge Dungeon (Magic Floor) (+1 more zone)",
    "hp": "250",
    "exp": "720",
    "gil": "268",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Staff, Healing Staff, Mythril Staff, Mindflayer (Summon)",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-198",
    "number": 198,
    "name": "Lamage",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Lodestone Cavern 1F–5F; Lodestone Cavern — Treasure Room 2F/3F; Lodestone Cavern — Recovery Room 3F; Palom's Challenge Dungeon (Bridge Floor); Palom's Challenge Dungeon (Magic Floor) (+1 more zone)",
    "hp": "300",
    "exp": "950",
    "gil": "332",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Rod, Thunder Rod, Ether, Circlet",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-199",
    "number": 199,
    "name": "Mini Red",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Tower of Trials 1F/2F",
    "hp": "30",
    "exp": "150",
    "gil": "63",
    "weaknesses": "Weak: Fire · Resists: Pig, Toad, Ice, Lightning",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-200",
    "number": 200,
    "name": "Mini Blue",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Tower of Trials 4F",
    "hp": "35",
    "exp": "200",
    "gil": "84",
    "weaknesses": "Weak: Ice · Resists: Pig, Toad, Fire, Lightning",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-201",
    "number": 201,
    "name": "Mini Yellow",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Tower of Trials 6F",
    "hp": "40",
    "exp": "250",
    "gil": "105",
    "weaknesses": "Weak: Lightning · Resists: Pig, Toad, Fire, Ice",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-202",
    "number": 202,
    "name": "Gil Bird1",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Palom's Challenge Dungeon (Mountain Floor)",
    "hp": "3,500",
    "exp": "333",
    "gil": "999",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Gold Needle, Cockatrice (Summon)",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only Palom Challenge Dungeon spawn on New, Waxing, or Waning Moon (999 Gil). Full Moon spawns #203 Gil Bird2 instead."
  },
  {
    "id": "b2d-203",
    "number": 203,
    "name": "Gil Bird2",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Palom's Challenge Dungeon (Mountain Floor)",
    "hp": "5,500",
    "exp": "666",
    "gil": "9,999",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Gold Needle, Cockatrice (Summon)",
    "editionTag": "2d-both",
    "moonPhase": "full",
    "removedIn3d": true,
    "note": "2D-only Palom Challenge Dungeon Full Moon spawn (9,999 Gil)."
  },
  {
    "id": "b2d-204",
    "number": 204,
    "name": "Blade Dragon",
    "category": "Boss",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Palom's Challenge Dungeon (Boss Floor)",
    "hp": "12,500",
    "exp": "3,000",
    "gil": "1,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only Palom Challenge Dungeon boss. Shifts elemental weakness after counters."
  },
  {
    "id": "b2d-205",
    "number": 205,
    "name": "Cliff Eagle",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "(Izayoi) Tower of Trials — Second Area; (Tsukinowa) Mount Ordeals — Entrance; (Tsukinowa) Mount Ordeals — Trail (Chest); (Tsukinowa) Mount Ordeals — Summit (Chest)",
    "hp": "140",
    "exp": "182",
    "gil": "76",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal: Gold Needle",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-206",
    "number": 206,
    "name": "Navy Moth",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "(Tsukinowa) Mount Ordeals — Entrance (Chest); (Tsukinowa) Mount Ordeals — Trail (Chest); (Tsukinowa) Mount Ordeals — Crossing; (Tsukinowa) Mount Ordeals — Summit",
    "hp": "152",
    "exp": "229",
    "gil": "52",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle · Steal: Eye Drops",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-207",
    "number": 207,
    "name": "Sky Pupil",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "(Tsukinowa) Mount Ordeals — Entrance (Chest); (Tsukinowa) Mount Ordeals — Trail; (Tsukinowa) Mount Ordeals — Crossing (Chest); (Tsukinowa) Mount Ordeals — Summit",
    "hp": "113",
    "exp": "145",
    "gil": "39",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle · Steal: Eye Drops",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-208",
    "number": 208,
    "name": "Wild Bat1",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "(Tsukinowa) Mount Ordeals — Summit (Chest)",
    "hp": "227",
    "exp": "251",
    "gil": "93",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-209",
    "number": 209,
    "name": "Proto Clockwork2",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "Tower of Babil B1F/B2F",
    "hp": "250",
    "exp": "412",
    "gil": "225",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal: Lightning Arrows",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-210",
    "number": 210,
    "name": "Proto Beam Cannon",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "Tower of Babil B1F/B2F",
    "hp": "215",
    "exp": "350",
    "gil": "180",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Tent, Heavenly Wrath · Steal: Tent",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-211",
    "number": 211,
    "name": "Zu2",
    "category": "Boss",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "(Izayoi) Tower of Trials — Second Area",
    "hp": "941",
    "exp": "432",
    "gil": "281",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-212",
    "number": 212,
    "name": "Behemoth2",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "Path to the Tower of Babil — Second Area",
    "hp": "10,000",
    "exp": "10,000",
    "gil": "2,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Headband, Power Armlet, Power Sash, Purple Tail · Steal: Headband",
    "editionTag": "2d-both",
    "moonPhase": "new"
  },
  {
    "id": "b2d-213",
    "number": 213,
    "name": "Octokraken",
    "category": "Boss",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "8,000",
    "exp": "5,000",
    "gil": "1,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-214",
    "number": 214,
    "name": "Octoleech1",
    "category": "Boss",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "1,000",
    "exp": "1",
    "gil": "1",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-215",
    "number": 215,
    "name": "Octoleech2",
    "category": "Boss",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "1,000",
    "exp": "1",
    "gil": "1",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-216",
    "number": 216,
    "name": "Octoleech3",
    "category": "Boss",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "1,000",
    "exp": "1",
    "gil": "1",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Ice",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-217",
    "number": 217,
    "name": "Octoleech4",
    "category": "Boss",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Underground Lake B1F (Boss)",
    "hp": "1,000",
    "exp": "1",
    "gil": "1",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Ice",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-218",
    "number": 218,
    "name": "Zombie Infantry",
    "category": "Regular",
    "taleIds": [
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Kain: Kaipo; Kain: Baron Castle; Crystals: Baron",
    "hp": "1,000",
    "exp": "800",
    "gil": "200",
    "weaknesses": "Weak: Fire, Holy · Resists: Confuse · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-219",
    "number": 219,
    "name": "Mysterious Girl3",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Baron Castle (Boss)",
    "hp": "45,600",
    "exp": "16,360",
    "gil": "10,100",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-220",
    "number": 220,
    "name": "Ramuh",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Mysidia (Boss)",
    "hp": "20,500",
    "exp": "0",
    "gil": "5,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-221",
    "number": 221,
    "name": "Skeleripper",
    "category": "Regular",
    "taleIds": [
      "porom",
      "kain"
    ],
    "taleLabels": [
      "6. Porom's Tale",
      "8. Kain's Tale"
    ],
    "location": "Porom: Mount Ordeals — Trail; Porom: Mount Ordeals — Crossing; Porom: Mount Ordeals — Summit; Kain: Mount Ordeals — Crossing; Kain: Mount Ordeals — Trail (+6 more zones)",
    "hp": "343",
    "exp": "587",
    "gil": "121",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-222",
    "number": 222,
    "name": "Necrodium",
    "category": "Regular",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Mount Ordeals — Crossing; Mount Ordeals — Summit",
    "hp": "429",
    "exp": "741",
    "gil": "64",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-223",
    "number": 223,
    "name": "Evil Flame",
    "category": "Regular",
    "taleIds": [
      "porom",
      "kain",
      "lunarians",
      "crystals"
    ],
    "taleLabels": [
      "6. Porom's Tale",
      "8. Kain's Tale",
      "9. The Lunarians' Tale",
      "10. The Crystals"
    ],
    "location": "Porom: Mount Ordeals — Crossing; Porom: Mount Ordeals — Summit; Kain: Mount Ordeals — Trail; Kain: Mount Ordeals — Entrance; Kain: Mount Ordeals — Summit (+6 more zones)",
    "hp": "315",
    "exp": "666",
    "gil": "88",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Ghoul"
  },
  {
    "id": "b2d-224",
    "number": 224,
    "name": "White Dragon1",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Mount Ordeals Overworld",
    "hp": "7,500",
    "exp": "5,500",
    "gil": "1,750",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: White Fang, White Tail · Steal: White Fang",
    "editionTag": "2d-both",
    "moonPhase": "waxing",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-225",
    "number": 225,
    "name": "Steel Golem2",
    "category": "Boss",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Edward's Challenge Dungeon B1F (Boss)",
    "hp": "5,000",
    "exp": "703",
    "gil": "445",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Wooden Hammer",
    "editionTag": "2d-both",
    "enemyType": "Giant",
    "removedIn3d": true
  },
  {
    "id": "b2d-226",
    "number": 226,
    "name": "Flamehound4",
    "category": "Boss",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Edward's Challenge Dungeon 3F (Boss)",
    "hp": "4,500",
    "exp": "900",
    "gil": "2,500",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: None · Steal: Fire Arrows",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-227",
    "number": 227,
    "name": "Bandit1",
    "category": "Regular",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Edward's Challenge Dungeon B1F",
    "hp": "3,500",
    "exp": "830",
    "gil": "1,800",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-228",
    "number": 228,
    "name": "Bandit2",
    "category": "Regular",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Edward's Challenge Dungeon 2F",
    "hp": "3,500",
    "exp": "850",
    "gil": "2,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-229",
    "number": 229,
    "name": "Belphegor4",
    "category": "Boss",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Edward's Challenge Dungeon 4F (Boss)",
    "hp": "4,300",
    "exp": "972",
    "gil": "3,000",
    "weaknesses": "Weak: Holy, Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Ghoul",
    "removedIn3d": true
  },
  {
    "id": "b2d-230",
    "number": 230,
    "name": "Gil Bird3",
    "category": "Boss",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Edward's Challenge Dungeon — New: 2F Left Corridor; Waxing: 2F Tower (right elevator); Full: 4F Boss Room; Waning: 4F Tower (right elevator)",
    "hp": "2,800",
    "exp": "333",
    "gil": "999",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only Edward Challenge Dungeon spawn (999 Gil). Verified PSP rooms: New = 2F Left Corridor, Waxing = 2F Tower (right elevator), Full = 4F Boss Room, Waning = 4F Tower (right elevator)."
  },
  {
    "id": "b2d-231",
    "number": 231,
    "name": "Ifrit",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Eblan (Boss)",
    "hp": "28,600",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-232",
    "number": 232,
    "name": "Sahagin Knight",
    "category": "Regular",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Underground Waterway Entrance (South) B1F; Underground Waterway (South) B2F; Underground Waterway B3F; Underground Waterway (North) B2F; Underground Waterway Entrance (North) B1F (+1 more zone)",
    "hp": "450",
    "exp": "670",
    "gil": "210",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Broadsword, Longsword, Coral Sword, Sleep Blade",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-233",
    "number": 233,
    "name": "Blaze Toad",
    "category": "Regular",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Underground Waterway Entrance (South) B1F; Underground Waterway (South) B2F; Underground Waterway B3F; Underground Waterway (North) B2F; Underground Waterway Entrance (North) B1F (+1 more zone)",
    "hp": "375",
    "exp": "510",
    "gil": "89",
    "weaknesses": "Weak: Ice · Resists: Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-234",
    "number": 234,
    "name": "Flaygator",
    "category": "Regular",
    "taleIds": [
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Kain: Underground Waterway B3F; Kain: Underground Waterway (North) B2F; Kain: Underground Waterway Entrance (North) B1F; Kain: Underground Lake B2F/B1F; Crystals: Eblan Overworld",
    "hp": "880",
    "exp": "1,563",
    "gil": "356",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Leather Clothing, Hi-Potion, Silver Apple · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-235",
    "number": 235,
    "name": "Mizuchi",
    "category": "Regular",
    "taleIds": [
      "kain",
      "crystals"
    ],
    "taleLabels": [
      "8. Kain's Tale",
      "10. The Crystals"
    ],
    "location": "Kain: Underground Waterway Entrance (South) B1F; Kain: Underground Waterway (South) B2F; Kain: Underground Waterway B3F; Kain: Underground Waterway (North) B2F; Kain: Underground Waterway Entrance (North) B1F (+2 more zones)",
    "hp": "675",
    "exp": "1,080",
    "gil": "274",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Ice",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-236",
    "number": 236,
    "name": "Gray Coeurl1",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Devil's Road — Mysidia",
    "hp": "10,000",
    "exp": "7,000",
    "gil": "2,300",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Gray Tail · Steal: Unicorn Horn",
    "editionTag": "2d-both",
    "moonPhase": "waning"
  },
  {
    "id": "b2d-237",
    "number": 237,
    "name": "Curse Dragon1",
    "category": "Boss",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Kain's Challenge Dungeon (Underground Cavern (Interior)) (Boss)",
    "hp": "10,000",
    "exp": "5,000",
    "gil": "3,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Dark",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Dragon",
    "removedIn3d": true,
    "note": "2D-only Kain Challenge Dungeon boss."
  },
  {
    "id": "b2d-238",
    "number": 238,
    "name": "Curse Dragon2",
    "category": "Boss",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Kain's Challenge Dungeon (Underground Cavern (Interior)) (Boss)",
    "hp": "20,000",
    "exp": "5,000",
    "gil": "3,500",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Dark",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Dragon",
    "removedIn3d": true,
    "note": "2D-only Kain Challenge Dungeon boss (second phase)."
  },
  {
    "id": "b2d-239",
    "number": 239,
    "name": "Thunder Dragon2",
    "category": "Regular",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Kain's Challenge Dungeon (Underground Cavern (Interior))",
    "hp": "7,600",
    "exp": "7,777",
    "gil": "900",
    "weaknesses": "Weak: Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Heavenly Wrath, Silver Hourglass, Gold Hourglass, Blue Tail · Steal: Heavenly Wrath",
    "editionTag": "2d-both",
    "enemyType": "Dragon",
    "removedIn3d": true
  },
  {
    "id": "b2d-240",
    "number": 240,
    "name": "Count Malboro",
    "category": "Regular",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Lair of the Father B2F/B3F; Challenge Dungeon #1 — Fifth Room; Challenge Dungeon #2 — Fifth Room",
    "hp": "13,333",
    "exp": "7,250",
    "gil": "799",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Remedy, Silver Apple",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-241",
    "number": 241,
    "name": "Ebony Dragon1",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Lunar Tunnel",
    "hp": "12,000",
    "exp": "5,618",
    "gil": "2,500",
    "weaknesses": "Weak: Holy, Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion, Ebony Tail · Steal: Potion",
    "editionTag": "2d-both",
    "moonPhase": "new",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-242",
    "number": 242,
    "name": "Gavel Worm",
    "category": "Regular",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Moon Overworld",
    "hp": "4,111",
    "exp": "3,963",
    "gil": "287",
    "weaknesses": "Resists: Blind, Pig, Mini, Toad, Confuse",
    "dropsOrSteal": "Drops: Stardust, Soma Drop",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-243",
    "number": 243,
    "name": "Shiva",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Lodestone Cavern — Crystal Room (Boss)",
    "hp": "24,800",
    "exp": "0",
    "gil": "4,800",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-244",
    "number": 244,
    "name": "Sylphs",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Kaipo; Fabul",
    "hp": "1,860",
    "exp": "0",
    "gil": "462",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "note": "2D missable warning: defeating Sylphs forfeits the Sylph summon — save before logging them, then reload!"
  },
  {
    "id": "b2d-245",
    "number": 245,
    "name": "Antlion",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Damcyan",
    "hp": "5,000",
    "exp": "1,500",
    "gil": "800",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-246",
    "number": 246,
    "name": "Kirin",
    "category": "Boss",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Challenge Dungeon #1 — Last Room (Boss)",
    "hp": "20,000",
    "exp": "5,500",
    "gil": "1,200",
    "weaknesses": "Weak: Dark · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Holy",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only Lunarians Challenge Dungeon #1 boss (rewards Proof of Courage). Use Float, Taunt, and Berserk."
  },
  {
    "id": "b2d-247",
    "number": 247,
    "name": "Armstrong",
    "category": "Boss",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Challenge Dungeon #2 — Last Room (Boss)",
    "hp": "35,000",
    "exp": "1,969",
    "gil": "1,969",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Holy",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only Lunarians Challenge Dungeon #2 boss — fastest 2D Adamantite farm."
  },
  {
    "id": "b2d-248",
    "number": 248,
    "name": "Titan2",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Agart (Boss)",
    "hp": "30,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-249",
    "number": 249,
    "name": "Melt Golem1",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Eblan (Boss)",
    "hp": "20,610",
    "exp": "5,010",
    "gil": "2,600",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: X-Potion · Steal: X-Potion",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-250",
    "number": 250,
    "name": "Baigan",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B3F (Boss)",
    "hp": "20,000",
    "exp": "23,627",
    "gil": "5,525",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-251",
    "number": 251,
    "name": "Right Arm",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B3F (Boss)",
    "hp": "3,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Light Curtain",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "Baigan's Right Arm (numbered in 2D PSP; moved to Unlisted in 3D Remake)."
  },
  {
    "id": "b2d-252",
    "number": 252,
    "name": "Left Arm",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B3F (Boss)",
    "hp": "3,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Light Curtain",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "Baigan's Left Arm (numbered in 2D PSP; moved to Unlisted in 3D Remake)."
  },
  {
    "id": "b2d-253",
    "number": 253,
    "name": "Sandy",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B4F (Boss)",
    "hp": "8,100",
    "exp": "7,800",
    "gil": "2,400",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-254",
    "number": 254,
    "name": "Cindy",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B4F (Boss)",
    "hp": "13,800",
    "exp": "8,800",
    "gil": "2,400",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-255",
    "number": 255,
    "name": "Mindy",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B4F (Boss)",
    "hp": "7,500",
    "exp": "7,200",
    "gil": "2,400",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-256",
    "number": 256,
    "name": "Barnabas",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B5F (Boss)",
    "hp": "22,000",
    "exp": "12,198",
    "gil": "2,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-257",
    "number": 257,
    "name": "Dr. Lugae",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B5F (Boss)",
    "hp": "25,000",
    "exp": "15,822",
    "gil": "4,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-258",
    "number": 258,
    "name": "King of Eblan",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B6F (Boss)",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-259",
    "number": 259,
    "name": "Queen of Eblan",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B6F (Boss)",
    "hp": "Scripted (in-game ?)",
    "exp": "0",
    "gil": "0",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-260",
    "number": 260,
    "name": "Scarmiglione1",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B7F (Boss)",
    "hp": "22,000",
    "exp": "22,000",
    "gil": "1,050",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-261",
    "number": 261,
    "name": "Scarmiglione2",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B7F (Boss)",
    "hp": "35,000",
    "exp": "38,071",
    "gil": "2,200",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-262",
    "number": 262,
    "name": "Cagnazzo",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B8F (Boss)",
    "hp": "40,000",
    "exp": "53,285",
    "gil": "3,400",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-263",
    "number": 263,
    "name": "Barbariccia",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B9F (Boss)",
    "hp": "60,000",
    "exp": "61,855",
    "gil": "5,200",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-264",
    "number": 264,
    "name": "Rubicante1",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — South B10F (Boss)",
    "hp": "50,000",
    "exp": "65,812",
    "gil": "6,050",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-265",
    "number": 265,
    "name": "Defense Node",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — West Area B11F (Boss)",
    "hp": "5,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-266",
    "number": 266,
    "name": "Attack Node",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — West Area B11F (Boss)",
    "hp": "5,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-267",
    "number": 267,
    "name": "CPU",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — West Area B11F (Boss)",
    "hp": "33,000",
    "exp": "72,155",
    "gil": "10,333",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-268",
    "number": 268,
    "name": "Leviathan2",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — West Tower B12F (Boss)",
    "hp": "72,000",
    "exp": "118,000",
    "gil": "0",
    "weaknesses": "Weak: Lightning · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-269",
    "number": 269,
    "name": "Asura2",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — East Tower B12F (Boss)",
    "hp": "56,666",
    "exp": "95,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-270",
    "number": 270,
    "name": "Marquis Malboro",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Path to the Tower of Babil — North (Boss)",
    "hp": "16,666",
    "exp": "11,888",
    "gil": "5,736",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-271",
    "number": 271,
    "name": "Rubicante2",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — South B10F",
    "hp": "15,000",
    "exp": "20,000",
    "gil": "6,050",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-272",
    "number": 272,
    "name": "Nescaliote",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "True Moon; Subterrane B1F/B2F/B3F; Subterrane — Exterior B4F/B5F; Subterrane — Interior B4F",
    "hp": "1,800",
    "exp": "2,221",
    "gil": "511",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Lunar Curtain · Steal: Stardust",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-273",
    "number": 273,
    "name": "Micaliote",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "True Moon; Subterrane B1F/B2F/B3F; Subterrane — Exterior B4F/B5F; Subterrane — Interior B4F",
    "hp": "1,400",
    "exp": "2,135",
    "gil": "488",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Lunar Curtain · Steal: Stardust",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-274",
    "number": 274,
    "name": "Green Cell",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B8F; Subterrane — Save Room B8F; Subterrane — Interior B8F",
    "hp": "900",
    "exp": "2,003",
    "gil": "392",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Flan"
  },
  {
    "id": "b2d-275",
    "number": 275,
    "name": "Material",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "True Moon",
    "hp": "2,050",
    "exp": "2,997",
    "gil": "663",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Diamond Shield, Diamond Armor · Steal: Hi-Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-276",
    "number": 276,
    "name": "Backed Worm",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "True Moon",
    "hp": "5,200",
    "exp": "5,088",
    "gil": "1,288",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Spider Silk, Ether · Steal: Spider Silk",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-277",
    "number": 277,
    "name": "High Wizard",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B1F/B2F/B3F; Subterrane — Exterior B4F/B5F/B6F/B10F; Subterrane — Interior B4F/B6F/B10F; Subterrane — North Room B5F; Subterrane — Southeast Room B5F (+4 more zones)",
    "hp": "1,800",
    "exp": "3,045",
    "gil": "775",
    "weaknesses": "Resists: Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Dry Ether, Soma Drop, Ribbon · Steal: Phoenix Down",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-278",
    "number": 278,
    "name": "Amazon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B1F/B2F/B3F; Subterrane — Exterior B4F/B5F/B6F/B10F; Subterrane — Interior B4F/B6F/B10F; Subterrane — North Room B5F; Subterrane — Southeast Room B5F (+4 more zones)",
    "hp": "2,100",
    "exp": "2,889",
    "gil": "693",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Potion, Ether, Rose Twine Dress, Lustrous Sword · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-279",
    "number": 279,
    "name": "Bone Dragon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane B1F; Subterrane — Exterior B4F/B5F/B6F; Subterrane — Interior B4F/B6F; Subterrane — North Room B5F; Subterrane — Southeast Room B5F",
    "hp": "7,700",
    "exp": "6,600",
    "gil": "1,882",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: Red Fang, Cursed Ring · Steal: Red Fang",
    "editionTag": "2d-both",
    "enemyType": "Dragon Undead"
  },
  {
    "id": "b2d-280",
    "number": 280,
    "name": "Shadow",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B7F; Subterrane — Middle Room B7F; Subterrane — West Room B7F",
    "hp": "2,000",
    "exp": "3,000",
    "gil": "666",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-281",
    "number": 281,
    "name": "Wight",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — West Room B7F",
    "hp": "2,200",
    "exp": "2,800",
    "gil": "29",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-282",
    "number": 282,
    "name": "Living Mail",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B7F; Subterrane — Middle Room B7F; Subterrane — West Room B7F",
    "hp": "2,500",
    "exp": "2,691",
    "gil": "549",
    "weaknesses": "Weak: Fire, Holy · Resists: Death, Dark",
    "dropsOrSteal": "Drops: Tent, Cottage · Steal: Tent",
    "editionTag": "2d-both",
    "enemyType": "Undead"
  },
  {
    "id": "b2d-283",
    "number": 283,
    "name": "Alvacimo",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B7F; Subterrane — Middle Room B7F; Subterrane — West Room B7F",
    "hp": "3,190",
    "exp": "3,200",
    "gil": "881",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Silent Bell, Unicorn Horn, Bronze Hourglass, Ether · Steal: Silent Bell",
    "editionTag": "2d-both",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-284",
    "number": 284,
    "name": "Almon",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B8F; Subterrane — Save Room B8F; Subterrane — Interior B8F",
    "hp": "2,400",
    "exp": "2,776",
    "gil": "688",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Hi-Potion, Blue Fang · Steal: Hi-Potion",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-285",
    "number": 285,
    "name": "King Toad",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Save Room B8F; Subterrane — Interior B8F",
    "hp": "2,700",
    "exp": "3,500",
    "gil": "563",
    "weaknesses": "Weak: Ice · Resists: Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Maiden's Kiss · Steal: Maiden's Kiss",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-286",
    "number": 286,
    "name": "Solid Shutter",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B8F; Subterrane — Save Room B8F; Subterrane — Interior B8F",
    "hp": "2,100",
    "exp": "2,884",
    "gil": "491",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal: Diet Ration",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-287",
    "number": 287,
    "name": "Sylvanpoth",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B8F; Subterrane — Save Room B8F; Subterrane — Interior B8F",
    "hp": "2,200",
    "exp": "2,765",
    "gil": "612",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal: Diet Ration",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-288",
    "number": 288,
    "name": "Crocodile",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B8F; Subterrane — Save Room B8F; Subterrane — Interior B8F",
    "hp": "3,200",
    "exp": "4,515",
    "gil": "829",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Leather Clothing, Hi-Potion, Silver Apple · Steal: Potion, White Fang",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-289",
    "number": 289,
    "name": "Thunderbird",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B9F; Subterrane — Interior B9F; Subterrane — West Room B9F",
    "hp": "1,950",
    "exp": "3,600",
    "gil": "710",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal: Phoenix Down",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-290",
    "number": 290,
    "name": "Lucifer",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B9F; Subterrane — Interior B9F; Subterrane — West Room B9F",
    "hp": "4,400",
    "exp": "5,200",
    "gil": "889",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Demon"
  },
  {
    "id": "b2d-291",
    "number": 291,
    "name": "Full Body",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B16F/B17F/B18F/B19F",
    "hp": "130,000",
    "exp": "40,000",
    "gil": "48,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Body · Steal: Light Curtain",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-292",
    "number": 292,
    "name": "Right Arm",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B16F/B17F/B18F/B19F",
    "hp": "35,000",
    "exp": "33,000",
    "gil": "30,000",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Cutter · Steal: Light Curtain",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-293",
    "number": 293,
    "name": "Left Arm",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B16F/B17F/B18F/B19F",
    "hp": "35,000",
    "exp": "33,000",
    "gil": "30,000",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Shield · Steal: Light Curtain",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-294",
    "number": 294,
    "name": "Right Foot",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B16F/B17F/B18F/B19F",
    "hp": "48,000",
    "exp": "35,000",
    "gil": "32,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Knuckle · Steal: Light Curtain, Potion",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-295",
    "number": 295,
    "name": "Left Foot",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B16F/B17F/B18F/B19F",
    "hp": "48,000",
    "exp": "35,000",
    "gil": "32,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Knuckle · Steal: Light Curtain",
    "editionTag": "2d-both",
    "enemyType": "Machine"
  },
  {
    "id": "b2d-296",
    "number": 296,
    "name": "Lich",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Rooms B5F (Boss)",
    "hp": "58,000",
    "exp": "105,000",
    "gil": "0",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Dark",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Undead",
    "removedIn3d": true
  },
  {
    "id": "b2d-297",
    "number": 297,
    "name": "Marilith",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Rooms B5F (Boss)",
    "hp": "55,000",
    "exp": "111,000",
    "gil": "0",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-298",
    "number": 298,
    "name": "Kraken",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Rooms B5F (Boss)",
    "hp": "63,000",
    "exp": "120,000",
    "gil": "0",
    "weaknesses": "Weak: Lightning · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-299",
    "number": 299,
    "name": "Tiamat",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Rooms B5F (Boss)",
    "hp": "70,000",
    "exp": "125,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Dragon",
    "removedIn3d": true
  },
  {
    "id": "b2d-300",
    "number": 300,
    "name": "Astaroth",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B9F (Boss)",
    "hp": "68,000",
    "exp": "118,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Demon",
    "removedIn3d": true
  },
  {
    "id": "b2d-301",
    "number": 301,
    "name": "Beelzebub",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B9F (Boss)",
    "hp": "75,000",
    "exp": "128,000",
    "gil": "0",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Demon",
    "removedIn3d": true
  },
  {
    "id": "b2d-302",
    "number": 302,
    "name": "Iron Giant",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B9F (Boss)",
    "hp": "100,000",
    "exp": "135,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Giant",
    "removedIn3d": true
  },
  {
    "id": "b2d-303",
    "number": 303,
    "name": "King Behemoth",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B9F (Boss)",
    "hp": "95,000",
    "exp": "130,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-304",
    "number": 304,
    "name": "Twinhead Dragon",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F (Boss)",
    "hp": "95,000",
    "exp": "142,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Dragon",
    "removedIn3d": true
  },
  {
    "id": "b2d-305",
    "number": 305,
    "name": "Cerberus",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F (Boss)",
    "hp": "66,600",
    "exp": "127,500",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Mage",
    "removedIn3d": true
  },
  {
    "id": "b2d-306",
    "number": 306,
    "name": "Echidna",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F (Boss)",
    "hp": "76,666",
    "exp": "138,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-307",
    "number": 307,
    "name": "Ahriman2",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F (Boss)",
    "hp": "85,000",
    "exp": "99,999",
    "gil": "0",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Demon",
    "removedIn3d": true
  },
  {
    "id": "b2d-308",
    "number": 308,
    "name": "Gilgamesh",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B14F (Boss)",
    "hp": "99,000",
    "exp": "65,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Fire, Ice, Lightning, Dark, Holy",
    "dropsOrSteal": "Drops: Excalipoor · Steal: Potion",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-309",
    "number": 309,
    "name": "Omega",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B14F (Boss)",
    "hp": "165,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Weak: Lightning · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Dark, Holy",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Machine",
    "removedIn3d": true,
    "note": "2D-only FFV Depths superboss. Break Omeguard with two attacks before unleashing Bahamut and Bands."
  },
  {
    "id": "b2d-310",
    "number": 310,
    "name": "Nova Dragon",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B14F (Chest)",
    "hp": "180,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Holy",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Dragon",
    "removedIn3d": true,
    "note": "2D-only FFV Depths superboss (known as Shinryu in Japanese)."
  },
  {
    "id": "b2d-311",
    "number": 311,
    "name": "Atomos",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Twisted Space (Boss)",
    "hp": "88,000",
    "exp": "165,000",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Fire, Ice, Lightning, Dark, Holy",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Demon",
    "removedIn3d": true
  },
  {
    "id": "b2d-312",
    "number": 312,
    "name": "Orthros",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B15F (Boss)",
    "hp": "85,000",
    "exp": "1",
    "gil": "3",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Knife",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only FFVI Depths boss (classic Ultros)."
  },
  {
    "id": "b2d-313",
    "number": 313,
    "name": "Ghost Train",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B15F (Boss)",
    "hp": "110,000",
    "exp": "180,000",
    "gil": "0",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Machine Undead",
    "removedIn3d": true
  },
  {
    "id": "b2d-314",
    "number": 314,
    "name": "Ultima Weapon",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B15F (Boss)",
    "hp": "230,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only FFVI Depths superboss. Keep Reflect in mind so it cannot steal helpful spells."
  },
  {
    "id": "b2d-315",
    "number": 315,
    "name": "Deathgaze",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B15F (Boss)",
    "hp": "120,000",
    "exp": "200,000",
    "gil": "0",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "removedIn3d": true,
    "note": "2D-only FFVI Depths B15 superboss. Defeating it unlocks the blue crystal that teaches Dualcast."
  },
  {
    "id": "b2d-316",
    "number": 316,
    "name": "Thunder Dragon3",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Center Area B11F",
    "hp": "19,800",
    "exp": "16,150",
    "gil": "6,750",
    "weaknesses": "Weak: Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Heavenly Wrath, Silver Hourglass, Gold Hourglass, Blue Tail · Steal: Heavenly Wrath",
    "editionTag": "2d-both",
    "moonPhase": "full",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-317",
    "number": 317,
    "name": "Green Dragon2",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B9F",
    "hp": "22,800",
    "exp": "19,500",
    "gil": "5,900",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Blue Fang, Green Tail · Steal: Blue Fang",
    "editionTag": "2d-both",
    "moonPhase": "waning",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-318",
    "number": 318,
    "name": "Red Dragon3",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — East Room B10F",
    "hp": "23,500",
    "exp": "22,000",
    "gil": "9,800",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Red Fang, Red Tail · Steal: Red Fang",
    "editionTag": "2d-both",
    "moonPhase": "new",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-319",
    "number": 319,
    "name": "Behemoth3",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Middle Room B7F",
    "hp": "25,500",
    "exp": "24,800",
    "gil": "10,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Headband, Power Armlet, Power Sash, Purple Tail · Steal: Headband",
    "editionTag": "2d-both",
    "moonPhase": "new"
  },
  {
    "id": "b2d-320",
    "number": 320,
    "name": "White Dragon2",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B8F",
    "hp": "21,300",
    "exp": "18,500",
    "gil": "7,400",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: White Fang, White Tail · Steal: White Fang",
    "editionTag": "2d-both",
    "moonPhase": "waxing",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-321",
    "number": 321,
    "name": "Gray Coeurl2",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "True Moon",
    "hp": "20,950",
    "exp": "15,000",
    "gil": "4,550",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Gray Tail · Steal: Unicorn Horn",
    "editionTag": "2d-both",
    "moonPhase": "waning"
  },
  {
    "id": "b2d-322",
    "number": 322,
    "name": "Ebony Dragon2",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B4F",
    "hp": "23,000",
    "exp": "17,850",
    "gil": "7,800",
    "weaknesses": "Weak: Holy, Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion, Ebony Tail · Steal: Potion",
    "editionTag": "2d-both",
    "moonPhase": "new",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-323",
    "number": 323,
    "name": "Hydro Golem",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B8F; Subterrane — Save Room B8F",
    "hp": "8,888",
    "exp": "7,000",
    "gil": "3,000",
    "weaknesses": "Weak: Lightning · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, White Fang, Ice Whip, X-Potion · Steal: Ice Arrows",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-324",
    "number": 324,
    "name": "Melt Golem2",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B10F; Subterrane — North B10F",
    "hp": "8,888",
    "exp": "7,000",
    "gil": "3,000",
    "weaknesses": "Weak: Ice · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Fire Arrows, Red Fang, Flame Lance, X-Potion · Steal: X-Potion",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-325",
    "number": 325,
    "name": "Blast Golem",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B9F; Subterrane — West Room B9F",
    "hp": "8,888",
    "exp": "7,000",
    "gil": "3,000",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Lightning Arrows, Blue Fang, Boltslicer, X-Potion · Steal: Lightning Arrows",
    "editionTag": "2d-both",
    "enemyType": "Giant"
  },
  {
    "id": "b2d-326",
    "number": 326,
    "name": "Shadow Dragon1",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Southeast Room B5F",
    "hp": "20,550",
    "exp": "20,000",
    "gil": "6,600",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: Eye Drops, Blinding Arrows, X-Potion, Black Tail · Steal: Eye Drops",
    "editionTag": "2d-both",
    "moonPhase": "waxing",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-327",
    "number": 327,
    "name": "Gold Dragon2",
    "category": "Rare Moon Spawn",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — North Room B12F",
    "hp": "20,000",
    "exp": "20,150",
    "gil": "25,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Zeus's Wrath, Heavenly Wrath, Blue Fang, Gold Tail · Steal: Zeus's Wrath",
    "editionTag": "2d-both",
    "moonPhase": "full",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-328",
    "number": 328,
    "name": "Thunder Dragon4",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — East Area B11F; Subterrane — Center Area B11F; Subterrane — West Area B11F",
    "hp": "7,600",
    "exp": "7,777",
    "gil": "3,300",
    "weaknesses": "Weak: Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Heavenly Wrath, Silver Hourglass, Gold Hourglass, Golden Apple · Steal: Heavenly Wrath",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-329",
    "number": 329,
    "name": "Green Dragon3",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B9F; Subterrane — Interior B9F",
    "hp": "9,800",
    "exp": "8,234",
    "gil": "2,895",
    "weaknesses": "Resists: Pig, Mini, Toad, Sleep",
    "dropsOrSteal": "Drops: Blue Fang, Silver Apple · Steal: Blue Fang",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-330",
    "number": 330,
    "name": "Shadow Dragon2",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — North Room B5F; Subterrane — Southeast Room B5F; Subterrane — Exterior B6F; Subterrane — Interior B6F",
    "hp": "12,000",
    "exp": "9,865",
    "gil": "4,200",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: Eye Drops, Blinding Arrows, X-Potion · Steal: Eye Drops",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-331",
    "number": 331,
    "name": "White Dragon3",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Exterior B8F; Subterrane — Interior B8F",
    "hp": "11,000",
    "exp": "10,008",
    "gil": "5,050",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: White Fang · Steal: White Fang",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-332",
    "number": 332,
    "name": "Ebony Dragon2",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Subterrane — Interior B4F; Subterrane — Exterior B5F",
    "hp": "12,000",
    "exp": "11,521",
    "gil": "5,330",
    "weaknesses": "Weak: Holy, Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion · Steal: Potion",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-333",
    "number": 333,
    "name": "Gray Coeurl3",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "True Moon",
    "hp": "10,000",
    "exp": "7,000",
    "gil": "2,300",
    "weaknesses": "Resists: Silence, Pig, Mini, Toad, Petrify, Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker · Steal: Unicorn Horn",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-334",
    "number": 334,
    "name": "Mysterious Girl4",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B20F (Boss)",
    "hp": "10,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-335",
    "number": 335,
    "name": "Bahamut",
    "category": "Boss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B20F (Boss)",
    "hp": "120,000",
    "exp": "65,000",
    "gil": "65,000",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "2d-both",
    "enemyType": "Dragon"
  },
  {
    "id": "b2d-336",
    "number": 336,
    "name": "Maenad1",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B21F/B22F",
    "hp": "12,800",
    "exp": "20,500",
    "gil": "4,800",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Mythril Shield, Potion",
    "editionTag": "2d-both",
    "spoilerAlias": "Mysterious Girl (Variant 1)",
    "enemyType": "Mage"
  },
  {
    "id": "b2d-337",
    "number": 337,
    "name": "Maenad2",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths B21F/B22F",
    "hp": "17,800",
    "exp": "20,500",
    "gil": "4,800",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Mythril Shield, Potion",
    "editionTag": "2d-both",
    "spoilerAlias": "Mysterious Girl (Variant 2)"
  },
  {
    "id": "b2d-338",
    "number": 338,
    "name": "Duke Malboro",
    "category": "Regular",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Depths — Second Area B12F/B15F; Depths B13F/B14F; Depths — First Area B15F",
    "hp": "26,666",
    "exp": "56,000",
    "gil": "55,000",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Remedy, Soma Drop, Ribbon · Steal: Remedy",
    "editionTag": "2d-both"
  },
  {
    "id": "b2d-339",
    "number": 339,
    "name": "Chaos Lady",
    "category": "Regular",
    "taleIds": [
      "kain"
    ],
    "taleLabels": [
      "8. Kain's Tale"
    ],
    "location": "Kain's Challenge Dungeon (Ancient Castle); Kain's Challenge Dungeon (Ancient Castle Interior) 2F; Kain's Challenge Dungeon (Underground Cavern (Interior))",
    "hp": "482",
    "exp": "960",
    "gil": "2,100",
    "weaknesses": "Weak: Holy · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "enemyType": "Ghoul",
    "removedIn3d": true
  },
  {
    "id": "b2d-340",
    "number": 340,
    "name": "News Eye",
    "category": "Regular",
    "taleIds": [
      "rydia"
    ],
    "taleLabels": [
      "2. Rydia's Tale"
    ],
    "location": "Rydia's Challenge Dungeon 3F",
    "hp": "820",
    "exp": "960",
    "gil": "2,100",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-341",
    "number": 341,
    "name": "Noctiluca",
    "category": "Regular",
    "taleIds": [
      "ceodore"
    ],
    "taleLabels": [
      "1. Ceodore's Tale"
    ],
    "location": "Ceodore's Challenge Dungeon B3F",
    "hp": "422",
    "exp": "640",
    "gil": "1,500",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-342",
    "number": 342,
    "name": "Croaker",
    "category": "Regular",
    "taleIds": [
      "edward"
    ],
    "taleLabels": [
      "7. Edward's Tale"
    ],
    "location": "Edward's Challenge Dungeon B1F/4F",
    "hp": "500",
    "exp": "1,500",
    "gil": "1,200",
    "weaknesses": "Weak: Ice · Absorbs: Fire",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-343",
    "number": 343,
    "name": "Bug",
    "category": "Regular",
    "taleIds": [
      "edge"
    ],
    "taleLabels": [
      "5. Edge's Tale"
    ],
    "location": "Edge's Challenge Dungeon (Second Floor); Edge's Challenge Dungeon (Third Floor); Edge's Challenge Dungeon (Fourth Floor); Edge's Challenge Dungeon (Last Floor)",
    "hp": "6,440",
    "exp": "1,280",
    "gil": "1,500",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-344",
    "number": 344,
    "name": "Mindosaur",
    "category": "Regular",
    "taleIds": [
      "palom"
    ],
    "taleLabels": [
      "4. Palom's Tale"
    ],
    "location": "Palom's Challenge Dungeon (Bridge Floor); Palom's Challenge Dungeon (Maze Floor); Palom's Challenge Dungeon (Strength Floor); Palom's Challenge Dungeon (Town Floor)",
    "hp": "600",
    "exp": "1,600",
    "gil": "2,800",
    "weaknesses": "Resists: Poison, Blind, Pig, Mini, Toad, Petrify, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-345",
    "number": 345,
    "name": "Liopard",
    "category": "Regular",
    "taleIds": [
      "porom"
    ],
    "taleLabels": [
      "6. Porom's Tale"
    ],
    "location": "Porom's Challenge Dungeon",
    "hp": "800",
    "exp": "2,400",
    "gil": "1,800",
    "weaknesses": "Weak: Lightning · Resists: Silence, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-346",
    "number": 346,
    "name": "Armorpede",
    "category": "Regular",
    "taleIds": [
      "yang"
    ],
    "taleLabels": [
      "3. Yang's Tale"
    ],
    "location": "Yang's Challenge Dungeon (Passage to Third Chamber); Yang's Challenge Dungeon (Passage to Fourth Chamber); Yang's Challenge Dungeon (Passage to Final Chamber); Yang's Challenge Dungeon (Passage to Final Meeting Hall); Yang's Challenge Dungeon (Final Meeting Hall)",
    "hp": "40",
    "exp": "800",
    "gil": "1,800",
    "weaknesses": "Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-347",
    "number": 347,
    "name": "Death Machine",
    "category": "Regular",
    "taleIds": [
      "lunarians"
    ],
    "taleLabels": [
      "9. The Lunarians' Tale"
    ],
    "location": "Challenge Dungeon #1 — First Room; Challenge Dungeon #1 — Second Room; Challenge Dungeon #1 — Third Room; Challenge Dungeon #1 — Fourth Room; Challenge Dungeon #1 — Fifth Room (+2 more zones)",
    "hp": "10,000",
    "exp": "960",
    "gil": "2,100",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Stardust, Elixir, Gold Hourglass, Megalixir",
    "editionTag": "2d-both",
    "removedIn3d": true
  },
  {
    "id": "b2d-348",
    "number": 348,
    "name": "???",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Bottommost Depths (Boss)",
    "hp": "30,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "spoilerAlias": "Final Boss (Opening Phase)"
  },
  {
    "id": "b2d-349",
    "number": 349,
    "name": "???",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Bottommost Depths (Boss)",
    "hp": "30,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "spoilerAlias": "Final Boss (Opening Phase)"
  },
  {
    "id": "b2d-350",
    "number": 350,
    "name": "Creator1",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Bottommost Depths (Boss)",
    "hp": "42,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "spoilerAlias": "Final Boss (Phase 1)",
    "note": "Final Boss phase. Bring [[SPOILER:Man in Black|Golbez]], Cecil, Rosa, and Ceodore to the B12 Dark Knight battle earlier for the True Ending."
  },
  {
    "id": "b2d-351",
    "number": 351,
    "name": "Creator2",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Bottommost Depths (Boss)",
    "hp": "51,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "spoilerAlias": "Final Boss (Phase 2)",
    "note": "Final Boss phase. Use the Crystal key item when prompted during the final stand."
  },
  {
    "id": "b2d-352",
    "number": 352,
    "name": "Creator3",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "Bottommost Depths (Boss)",
    "hp": "200,000",
    "exp": "0",
    "gil": "0",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "2d-both",
    "spoilerAlias": "Final Boss (Phase 3)",
    "note": "Final Boss final phase (200,000 HP in 2D)."
  },
  {
    "id": "b2d-353",
    "number": 353,
    "name": "Giant's Right Arm",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 1 (Boss)",
    "hp": "101,101",
    "exp": "32,000",
    "gil": "7,400",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-354",
    "number": 354,
    "name": "Giant's Torso",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 1 (Boss)",
    "hp": "60,606",
    "exp": "45,600",
    "gil": "13,500",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Dark",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-355",
    "number": 355,
    "name": "Giant's Left Arm",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 2 (Boss)",
    "hp": "50,505",
    "exp": "45,600",
    "gil": "10,300",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-356",
    "number": 356,
    "name": "Giant's Chest",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 2 (Boss)",
    "hp": "120,021",
    "exp": "32,000",
    "gil": "7,400",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-357",
    "number": 357,
    "name": "Giant's Head",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 2 (Boss)",
    "hp": "80,008",
    "exp": "60,800",
    "gil": "13,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Holy",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-358",
    "number": 358,
    "name": "Dark Grenade2",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 2 (Boss)",
    "hp": "9,646",
    "exp": "1,000",
    "gil": "1,200",
    "weaknesses": "Weak: Throw · Resists: Poison, Pig, Mini, Toad, Confuse",
    "dropsOrSteal": "Drops: None · Steal: Bomb Fragment",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-359",
    "number": 359,
    "name": "Wild Bat2",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 2 (Boss)",
    "hp": "2,222",
    "exp": "640",
    "gil": "600",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: None · Steal: Potion",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-360",
    "number": 360,
    "name": "Optic Blaster",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 2 (Boss)",
    "hp": "5,648",
    "exp": "640",
    "gil": "600",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "enemyType": "Machine",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-361",
    "number": 361,
    "name": "Defense System Ψ",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 3 (Boss)",
    "hp": "10,000",
    "exp": "500",
    "gil": "500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-362",
    "number": 362,
    "name": "Counter System X",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 3 (Boss)",
    "hp": "10,000",
    "exp": "500",
    "gil": "500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  },
  {
    "id": "b2d-363",
    "number": 363,
    "name": "Control System Ω",
    "category": "Superboss",
    "taleIds": [
      "crystals"
    ],
    "taleLabels": [
      "10. The Crystals"
    ],
    "location": "??? — Lost Babil Bonus Battle — Party 3 (Boss)",
    "hp": "40,000",
    "exp": "60,800",
    "gil": "13,500",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "editionTag": "psp-only",
    "removedIn3d": true,
    "note": "PSP Complete Collection exclusive (Lost Babil postgame 3-party superboss via Challengingway in ??? for 500,000 Gil). Absent from WiiWare and 3D Remake."
  }
];

/**
 * Complete 3D Remake (Steam / iOS / Android / Apple Arcade+) per-Tale Bestiary (621 numbered slots across 10 Tales).
 * Cross-verified across FF Wiki, Steam lylat (#441388203), blunus (#3668379604), V (#447401113), and JP prtgnews.
 */
export const BESTIARY_3D_621: NumberedBestiary3DEntry[] = [
  {
    "id": "b3d-ceodore-001",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 1,
    "name": "Alligator",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple"
  },
  {
    "id": "b3d-ceodore-002",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 2,
    "name": "Yellow Jelly",
    "category": "Regular",
    "location": "Devil's Road",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-ceodore-003",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 3,
    "name": "Larva",
    "category": "Regular",
    "location": "Adamant Grotto",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-004",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 4,
    "name": "Cave Naga",
    "category": "Regular",
    "location": "Mist Cave",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-ceodore-005",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 5,
    "name": "Ogre",
    "category": "Regular",
    "location": "Baron Castle — East tower top floor",
    "weaknesses": "Weak: Holy · Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal (2D ref): Bacchus's Wine"
  },
  {
    "id": "b3d-ceodore-006",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 6,
    "name": "Gargoyle",
    "category": "Regular",
    "location": "Overworld — Adamant Isle",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-007",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 7,
    "name": "Gatlinghog1",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle"
  },
  {
    "id": "b3d-ceodore-008",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 8,
    "name": "Gatlinghog2",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle"
  },
  {
    "id": "b3d-ceodore-009",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 9,
    "name": "Gigas Gator",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple"
  },
  {
    "id": "b3d-ceodore-010",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 10,
    "name": "Wraith",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-011",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 11,
    "name": "Black Lizard1",
    "category": "Regular",
    "location": "Old Waterway — B3 (Chest)",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle, Medusa Arrows, Stoneblade · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-ceodore-012",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 12,
    "name": "Cait Sith",
    "category": "Regular",
    "location": "Mist Cave",
    "weaknesses": "Weak: Holy · Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn"
  },
  {
    "id": "b3d-ceodore-013",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 13,
    "name": "Centaur Knight",
    "category": "Regular",
    "location": "Mist Cave — Entrance (mandatory battle)",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-ceodore-014",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 14,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-ceodore-015",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 15,
    "name": "Goblin1",
    "category": "Regular",
    "location": "Overworld — Adamant Isle",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-016",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 16,
    "name": "Goblin2",
    "category": "Regular",
    "location": "Overworld — Adamant Isle",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-017",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 17,
    "name": "Zu1",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple"
  },
  {
    "id": "b3d-ceodore-018",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 18,
    "name": "Skeleton",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-019",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 19,
    "name": "Spirit",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-020",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 20,
    "name": "Splasher",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-ceodore-021",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 21,
    "name": "Soul",
    "category": "Regular",
    "location": "Devil's Road",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-022",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 22,
    "name": "Sword Rat",
    "category": "Regular",
    "location": "Overworld — Adamant Isle",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-ceodore-023",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 23,
    "name": "Zombie",
    "category": "Regular",
    "location": "Devil's Road — Baron side",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-024",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 24,
    "name": "Helldiver",
    "category": "Regular",
    "location": "Adamant Isle Overworld (also reported NNW of Mt. Ordeals via Devil's Road)",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon)",
    "missable": true,
    "missableNote": "Log on Adamant Isle before leaving — some players report it also spawns NNW of Mt. Ordeals via Devil's Road."
  },
  {
    "id": "b3d-ceodore-025",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 25,
    "name": "Ettin Snake",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Ice, Holy · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-ceodore-026",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 26,
    "name": "Devil's Castanet",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy"
  },
  {
    "id": "b3d-ceodore-027",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 27,
    "name": "Domovoi",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-028",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 28,
    "name": "Succubus",
    "category": "Regular",
    "location": "Mist Cave",
    "weaknesses": "Weak: Fire, Holy · Resists: Death · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Vampire Fang, Lilith's Kiss · Steal (2D ref): Vampire Fang"
  },
  {
    "id": "b3d-ceodore-029",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 29,
    "name": "Purple Bavarois",
    "category": "Regular",
    "location": "Mist Cave",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-030",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 30,
    "name": "Baron Guardsman",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-031",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 31,
    "name": "Hydra",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn"
  },
  {
    "id": "b3d-ceodore-032",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 32,
    "name": "Fangshell",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy"
  },
  {
    "id": "b3d-ceodore-033",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 33,
    "name": "Cave Bat",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-034",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 34,
    "name": "Eyewing Moth",
    "category": "Regular",
    "location": "Adamant Grotto",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle"
  },
  {
    "id": "b3d-ceodore-035",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 35,
    "name": "Bloodbones",
    "category": "Regular",
    "location": "Devil's Road",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-ceodore-036",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 36,
    "name": "Flood Worm",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "Weak: Lightning · Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Potion, Hi-Potion, Remedy, Silver Apple"
  },
  {
    "id": "b3d-ceodore-037",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 37,
    "name": "Flamehound",
    "category": "Regular",
    "location": "Mysidia — Overworld",
    "weaknesses": "Weak: Ice · Resists: Mini, Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-ceodore-038",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 38,
    "name": "Floating Eye",
    "category": "Regular",
    "location": "Adamant Isle Overworld (also reported NNW of Mt. Ordeals via Devil's Road)",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "missable": true,
    "missableNote": "Log on Adamant Isle before leaving — some players report it also spawns NNW of Mt. Ordeals via Devil's Road."
  },
  {
    "id": "b3d-ceodore-039",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 39,
    "name": "Gray Bomb",
    "category": "Regular",
    "location": "Mysidia — Overworld",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-040",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 40,
    "name": "Fell Turtle",
    "category": "Regular",
    "location": "Mist Cave — B2 (Rare)",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Mythril Knife, Mythril Shield"
  },
  {
    "id": "b3d-ceodore-041",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 41,
    "name": "Needlehog",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-ceodore-042",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 42,
    "name": "Bomb",
    "category": "Regular",
    "location": "Mysidia — Overworld",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-043",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 43,
    "name": "Mindflayer",
    "category": "Regular",
    "location": "Mist Cave",
    "weaknesses": "Resists: Poison, Death, Paralyze",
    "dropsOrSteal": "Drops: Hi-Potion, Unicorn Horn, Gold Hourglass, Mindflayer (Summon)"
  },
  {
    "id": "b3d-ceodore-044",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 44,
    "name": "Tiny Mage",
    "category": "Regular",
    "location": "Mysidia — Overworld",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-045",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 45,
    "name": "Electrofish",
    "category": "Regular",
    "location": "Old Waterway",
    "weaknesses": "Resists: Pig, Mini · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy"
  },
  {
    "id": "b3d-ceodore-046",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 46,
    "name": "Thunder Dragon",
    "category": "Rare Moon Spawn",
    "location": "Mist Cave — B1 (Rare) (Full Moon)",
    "weaknesses": "Weak: Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Heavenly Wrath, Silver Hourglass, Silver Apple, Blue Tail · Steal (2D ref): Heavenly Wrath",
    "moonPhase": "full"
  },
  {
    "id": "b3d-ceodore-047",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 47,
    "name": "Lilith",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal (2D ref): Lilith's Kiss"
  },
  {
    "id": "b3d-ceodore-048",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 48,
    "name": "Revenant",
    "category": "Regular",
    "location": "Baron Castle",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-049",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 49,
    "name": "Ahriman",
    "category": "Regular",
    "location": "Airship",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-ceodore-050",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 50,
    "name": "Tunneler",
    "category": "Boss",
    "location": "Mist Cave",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-051",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 51,
    "name": "Sand Worm",
    "category": "Boss",
    "location": "Adamant Grotto",
    "weaknesses": "Resists: Blind, Pig, Mini, Poison, Silence, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-052",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 52,
    "name": "Strato Avis",
    "category": "Boss",
    "location": "Baron Castle",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-053",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 53,
    "name": "Bahamut",
    "category": "Boss",
    "location": "Baron Castle",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-ceodore-054",
    "taleId": "ceodore",
    "taleLabel": "1. Ceodore's Tale",
    "number": 54,
    "name": "Belphegor",
    "category": "Boss",
    "location": "Airship",
    "weaknesses": "Weak: Holy, Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-rydia-001",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 1,
    "name": "Trap Door",
    "category": "Regular",
    "location": "Sealed Cave — B1–B3 (kill before it summons to register)",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale.",
    "hpNote": "1,700 HP (3D)",
    "note": "Defeat at least one Trap Door outright (1,700 HP) before it transforms to log #01. Leave east/north doors at low HP to summon #17 Goblin Captain and #23 Sorceress!"
  },
  {
    "id": "b3d-rydia-002",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 2,
    "name": "Yellow Jelly",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-003",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 3,
    "name": "Larva",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-004",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 4,
    "name": "Treant",
    "category": "Regular",
    "location": "Agart Mine",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-rydia-005",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 5,
    "name": "Cave Naga",
    "category": "Regular",
    "location": "Sealed Cave",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-006",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 6,
    "name": "Ogre",
    "category": "Regular",
    "location": "Sealed Cave",
    "weaknesses": "Weak: Holy · Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal (2D ref): Bacchus's Wine",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-007",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 7,
    "name": "Toadgre",
    "category": "Regular",
    "location": "Sylph Cave",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-008",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 8,
    "name": "Gargoyle",
    "category": "Regular",
    "location": "The Underworld",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-009",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 9,
    "name": "Gatlinghog",
    "category": "Regular",
    "location": "The Underworld",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-010",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 10,
    "name": "Gigantoad",
    "category": "Regular",
    "location": "Sylph Cave",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-011",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 11,
    "name": "Wraith",
    "category": "Regular",
    "location": "Sylph Cave",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-012",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 12,
    "name": "Green Dragon1",
    "category": "Rare Moon Spawn",
    "location": "Agart Mine B3 (Waning Moon)",
    "weaknesses": "Resists: Pig, Mini, Toad, Sleep",
    "dropsOrSteal": "Drops: Blue Fang, Green Tail · Steal (2D ref): Blue Fang",
    "moonPhase": "waning"
  },
  {
    "id": "b3d-rydia-013",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 13,
    "name": "Green Dragon2",
    "category": "Rare Moon Spawn",
    "location": "Agart Mine B3 — hatches from #39 Mystery Egg if hit without killing it (Waning Moon)",
    "weaknesses": "Resists: Pig, Mini, Toad, Sleep",
    "dropsOrSteal": "Drops: Blue Fang, Green Tail · Steal (2D ref): Blue Fang",
    "moonPhase": "waning"
  },
  {
    "id": "b3d-rydia-014",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 14,
    "name": "Cait Sith",
    "category": "Regular",
    "location": "Sealed Cave",
    "weaknesses": "Weak: Holy · Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-015",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 15,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Sylph Cave — B2",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-016",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 16,
    "name": "Goblin",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-017",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 17,
    "name": "Goblin Captain",
    "category": "Regular",
    "location": "Sealed Cave (summoned by 1st east Trap Door at low HP, or B5)",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Underworld locks out permanently once you leave in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-018",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 18,
    "name": "Sand Worm",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Potion, Hi-Potion, Remedy, Silver Apple",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-019",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 19,
    "name": "Zu1",
    "category": "Regular",
    "location": "The Underworld",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-020",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 20,
    "name": "Skeleton",
    "category": "Regular",
    "location": "Sylph Cave",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-021",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 21,
    "name": "Spirit",
    "category": "Regular",
    "location": "Sylph Cave",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-022",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 22,
    "name": "Soul",
    "category": "Regular",
    "location": "Sylph Cave",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-023",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 23,
    "name": "Sorceress",
    "category": "Regular",
    "location": "Sealed Cave (ONLY summoned by 2nd north Trap Door at low HP!)",
    "weaknesses": "Resists: Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal (2D ref): Rod",
    "missable": true,
    "missableNote": "Permanently missable! Underworld locks out once you leave — leave the 2nd north Trap Door at critical HP so it summons Sorceress."
  },
  {
    "id": "b3d-rydia-024",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 24,
    "name": "Ettin Snake",
    "category": "Regular",
    "location": "Sealed Cave",
    "weaknesses": "Weak: Ice, Holy · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn · Steal (2D ref): Antidote",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-025",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 25,
    "name": "Domovoi",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-026",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 26,
    "name": "Succubus",
    "category": "Regular",
    "location": "Agart Mine",
    "weaknesses": "Weak: Fire, Holy · Resists: Death · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Vampire Fang, Lilith's Kiss · Steal (2D ref): Vampire Fang"
  },
  {
    "id": "b3d-rydia-027",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 27,
    "name": "Purple Bavarois",
    "category": "Regular",
    "location": "Sealed Cave",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-028",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 28,
    "name": "Basilisk",
    "category": "Regular",
    "location": "The Underworld",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-029",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 29,
    "name": "Cave Bat",
    "category": "Regular",
    "location": "Sealed Cave",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-030",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 30,
    "name": "Eyewing Moth",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-031",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 31,
    "name": "Blood Bat",
    "category": "Regular",
    "location": "Sealed Cave — B3/B4",
    "weaknesses": "Weak: Fire, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-032",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 32,
    "name": "Bloodbones",
    "category": "Regular",
    "location": "Sylph Cave",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Eye Drops",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-033",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 33,
    "name": "Blood Flower",
    "category": "Regular",
    "location": "Sealed Cave — B2",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-034",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 34,
    "name": "Floating Eye",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-035",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 35,
    "name": "Gray Bomb",
    "category": "Regular",
    "location": "The Underworld",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-036",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 36,
    "name": "Needlehog",
    "category": "Regular",
    "location": "Sealed Cave — B4",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-037",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 37,
    "name": "Bomb",
    "category": "Regular",
    "location": "The Underworld",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-038",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 38,
    "name": "Mindflayer",
    "category": "Regular",
    "location": "Agart Mine",
    "weaknesses": "Resists: Poison, Death, Paralyze",
    "dropsOrSteal": "Drops: Hi-Potion, Unicorn Horn, Gold Hourglass, Mindflayer (Summon)"
  },
  {
    "id": "b3d-rydia-039",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 39,
    "name": "Mystery Egg",
    "category": "Rare Moon Spawn",
    "location": "Agart Mine B3 (Very rare, Waning Moon)",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted/hatches) · Steal (2D ref): Gold Needle, Lamia Harp, Lilith's Kiss",
    "moonPhase": "waning"
  },
  {
    "id": "b3d-rydia-040",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 40,
    "name": "Tiny Mage",
    "category": "Regular",
    "location": "The Underworld",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-041",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 41,
    "name": "Lilith",
    "category": "Regular",
    "location": "Sealed Cave",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal (2D ref): Lilith's Kiss",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-042",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 42,
    "name": "Leshy",
    "category": "Regular",
    "location": "The Underworld",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-043",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 43,
    "name": "Red Mousse",
    "category": "Regular",
    "location": "Sealed Cave",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Underworld locks out permanently after leaving in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-044",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 44,
    "name": "Revenant",
    "category": "Regular",
    "location": "Sylph Cave",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Sylph Cave locks out permanently once you leave the Underworld in Rydia's Tale."
  },
  {
    "id": "b3d-rydia-045",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 45,
    "name": "Agartoise",
    "category": "Boss",
    "location": "Agart Mine",
    "weaknesses": "Weak: Lightning · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: X-Potion, Bestiary, Lunar Curtain, Silver Apple"
  },
  {
    "id": "b3d-rydia-046",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 46,
    "name": "Quarto Puppet",
    "category": "Boss",
    "location": "Agart Mine",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: 2× Mythril Springs (mandatory 3D battle — repairs Calca & Brina)",
    "note": "In 3D, Quarto Puppet is a mandatory Agart Mine B2 encounter after Agartoise (no Waxing Moon farming needed)."
  },
  {
    "id": "b3d-rydia-047",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 47,
    "name": "Titan",
    "category": "Boss",
    "location": "Agart Mine",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)"
  },
  {
    "id": "b3d-rydia-048",
    "taleId": "rydia",
    "taleLabel": "2. Rydia's Tale",
    "number": 48,
    "name": "Demon Wall",
    "category": "Boss",
    "location": "Sealed Cave — B5 (Boss)",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-001",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 1,
    "name": "Alligator",
    "category": "Regular",
    "location": "Impact Crater",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple"
  },
  {
    "id": "b3d-yang-002",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 2,
    "name": "Larva",
    "category": "Regular",
    "location": "Mt. Hobs",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-yang-003",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 3,
    "name": "Toadgre",
    "category": "Regular",
    "location": "Impact Crater",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss"
  },
  {
    "id": "b3d-yang-004",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 4,
    "name": "Gargoyle",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-005",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 5,
    "name": "Gatlinghog",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle"
  },
  {
    "id": "b3d-yang-006",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 6,
    "name": "Gigas Gator",
    "category": "Regular",
    "location": "Impact Crater — Rare, Floor",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple"
  },
  {
    "id": "b3d-yang-007",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 7,
    "name": "Gigantoad",
    "category": "Regular",
    "location": "Impact Crater",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss"
  },
  {
    "id": "b3d-yang-008",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 8,
    "name": "Wraith",
    "category": "Regular",
    "location": "Adamant Isle Forest",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-009",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 9,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Mt. Hobs",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-yang-010",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 10,
    "name": "Goblin",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-yang-011",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 11,
    "name": "Sahagin",
    "category": "Regular",
    "location": "Fabul",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: None · Steal (2D ref): X-Potion"
  },
  {
    "id": "b3d-yang-012",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 12,
    "name": "Amoeba",
    "category": "Regular",
    "location": "Impact Crater",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-yang-013",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 13,
    "name": "Zu",
    "category": "Regular",
    "location": "Mt. Hobs — Rare",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple"
  },
  {
    "id": "b3d-yang-014",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 14,
    "name": "Skeleton",
    "category": "Regular",
    "location": "Mt. Hobs",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-015",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 15,
    "name": "Spirit",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-yang-016",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 16,
    "name": "Splasher",
    "category": "Regular",
    "location": "Impact Crater",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-yang-017",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 17,
    "name": "Soul",
    "category": "Regular",
    "location": "Adamant Isle Forest",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-yang-018",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 18,
    "name": "Sword Rat",
    "category": "Regular",
    "location": "Mt. Hobs",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-yang-019",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 19,
    "name": "Zombie",
    "category": "Regular",
    "location": "Mt. Hobs",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-yang-020",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 20,
    "name": "Domovoi",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-021",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 21,
    "name": "Basilisk",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle"
  },
  {
    "id": "b3d-yang-022",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 22,
    "name": "Hydra",
    "category": "Regular",
    "location": "Adamant Isle Forest",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn"
  },
  {
    "id": "b3d-yang-023",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 23,
    "name": "Fangshell",
    "category": "Regular",
    "location": "Impact Crater",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy"
  },
  {
    "id": "b3d-yang-024",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 24,
    "name": "Killer Fish",
    "category": "Regular",
    "location": "Impact Crater",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-yang-025",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 25,
    "name": "Eyewing Moth",
    "category": "Regular",
    "location": "Mt. Hobs",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle"
  },
  {
    "id": "b3d-yang-026",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 26,
    "name": "Bloodbones",
    "category": "Regular",
    "location": "Mt. Hobs",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-yang-027",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 27,
    "name": "Flood Worm",
    "category": "Regular",
    "location": "Impact Crater — Floor",
    "weaknesses": "Weak: Lightning · Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Potion, Hi-Potion, Remedy, Silver Apple"
  },
  {
    "id": "b3d-yang-028",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 28,
    "name": "Gray Bomb",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-029",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 29,
    "name": "Bomb",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-030",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 30,
    "name": "Tiny Mage",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-yang-031",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 31,
    "name": "Electrofish",
    "category": "Regular",
    "location": "Impact Crater — Floor",
    "weaknesses": "Resists: Pig, Mini · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy"
  },
  {
    "id": "b3d-yang-032",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 32,
    "name": "Lilith",
    "category": "Regular",
    "location": "Adamant Isle Forest",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal (2D ref): Lilith's Kiss"
  },
  {
    "id": "b3d-yang-033",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 33,
    "name": "Leshy",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-034",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 34,
    "name": "Red Dragon",
    "category": "Rare Moon Spawn",
    "location": "Impact Crater — Floor, New Moon",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Red Fang, Red Tail · Steal (2D ref): Red Fang",
    "moonPhase": "new"
  },
  {
    "id": "b3d-yang-035",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 35,
    "name": "Revenant",
    "category": "Regular",
    "location": "Adamant Isle Forest",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-036",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 36,
    "name": "Kain",
    "category": "Boss",
    "location": "Fabul",
    "weaknesses": "No elemental weaknesses (scripted duel — survive with Ursula until Yang arrives)",
    "dropsOrSteal": "Story encounter",
    "spoilerAlias": "Mysterious Dragoon (Yang Boss)",
    "exclusive3d": true,
    "note": "Promoted from unlisted in 2D to Yang's Tale #36 in 3D. Keep Ursula healed with Chakra and items until Yang joins."
  },
  {
    "id": "b3d-yang-037",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 37,
    "name": "Adamantoise",
    "category": "Boss",
    "location": "Adamant Isle Forest",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent"
  },
  {
    "id": "b3d-yang-038",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 38,
    "name": "Captain",
    "category": "Boss",
    "location": "Fabul Castle Defense (Boss/Forced)",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Defeat Captain BEFORE the Baron Marines, or he flees and is missed!"
  },
  {
    "id": "b3d-yang-039",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 39,
    "name": "Baron Marine",
    "category": "Boss",
    "location": "Fabul",
    "weaknesses": "Resists: Confuse, Dark, Holy",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-yang-040",
    "taleId": "yang",
    "taleLabel": "3. Yang's Tale",
    "number": 40,
    "name": "Mom Bomb",
    "category": "Boss",
    "location": "Mt. Hobs Summit (Boss)",
    "weaknesses": "Weak: Dark · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Known 3D quirk: if Mom Bomb self-destructs before you finish her, Yang's Bestiary can stick at 97% until defeated outright."
  },
  {
    "id": "b3d-palom-001",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 1,
    "name": "Alligator",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-002",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 2,
    "name": "Yellow Jelly",
    "category": "Regular",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-palom-003",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 3,
    "name": "Larva",
    "category": "Regular",
    "location": "Southern Troia",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-palom-004",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 4,
    "name": "Will Priest",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Staff, Healing Staff, Mythril Staff, Mindflayer (Summon)",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-005",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 5,
    "name": "Cave Naga",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-palom-006",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 6,
    "name": "Gargoyle",
    "category": "Regular",
    "location": "Eastern Troia (after crossing with the Chocobo)",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-palom-007",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 7,
    "name": "Gigas Gator",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-008",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 8,
    "name": "Gigantoad",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-009",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 9,
    "name": "Cait Sith",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "Weak: Holy · Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn"
  },
  {
    "id": "b3d-palom-010",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 10,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Southern Troia",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-palom-011",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 11,
    "name": "Goblin",
    "category": "Regular",
    "location": "Southern Troia",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-palom-012",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 12,
    "name": "Sahagin",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: None · Steal (2D ref): X-Potion",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-013",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 13,
    "name": "Skeleton",
    "category": "Regular",
    "location": "Eastern Troia (after crossing with the Chocobo)",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-palom-014",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 14,
    "name": "Spirit",
    "category": "Regular",
    "location": "Eastern Troia (after crossing with the Chocobo)",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-palom-015",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 15,
    "name": "Splasher",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-016",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 16,
    "name": "Soul",
    "category": "Regular",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-palom-017",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 17,
    "name": "Sword Rat",
    "category": "Regular",
    "location": "Southern Troia",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-palom-018",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 18,
    "name": "Helldiver",
    "category": "Regular",
    "location": "Southern Troia",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon)"
  },
  {
    "id": "b3d-palom-019",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 19,
    "name": "Ettin Snake",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "Weak: Ice, Holy · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-palom-020",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 20,
    "name": "Devil's Castanet",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-021",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 21,
    "name": "Succubus",
    "category": "Regular",
    "location": "Lodestone Cavern — B2 (Rare)",
    "weaknesses": "Weak: Fire, Holy · Resists: Death · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Vampire Fang, Lilith's Kiss · Steal (2D ref): Vampire Fang"
  },
  {
    "id": "b3d-palom-022",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 22,
    "name": "Hydra",
    "category": "Regular",
    "location": "Troia Waterway — B2/B3",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-023",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 23,
    "name": "Fangshell",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-024",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 24,
    "name": "Cave Bat",
    "category": "Regular",
    "location": "Lodestone Cavern — B2",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-palom-025",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 25,
    "name": "Killer Fish",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-026",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 26,
    "name": "Eyewing Moth",
    "category": "Regular",
    "location": "Eastern Troia (after crossing with the Chocobo)",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle"
  },
  {
    "id": "b3d-palom-027",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 27,
    "name": "Bloodbones",
    "category": "Regular",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-palom-028",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 28,
    "name": "Flood Worm",
    "category": "Regular",
    "location": "Troia Waterway — B2/B3",
    "weaknesses": "Weak: Lightning · Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Potion, Hi-Potion, Remedy, Silver Apple",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-029",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 29,
    "name": "Floating Eye",
    "category": "Regular",
    "location": "Southern Troia",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle"
  },
  {
    "id": "b3d-palom-030",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 30,
    "name": "Needlehog",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-palom-031",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 31,
    "name": "Bomb",
    "category": "Regular",
    "location": "Eastern Troia (after crossing with the Chocobo)",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-palom-032",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 32,
    "name": "Mindflayer",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "Resists: Poison, Death, Paralyze",
    "dropsOrSteal": "Drops: Hi-Potion, Unicorn Horn, Gold Hourglass, Mindflayer (Summon)"
  },
  {
    "id": "b3d-palom-033",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 33,
    "name": "Tiny Mage",
    "category": "Regular",
    "location": "Troia Waterway — B1 (Rare)",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-034",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 34,
    "name": "Electrofish",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Resists: Pig, Mini · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-035",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 35,
    "name": "Lamage",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Rod, Thunder Rod, Ether, Circlet"
  },
  {
    "id": "b3d-palom-036",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 36,
    "name": "Ricardo Mage",
    "category": "Regular",
    "location": "Troia Waterway",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Rod, Flame Rod, Ether, Rune Armlet · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Troia Castle Waterway locks out permanently after escaping Troia in Palom's Tale."
  },
  {
    "id": "b3d-palom-037",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 37,
    "name": "Red Mousse",
    "category": "Regular",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-palom-038",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 38,
    "name": "Thunder Doll",
    "category": "Boss",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Lightning · Absorbs: Fire, Ice",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion"
  },
  {
    "id": "b3d-palom-039",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 39,
    "name": "Dark Elf",
    "category": "Boss",
    "location": "Lodestone Cavern",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-palom-040",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 40,
    "name": "Dark Dragon",
    "category": "Boss",
    "location": "Lodestone Cavern",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)"
  },
  {
    "id": "b3d-palom-041",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 41,
    "name": "Mysterious Girl",
    "category": "Boss",
    "location": "Lodestone Cavern",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Holy",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-palom-042",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 42,
    "name": "Fire Doll",
    "category": "Boss",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Fire · Absorbs: Ice, Lightning",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion"
  },
  {
    "id": "b3d-palom-043",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 43,
    "name": "Blizzard Doll",
    "category": "Boss",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Ice · Absorbs: Fire, Lightning",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion"
  },
  {
    "id": "b3d-palom-044",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 44,
    "name": "Mini Yellow",
    "category": "Boss",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Lightning · Resists: Pig, Toad, Fire, Ice",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether"
  },
  {
    "id": "b3d-palom-045",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 45,
    "name": "Mini Blue",
    "category": "Boss",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Ice · Resists: Pig, Toad, Fire, Lightning",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether"
  },
  {
    "id": "b3d-palom-046",
    "taleId": "palom",
    "taleLabel": "4. Palom's Tale",
    "number": 46,
    "name": "Mini Red",
    "category": "Boss",
    "location": "Tower of Trials",
    "weaknesses": "Weak: Fire · Resists: Pig, Toad, Ice, Lightning",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether"
  },
  {
    "id": "b3d-edge-001",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 1,
    "name": "Armadillo",
    "category": "Regular",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Mythril Shield, Mythril Hammer, Hi-Potion, X-Potion · Steal (2D ref): Mythril Shield"
  },
  {
    "id": "b3d-edge-002",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 2,
    "name": "Yellow Jelly",
    "category": "Regular",
    "location": "Zangetsu (Waning Moon) — Dwarven Mine Path",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Zangetsu's chapter."
  },
  {
    "id": "b3d-edge-003",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 3,
    "name": "Larva",
    "category": "Regular",
    "location": "Izayoi (Waxing Moon) — Tower of Trials",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Izayoi's chapter."
  },
  {
    "id": "b3d-edge-004",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 4,
    "name": "Cave Naga",
    "category": "Regular",
    "location": "Tower of Babil — B3",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-edge-005",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 5,
    "name": "Ogre",
    "category": "Regular",
    "location": "Tower of Babil — B3",
    "weaknesses": "Weak: Holy · Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal (2D ref): Bacchus's Wine"
  },
  {
    "id": "b3d-edge-006",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 6,
    "name": "Toadgre",
    "category": "Regular",
    "location": "Zangetsu (Waning Moon) — Dwarven Mine Path",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Zangetsu's chapter."
  },
  {
    "id": "b3d-edge-007",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 7,
    "name": "Gargoyle",
    "category": "Regular",
    "location": "Izayoi (Waxing Moon) — Tower of Trials — Higher levels OR overworld after clearing tower",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Izayoi's chapter."
  },
  {
    "id": "b3d-edge-008",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 8,
    "name": "Gatlinghog",
    "category": "Regular",
    "location": "Overworld — Eblan",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle"
  },
  {
    "id": "b3d-edge-009",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 9,
    "name": "Gigantoad",
    "category": "Regular",
    "location": "Gekkou (New Moon) — Impact Crater",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Gekkou's chapter."
  },
  {
    "id": "b3d-edge-010",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 10,
    "name": "Wraith",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals — Chest",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-011",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 11,
    "name": "Cliff Eagle",
    "category": "Regular",
    "location": "Izayoi (Waxing Moon) — Tower of Trials — Higher levels OR overworld after clearing tower",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Gold Needle",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Izayoi's chapter."
  },
  {
    "id": "b3d-edge-012",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 12,
    "name": "Black Lizard",
    "category": "Regular",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle, Medusa Arrows, Stoneblade · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-edge-013",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 13,
    "name": "Cait Sith",
    "category": "Regular",
    "location": "Tower of Babil — B3",
    "weaknesses": "Weak: Holy · Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn"
  },
  {
    "id": "b3d-edge-014",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 14,
    "name": "Centaur Knight",
    "category": "Regular",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-edge-015",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 15,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Overworld — Eblan",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-edge-016",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 16,
    "name": "Goblin",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-017",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 17,
    "name": "Goblin Captain",
    "category": "Regular",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edge-018",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 18,
    "name": "Sahagin",
    "category": "Regular",
    "location": "Zangetsu (Waning Moon) — Dwarven Mine Path",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: None · Steal (2D ref): X-Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Zangetsu's chapter."
  },
  {
    "id": "b3d-edge-019",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 19,
    "name": "Amoeba",
    "category": "Regular",
    "location": "Zangetsu (Waning Moon) — Dwarven Mine Path",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent · Steal (2D ref): Antidote",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Zangetsu's chapter."
  },
  {
    "id": "b3d-edge-020",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 20,
    "name": "Proto Clockwork",
    "category": "Regular",
    "location": "Tower of Babil — B1–B2",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal (2D ref): Lightning Arrows"
  },
  {
    "id": "b3d-edge-021",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 21,
    "name": "Proto Beam Cannon",
    "category": "Regular",
    "location": "Tower of Babil — B1–B2",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Tent, Heavenly Wrath · Steal (2D ref): Tent"
  },
  {
    "id": "b3d-edge-022",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 22,
    "name": "Sky Pupil",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals — Chest",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle · Steal (2D ref): Eye Drops",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-023",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 23,
    "name": "Skeleton",
    "category": "Regular",
    "location": "Gekkou (New Moon) — Impact Crater",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Gekkou's chapter."
  },
  {
    "id": "b3d-edge-024",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 24,
    "name": "Spirit",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-025",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 25,
    "name": "Soul",
    "category": "Regular",
    "location": "The Cave of Eblan",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edge-026",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 26,
    "name": "Sorceress",
    "category": "Regular",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Resists: Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal (2D ref): Rod"
  },
  {
    "id": "b3d-edge-027",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 27,
    "name": "Sword Rat",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-028",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 28,
    "name": "Zombie",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals — Chest",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-029",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 29,
    "name": "Helldiver",
    "category": "Regular",
    "location": "Izayoi (Waxing Moon) — Tower of Trials",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon)",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Izayoi's chapter."
  },
  {
    "id": "b3d-edge-030",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 30,
    "name": "Ettin Snake",
    "category": "Regular",
    "location": "Tower of Babil — B3",
    "weaknesses": "Weak: Ice, Holy · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-edge-031",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 31,
    "name": "Domovoi",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-032",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 32,
    "name": "Succubus",
    "category": "Regular",
    "location": "Tower of Babil — B3",
    "weaknesses": "Weak: Fire, Holy · Resists: Death · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Vampire Fang, Lilith's Kiss · Steal (2D ref): Vampire Fang"
  },
  {
    "id": "b3d-edge-033",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 33,
    "name": "Navy Moth",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals — Chest",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle · Steal (2D ref): Eye Drops",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-034",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 34,
    "name": "Purple Bavarois",
    "category": "Regular",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edge-035",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 35,
    "name": "Cave Bat",
    "category": "Regular",
    "location": "The Cave of Eblan",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edge-036",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 36,
    "name": "Eyewing Moth",
    "category": "Regular",
    "location": "Izayoi (Waxing Moon) — Tower of Trials",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Izayoi's chapter."
  },
  {
    "id": "b3d-edge-037",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 37,
    "name": "Blood Bat",
    "category": "Regular",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Weak: Fire, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-edge-038",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 38,
    "name": "Bloodbones",
    "category": "Regular",
    "location": "Gekkou (New Moon) — Impact Crater",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Eye Drops",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Gekkou's chapter."
  },
  {
    "id": "b3d-edge-039",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 39,
    "name": "Frostbeast",
    "category": "Regular",
    "location": "Tower of Babil — B3",
    "weaknesses": "Weak: Fire · Resists: Mini, Toad · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, Antarctic Wind, Arctic Wind, White Fang · Steal (2D ref): Ice Arrows"
  },
  {
    "id": "b3d-edge-040",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 40,
    "name": "Flamehound",
    "category": "Regular",
    "location": "Tower of Babil — B1–B2",
    "weaknesses": "Weak: Ice · Resists: Mini, Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-edge-041",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 41,
    "name": "Floating Eye",
    "category": "Regular",
    "location": "Izayoi (Waxing Moon) — Tower of Trials",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Izayoi's chapter."
  },
  {
    "id": "b3d-edge-042",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 42,
    "name": "Gray Bomb",
    "category": "Regular",
    "location": "Overworld — Eblan",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edge-043",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 43,
    "name": "Behemoth",
    "category": "Rare Moon Spawn",
    "location": "The Cave of Eblan — New Moon, Rare",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Headband, Power Armlet, Power Sash, Purple Tail · Steal (2D ref): Headband",
    "moonPhase": "new"
  },
  {
    "id": "b3d-edge-044",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 44,
    "name": "Needlehog1",
    "category": "Regular",
    "location": "Tower of Babil — B3",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-edge-045",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 45,
    "name": "Needlehog2",
    "category": "Regular",
    "location": "The Cave of Eblan — Mystery Egg",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-edge-046",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 46,
    "name": "Belphegor2",
    "category": "Regular",
    "location": "Tower of Babil — B1–B2",
    "weaknesses": "Weak: Holy, Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edge-047",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 47,
    "name": "Bomb",
    "category": "Regular",
    "location": "Eblan Overworld (added to Edge's Tale in 3D)",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edge-048",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 48,
    "name": "Mindflayer",
    "category": "Regular",
    "location": "Tower of Babil — B3",
    "weaknesses": "Resists: Poison, Death, Paralyze",
    "dropsOrSteal": "Drops: Hi-Potion, Unicorn Horn, Gold Hourglass, Mindflayer (Summon)"
  },
  {
    "id": "b3d-edge-049",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 49,
    "name": "Magma Tortoise",
    "category": "Regular",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Mythril Shield, Mythril Hammer, Hi-Potion, X-Potion"
  },
  {
    "id": "b3d-edge-050",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 50,
    "name": "Mystery Egg",
    "category": "Regular",
    "location": "The Cave of Eblan",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted/hatches) · Steal (2D ref): Gold Needle, Lamia Harp, Lilith's Kiss"
  },
  {
    "id": "b3d-edge-051",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 51,
    "name": "Lilith",
    "category": "Regular",
    "location": "The Cave of Eblan — Mystery Egg",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal (2D ref): Lilith's Kiss"
  },
  {
    "id": "b3d-edge-052",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 52,
    "name": "Red Mousse",
    "category": "Regular",
    "location": "Gekkou (New Moon) — Impact Crater",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Gekkou's chapter."
  },
  {
    "id": "b3d-edge-053",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 53,
    "name": "Wild Bat",
    "category": "Regular",
    "location": "Tsukinowa (Full Moon) — Mt. Ordeals — Chest",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Tsukinowa's chapter."
  },
  {
    "id": "b3d-edge-054",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 54,
    "name": "Ifrit",
    "category": "Boss",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edge-055",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 55,
    "name": "Zu2",
    "category": "Boss",
    "location": "Izayoi (Waxing Moon) — Tower of Trials",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Izayoi's chapter."
  },
  {
    "id": "b3d-edge-056",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 56,
    "name": "Mysterious Girl",
    "category": "Boss",
    "location": "Tower of Babil — B4–B5",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Holy",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edge-057",
    "taleId": "edge",
    "taleLabel": "5. Edge's Tale",
    "number": 57,
    "name": "Belphegor1",
    "category": "Boss",
    "location": "Zangetsu (Waning Moon) — Dwarven Mine Path",
    "weaknesses": "Weak: Holy, Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Solo ninja dungeon locks out permanently after completing Zangetsu's chapter."
  },
  {
    "id": "b3d-porom-001",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 1,
    "name": "Alligator",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-002",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 2,
    "name": "Yellow Jelly",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-003",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 3,
    "name": "Treant",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration",
    "missable": true,
    "missableNote": "Flashback Passage of the Eidolons locks out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-004",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 4,
    "name": "Cave Naga",
    "category": "Regular",
    "location": "Mysidia (Showdown) — Near Armorer",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote",
    "missable": true,
    "missableNote": "Defeat all roaming Mysidia Showdown enemies before clearing the showdown."
  },
  {
    "id": "b3d-porom-005",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 5,
    "name": "Ogre",
    "category": "Regular",
    "location": "Mysidia (Showdown) — North of Armorer",
    "weaknesses": "Weak: Holy · Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal (2D ref): Bacchus's Wine",
    "missable": true,
    "missableNote": "Defeat all roaming Mysidia Showdown enemies before clearing the showdown."
  },
  {
    "id": "b3d-porom-006",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 6,
    "name": "Toadgre",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-007",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 7,
    "name": "Gargoyle",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Flashback Passage of the Eidolons locks out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-008",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 8,
    "name": "Gatlinghog",
    "category": "Regular",
    "location": "Overworld — Mysidia",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle"
  },
  {
    "id": "b3d-porom-009",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 9,
    "name": "Gigantoad",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-010",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 10,
    "name": "Chimera",
    "category": "Regular",
    "location": "Mysidia (Showdown) — Near Devil's Road",
    "weaknesses": "Resists: Pig, Mini, Toad, Death, Sleep, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows",
    "missable": true,
    "missableNote": "Defeat all roaming Mysidia Showdown enemies before clearing the showdown."
  },
  {
    "id": "b3d-porom-011",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 11,
    "name": "Wraith",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-012",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 12,
    "name": "Cait Sith",
    "category": "Regular",
    "location": "Passage of the Eidolons — B2/B3",
    "weaknesses": "Weak: Holy · Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn",
    "missable": true,
    "missableNote": "Flashback Passage of the Eidolons locks out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-013",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 13,
    "name": "Necrodium",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-porom-014",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 14,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Overworld — Mysidia",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-porom-015",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 15,
    "name": "Goblin",
    "category": "Regular",
    "location": "Overworld — Mysidia",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-porom-016",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 16,
    "name": "Goblin Captain",
    "category": "Regular",
    "location": "Mysidia (Showdown) — Near Inn",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Defeat all roaming Mysidia Showdown enemies before clearing the showdown."
  },
  {
    "id": "b3d-porom-017",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 17,
    "name": "Sahagin",
    "category": "Regular",
    "location": "Underground Lake",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: None · Steal (2D ref): X-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-018",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 18,
    "name": "Amoeba",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent · Steal (2D ref): Antidote",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-019",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 19,
    "name": "Zu",
    "category": "Regular",
    "location": "Overworld — Mysidia",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple"
  },
  {
    "id": "b3d-porom-020",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 20,
    "name": "Skeleton",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-porom-021",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 21,
    "name": "Skeleripper",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-porom-022",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 22,
    "name": "Steel Golem",
    "category": "Regular",
    "location": "Mysidia (Showdown) — Front of the Hall",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Mini, Toad, Death",
    "dropsOrSteal": "Drops: Wooden Hammer, Giant's Gloves · Steal (2D ref): Wooden Hammer",
    "missable": true,
    "missableNote": "Defeat all roaming Mysidia Showdown enemies before clearing the showdown."
  },
  {
    "id": "b3d-porom-023",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 23,
    "name": "Spirit",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-porom-024",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 24,
    "name": "Splasher",
    "category": "Regular",
    "location": "Underground Lake",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-025",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 25,
    "name": "Soul",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-porom-026",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 26,
    "name": "Sword Rat",
    "category": "Regular",
    "location": "Overworld — Mysidia",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-porom-027",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 27,
    "name": "Zombie",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-028",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 28,
    "name": "Ettin Snake",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Weak: Ice, Holy · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn · Steal (2D ref): Antidote",
    "missable": true,
    "missableNote": "Flashback Passage of the Eidolons locks out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-029",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 29,
    "name": "Mortblossom",
    "category": "Regular",
    "location": "Passage of the Eidolons — B2/B3",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration",
    "missable": true,
    "missableNote": "Flashback Passage of the Eidolons locks out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-030",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 30,
    "name": "Domovoi",
    "category": "Regular",
    "location": "Overworld — Mysidia",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-porom-031",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 31,
    "name": "Naga",
    "category": "Regular",
    "location": "Mysidia (Showdown) — Near Armorer",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote",
    "missable": true,
    "missableNote": "Defeat all roaming Mysidia Showdown enemies before clearing the showdown."
  },
  {
    "id": "b3d-porom-032",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 32,
    "name": "White Dragon",
    "category": "Rare Moon Spawn",
    "location": "Overworld — NE of Mt. Ordeals (Waxing Moon, Rare)",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: White Fang, White Tail · Steal (2D ref): White Fang",
    "moonPhase": "waxing"
  },
  {
    "id": "b3d-porom-033",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 33,
    "name": "Fangshell",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-034",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 34,
    "name": "Killer Fish",
    "category": "Regular",
    "location": "Underground Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Potion, Hi-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-035",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 35,
    "name": "Bloodbones",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-porom-036",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 36,
    "name": "Evil Flame",
    "category": "Regular",
    "location": "Mt. Ordeals — Rare",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-porom-037",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 37,
    "name": "Gray Bomb",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Flashback Passage of the Eidolons locks out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-038",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 38,
    "name": "Needlehog",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle",
    "missable": true,
    "missableNote": "Flashback Passage of the Eidolons locks out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-039",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 39,
    "name": "Bomb",
    "category": "Regular",
    "location": "Passage of the Eidolons",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Flashback Passage of the Eidolons locks out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-040",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 40,
    "name": "Tiny Mage",
    "category": "Regular",
    "location": "Underground Lake",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-041",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 41,
    "name": "Lilith",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal (2D ref): Lilith's Kiss"
  },
  {
    "id": "b3d-porom-042",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 42,
    "name": "Revenant",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-porom-043",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 43,
    "name": "Cooler Mammoth",
    "category": "Boss",
    "location": "Underground Lake",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-044",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 44,
    "name": "Cooler Leech1",
    "category": "Boss",
    "location": "Underground Lake",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad, Petrify, Death, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-045",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 45,
    "name": "Cooler Leech2",
    "category": "Boss",
    "location": "Underground Lake",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad, Petrify, Death, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-046",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 46,
    "name": "Cooler Leech3",
    "category": "Boss",
    "location": "Underground Lake",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad, Petrify, Death, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-047",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 47,
    "name": "Cooler Leech4",
    "category": "Boss",
    "location": "Underground Lake",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad, Petrify, Death, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion",
    "missable": true,
    "missableNote": "Flashback Underground Waterway & Lake lock out permanently after Porom's flashback."
  },
  {
    "id": "b3d-porom-048",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 48,
    "name": "Mysterious Girl",
    "category": "Boss",
    "location": "Mysidia (Showdown) — Front of the Hall (Boss)",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Holy",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-porom-049",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 49,
    "name": "Blood Eye",
    "category": "Boss",
    "location": "Mysidia (Showdown) — Front of the Hall (Boss)",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle"
  },
  {
    "id": "b3d-porom-050",
    "taleId": "porom",
    "taleLabel": "6. Porom's Tale",
    "number": 50,
    "name": "Ramuh",
    "category": "Boss",
    "location": "Mysidia (Showdown) — Front of the Hall (Boss)",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edward-001",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 1,
    "name": "Adamantoise",
    "category": "Regular",
    "location": "Antlion's Den",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent"
  },
  {
    "id": "b3d-edward-002",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 2,
    "name": "Alligator",
    "category": "Regular",
    "location": "Underground Lake and Waterway",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple"
  },
  {
    "id": "b3d-edward-003",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 3,
    "name": "Yellow Jelly",
    "category": "Regular",
    "location": "Antlion's Den",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-edward-004",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 4,
    "name": "Treant",
    "category": "Regular",
    "location": "Overworld — Baron — Rare",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-edward-005",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 5,
    "name": "Gargoyle",
    "category": "Regular",
    "location": "Overworld — Impact Crater",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edward-006",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 6,
    "name": "Gatlinghog",
    "category": "Regular",
    "location": "Overworld — Damcyan (east of the bridge)",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle"
  },
  {
    "id": "b3d-edward-007",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 7,
    "name": "Gigas Gator",
    "category": "Regular",
    "location": "Underground Lake and Waterway",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple"
  },
  {
    "id": "b3d-edward-008",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 8,
    "name": "Wraith",
    "category": "Regular",
    "location": "Antlion's Den",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edward-009",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 9,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Overworld — Impact Crater",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-edward-010",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 10,
    "name": "Goblin",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edward-011",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 11,
    "name": "Sahagin",
    "category": "Regular",
    "location": "Underground Lake and Waterway",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: None · Steal (2D ref): X-Potion"
  },
  {
    "id": "b3d-edward-012",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 12,
    "name": "Sand Worm",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Potion, Hi-Potion, Remedy, Silver Apple"
  },
  {
    "id": "b3d-edward-013",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 13,
    "name": "Zu",
    "category": "Regular",
    "location": "Overworld — Impact Crater — Rare",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple"
  },
  {
    "id": "b3d-edward-014",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 14,
    "name": "Skeleton",
    "category": "Regular",
    "location": "Antlion's Den",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edward-015",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 15,
    "name": "Spirit",
    "category": "Regular",
    "location": "Antlion's Den",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edward-016",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 16,
    "name": "Splasher",
    "category": "Regular",
    "location": "Underground Lake and Waterway",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-edward-017",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 17,
    "name": "Soul",
    "category": "Regular",
    "location": "Impact Crater — Lower Wall",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edward-018",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 18,
    "name": "Sword Rat",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-edward-019",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 19,
    "name": "Zombie",
    "category": "Regular",
    "location": "Antlion's Den",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-edward-020",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 20,
    "name": "Desert Sahagin",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Weak: Ice",
    "dropsOrSteal": "Drops: Antidote, Echo Herbs, Cross, Tent"
  },
  {
    "id": "b3d-edward-021",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 21,
    "name": "Mortblossom",
    "category": "Regular",
    "location": "Overworld — Baron — Rare",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-edward-022",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 22,
    "name": "Domovoi",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edward-023",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 23,
    "name": "Basilisk",
    "category": "Regular",
    "location": "Antlion's Den — Rare",
    "weaknesses": "Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle"
  },
  {
    "id": "b3d-edward-024",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 24,
    "name": "Hundlegs",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-edward-025",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 25,
    "name": "Hydra",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn"
  },
  {
    "id": "b3d-edward-026",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 26,
    "name": "Bloodbones",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-edward-027",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 27,
    "name": "Bomb",
    "category": "Regular",
    "location": "Overworld — Impact Crater",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edward-028",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 28,
    "name": "Lilith",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal (2D ref): Lilith's Kiss"
  },
  {
    "id": "b3d-edward-029",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 29,
    "name": "Leshy",
    "category": "Regular",
    "location": "Antlion's Den",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-edward-030",
    "taleId": "edward",
    "taleLabel": "7. Edward's Tale",
    "number": 30,
    "name": "Revenant",
    "category": "Regular",
    "location": "Underground Lake and Waterway — Waterway side",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-kain-001",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 1,
    "name": "Tunneler",
    "category": "Regular",
    "location": "Overworld and Kaipo",
    "weaknesses": "Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Spider Silk, Gaia Drum, Silver Apple"
  },
  {
    "id": "b3d-kain-002",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 2,
    "name": "Yellow Jelly",
    "category": "Regular",
    "location": "Devil's Road — Baron Side",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-kain-003",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 3,
    "name": "Cave Naga",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-kain-004",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 4,
    "name": "Ogre",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Holy · Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal (2D ref): Bacchus's Wine"
  },
  {
    "id": "b3d-kain-005",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 5,
    "name": "Toadgre",
    "category": "Regular",
    "location": "Underground Waterway and Lake — B1/B2 South",
    "weaknesses": "Weak: Ice · Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss"
  },
  {
    "id": "b3d-kain-006",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 6,
    "name": "Gargoyle",
    "category": "Regular",
    "location": "Overworld — Mist",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Mist Overworld (between Mist Cave and Mist Village) locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-007",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 7,
    "name": "Gigas Gator",
    "category": "Regular",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Leather Cap, Leather Clothing, Hi-Potion, Silver Apple"
  },
  {
    "id": "b3d-kain-008",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 8,
    "name": "Wraith",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-kain-009",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 9,
    "name": "Gray Coeurl",
    "category": "Rare Moon Spawn",
    "location": "Devil's Road — Rare, Waning Moon",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Gray Tail · Steal (2D ref): Unicorn Horn",
    "moonPhase": "waning"
  },
  {
    "id": "b3d-kain-010",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 10,
    "name": "Black Lizard",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle, Medusa Arrows, Stoneblade · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-kain-011",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 11,
    "name": "Cait Sith",
    "category": "Rare Moon Spawn",
    "location": "Devil's Road (Mysidia Side — Rare during Waning Moon)",
    "weaknesses": "Weak: Holy · Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn",
    "moonPhase": "waning"
  },
  {
    "id": "b3d-kain-012",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 12,
    "name": "Centaur Knight",
    "category": "Regular",
    "location": "Devil's Road",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-kain-013",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 13,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Overworld — Mist",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down",
    "missable": true,
    "missableNote": "Mist Overworld (between Mist Cave and Mist Village) locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-014",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 14,
    "name": "Goblin",
    "category": "Regular",
    "location": "Overworld — Mist",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Mist Overworld (between Mist Cave and Mist Village) locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-015",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 15,
    "name": "Goblin Captain",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-kain-016",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 16,
    "name": "Sahagin Knight",
    "category": "Regular",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Broadsword, Longsword, Coral Sword, Sleep Blade"
  },
  {
    "id": "b3d-kain-017",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 17,
    "name": "Skeleton",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-kain-018",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 18,
    "name": "Skeleripper",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-kain-019",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 19,
    "name": "Spirit",
    "category": "Regular",
    "location": "Overworld — Mist",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Mist Overworld (between Mist Cave and Mist Village) locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-020",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 20,
    "name": "Soul",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-kain-021",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 21,
    "name": "Sword Rat",
    "category": "Regular",
    "location": "Overworld — Mist",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle",
    "missable": true,
    "missableNote": "Mist Overworld (between Mist Cave and Mist Village) locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-022",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 22,
    "name": "Zombie Infantry",
    "category": "Regular",
    "location": "Overworld and Kaipo",
    "weaknesses": "Weak: Fire, Holy · Resists: Confuse · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-kain-023",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 23,
    "name": "Domovoi",
    "category": "Regular",
    "location": "Overworld — Mist",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Mist Overworld (between Mist Cave and Mist Village) locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-024",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 24,
    "name": "Naga",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-kain-025",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 25,
    "name": "Purple Bavarois",
    "category": "Regular",
    "location": "Devil's Road — Baron Side",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-kain-026",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 26,
    "name": "Gremlin",
    "category": "Regular",
    "location": "Devil's Road",
    "weaknesses": "Weak: Fire",
    "dropsOrSteal": "Drops: Silent Bell, Unicorn Horn, Bronze Hourglass, Ether"
  },
  {
    "id": "b3d-kain-027",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 27,
    "name": "Black Knight",
    "category": "Regular",
    "location": "Devil's Road",
    "weaknesses": "Weak: Fire, Holy · Resists: Death, Dark",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-kain-028",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 28,
    "name": "Blood Bat",
    "category": "Regular",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Fire, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-kain-029",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 29,
    "name": "Bloodbones",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-kain-030",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 30,
    "name": "Blood Flower",
    "category": "Regular",
    "location": "Overworld and Kaipo",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-kain-031",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 31,
    "name": "Frostbeast",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Fire · Resists: Mini, Toad · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, Antarctic Wind, Arctic Wind, White Fang · Steal (2D ref): Ice Arrows"
  },
  {
    "id": "b3d-kain-032",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 32,
    "name": "Ice Lizard",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, Antarctic Wind, Arctic Wind, White Fang · Steal (2D ref): Ice Arrows"
  },
  {
    "id": "b3d-kain-033",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 33,
    "name": "Flaygator",
    "category": "Regular",
    "location": "Underground Waterway and Lake — B3 and later",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Leather Clothing, Hi-Potion, Silver Apple · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-kain-034",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 34,
    "name": "Blaze Toad",
    "category": "Regular",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Ice · Resists: Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Maiden's Kiss"
  },
  {
    "id": "b3d-kain-035",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 35,
    "name": "Evil Flame",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-kain-036",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 36,
    "name": "Flamehound",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Ice · Resists: Mini, Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-kain-037",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 37,
    "name": "Gray Bomb",
    "category": "Regular",
    "location": "Overworld — Mist",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Mist Overworld (between Mist Cave and Mist Village) locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-038",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 38,
    "name": "Fell Turtle",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Mythril Knife, Mythril Shield"
  },
  {
    "id": "b3d-kain-039",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 39,
    "name": "Needlehog",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-kain-040",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 40,
    "name": "Hellflapper",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-kain-041",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 41,
    "name": "Bomb",
    "category": "Regular",
    "location": "Overworld — Mist",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Mist Overworld (between Mist Cave and Mist Village) locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-042",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 42,
    "name": "Magma Tortoise",
    "category": "Regular",
    "location": "Overworld and Kaipo — Rare",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Mythril Shield, Mythril Hammer, Hi-Potion, X-Potion"
  },
  {
    "id": "b3d-kain-043",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 43,
    "name": "Mizuchi",
    "category": "Regular",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Ice",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn"
  },
  {
    "id": "b3d-kain-044",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 44,
    "name": "Mystery Egg",
    "category": "Regular",
    "location": "Mist Cliff — East Section",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted/hatches) · Steal (2D ref): Gold Needle, Lamia Harp, Lilith's Kiss",
    "missable": true,
    "missableNote": "Mist Cliff locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-045",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 45,
    "name": "Mythril Golem",
    "category": "Regular",
    "location": "Underground Waterway and Lake — Chest",
    "weaknesses": "Resists: Poison, Blind, Silence, Mini, Toad, Death",
    "dropsOrSteal": "Drops: Mythril Knife, Mythril Shield, Mythril Armor, Mythril Sword · Steal (2D ref): Mythril Knife"
  },
  {
    "id": "b3d-kain-046",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 46,
    "name": "Medusa",
    "category": "Regular",
    "location": "Mist Cliff — East Section",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Medusa Arrows, Stoneblade",
    "missable": true,
    "missableNote": "Mist Cliff locks out once you leave in Kain's Tale."
  },
  {
    "id": "b3d-kain-047",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 47,
    "name": "Lilith",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal (2D ref): Lilith's Kiss"
  },
  {
    "id": "b3d-kain-048",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 48,
    "name": "Revenant",
    "category": "Regular",
    "location": "Mt. Ordeals",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-kain-049",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 49,
    "name": "Kain?",
    "category": "Boss",
    "location": "Baron Castle",
    "weaknesses": "No elemental weaknesses (keep Protect up against Jump landings and counter bursts)",
    "dropsOrSteal": "Story clear (unlocks Holy Dragoon)",
    "spoilerAlias": "Shadow Dragoon (Kain Duel)",
    "exclusive3d": true,
    "note": "Promoted from unlisted in 2D to Kain's Tale #49 in 3D."
  },
  {
    "id": "b3d-kain-050",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 50,
    "name": "Octokraken",
    "category": "Boss",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion"
  },
  {
    "id": "b3d-kain-051",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 51,
    "name": "Octoleech1",
    "category": "Boss",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion"
  },
  {
    "id": "b3d-kain-052",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 52,
    "name": "Octoleech2",
    "category": "Boss",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Fire",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion"
  },
  {
    "id": "b3d-kain-053",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 53,
    "name": "Octoleech3",
    "category": "Boss",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Ice",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion"
  },
  {
    "id": "b3d-kain-054",
    "taleId": "kain",
    "taleLabel": "8. Kain's Tale",
    "number": 54,
    "name": "Octoleech4",
    "category": "Boss",
    "location": "Underground Waterway and Lake",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Ice",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Hi-Potion"
  },
  {
    "id": "b3d-lunarians-001",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 1,
    "name": "Yellow Jelly",
    "category": "Regular",
    "location": "Impact Crater — East",
    "weaknesses": "Weak: Lightning · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-lunarians-002",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 2,
    "name": "Chimera",
    "category": "Regular",
    "location": "Lunar Subterrane",
    "weaknesses": "Resists: Pig, Mini, Toad, Death, Sleep, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-lunarians-003",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 3,
    "name": "Chimera Brain",
    "category": "Regular",
    "location": "Lunar Subterrane — B8–B12 — B10/11",
    "weaknesses": "Resists: Pig, Mini, Toad, Death, Sleep, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-lunarians-004",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 4,
    "name": "Coeurl",
    "category": "Regular",
    "location": "Lunar Surface",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn"
  },
  {
    "id": "b3d-lunarians-005",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 5,
    "name": "Gavel Worm",
    "category": "Regular",
    "location": "Lunar Surface — Very Rare",
    "weaknesses": "Resists: Blind, Pig, Mini, Toad, Confuse",
    "dropsOrSteal": "Drops: Stardust, Soma Drop"
  },
  {
    "id": "b3d-lunarians-006",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 6,
    "name": "Caterpillar",
    "category": "Regular",
    "location": "Lunar Surface",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-lunarians-007",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 7,
    "name": "Black Lizard",
    "category": "Regular",
    "location": "Lunar Subterrane",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle, Medusa Arrows, Stoneblade · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-lunarians-008",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 8,
    "name": "Centaur Knight",
    "category": "Regular",
    "location": "Impact Crater — East",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-lunarians-009",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 9,
    "name": "Goblin Captain",
    "category": "Regular",
    "location": "Lair of the Father",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-lunarians-010",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 10,
    "name": "Fell Knight",
    "category": "Regular",
    "location": "Lunar Subterrane — B8–B12",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-lunarians-011",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 11,
    "name": "Ebony Dragon",
    "category": "Rare Moon Spawn",
    "location": "Lunar Tunnel — West — New Moon",
    "weaknesses": "Weak: Holy, Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion, Ebony Tail · Steal (2D ref): Potion",
    "moonPhase": "new"
  },
  {
    "id": "b3d-lunarians-012",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 12,
    "name": "Skuldier",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-lunarians-013",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 13,
    "name": "Steel Golem",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7 — Rare",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Mini, Toad, Death",
    "dropsOrSteal": "Drops: Wooden Hammer, Giant's Gloves · Steal (2D ref): Wooden Hammer"
  },
  {
    "id": "b3d-lunarians-014",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 14,
    "name": "Stone Golem",
    "category": "Regular",
    "location": "Lair of the Father — B2/B3 (Rare)",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Mini, Toad, Petrify, Death",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Medusa Arrows · Steal (2D ref): Hi-Potion"
  },
  {
    "id": "b3d-lunarians-015",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 15,
    "name": "Sorcerer",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7 — B4/B5",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Healing Staff, Rune Armlet, Rune Staff"
  },
  {
    "id": "b3d-lunarians-016",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 16,
    "name": "Sorceress",
    "category": "Regular",
    "location": "Impact Crater — West",
    "weaknesses": "Resists: Toad",
    "dropsOrSteal": "Drops: Rod, Silver Armlet, Ether, Dry Ether · Steal (2D ref): Rod"
  },
  {
    "id": "b3d-lunarians-017",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 17,
    "name": "Naga",
    "category": "Regular",
    "location": "Lair of the Father",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-lunarians-018",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 18,
    "name": "Nagaraja",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7 — B5",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-lunarians-019",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 19,
    "name": "Mad Ogre",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal (2D ref): Bacchus's Wine"
  },
  {
    "id": "b3d-lunarians-020",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 20,
    "name": "Purple Bavarois",
    "category": "Regular",
    "location": "Lunar Surface",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-lunarians-021",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 21,
    "name": "Gremlin",
    "category": "Regular",
    "location": "Impact Crater — East",
    "weaknesses": "Weak: Fire",
    "dropsOrSteal": "Drops: Silent Bell, Unicorn Horn, Bronze Hourglass, Ether"
  },
  {
    "id": "b3d-lunarians-022",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 22,
    "name": "Black Knight",
    "category": "Regular",
    "location": "Impact Crater — East",
    "weaknesses": "Weak: Fire, Holy · Resists: Death, Dark",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-lunarians-023",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 23,
    "name": "Black Flan",
    "category": "Regular",
    "location": "Lunar Surface",
    "weaknesses": "Resists: Confuse",
    "dropsOrSteal": "Drops: Ether, Stardust, Lunar Curtain, Artemis Arrows · Steal (2D ref): Ether"
  },
  {
    "id": "b3d-lunarians-024",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 24,
    "name": "Blood Eye",
    "category": "Regular",
    "location": "Lunar Subterrane — B8–B12",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle"
  },
  {
    "id": "b3d-lunarians-025",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 25,
    "name": "Frostbeast",
    "category": "Regular",
    "location": "Impact Crater — West",
    "weaknesses": "Weak: Fire · Resists: Mini, Toad · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, Antarctic Wind, Arctic Wind, White Fang · Steal (2D ref): Ice Arrows"
  },
  {
    "id": "b3d-lunarians-026",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 26,
    "name": "Ice Lizard",
    "category": "Regular",
    "location": "Impact Crater — East",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, Antarctic Wind, Arctic Wind, White Fang · Steal (2D ref): Ice Arrows"
  },
  {
    "id": "b3d-lunarians-027",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 27,
    "name": "Evil Flame",
    "category": "Regular",
    "location": "Lunar Subterrane — B8–B12 — B10/11",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-lunarians-028",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 28,
    "name": "Flamehound",
    "category": "Regular",
    "location": "Lair of the Father",
    "weaknesses": "Weak: Ice · Resists: Mini, Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-lunarians-029",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 29,
    "name": "Flame Knight",
    "category": "Regular",
    "location": "Lunar Subterrane",
    "weaknesses": "Weak: Ice · Absorbs: Fire",
    "dropsOrSteal": "Drops: Flame Lance, Flame Sword, Flame Shield, Flame Mail · Steal (2D ref): Flame Lance"
  },
  {
    "id": "b3d-lunarians-030",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 30,
    "name": "Fell Turtle",
    "category": "Regular",
    "location": "Lunar Subterrane",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Mythril Knife, Mythril Shield"
  },
  {
    "id": "b3d-lunarians-031",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 31,
    "name": "Belphegor",
    "category": "Regular",
    "location": "Lunar Subterrane — B8–B12",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-lunarians-032",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 32,
    "name": "White Mousse",
    "category": "Regular",
    "location": "Lunar Surface",
    "weaknesses": "Weak: Ice · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-lunarians-033",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 33,
    "name": "Magma Tortoise",
    "category": "Regular",
    "location": "Lair of the Father",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Mythril Shield, Mythril Hammer, Hi-Potion, X-Potion"
  },
  {
    "id": "b3d-lunarians-034",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 34,
    "name": "Lamia Matriarch",
    "category": "Regular",
    "location": "Lunar Subterrane",
    "weaknesses": "Resists: Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lamia Harp, Ruby Ring, Light Curtain, Angel Arrows · Steal (2D ref): Lamia Harp"
  },
  {
    "id": "b3d-lunarians-035",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 35,
    "name": "Lesser Marilith",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7 — B6",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal (2D ref): Lightning Arrows"
  },
  {
    "id": "b3d-lunarians-036",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 36,
    "name": "Mystery Egg",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted/hatches) · Steal (2D ref): Gold Needle, Lamia Harp, Lilith's Kiss"
  },
  {
    "id": "b3d-lunarians-037",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 37,
    "name": "Mythril Golem",
    "category": "Regular",
    "location": "Lunar Subterrane — B8–B12 — B10/11",
    "weaknesses": "Resists: Poison, Blind, Silence, Mini, Toad, Death",
    "dropsOrSteal": "Drops: Mythril Knife, Mythril Shield, Mythril Armor, Mythril Sword · Steal (2D ref): Mythril Knife"
  },
  {
    "id": "b3d-lunarians-038",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 38,
    "name": "Medusa",
    "category": "Regular",
    "location": "Lair of the Father",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Medusa Arrows, Stoneblade"
  },
  {
    "id": "b3d-lunarians-039",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 39,
    "name": "Mors",
    "category": "Regular",
    "location": "Lunar Surface",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-lunarians-040",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 40,
    "name": "Count Malboro",
    "category": "Regular",
    "location": "Lair of the Father",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Remedy, Silver Apple"
  },
  {
    "id": "b3d-lunarians-041",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 41,
    "name": "Storm Anima",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7",
    "weaknesses": "Weak: Holy · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal (2D ref): Lightning Arrows"
  },
  {
    "id": "b3d-lunarians-042",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 42,
    "name": "Lamia",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7",
    "weaknesses": "Resists: Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lamia Harp, Ruby Ring, Light Curtain, Angel Arrows · Steal (2D ref): Lamia Harp"
  },
  {
    "id": "b3d-lunarians-043",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 43,
    "name": "Ghost Knight",
    "category": "Regular",
    "location": "Lunar Subterrane — B1–B7",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Tent, Cottage · Steal (2D ref): Tent"
  },
  {
    "id": "b3d-lunarians-044",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 44,
    "name": "Leshy",
    "category": "Regular",
    "location": "Lunar Subterrane — B6–B7",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-lunarians-045",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 45,
    "name": "Red Mousse",
    "category": "Regular",
    "location": "Impact Crater — East",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion"
  },
  {
    "id": "b3d-lunarians-046",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 46,
    "name": "Soldieress",
    "category": "Regular",
    "location": "Impact Crater — West",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-lunarians-047",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 47,
    "name": "Balloon",
    "category": "Regular",
    "location": "Lunar Surface",
    "weaknesses": "Weak: Throw · Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Bomb Fragment, Antarctic Wind, Bomb Core, Bomb (Summon) · Steal (2D ref): Bomb Fragment"
  },
  {
    "id": "b3d-lunarians-048",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 48,
    "name": "Asura",
    "category": "Boss",
    "location": "Impact Crater — East",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)"
  },
  {
    "id": "b3d-lunarians-049",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 49,
    "name": "Zeromus's Malice",
    "category": "Boss",
    "location": "Lunar Subterrane — B8–B12",
    "weaknesses": "No elemental weaknesses (scripted climax fight; watch out for counter bursts)",
    "dropsOrSteal": "Story clear",
    "spoilerAlias": "Lunarians' Tale Climax Boss",
    "exclusive3d": true,
    "note": "Promoted from unlisted in 2D to The Lunarians' Tale #49 in 3D. Heal before the battle — losing causes a Game Over."
  },
  {
    "id": "b3d-lunarians-050",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 50,
    "name": "Mysterious Girl",
    "category": "Boss",
    "location": "Impact Crater — East",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Holy",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-lunarians-051",
    "taleId": "lunarians",
    "taleLabel": "9. The Lunarians' Tale",
    "number": 51,
    "name": "Leviathan",
    "category": "Boss",
    "location": "Crystal Palace",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)"
  },
  {
    "id": "b3d-crystals-001",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 1,
    "name": "Armadillo",
    "category": "Regular",
    "location": "Overworld & Mysidia",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Mythril Shield, Mythril Hammer, Hi-Potion, X-Potion · Steal (2D ref): Mythril Shield"
  },
  {
    "id": "b3d-crystals-002",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 2,
    "name": "Almon",
    "category": "Regular",
    "location": "Lunar Tunnel — East",
    "weaknesses": "Weak: Lightning",
    "dropsOrSteal": "Drops: Hi-Potion, Blue Fang · Steal (2D ref): Hi-Potion"
  },
  {
    "id": "b3d-crystals-003",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 3,
    "name": "Ironback",
    "category": "Regular",
    "location": "Overworld & Mysidia",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Mythril Knife, Mythril Helm · Steal (2D ref): Hi-Potion"
  },
  {
    "id": "b3d-crystals-004",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 4,
    "name": "Abyss Worm",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Arctic Wind, Ether · Steal (2D ref): Arctic Wind"
  },
  {
    "id": "b3d-crystals-005",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 5,
    "name": "Amazon",
    "category": "Regular",
    "location": "True Moon Subterrane — B1–B3",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Potion, Ether, Rose Twine Dress, Lustrous Sword · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-006",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 6,
    "name": "Alraune",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Spider Silk, Gaia Drum, Gaia Hammer · Steal (2D ref): Spider Silk"
  },
  {
    "id": "b3d-crystals-007",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 7,
    "name": "Arachne",
    "category": "Regular",
    "location": "Agart Subterrane",
    "weaknesses": "Weak: Ice",
    "dropsOrSteal": "Drops: Spider Silk, Gaia Drum, Gaia Hammer"
  },
  {
    "id": "b3d-crystals-008",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 8,
    "name": "Alvacimo",
    "category": "Regular",
    "location": "True Moon Subterrane — B7",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Silent Bell, Unicorn Horn, Bronze Hourglass, Ether · Steal (2D ref): Silent Bell"
  },
  {
    "id": "b3d-crystals-009",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 9,
    "name": "Dark Sage",
    "category": "Regular",
    "location": "Overworld — Forest Clearing North of Tower of Trials (Chest)",
    "weaknesses": "Resists: Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss, Dry Ether, Soma Drop, Ribbon · Steal (2D ref): Maiden's Kiss"
  },
  {
    "id": "b3d-crystals-010",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 10,
    "name": "Tunneler",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Spider Silk, Gaia Drum, Silver Apple"
  },
  {
    "id": "b3d-crystals-011",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 11,
    "name": "Antlion",
    "category": "Regular",
    "location": "Damcyan Castle — speak to a roaming Antlion during Gathering",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Permanently missable if skipped — speak to and defeat at least one roaming Antlion in Damcyan Castle."
  },
  {
    "id": "b3d-crystals-012",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 12,
    "name": "Treant",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-crystals-013",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 13,
    "name": "Vampire Bat",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Weak: Fire, Throw · Resists: Pig, Mini, Toad · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-014",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 14,
    "name": "Ogre",
    "category": "Regular",
    "location": "Agart Town (BEFORE defeating Titan)",
    "weaknesses": "Weak: Holy · Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal (2D ref): Bacchus's Wine",
    "missable": true,
    "missableNote": "Permanently missable! Agart becomes inaccessible after Titan is defeated."
  },
  {
    "id": "b3d-crystals-015",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 15,
    "name": "Chaos Knight",
    "category": "Regular",
    "location": "Depths — B4",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Remedy, Cottage, Soma Drop · Steal (2D ref): Remedy"
  },
  {
    "id": "b3d-crystals-016",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 16,
    "name": "Catoblepas",
    "category": "Regular",
    "location": "Depths — B9",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Gold Needle, Medusa Arrows, Aegis Shield, Stoneblade · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-crystals-017",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 17,
    "name": "Clockwork Soldier",
    "category": "Regular",
    "location": "Lair of the Father — B2",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal (2D ref): Lightning Arrows"
  },
  {
    "id": "b3d-crystals-018",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 18,
    "name": "Beam Cannon",
    "category": "Regular",
    "location": "Lair of the Father — B2",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Tent, Heavenly Wrath · Steal (2D ref): Tent"
  },
  {
    "id": "b3d-crystals-019",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 19,
    "name": "Clockwork Dragon",
    "category": "Regular",
    "location": "Giant of Babil — Rare",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Heavenly Wrath, Gold Hourglass, Gold Hairpin, Golden Apple · Steal (2D ref): Heavenly Wrath"
  },
  {
    "id": "b3d-crystals-020",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 20,
    "name": "Chimera",
    "category": "Regular",
    "location": "Overworld — Eblan",
    "weaknesses": "Resists: Pig, Mini, Toad, Death, Sleep, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-crystals-021",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 21,
    "name": "Chimera Geist",
    "category": "Regular",
    "location": "Depths — B8",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Red Fang, White Fang, Blue Fang, Cursed Ring · Steal (2D ref): Red Fang"
  },
  {
    "id": "b3d-crystals-022",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 22,
    "name": "Chimera Brain",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Resists: Pig, Mini, Toad, Death, Sleep, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-crystals-023",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 23,
    "name": "Armor Construct",
    "category": "Regular",
    "location": "Southwest of Mt. Ordeals — Chest",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Cottage, Ogrekiller, Poison Axe, Rune Axe · Steal (2D ref): Cottage"
  },
  {
    "id": "b3d-crystals-024",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 24,
    "name": "King Toad",
    "category": "Regular",
    "location": "True Moon Subterrane — B8 — Throne Room",
    "weaknesses": "Weak: Ice · Resists: Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Maiden's Kiss · Steal (2D ref): Maiden's Kiss"
  },
  {
    "id": "b3d-crystals-025",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 25,
    "name": "Gold Dragon1",
    "category": "Regular",
    "location": "True Moon Subterrane — B10",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Zeus's Wrath, Heavenly Wrath, Blue Fang, Silver Apple · Steal (2D ref): Zeus's Wrath"
  },
  {
    "id": "b3d-crystals-026",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 26,
    "name": "Gold Dragon2",
    "category": "Rare Moon Spawn",
    "location": "True Moon Subterrane — B11 — Full Moon, Rare",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Zeus's Wrath, Heavenly Wrath, Blue Fang, Gold Tail · Steal (2D ref): Zeus's Wrath",
    "moonPhase": "full"
  },
  {
    "id": "b3d-crystals-027",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 27,
    "name": "Silver Dragon",
    "category": "Regular",
    "location": "Depths — B2",
    "weaknesses": "Resists: Blind, Silence, Pig, Toad, Petrify, Death, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Light Curtain, Lunar Curtain, Silver Apple · Steal (2D ref): Stardust"
  },
  {
    "id": "b3d-crystals-028",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 28,
    "name": "Coeurl",
    "category": "Regular",
    "location": "Overworld & Mysidia",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn"
  },
  {
    "id": "b3d-crystals-029",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 29,
    "name": "Coeurl Regina",
    "category": "Regular",
    "location": "Depths — B8",
    "weaknesses": "Resists: Silence, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws, Golden Apple · Steal (2D ref): Unicorn Horn"
  },
  {
    "id": "b3d-crystals-030",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 30,
    "name": "Green Cell",
    "category": "Regular",
    "location": "Lunar Tunnel — East",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-031",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 31,
    "name": "Green Dragon1",
    "category": "Rare Moon Spawn",
    "location": "Lair of the Father — B1 — Waning Moon, Very Rare",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Blue Fang, Green Tail · Steal (2D ref): Blue Fang",
    "moonPhase": "waning"
  },
  {
    "id": "b3d-crystals-032",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 32,
    "name": "Green Dragon2",
    "category": "Regular",
    "location": "Lair of the Father — B1",
    "weaknesses": "Resists: Pig, Mini, Toad, Sleep",
    "dropsOrSteal": "Drops: Blue Fang, Silver Apple · Steal (2D ref): Blue Fang"
  },
  {
    "id": "b3d-crystals-033",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 33,
    "name": "Caterpillar",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-034",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 34,
    "name": "Gray Coeurl1",
    "category": "Rare Moon Spawn",
    "location": "The Lunar Surface — Waning Moon, Rare",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Gray Tail · Steal (2D ref): Unicorn Horn",
    "moonPhase": "waning"
  },
  {
    "id": "b3d-crystals-035",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 35,
    "name": "Gray Coeurl2",
    "category": "Regular",
    "location": "The Lunar Surface",
    "weaknesses": "Resists: Silence, Pig, Mini, Toad, Petrify, Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker · Steal (2D ref): Unicorn Horn"
  },
  {
    "id": "b3d-crystals-036",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 36,
    "name": "Crocodile",
    "category": "Regular",
    "location": "Lunar Tunnel — East",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Leather Clothing, Hi-Potion, Silver Apple · Steal (2D ref): Potion, White Fang"
  },
  {
    "id": "b3d-crystals-037",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 37,
    "name": "Black Lizard",
    "category": "Regular",
    "location": "Overworld & Mysidia",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Gold Needle, Medusa Arrows, Stoneblade · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-crystals-038",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 38,
    "name": "Cait Sith",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Holy · Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Unicorn Horn, Coeurl Whisker, Cat Claws · Steal (2D ref): Unicorn Horn"
  },
  {
    "id": "b3d-crystals-039",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 39,
    "name": "Cockatrice",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-crystals-040",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 40,
    "name": "Shadow Dragon1",
    "category": "Rare Moon Spawn",
    "location": "True Moon Subterrane — B5 — southwest room",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: Eye Drops, Blinding Arrows, X-Potion, Black Tail · Steal (2D ref): Eye Drops",
    "moonPhase": "waxing"
  },
  {
    "id": "b3d-crystals-041",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 41,
    "name": "Shadow Dragon2",
    "category": "Regular",
    "location": "True Moon Subterrane — B5",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: Eye Drops, Blinding Arrows, X-Potion · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-crystals-042",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 42,
    "name": "Goblin",
    "category": "Regular",
    "location": "Overworld — Claw Peninsula (SE of Kaipo) / Cave of Eblan",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Potion, Tent, Bronze Hourglass, Goblin (Summon) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-043",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 43,
    "name": "Goblin Captain",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-044",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 44,
    "name": "Goblin Prince",
    "category": "Regular",
    "location": "Overworld — Claw Peninsula (SE of Kaipo)",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Potion, X-Potion, Gold Hourglass, Goblin (Summon) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-045",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 45,
    "name": "Gorgon",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Medusa Arrows, Stoneblade · Steal (2D ref): Medusa Arrows"
  },
  {
    "id": "b3d-crystals-046",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 46,
    "name": "Dinozombie",
    "category": "Regular",
    "location": "True Moon Subterrane — B7",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: Red Fang, Cursed Ring · Steal (2D ref): Red Fang"
  },
  {
    "id": "b3d-crystals-047",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 47,
    "name": "Fell Knight",
    "category": "Regular",
    "location": "Agart — East, Single Tree — Chest",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Tent, Cottage"
  },
  {
    "id": "b3d-crystals-048",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 48,
    "name": "Mini Satana",
    "category": "Regular",
    "location": "Agart — East, Single Tree — Chest",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Silent Bell, Unicorn Horn, Bronze Hourglass, Ether"
  },
  {
    "id": "b3d-crystals-049",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 49,
    "name": "Sahagin Prince",
    "category": "Regular",
    "location": "Depths — B4",
    "weaknesses": "Weak: Lightning · Resists: Ice",
    "dropsOrSteal": "Drops: X-Potion, Cottage, Bestiary, Megalixir"
  },
  {
    "id": "b3d-crystals-050",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 50,
    "name": "Ebony Dragon1",
    "category": "Rare Moon Spawn",
    "location": "True Moon Subterrane — B4 — New Moon, Rare",
    "weaknesses": "Weak: Holy, Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion, Ebony Tail · Steal (2D ref): Potion",
    "moonPhase": "new"
  },
  {
    "id": "b3d-crystals-051",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 51,
    "name": "Ebony Dragon2",
    "category": "Regular",
    "location": "True Moon Subterrane — B4",
    "weaknesses": "Weak: Holy, Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-052",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 52,
    "name": "Shadow",
    "category": "Regular",
    "location": "True Moon Subterrane — B7",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-053",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 53,
    "name": "Summoner",
    "category": "Regular",
    "location": "The Cave of Eblan",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Healing Staff, Rune Armlet, Rune Staff"
  },
  {
    "id": "b3d-crystals-054",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 54,
    "name": "Sylvanpoth",
    "category": "Regular",
    "location": "Lunar Tunnel — East",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-crystals-055",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 55,
    "name": "Elite Trooper",
    "category": "Regular",
    "location": "Depths — B4",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: X-Potion, Fuma Shuriken, Minerva Bustier, Golden Apple · Steal (2D ref): X-Potion"
  },
  {
    "id": "b3d-crystals-056",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 56,
    "name": "Crystal Dragon",
    "category": "Regular",
    "location": "Depths — B10",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: White Fang, Dragon Shield, Wyvern Lance, Crystal Ring"
  },
  {
    "id": "b3d-crystals-057",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 57,
    "name": "Zu",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple"
  },
  {
    "id": "b3d-crystals-058",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 58,
    "name": "Skuldier",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-059",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 59,
    "name": "Bone Dragon",
    "category": "Regular",
    "location": "Overworld — Claw Peninsula (SE of Kaipo)",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: Red Fang, Cursed Ring · Steal (2D ref): Red Fang"
  },
  {
    "id": "b3d-crystals-060",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 60,
    "name": "Skulnant",
    "category": "Regular",
    "location": "Mt. Ordeals — Summit",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-061",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 61,
    "name": "Steel Golem1",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Mini, Toad, Death",
    "dropsOrSteal": "Drops: Wooden Hammer, Giant's Gloves · Steal (2D ref): Wooden Hammer"
  },
  {
    "id": "b3d-crystals-062",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 62,
    "name": "Stone Golem",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Mini, Toad, Petrify, Death",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Medusa Arrows · Steal (2D ref): Hi-Potion"
  },
  {
    "id": "b3d-crystals-063",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 63,
    "name": "Solid Shutter",
    "category": "Regular",
    "location": "Lunar Tunnel — East",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-crystals-064",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 64,
    "name": "Zombie Infantry",
    "category": "Regular",
    "location": "Baron Town — talk to soldiers during Gathering before freeing Baron Castle",
    "weaknesses": "Weak: Fire, Holy · Resists: Confuse · Absorbs: Dark",
    "dropsOrSteal": "Drops: Potion · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Missable! Speak to and defeat a roaming soldier in Baron Town before freeing Baron Castle."
  },
  {
    "id": "b3d-crystals-065",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 65,
    "name": "Dark Grenade",
    "category": "Regular",
    "location": "True Moon Subterrane — B1–B3",
    "weaknesses": "Weak: Throw · Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Bomb Fragment, Antarctic Wind, Bomb Core, Bomb (Summon) · Steal (2D ref): Bomb Fragment"
  },
  {
    "id": "b3d-crystals-066",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 66,
    "name": "Dust Mousse",
    "category": "Regular",
    "location": "Depths — B6",
    "weaknesses": "Weak: Holy · Resists: Toad, Confuse · Absorbs: Dark",
    "dropsOrSteal": "Drops: Dry Ether, Elixir, Fuma Shuriken, Soma Drop · Steal (2D ref): Dry Ether"
  },
  {
    "id": "b3d-crystals-067",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 67,
    "name": "Ettin Snake",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Ice, Holy · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-crystals-068",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 68,
    "name": "Moonmaiden",
    "category": "Regular",
    "location": "True Moon Subterrane — B10",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Holy Arrows, Lunar Curtain, Minerva Bustier, Artemis Bow"
  },
  {
    "id": "b3d-crystals-069",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 69,
    "name": "Mortblossom",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-crystals-070",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 70,
    "name": "Centaurion",
    "category": "Regular",
    "location": "Lair of the Father — B2",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Tent, Cottage · Steal (2D ref): Tent"
  },
  {
    "id": "b3d-crystals-071",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 71,
    "name": "Bog Witch",
    "category": "Regular",
    "location": "Overworld — Claw Peninsula (SE of Kaipo)",
    "weaknesses": "Resists: Pig, Mini, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Maiden's Kiss, Dry Ether, Soma Drop, Ribbon · Steal (2D ref): Maiden's Kiss"
  },
  {
    "id": "b3d-crystals-072",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 72,
    "name": "Bog Toad",
    "category": "Regular",
    "location": "Overworld — Claw Peninsula (SE of Kaipo)",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Maiden's Kiss · Steal (2D ref): Maiden's Kiss"
  },
  {
    "id": "b3d-crystals-073",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 73,
    "name": "Domovoi",
    "category": "Regular",
    "location": "Overworld — Claw Peninsula (SE of Kaipo)",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-074",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 74,
    "name": "Evil Dreamer",
    "category": "Regular",
    "location": "True Moon Subterrane — B1–B3",
    "weaknesses": "Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-075",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 75,
    "name": "Naga",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-crystals-076",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 76,
    "name": "Nagaraja",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn, Poison Arrows · Steal (2D ref): Antidote"
  },
  {
    "id": "b3d-crystals-077",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 77,
    "name": "Nescaliote",
    "category": "Regular",
    "location": "The Lunar Surface",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Lunar Curtain · Steal (2D ref): Stardust"
  },
  {
    "id": "b3d-crystals-078",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 78,
    "name": "Mad Ogre",
    "category": "Regular",
    "location": "Overworld — Fabul — Northwest",
    "weaknesses": "Resists: Pig, Toad",
    "dropsOrSteal": "Drops: Bacchus's Wine, Headband, Power Armlet, Giant's Gloves · Steal (2D ref): Bacchus's Wine"
  },
  {
    "id": "b3d-crystals-079",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 79,
    "name": "Purple Bavarois",
    "category": "Regular",
    "location": "Overworld — Troia",
    "weaknesses": "Weak: Fire · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-080",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 80,
    "name": "High Wizard",
    "category": "Regular",
    "location": "True Moon Subterrane — B1–B3",
    "weaknesses": "Resists: Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Dry Ether, Soma Drop, Ribbon · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-crystals-081",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 81,
    "name": "Hydro Golem",
    "category": "Regular",
    "location": "Lunar Tunnel — East",
    "weaknesses": "Weak: Lightning · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, White Fang, Ice Whip, X-Potion · Steal (2D ref): Ice Arrows"
  },
  {
    "id": "b3d-crystals-082",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 82,
    "name": "White Dragon1",
    "category": "Rare Moon Spawn",
    "location": "Lunar Tunnel — West — Waxing Moon, Rare",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: White Fang, White Tail · Steal (2D ref): White Fang",
    "moonPhase": "waxing"
  },
  {
    "id": "b3d-crystals-083",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 83,
    "name": "White Dragon2",
    "category": "Regular",
    "location": "Lunar Tunnel — East",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Paralyze · Absorbs: Fire, Ice, Lightning",
    "dropsOrSteal": "Drops: White Fang · Steal (2D ref): White Fang"
  },
  {
    "id": "b3d-crystals-084",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 84,
    "name": "Backed Worm",
    "category": "Regular",
    "location": "The Lunar Surface",
    "weaknesses": "Weak: Fire · Resists: Blind, Pig, Mini, Sleep",
    "dropsOrSteal": "Drops: Spider Silk, Ether · Steal (2D ref): Spider Silk"
  },
  {
    "id": "b3d-crystals-085",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 85,
    "name": "Deathmask",
    "category": "Regular",
    "location": "True Moon Subterrane / Depths B11",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Helm · Steal (2D ref): Light Curtain"
  },
  {
    "id": "b3d-crystals-086",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 86,
    "name": "Blast Golem",
    "category": "Regular",
    "location": "Lair of the Father — B1",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Lightning Arrows, Blue Fang, Boltslicer, X-Potion · Steal (2D ref): Lightning Arrows"
  },
  {
    "id": "b3d-crystals-087",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 87,
    "name": "Black Flan",
    "category": "Regular",
    "location": "True Moon Subterrane — B1–B3",
    "weaknesses": "Resists: Confuse",
    "dropsOrSteal": "Drops: Ether, Stardust, Lunar Curtain, Artemis Arrows · Steal (2D ref): Ether"
  },
  {
    "id": "b3d-crystals-088",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 88,
    "name": "Blood Eye",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad, Berserk, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle"
  },
  {
    "id": "b3d-crystals-089",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 89,
    "name": "Ice Lizard",
    "category": "Regular",
    "location": "Overworld — Troia",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini · Absorbs: Ice",
    "dropsOrSteal": "Drops: Ice Arrows, Antarctic Wind, Arctic Wind, White Fang · Steal (2D ref): Ice Arrows"
  },
  {
    "id": "b3d-crystals-090",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 90,
    "name": "Flan Princess",
    "category": "Rare Moon Spawn",
    "location": "True Moon Subterrane — B5 — southeast room",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Hi-Potion, Elixir, Fuma Shuriken, Pink Tail · Steal (2D ref): Hi-Potion",
    "moonPhase": "full"
  },
  {
    "id": "b3d-crystals-091",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 91,
    "name": "Blue Dragon",
    "category": "Regular",
    "location": "Depths — B2",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire, Ice, Lightning, Dark, Holy",
    "dropsOrSteal": "Drops: White Fang, Shuriken, Dragon Whisker, Wyvern Lance · Steal (2D ref): White Fang"
  },
  {
    "id": "b3d-crystals-092",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 92,
    "name": "Full Body",
    "category": "Regular",
    "location": "Depths — B11",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Body · Steal (2D ref): Light Curtain"
  },
  {
    "id": "b3d-crystals-093",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 93,
    "name": "Flaygator",
    "category": "Regular",
    "location": "Overworld — Eblan",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Leather Clothing, Hi-Potion, Silver Apple · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-094",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 94,
    "name": "Evil Flame",
    "category": "Regular",
    "location": "Overworld — Eblan",
    "weaknesses": "Weak: Holy · Resists: Poison, Blind, Petrify, Death, Sleep, Paralyze, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-095",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 95,
    "name": "Flamehound",
    "category": "Regular",
    "location": "Overworld & Mysidia",
    "weaknesses": "Weak: Ice · Resists: Mini, Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Fire Arrows, Bomb Fragment, Bomb Crank, Red Fang · Steal (2D ref): Fire Arrows"
  },
  {
    "id": "b3d-crystals-096",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 96,
    "name": "Flame Knight",
    "category": "Regular",
    "location": "Overworld — Eblan",
    "weaknesses": "Weak: Ice · Absorbs: Fire",
    "dropsOrSteal": "Drops: Flame Lance, Flame Sword, Flame Shield, Flame Mail · Steal (2D ref): Flame Lance"
  },
  {
    "id": "b3d-crystals-097",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 97,
    "name": "Prokaryote",
    "category": "Regular",
    "location": "True Moon Subterrane — B1–B3",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Lunar Curtain · Steal (2D ref): Stardust"
  },
  {
    "id": "b3d-crystals-098",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 98,
    "name": "Proto Deathmask",
    "category": "Regular",
    "location": "Depths — B11",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Lunar Curtain, Glass Mask · Steal (2D ref): Light Curtain"
  },
  {
    "id": "b3d-crystals-099",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 99,
    "name": "Behemoth1",
    "category": "Regular",
    "location": "True Moon Subterrane — B7",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Headband, Power Armlet, Power Sash · Steal (2D ref): Headband"
  },
  {
    "id": "b3d-crystals-100",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 100,
    "name": "Behemoth2",
    "category": "Rare Moon Spawn",
    "location": "True Moon Subterrane — B7 — New Moon, Rare",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Headband, Power Armlet, Power Sash, Purple Tail · Steal (2D ref): Headband",
    "moonPhase": "new"
  },
  {
    "id": "b3d-crystals-101",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 101,
    "name": "Needlehog",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Gold Needle · Steal (2D ref): Gold Needle"
  },
  {
    "id": "b3d-crystals-102",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 102,
    "name": "Belphegor",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: Potion, Cursed Ring · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-103",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 103,
    "name": "Hellflapper",
    "category": "Regular",
    "location": "Overworld — Damcyan",
    "weaknesses": "Weak: Throw · Resists: Blind, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Eye Drops, Phoenix Down, Alarm Clock, Gold Needle · Steal (2D ref): Eye Drops"
  },
  {
    "id": "b3d-crystals-104",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 104,
    "name": "Bone Dragon",
    "category": "Regular",
    "location": "True Moon Subterrane — B4",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Death, Berserk, Sleep, Paralyze, Curse, Dark",
    "dropsOrSteal": "Drops: Red Fang, Cursed Ring · Steal (2D ref): Red Fang"
  },
  {
    "id": "b3d-crystals-105",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 105,
    "name": "Bomb King",
    "category": "Regular",
    "location": "Depths — B6",
    "weaknesses": "Resists: Poison, Pig, Mini, Toad · Absorbs: Fire",
    "dropsOrSteal": "Drops: Bomb Fragment, Bomb Crank, Bomb Core, Bomb (Summon) · Steal (2D ref): Bomb Fragment"
  },
  {
    "id": "b3d-crystals-106",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 106,
    "name": "White Mousse",
    "category": "Regular",
    "location": "Overworld — Fabul",
    "weaknesses": "Weak: Ice · Resists: Confuse",
    "dropsOrSteal": "Drops: Potion, Hi-Potion · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-107",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 107,
    "name": "Maenad1",
    "category": "Regular",
    "location": "Depths — B12",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Mythril Shield, Potion",
    "spoilerAlias": "Mysterious Girl (Variant 1)"
  },
  {
    "id": "b3d-crystals-108",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 108,
    "name": "Maenad2",
    "category": "Regular",
    "location": "Depths — B12",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Mythril Shield, Potion",
    "spoilerAlias": "Mysterious Girl (Variant 2)"
  },
  {
    "id": "b3d-crystals-109",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 109,
    "name": "Magma Tortoise",
    "category": "Regular",
    "location": "Overworld — Eblan",
    "weaknesses": "Weak: Ice · Resists: Pig, Mini",
    "dropsOrSteal": "Drops: Mythril Shield, Mythril Hammer, Hi-Potion, X-Potion"
  },
  {
    "id": "b3d-crystals-110",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 110,
    "name": "Lamia Matriarch",
    "category": "Regular",
    "location": "Overworld — Troia",
    "weaknesses": "Resists: Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lamia Harp, Ruby Ring, Light Curtain, Angel Arrows · Steal (2D ref): Lamia Harp"
  },
  {
    "id": "b3d-crystals-111",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 111,
    "name": "Armored Fiend",
    "category": "Regular",
    "location": "True Moon Subterrane — B10",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Cottage, Ogrekiller, Poison Axe, Rune Axe · Steal (2D ref): Cottage"
  },
  {
    "id": "b3d-crystals-112",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 112,
    "name": "Fiend Dragon",
    "category": "Regular",
    "location": "Depths — B9",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Blue Fang, Dragon Whisker, Protect Ring, Golden Apple · Steal (2D ref): Blue Fang"
  },
  {
    "id": "b3d-crystals-113",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 113,
    "name": "Material",
    "category": "Regular",
    "location": "The Lunar Surface",
    "weaknesses": "Resists: Mini, Toad",
    "dropsOrSteal": "Drops: Hi-Potion, X-Potion, Diamond Shield, Diamond Armor · Steal (2D ref): Hi-Potion"
  },
  {
    "id": "b3d-crystals-114",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 114,
    "name": "Elder Treant",
    "category": "Regular",
    "location": "True Moon Subterrane — B7",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Diet Ration, Mallet, Maiden's Kiss, Remedy · Steal (2D ref): Diet Ration"
  },
  {
    "id": "b3d-crystals-115",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 115,
    "name": "Lesser Marilith",
    "category": "Regular",
    "location": "The Cave of Eblan",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal (2D ref): Lightning Arrows"
  },
  {
    "id": "b3d-crystals-116",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 116,
    "name": "Micaliote",
    "category": "Regular",
    "location": "The Lunar Surface",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Lunar Curtain · Steal (2D ref): Stardust"
  },
  {
    "id": "b3d-crystals-117",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 117,
    "name": "Mizuchi",
    "category": "Regular",
    "location": "Overworld — Troia",
    "weaknesses": "Weak: Lightning · Resists: Pig, Mini, Ice",
    "dropsOrSteal": "Drops: Antidote, Unicorn Horn"
  },
  {
    "id": "b3d-crystals-118",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 118,
    "name": "Mystery Egg",
    "category": "Regular",
    "location": "Overworld — Troia",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted/hatches) · Steal (2D ref): Gold Needle, Lamia Harp, Lilith's Kiss"
  },
  {
    "id": "b3d-crystals-119",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 119,
    "name": "Vampiress",
    "category": "Regular",
    "location": "Lodestone Cavern",
    "weaknesses": "Weak: Fire, Holy",
    "dropsOrSteal": "Drops: Vampire Fang, Lilith's Kiss · Steal (2D ref): Vampire Fang"
  },
  {
    "id": "b3d-crystals-120",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 120,
    "name": "Mythril Golem",
    "category": "Regular",
    "location": "Agart",
    "weaknesses": "Resists: Poison, Blind, Silence, Mini, Toad, Death",
    "dropsOrSteal": "Drops: Mythril Knife, Mythril Shield, Mythril Armor, Mythril Sword · Steal (2D ref): Mythril Knife"
  },
  {
    "id": "b3d-crystals-121",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 121,
    "name": "Melt Golem",
    "category": "Regular",
    "location": "Eblan",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: X-Potion · Steal (2D ref): X-Potion"
  },
  {
    "id": "b3d-crystals-122",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 122,
    "name": "Malboro",
    "category": "Regular",
    "location": "True Moon Subterrane — B3 / B7",
    "weaknesses": "Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: Remedy, Bacchus's Wine, Poison Arrows, Soma Drop · Steal (2D ref): Remedy"
  },
  {
    "id": "b3d-crystals-123",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 123,
    "name": "Great Malboro",
    "category": "Regular",
    "location": "Northeast of Kaipo (Small tail #5 location) — Chest",
    "weaknesses": "Weak: Fire · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: Remedy, Bacchus's Wine, Soma Drop, Megalixir · Steal (2D ref): Remedy"
  },
  {
    "id": "b3d-crystals-124",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 124,
    "name": "Duke Malboro",
    "category": "Regular",
    "location": "Depths — B9",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Remedy, Soma Drop, Ribbon · Steal (2D ref): Remedy"
  },
  {
    "id": "b3d-crystals-125",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 125,
    "name": "Malboro Menace",
    "category": "Regular",
    "location": "Depths — B6",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Death",
    "dropsOrSteal": "Drops: Remedy, Soma Drop, Ribbon"
  },
  {
    "id": "b3d-crystals-126",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 126,
    "name": "Eukaryote",
    "category": "Regular",
    "location": "True Moon Subterrane — B1–B3",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Stardust, Lunar Curtain · Steal (2D ref): Stardust"
  },
  {
    "id": "b3d-crystals-127",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 127,
    "name": "Storm Anima",
    "category": "Regular",
    "location": "Lair of the Father — B1",
    "weaknesses": "Weak: Holy · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Lightning Arrows, Zeus's Wrath, Heavenly Wrath, Blue Fang · Steal (2D ref): Lightning Arrows"
  },
  {
    "id": "b3d-crystals-128",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 128,
    "name": "Thunderbird",
    "category": "Regular",
    "location": "Lair of the Father — B1",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon) · Steal (2D ref): Phoenix Down"
  },
  {
    "id": "b3d-crystals-129",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 129,
    "name": "Right Arm",
    "category": "Regular",
    "location": "Depths — B11",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Cutter · Steal (2D ref): Light Curtain"
  },
  {
    "id": "b3d-crystals-130",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 130,
    "name": "Right Foot",
    "category": "Regular",
    "location": "Depths — B11",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Knuckle · Steal (2D ref): Light Curtain, Potion"
  },
  {
    "id": "b3d-crystals-131",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 131,
    "name": "Thunder Dragon1",
    "category": "Rare Moon Spawn",
    "location": "Lair of the Father — B2 — Full Moon, Rare",
    "weaknesses": "Weak: Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Heavenly Wrath, Silver Hourglass, Gold Hourglass, Blue Tail · Steal (2D ref): Heavenly Wrath",
    "moonPhase": "full"
  },
  {
    "id": "b3d-crystals-132",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 132,
    "name": "Thunder Dragon2",
    "category": "Regular",
    "location": "Lair of the Father — B2",
    "weaknesses": "Weak: Throw · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: Heavenly Wrath, Silver Hourglass, Gold Hourglass, Golden Apple · Steal (2D ref): Heavenly Wrath"
  },
  {
    "id": "b3d-crystals-133",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 133,
    "name": "Lamia",
    "category": "Regular",
    "location": "Overworld — Troia",
    "weaknesses": "Resists: Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lamia Harp, Ruby Ring, Light Curtain, Angel Arrows · Steal (2D ref): Lamia Harp"
  },
  {
    "id": "b3d-crystals-134",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 134,
    "name": "Lamia Queen",
    "category": "Regular",
    "location": "Depths — B4",
    "weaknesses": "Resists: Pig, Mini, Toad, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Dry Ether, Lilith's Kiss, Lilith Rod, Potion · Steal (2D ref): Dry Ether"
  },
  {
    "id": "b3d-crystals-135",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 135,
    "name": "Living Mail",
    "category": "Regular",
    "location": "True Moon Subterrane — B7",
    "weaknesses": "Weak: Fire, Holy · Resists: Death, Dark",
    "dropsOrSteal": "Drops: Tent, Cottage · Steal (2D ref): Tent"
  },
  {
    "id": "b3d-crystals-136",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 136,
    "name": "Lilith",
    "category": "Regular",
    "location": "Overworld — Baron",
    "weaknesses": "Weak: Fire · Resists: Death, Sleep, Paralyze",
    "dropsOrSteal": "Drops: Lilith's Kiss, Silver Apple, Lilith Rod · Steal (2D ref): Lilith's Kiss"
  },
  {
    "id": "b3d-crystals-137",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 137,
    "name": "Lucifer",
    "category": "Regular",
    "location": "Lair of the Father — B1",
    "weaknesses": "Weak: Holy, Throw · Resists: Pig, Mini, Death",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-138",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 138,
    "name": "Rukh",
    "category": "Regular",
    "location": "Overworld & Mysidia",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Feathered Cap, Hi-Potion, Cottage, Silver Apple"
  },
  {
    "id": "b3d-crystals-139",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 139,
    "name": "Fledgling Rukh",
    "category": "Regular",
    "location": "Overworld & Mysidia",
    "weaknesses": "Weak: Throw · Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Phoenix Down, Gold Needle, Cockatrice (Summon)"
  },
  {
    "id": "b3d-crystals-140",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 140,
    "name": "Lunar Virus",
    "category": "Regular",
    "location": "The Lunar Surface",
    "weaknesses": "Resists: Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Ether, Stardust, Lunar Curtain, Artemis Arrows · Steal (2D ref): Ether"
  },
  {
    "id": "b3d-crystals-141",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 141,
    "name": "Ghost Knight",
    "category": "Regular",
    "location": "Overworld — Troia",
    "weaknesses": "Weak: Holy",
    "dropsOrSteal": "Drops: Tent, Cottage · Steal (2D ref): Tent"
  },
  {
    "id": "b3d-crystals-142",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 142,
    "name": "Red Dragon1",
    "category": "Regular",
    "location": "Feymarch",
    "weaknesses": "Weak: Ice · Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Confuse, Paralyze · Absorbs: Fire",
    "dropsOrSteal": "Drops: Red Fang, Dragon Gloves, Wyvern Lance, Crystal Ring · Steal (2D ref): Red Fang"
  },
  {
    "id": "b3d-crystals-143",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 143,
    "name": "Red Dragon2",
    "category": "Rare Moon Spawn",
    "location": "True Moon Subterrane — B9 — New Moon, Rare",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: Red Fang, Red Tail · Steal (2D ref): Red Fang",
    "moonPhase": "new"
  },
  {
    "id": "b3d-crystals-144",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 144,
    "name": "Left Arm",
    "category": "Regular",
    "location": "Depths — B11",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Shield · Steal (2D ref): Light Curtain"
  },
  {
    "id": "b3d-crystals-145",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 145,
    "name": "Left Foot",
    "category": "Regular",
    "location": "Depths — B11",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: Light Curtain, X-Potion, Elixir, Phase Knuckle · Steal (2D ref): Light Curtain"
  },
  {
    "id": "b3d-crystals-146",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 146,
    "name": "Revenant",
    "category": "Regular",
    "location": "Mt. Ordeals — Summit",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-147",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 147,
    "name": "Balloon",
    "category": "Regular",
    "location": "Agart Town (BEFORE defeating Titan)",
    "weaknesses": "Weak: Throw · Resists: Poison, Pig, Mini, Toad",
    "dropsOrSteal": "Drops: Bomb Fragment, Antarctic Wind, Bomb Core, Bomb (Summon) · Steal (2D ref): Bomb Fragment",
    "missable": true,
    "missableNote": "Permanently missable! Agart becomes inaccessible after Titan is defeated."
  },
  {
    "id": "b3d-crystals-148",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 148,
    "name": "Wight",
    "category": "Regular",
    "location": "True Moon Subterrane — B7 — Eastern Room",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Pig, Mini, Toad, Death, Sleep, Paralyze, Dark",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-149",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 149,
    "name": "Asura",
    "category": "Boss",
    "location": "Feymarch",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-150",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 150,
    "name": "Dark Knight1",
    "category": "Boss",
    "location": "True Moon Subterrane — B12",
    "weaknesses": "No elemental weaknesses (Holy / physical Bands effective)",
    "dropsOrSteal": "Story battle (triggers alternate scene where [[SPOILER:Man in Black|Golbez]] dies)",
    "spoilerAlias": "Dark Knight (Route 1)",
    "missable": true,
    "missableNote": "Mutually exclusive with #151 Dark Knight2! Fight WITHOUT Rosa or Ceodore on a separate save, log #150, then RELOAD and win #151 with [[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore so everyone lives.",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-151",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 151,
    "name": "Dark Knight2",
    "category": "Boss",
    "location": "True Moon Subterrane — B12",
    "weaknesses": "No elemental weaknesses (Holy / physical Bands effective)",
    "dropsOrSteal": "Restores Cecil & keeps [[SPOILER:Man in Black|Golbez]] alive for the True Ending",
    "spoilerAlias": "Dark Knight (Route 2)",
    "missable": true,
    "missableNote": "Mutually exclusive with #150 Dark Knight1! Keep [[SPOILER:Man in Black|Golbez]], Cecil, Rosa, and Ceodore ALL in the active party on your main save.",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-152",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 152,
    "name": "Ifrit1",
    "category": "Boss",
    "location": "Eblan Castle (roaming — log before defeating #153 Ifrit2)",
    "weaknesses": "Weak: Ice · Absorbs: Fire",
    "dropsOrSteal": "Story encounter (flee to log #152 before defeating #153 Ifrit2)",
    "missable": true,
    "missableNote": "Permanently missable! Roaming encounter inside Eblan Castle — run into it and log it BEFORE defeating #153 Ifrit2.",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-153",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 153,
    "name": "Ifrit2",
    "category": "Boss",
    "location": "Eblan",
    "weaknesses": "Weak: Ice · Absorbs: Fire",
    "dropsOrSteal": "Restores Ifrit summon to Rydia (when Rydia is present)",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-154",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 154,
    "name": "King of Eblan",
    "category": "Boss",
    "location": "Tower of Babil — B5",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle) · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-155",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 155,
    "name": "Queen of Eblan",
    "category": "Boss",
    "location": "Tower of Babil — B5",
    "weaknesses": "No elemental weaknesses",
    "dropsOrSteal": "Drops: None (scripted battle)"
  },
  {
    "id": "b3d-crystals-156",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 156,
    "name": "Odin",
    "category": "Boss",
    "location": "Baron Castle Cutscene",
    "weaknesses": "Weak: Lightning (cast Slow and burst down before Zantetsuken)",
    "dropsOrSteal": "Story encounter (Baron Castle Throne Room)",
    "exclusive3d": true,
    "note": "Promoted from unlisted in 2D to The Crystals #156 in 3D."
  },
  {
    "id": "b3d-crystals-157",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 157,
    "name": "Cagnazzo",
    "category": "Boss",
    "location": "True Moon Subterrane — B8 — Throne Room",
    "weaknesses": "Weak: Ice · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-158",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 158,
    "name": "Shiva",
    "category": "Boss",
    "location": "Lodestone Cavern",
    "weaknesses": "Weak: Fire · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-159",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 159,
    "name": "Sylphs1",
    "category": "Boss",
    "location": "Kaipo",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Defeat the roaming Sylph in Fabul/Kaipo to register #159. Save beforehand for safety (3D tests confirm Rydia still regains the Sylph summon via Frying Pan/Ladle in Kaipo).",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-160",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 160,
    "name": "Sylphs2",
    "category": "Boss",
    "location": "Kaipo",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Defeat the second roaming Sylph in Fabul/Kaipo to register #160. Save beforehand for safety.",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-161",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 161,
    "name": "Sylphs3",
    "category": "Boss",
    "location": "Kaipo",
    "weaknesses": "Weak: Throw · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Defeat the third roaming Sylph in Fabul/Kaipo to register #161. Save beforehand for safety.",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-162",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 162,
    "name": "Scarmiglione",
    "category": "Boss",
    "location": "Mt. Ordeals — Summit",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-163",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 163,
    "name": "Scarmiglione",
    "category": "Boss",
    "location": "Mt. Ordeals — Summit",
    "weaknesses": "Weak: Fire, Holy · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Ice",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-164",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 164,
    "name": "Attack Node",
    "category": "Boss",
    "location": "Giant of Babil",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-165",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 165,
    "name": "CPU",
    "category": "Boss",
    "location": "Giant of Babil",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-166",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 166,
    "name": "Defense Node",
    "category": "Boss",
    "location": "Giant of Babil",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-167",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 167,
    "name": "Titan",
    "category": "Boss",
    "location": "Agart",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-168",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 168,
    "name": "Sandy",
    "category": "Boss",
    "location": "True Moon Subterrane — B4",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-169",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 169,
    "name": "Cindy",
    "category": "Boss",
    "location": "True Moon Subterrane — B4",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-170",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 170,
    "name": "Mindy",
    "category": "Boss",
    "location": "True Moon Subterrane — B4",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-171",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 171,
    "name": "Mysterious Girl",
    "category": "Boss",
    "location": "Baron Castle",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-172",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 172,
    "name": "Bahamut",
    "category": "Boss",
    "location": "Depths — B4",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-173",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 173,
    "name": "Barnabas",
    "category": "Boss",
    "location": "True Moon Subterrane — Tower of Babil (B8)",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-174",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 174,
    "name": "Barbariccia",
    "category": "Boss",
    "location": "Tower of Zot — B6",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-175",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 175,
    "name": "Baigan",
    "category": "Boss",
    "location": "True Moon Subterrane — B4",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion"
  },
  {
    "id": "b3d-crystals-176",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 176,
    "name": "Marquis Malboro",
    "category": "Boss",
    "location": "Cave of Eblan — 2nd Path (BEFORE flying to the True Moon)",
    "weaknesses": "Resists: Blind, Silence, Pig, Mini, Toad, Petrify, Death, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "missable": true,
    "missableNote": "Permanently missable! Disappears once you depart Earth in the Lunar Whale, even if you later return via the Float crystal."
  },
  {
    "id": "b3d-crystals-177",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 177,
    "name": "Ramuh",
    "category": "Boss",
    "location": "Mysidia — Hall of Prayer (Boss)",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Lightning",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-178",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 178,
    "name": "Leviathan1",
    "category": "Boss",
    "location": "Feymarch",
    "weaknesses": "Weak: Lightning · Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-179",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 179,
    "name": "Dr. Lugae",
    "category": "Boss",
    "location": "True Moon Subterrane — Tower of Babil (B8)",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None"
  },
  {
    "id": "b3d-crystals-180",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 180,
    "name": "Lunar Dragon",
    "category": "Superboss",
    "location": "Lair of the Father — B3",
    "weaknesses": "No elemental weaknesses (use Slow, Protect/Shell, and non-elemental Bands)",
    "dropsOrSteal": "Reward: Dualcast ability (unlocks Twofer achievement)",
    "hpNote": "105,000 HP (3D, Lv. 99)",
    "exclusive3d": true,
    "note": "3D-exclusive superboss in Subterrane — Lair of the Father B3 (replaces 2D's Deathgaze)."
  },
  {
    "id": "b3d-crystals-181",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 181,
    "name": "Lunar Odin",
    "category": "Superboss",
    "location": "Depths — B10 (Blue Chest Boss)",
    "weaknesses": "Weak: Lightning (use Blink & Spider Silk; brace for Zantetsuken)",
    "dropsOrSteal": "Reward: Ragnarok (unlocks To the Moon and Back achievement)",
    "hpNote": "95,000 HP (3D, Lv. 99)",
    "exclusive3d": true,
    "note": "3D-exclusive superboss guarding the Depths B10 blue chest."
  },
  {
    "id": "b3d-crystals-182",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 182,
    "name": "Lunar Leviathan",
    "category": "Superboss",
    "location": "Depths — B11 (Blue Chest Boss)",
    "weaknesses": "Weak: Lightning · Absorbs: Ice, Water (open with Zeus's Wrath & Shell)",
    "dropsOrSteal": "Reward: Hero's Shield (unlocks Bodacious Aegis achievement)",
    "hpNote": "Survived 99,999+ hit (3D, Lv. 99 endurance fight)",
    "exclusive3d": true,
    "note": "3D-exclusive superboss guarding the Depths B11 blue chest."
  },
  {
    "id": "b3d-crystals-183",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 183,
    "name": "Lunar Bahamut",
    "category": "Superboss",
    "location": "Depths — B12 (Blue Chest Boss)",
    "weaknesses": "No elemental weaknesses (count hits and bounce Megaflare or use Reflect tactics)",
    "dropsOrSteal": "Reward: Ultima Weapon (unlocks This Is a Knife achievement)",
    "hpNote": "500,000 HP (3D, Lv. 99)",
    "exclusive3d": true,
    "note": "3D-exclusive superboss guarding the Depths B12 blue chest."
  },
  {
    "id": "b3d-crystals-184",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 184,
    "name": "Rubicante1",
    "category": "Boss",
    "location": "Eblan",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: None",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-185",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 185,
    "name": "Rubicante2",
    "category": "Boss",
    "location": "Tower of Babil — B5",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Mutually exclusive with #186 Rubicante3! Save before Tower of Babil B5: fight with full party (choose No) to log #185, then reload and solo with Edge (choose Yes) to log #186 and win Fire Scarf.",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-186",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 186,
    "name": "Rubicante3",
    "category": "Boss",
    "location": "Tower of Babil — B5",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify · Absorbs: Fire",
    "dropsOrSteal": "Drops: None",
    "missable": true,
    "missableNote": "Mutually exclusive with #185 Rubicante2! Choose Yes to duel Rubicante solo with Edge (also rewards Fire Scarf).",
    "exclusive3d": true
  },
  {
    "id": "b3d-crystals-187",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 187,
    "name": "???",
    "category": "Superboss",
    "location": "Bottommost Depths",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "spoilerAlias": "Final Boss (Opening Phase)"
  },
  {
    "id": "b3d-crystals-188",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 188,
    "name": "???",
    "category": "Superboss",
    "location": "Bottommost Depths",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "spoilerAlias": "Final Boss (Opening Phase)"
  },
  {
    "id": "b3d-crystals-189",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 189,
    "name": "Creator",
    "category": "Superboss",
    "location": "Bottommost Depths",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "spoilerAlias": "Final Boss"
  },
  {
    "id": "b3d-crystals-190",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 190,
    "name": "Creator",
    "category": "Superboss",
    "location": "Bottommost Depths",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "spoilerAlias": "Final Boss"
  },
  {
    "id": "b3d-crystals-191",
    "taleId": "crystals",
    "taleLabel": "10. The Crystals",
    "number": 191,
    "name": "Creator",
    "category": "Superboss",
    "location": "Bottommost Depths",
    "weaknesses": "Resists: Poison, Blind, Silence, Pig, Mini, Toad, Petrify, Death, Berserk, Confuse, Sleep, Paralyze, Curse, Gradual Petrify",
    "dropsOrSteal": "Drops: None · Steal (2D ref): Potion",
    "spoilerAlias": "Final Boss",
    "note": "Final Boss final phase. Steam tip: if this is your very last Bestiary entry, reload Clear Data and win one regular battle if Beast Master does not pop immediately."
  }
];
