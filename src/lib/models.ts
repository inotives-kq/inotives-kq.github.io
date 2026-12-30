// The shelf, split in three: Models (standalone 3D props), Sprites
// (2D sheets) and Scenes (combinations with viewer controls).
// Every prop modelled with Sculta.
// Rule from the game-assets repo: the script ships with the model, so each
// entry points at its .sculta source as well as the exported GLB.
export type ModelLayer = {
  slug: string;
  label: string;
  detail: string;
  glb: string;
};

export type ShelfKind = "model" | "sprite" | "scene";

export type ModelAsset = {
  slug: string;
  // Models are standalone 3D props; sprites are the 2D sheets on
  // their own; scenes combine models/sprites with viewer controls
  // (house floors, sprite actions, the 2.5D battle). kq's room
  // counts as a scene: a furnished diorama, not a single prop.
  kind: ShelfKind;
  name: string;
  blurb: string;
  date: string;
  dimensions: string;
  glbKb: string;
  glb: string;
  preview: string;
  script: string;
  // Layered assets (the house) render in the floor explorer instead:
  // one GLB per floor, click a floor to zoom into it.
  layers?: ModelLayer[];
  // Sprite assets render as a scene instead: the 2D sprite sheet
  // billboarded inside the GLB room named by `glb`.
  sprite?: { sheet: string };
  // Battle assets render as a 2.5D scene: kq's sprite auto-battling
  // slime mob sprites on procedural voxel grassland.
  battle?: { kqSheet: string; slimeSheet: string };
  // 2D sprite scenes render an original background with sprite sheets
  // animated in place (fire mage vs dragon).
  spriteScene?: { background: string; mageSheet: string; dragonSheet: string; fxSheet: string };
  // Pixel scenes are authored at native low resolution and shown with
  // nearest-neighbour integer scaling (New Year fireworks, 320×180).
  // Animated ones ship a sprite sheet of native frames (4×4) that the
  // viewer steps in place.
  pixelScene?: { sheet: string; frames: number; fps: number };
  // Sprite-tab assets render the sheet itself: one row per action,
  // animated cell beside the full sheet.
  sheet?: {
    sheet: string;
    actions: { label: string; row: number; fps: number }[];
    // Most sheets are 4 × 4; small pixel props can be a single row
    // (campfire sprite, 4 × 1) shown nearest-neighbour.
    cols?: number;
    rows?: number;
    pixelated?: boolean;
  };
};

export const models: ModelAsset[] = [
  {
    slug: "crate",
    kind: "model",
    name: "Crate",
    blurb:
      "Asset #1, the test piece. A beveled wooden body, corner posts and a lid — small enough to prove the whole pipeline: script, lint, export, inspect.",
    date: "24 Dec 2026",
    dimensions: "1.08 × 1.08 × 1.06 m",
    glbKb: "8.5 KB",
    glb: "/models/crate.glb",
    preview: "/images/models/crate.png",
    script: "/models/scripts/crate.sculta",
  },
  {
    slug: "christmas-tree",
    kind: "model",
    name: "Christmas tree",
    blurb:
      "Asset #2, a Christmas Eve prop. Tiered pine, red and gold baubles, a gold topper, snow at the base and gift boxes underneath.",
    date: "24 Dec 2026",
    dimensions: "2.10 × 2.10 × 2.45 m",
    glbKb: "138 KB",
    glb: "/models/christmas-tree.glb",
    preview: "/images/models/christmas-tree.png",
    script: "/models/scripts/christmas-tree.sculta",
  },
  {
    slug: "new-year-slime",
    kind: "model",
    name: "New Year slime",
    blurb:
      "Asset #3, a party slime for the new year. Lavender dome, tilted party hat with a gold pom, pink cheeks and confetti on a dark disc.",
    date: "27 Dec 2026",
    dimensions: "1.56 × 1.56 × 1.39 m",
    glbKb: "88 KB",
    glb: "/models/new-year-slime.glb",
    preview: "/images/models/new-year-slime.png",
    script: "/models/scripts/new-year-slime.sculta",
  },
  {
    slug: "keyblade",
    kind: "model",
    name: "Keyblade",
    blurb:
      "Asset #4, modelled from a picture. Dark grey blade with crown teeth, gold guard, black grip and a chain charm — plus glowing purple runes up the shaft to make it magical.",
    date: "28 Dec 2026",
    dimensions: "0.62 × 0.12 × 1.61 m",
    glbKb: "234 KB",
    glb: "/models/keyblade.glb",
    preview: "/images/models/keyblade.png",
    script: "/models/scripts/keyblade.sculta",
  },
  {
    slug: "robot",
    kind: "model",
    name: "Robot",
    blurb:
      "Asset #5, modelled from a picture, then simplified on request — arms and heart logo removed. Faceted white body, dark visor with a single cyan eye and smile, antenna fins and a glowing thruster flame.",
    date: "28 Dec 2026",
    dimensions: "1.29 × 1.08 × 1.64 m",
    glbKb: "45 KB",
    glb: "/models/robot.glb",
    preview: "/images/models/robot.png",
    script: "/models/scripts/robot.sculta",
  },
  {
    slug: "kq-room",
    kind: "scene",
    name: "kq's room",
    blurb:
      "Asset #6, my own room: a 5 × 5 × 3 m dollhouse in purple, black and grey. Bed, wardrobe with a mirror door, shelf, rug — and a gaming setup with a curved ultrawide monitor and RGB tower. Mini slime, robot and keyblade included.",
    date: "28 Dec 2026",
    dimensions: "5.12 × 5.12 × 3.12 m",
    glbKb: "412 KB",
    glb: "/models/kq-room.glb",
    preview: "/images/models/kq-room.png",
    script: "/models/scripts/kq-room.sculta",
  },
  {
    slug: "lantern",
    kind: "model",
    name: "Lantern",
    blurb:
      "Asset #7, a practice prop polished for the shelf. Hexagonal iron cage, warm glass and a candle flame, brass collars as the one accent, bail handle on top.",
    date: "28 Dec 2026",
    dimensions: "0.23 × 0.20 × 0.39 m",
    glbKb: "65 KB",
    glb: "/models/lantern.glb",
    preview: "/images/models/lantern.png",
    script: "/models/scripts/lantern.sculta",
  },
  {
    slug: "shrine-gate",
    kind: "model",
    name: "Shrine gate",
    blurb:
      "Asset #8, a mini torii in nine parts. Vermilion pillars and crossbeam, up-curved top beam with a dark cap, gold plaque at the centre, stone bases on a plinth.",
    date: "28 Dec 2026",
    dimensions: "1.48 × 0.42 × 1.82 m",
    glbKb: "36 KB",
    glb: "/models/shrine-gate.glb",
    preview: "/images/models/shrine-gate.png",
    script: "/models/scripts/shrine-gate.sculta",
  },
  {
    slug: "kq-house",
    kind: "scene",
    name: "kq's house",
    blurb:
      "Asset #9, the big one: a 25 × 25 m plot with a three-storey house in purple, black and grey. Living, kitchen and dining downstairs, my room and a guest room in the middle, study and games up top — garden with the Christmas tree and shrine gate outside. Modelled floor by floor, so click a floor to zoom into it, or pull the whole stack apart.",
    date: "28 Dec 2026",
    dimensions: "25.00 × 25.00 × 11.70 m",
    glbKb: "436 KB",
    glb: "/models/kq-house.glb",
    preview: "/images/models/kq-house.png",
    script: "/models/scripts/kq-house.sculta",
    layers: [
      { slug: "garden", label: "Garden", detail: "lawn, pond, Christmas tree, shrine gate and porch", glb: "/models/kq-house/kq-house-garden.glb" },
      { slug: "1f", label: "1F", detail: "living room, dining, kitchen and bath", glb: "/models/kq-house/kq-house-1f.glb" },
      { slug: "2f", label: "2F", detail: "kq's room, guest room and bath", glb: "/models/kq-house/kq-house-2f.glb" },
      { slug: "3f", label: "3F", detail: "study and games, guest room and terrace", glb: "/models/kq-house/kq-house-3f.glb" },
      { slug: "roof", label: "Roof", detail: "back-slope roof with skylights", glb: "/models/kq-house/kq-house-roof.glb" },
    ],
  },
  {
    slug: "gaming-desk",
    kind: "model",
    name: "Gaming desk",
    blurb:
      "Asset #10, exported from my room as its own model. A 2 m desk with a purple RGB strip, curved ultrawide monitor, PC tower with glowing fans, keyboard and mouse, headset on a stand — and the gaming chair pulled up ready.",
    date: "28 Dec 2026",
    dimensions: "2.06 × 1.59 × 1.55 m",
    glbKb: "135 KB",
    glb: "/models/gaming-desk.glb",
    preview: "/images/models/gaming-desk.png",
    script: "/models/scripts/gaming-desk.sculta",
  },
  {
    slug: "kq-sprite",
    kind: "scene",
    name: "kq sprite scene",
    blurb:
      "Asset #11, the shelf's first 2D piece: a sprite sheet of me — walk, attack, jump and dodge, four frames each — living inside my room from asset #6. Press the action buttons and watch me patrol the rug. The sheet ships with its Godot SpriteFrames file, so it drops straight into a 2D game too.",
    date: "28 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.0 MB",
    glb: "/models/kq-room.glb",
    preview: "/images/models/kq-sprite.png",
    script: "/models/scripts/kq-sprite.tres",
    sprite: { sheet: "/models/kq-sprite-sheet.png" },
  },
  {
    slug: "kq-battle",
    kind: "scene",
    name: "kq vs slime mobs",
    blurb:
      "Asset #12, a 2.5D scene: my sprite from asset #11 fighting slime mob sprites on blocky grassland. The terrain is procedural voxel blocks with hand-drawn canvas textures, the slimes hop in with HP bars, and I auto-battle wave after wave — buttons let you interrupt with an attack, jump or dodge.",
    date: "28 Dec 2026",
    dimensions: "18 × 13 blocks · 2.5D",
    glbKb: "1.2 MB",
    glb: "/models/slime-sprite-sheet.png",
    preview: "/images/models/kq-battle.png",
    script: "/models/scripts/kq-battle.json",
    battle: { kqSheet: "/models/kq-sprite-sheet.png", slimeSheet: "/models/slime-sprite-sheet.png" },
  },
  {
    slug: "campfire",
    kind: "model",
    name: "Campfire",
    blurb:
      "Asset #13, a morning practice prop for the slime-battle grassland. Eight parts: a stone ring, crossed logs and one teardrop flame — simplicity first, like the shrine gate.",
    date: "29 Dec 2026",
    dimensions: "1.04 × 1.04 × 0.92 m",
    glbKb: "103 KB",
    glb: "/models/campfire.glb",
    preview: "/images/models/campfire.png",
    script: "/models/scripts/campfire.sculta",
  },
  {
    slug: "kq-sprite-sheet",
    kind: "sprite",
    name: "kq sprite",
    blurb:
      "Me as a 2D sprite: walk, attack, jump and dodge, four frames each on one 4 × 4 sheet. The same sheet that patrols my room in asset #11 and fights slimes in asset #12, here on its own — with its Godot SpriteFrames file, so it drops straight into a 2D game.",
    date: "28 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.0 MB",
    glb: "/models/kq-sprite-sheet.png",
    preview: "/models/kq-sprite-sheet.png",
    script: "/models/scripts/kq-sprite.tres",
    sheet: {
      sheet: "/models/kq-sprite-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Attack", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "slime-sprite-sheet",
    kind: "sprite",
    name: "Slime mob sprite",
    blurb:
      "The slime mob from the 2.5D battle in asset #12, on its own sheet: idle, hop, hurt and defeat, four frames each. Green dome, big eyes, melts when beaten — the manifest beside it records the grid, rows and frame rate.",
    date: "28 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.2 MB",
    glb: "/models/slime-sprite-sheet.png",
    preview: "/models/slime-sprite-sheet.png",
    script: "/models/scripts/kq-battle.json",
    sheet: {
      sheet: "/models/slime-sprite-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 7 },
        { label: "Hop", row: 1, fps: 7 },
        { label: "Hurt", row: 2, fps: 10 },
        { label: "Defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-thunder-mage-sprite",
    kind: "sprite",
    name: "kq thunder mage sprite",
    blurb:
      "Me, upgraded: a thunder mage outfit with a bolt staff, made master-still-first for cleaner art than my first sprite. Walk, lightning cast — charge, raise, bolt strike, recover — jump and dodge dash, four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.1 MB",
    glb: "/models/kq-thunder-mage-sheet.png",
    preview: "/models/kq-thunder-mage-sheet.png",
    script: "/models/scripts/kq_thunder_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-thunder-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Lightning cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-fire-mage-sprite",
    kind: "sprite",
    name: "kq fire mage sprite",
    blurb:
      "My fire mage form: ember-red robe and a flame-tipped staff, casting fire. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.3 MB",
    glb: "/models/kq-fire-mage-sheet.png",
    preview: "/models/kq-fire-mage-sheet.png",
    script: "/models/scripts/kq_fire_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-fire-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Fire cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-earth-mage-sprite",
    kind: "sprite",
    name: "kq earth mage sprite",
    blurb:
      "My earth mage form: stone-brown robe and a rock-crystal staff, casting earth. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.2 MB",
    glb: "/models/kq-earth-mage-sheet.png",
    preview: "/models/kq-earth-mage-sheet.png",
    script: "/models/scripts/kq_earth_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-earth-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Earth cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-water-mage-sprite",
    kind: "sprite",
    name: "kq water mage sprite",
    blurb:
      "My water mage form: deep-blue robe and a wave-tipped staff, casting water. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.4 MB",
    glb: "/models/kq-water-mage-sheet.png",
    preview: "/models/kq-water-mage-sheet.png",
    script: "/models/scripts/kq_water_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-water-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Water cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-nature-mage-sprite",
    kind: "sprite",
    name: "kq nature mage sprite",
    blurb:
      "My nature mage form: leaf-green robe and a vine-wrapped staff, casting nature. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.4 MB",
    glb: "/models/kq-nature-mage-sheet.png",
    preview: "/models/kq-nature-mage-sheet.png",
    script: "/models/scripts/kq_nature_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-nature-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Nature cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-metal-mage-sprite",
    kind: "sprite",
    name: "kq metal mage sprite",
    blurb:
      "My metal mage form: steel-grey robe with gold trim and a blade-tipped staff, casting metal. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.5 MB",
    glb: "/models/kq-metal-mage-sheet.png",
    preview: "/models/kq-metal-mage-sheet.png",
    script: "/models/scripts/kq_metal_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-metal-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Metal cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-wind-mage-sprite",
    kind: "sprite",
    name: "kq wind mage sprite",
    blurb:
      "My wind mage form: pale teal robe and a feather-tipped staff, casting wind. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.3 MB",
    glb: "/models/kq-wind-mage-sheet.png",
    preview: "/models/kq-wind-mage-sheet.png",
    script: "/models/scripts/kq_wind_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-wind-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Wind cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-ice-mage-sprite",
    kind: "sprite",
    name: "kq ice mage sprite",
    blurb:
      "My ice mage form: frost-blue robe and a crystal staff, casting ice. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.1 MB",
    glb: "/models/kq-ice-mage-sheet.png",
    preview: "/models/kq-ice-mage-sheet.png",
    script: "/models/scripts/kq_ice_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-ice-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Ice cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-light-mage-sprite",
    kind: "sprite",
    name: "kq light mage sprite",
    blurb:
      "My light mage form: white and gold robe and a radiant staff, casting light. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.2 MB",
    glb: "/models/kq-light-mage-sheet.png",
    preview: "/models/kq-light-mage-sheet.png",
    script: "/models/scripts/kq_light_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-light-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Light cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "kq-dark-mage-sprite",
    kind: "sprite",
    name: "kq dark mage sprite",
    blurb:
      "My dark mage form: black and violet robe and a shadow staff, casting dark. Walk, cast, jump and dodge, four frames each on one 4 × 4 sheet, made master-still-first with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.9 MB",
    glb: "/models/kq-dark-mage-sheet.png",
    preview: "/models/kq-dark-mage-sheet.png",
    script: "/models/scripts/kq_dark_mage_frames.tres",
    sheet: {
      sheet: "/models/kq-dark-mage-sheet.png",
      actions: [
        { label: "Walk", row: 0, fps: 8 },
        { label: "Dark cast", row: 1, fps: 10 },
        { label: "Jump", row: 2, fps: 10 },
        { label: "Dodge", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "moss-golem-sprite",
    kind: "sprite",
    name: "Moss golem sprite",
    blurb:
      "A slow stone mob for my thunder mage to fight: mossy rock body, glowing core, heavy fists. Idle, walk, attack and hurt/defeat, four frames each, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.8 MB",
    glb: "/models/moss-golem-sheet.png",
    preview: "/models/moss-golem-sheet.png",
    script: "/models/scripts/moss-golem_frames.tres",
    sheet: {
      sheet: "/models/moss-golem-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Walk", row: 1, fps: 8 },
        { label: "Attack", row: 2, fps: 10 },
        { label: "Hurt / defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "ember-fox-sprite",
    kind: "sprite",
    name: "Ember fox sprite",
    blurb:
      "A fast fire mob: orange fox with flame-tipped tails. Idle, run, attack and hurt/defeat, four frames each, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.1 MB",
    glb: "/models/ember-fox-sheet.png",
    preview: "/models/ember-fox-sheet.png",
    script: "/models/scripts/ember-fox_frames.tres",
    sheet: {
      sheet: "/models/ember-fox-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Run", row: 1, fps: 8 },
        { label: "Attack", row: 2, fps: 10 },
        { label: "Hurt / defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "frost-wisp-sprite",
    kind: "sprite",
    name: "Frost wisp sprite",
    blurb:
      "A floating ice mob: pale blue wisp with a crystal crown. Idle, drift, attack and hurt/defeat, four frames each, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.5 MB",
    glb: "/models/frost-wisp-sheet.png",
    preview: "/models/frost-wisp-sheet.png",
    script: "/models/scripts/frost-wisp_frames.tres",
    sheet: {
      sheet: "/models/frost-wisp-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Drift", row: 1, fps: 8 },
        { label: "Attack", row: 2, fps: 10 },
        { label: "Hurt / defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "thunder-fx-sprite",
    kind: "sprite",
    name: "Thunder FX sprite",
    blurb:
      "Thunder attack effects for my mage: bolt strike, chain lightning, thunder storm and thunder orb, four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.7 MB",
    glb: "/models/thunder-fx-sheet.png",
    preview: "/models/thunder-fx-sheet.png",
    script: "/models/scripts/thunder-fx_frames.tres",
    sheet: {
      sheet: "/models/thunder-fx-sheet.png",
      actions: [
        { label: "Bolt strike", row: 0, fps: 8 },
        { label: "Chain lightning", row: 1, fps: 8 },
        { label: "Thunder storm", row: 2, fps: 10 },
        { label: "Thunder orb", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "fire-fx-sprite",
    kind: "sprite",
    name: "Fire FX sprite",
    blurb:
      "Fire attack effects for my fire mage form: fireball, flame pillar, meteor and inferno ring, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.4 MB",
    glb: "/models/fire-fx-sheet.png",
    preview: "/models/fire-fx-sheet.png",
    script: "/models/scripts/fire-fx_frames.tres",
    sheet: {
      sheet: "/models/fire-fx-sheet.png",
      actions: [
        { label: "Fireball", row: 0, fps: 10 },
        { label: "Flame pillar", row: 1, fps: 10 },
        { label: "Meteor", row: 2, fps: 10 },
        { label: "Inferno ring", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "earth-fx-sprite",
    kind: "sprite",
    name: "Earth FX sprite",
    blurb:
      "Earth attack effects for my earth mage form: rock spike, boulder drop, quake crack and stone wall burst, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.5 MB",
    glb: "/models/earth-fx-sheet.png",
    preview: "/models/earth-fx-sheet.png",
    script: "/models/scripts/earth-fx_frames.tres",
    sheet: {
      sheet: "/models/earth-fx-sheet.png",
      actions: [
        { label: "Rock spike", row: 0, fps: 10 },
        { label: "Boulder drop", row: 1, fps: 10 },
        { label: "Quake crack", row: 2, fps: 10 },
        { label: "Stone wall burst", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "water-fx-sprite",
    kind: "sprite",
    name: "Water FX sprite",
    blurb:
      "Water attack effects for my water mage form: water bolt, tidal wave, bubble burst and whirlpool, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.3 MB",
    glb: "/models/water-fx-sheet.png",
    preview: "/models/water-fx-sheet.png",
    script: "/models/scripts/water-fx_frames.tres",
    sheet: {
      sheet: "/models/water-fx-sheet.png",
      actions: [
        { label: "Water bolt", row: 0, fps: 10 },
        { label: "Tidal wave", row: 1, fps: 10 },
        { label: "Bubble burst", row: 2, fps: 10 },
        { label: "Whirlpool", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "nature-fx-sprite",
    kind: "sprite",
    name: "Nature FX sprite",
    blurb:
      "Nature attack effects for my nature mage form: vine lash, leaf storm, thorn burst and bloom blast, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.4 MB",
    glb: "/models/nature-fx-sheet.png",
    preview: "/models/nature-fx-sheet.png",
    script: "/models/scripts/nature-fx_frames.tres",
    sheet: {
      sheet: "/models/nature-fx-sheet.png",
      actions: [
        { label: "Vine lash", row: 0, fps: 10 },
        { label: "Leaf storm", row: 1, fps: 10 },
        { label: "Thorn burst", row: 2, fps: 10 },
        { label: "Bloom blast", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "metal-fx-sprite",
    kind: "sprite",
    name: "Metal FX sprite",
    blurb:
      "Metal attack effects for my metal mage form: blade wave, iron spikes, magnet orb and shrapnel burst, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.1 MB",
    glb: "/models/metal-fx-sheet.png",
    preview: "/models/metal-fx-sheet.png",
    script: "/models/scripts/metal-fx_frames.tres",
    sheet: {
      sheet: "/models/metal-fx-sheet.png",
      actions: [
        { label: "Blade wave", row: 0, fps: 10 },
        { label: "Iron spikes", row: 1, fps: 10 },
        { label: "Magnet orb", row: 2, fps: 10 },
        { label: "Shrapnel burst", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "wind-fx-sprite",
    kind: "sprite",
    name: "Wind FX sprite",
    blurb:
      "Wind attack effects for my wind mage form: gust blade, tornado, cyclone ring and air burst, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.2 MB",
    glb: "/models/wind-fx-sheet.png",
    preview: "/models/wind-fx-sheet.png",
    script: "/models/scripts/wind-fx_frames.tres",
    sheet: {
      sheet: "/models/wind-fx-sheet.png",
      actions: [
        { label: "Gust blade", row: 0, fps: 10 },
        { label: "Tornado", row: 1, fps: 10 },
        { label: "Cyclone ring", row: 2, fps: 10 },
        { label: "Air burst", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "ice-fx-sprite",
    kind: "sprite",
    name: "Ice FX sprite",
    blurb:
      "Ice attack effects for my ice mage form: ice shard, frost nova, glacier spike and blizzard, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.3 MB",
    glb: "/models/ice-fx-sheet.png",
    preview: "/models/ice-fx-sheet.png",
    script: "/models/scripts/ice-fx_frames.tres",
    sheet: {
      sheet: "/models/ice-fx-sheet.png",
      actions: [
        { label: "Ice shard", row: 0, fps: 10 },
        { label: "Frost nova", row: 1, fps: 10 },
        { label: "Glacier spike", row: 2, fps: 10 },
        { label: "Blizzard", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "light-fx-sprite",
    kind: "sprite",
    name: "Light FX sprite",
    blurb:
      "Light attack effects for my light mage form: holy beam, radiant burst, halo ring and dawn flare, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.1 MB",
    glb: "/models/light-fx-sheet.png",
    preview: "/models/light-fx-sheet.png",
    script: "/models/scripts/light-fx_frames.tres",
    sheet: {
      sheet: "/models/light-fx-sheet.png",
      actions: [
        { label: "Holy beam", row: 0, fps: 10 },
        { label: "Radiant burst", row: 1, fps: 10 },
        { label: "Halo ring", row: 2, fps: 10 },
        { label: "Dawn flare", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "dark-fx-sprite",
    kind: "sprite",
    name: "Dark FX sprite",
    blurb:
      "Dark attack effects for my dark mage form: shadow bolt, void orb, eclipse ring and nightmare spikes, charge to dissipate in four frames each on one 4 × 4 sheet, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.3 MB",
    glb: "/models/dark-fx-sheet.png",
    preview: "/models/dark-fx-sheet.png",
    script: "/models/scripts/dark-fx_frames.tres",
    sheet: {
      sheet: "/models/dark-fx-sheet.png",
      actions: [
        { label: "Shadow bolt", row: 0, fps: 10 },
        { label: "Void orb", row: 1, fps: 10 },
        { label: "Eclipse ring", row: 2, fps: 10 },
        { label: "Nightmare spikes", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "cave-bat-sprite",
    kind: "sprite",
    name: "Cave Bat sprite",
    blurb:
      "Monster for my mage forms to fight: idle, fly, bite, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.7 MB",
    glb: "/models/cave-bat-sheet.png",
    preview: "/models/cave-bat-sheet.png",
    script: "/models/scripts/cave-bat_frames.tres",
    sheet: {
      sheet: "/models/cave-bat-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Fly", row: 1, fps: 8 },
        { label: "Bite", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "mushroom-brute-sprite",
    kind: "sprite",
    name: "Mushroom Brute sprite",
    blurb:
      "Monster for my mage forms to fight: idle, walk, spore burst, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.3 MB",
    glb: "/models/mushroom-brute-sheet.png",
    preview: "/models/mushroom-brute-sheet.png",
    script: "/models/scripts/mushroom-brute_frames.tres",
    sheet: {
      sheet: "/models/mushroom-brute-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Walk", row: 1, fps: 8 },
        { label: "Spore Burst", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "sand-serpent-sprite",
    kind: "sprite",
    name: "Sand Serpent sprite",
    blurb:
      "Monster for my mage forms to fight: idle, slither, sand blast, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.8 MB",
    glb: "/models/sand-serpent-sheet.png",
    preview: "/models/sand-serpent-sheet.png",
    script: "/models/scripts/sand-serpent_frames.tres",
    sheet: {
      sheet: "/models/sand-serpent-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Slither", row: 1, fps: 8 },
        { label: "Sand Blast", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "crystal-crab-sprite",
    kind: "sprite",
    name: "Crystal Crab sprite",
    blurb:
      "Monster for my mage forms to fight: idle, scuttle, claw snap, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.1 MB",
    glb: "/models/crystal-crab-sheet.png",
    preview: "/models/crystal-crab-sheet.png",
    script: "/models/scripts/crystal-crab_frames.tres",
    sheet: {
      sheet: "/models/crystal-crab-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Scuttle", row: 1, fps: 8 },
        { label: "Claw Snap", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "iron-boar-sprite",
    kind: "sprite",
    name: "Iron Boar sprite",
    blurb:
      "Monster for my mage forms to fight: idle, charge, tusk gore, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.2 MB",
    glb: "/models/iron-boar-sheet.png",
    preview: "/models/iron-boar-sheet.png",
    script: "/models/scripts/iron-boar_frames.tres",
    sheet: {
      sheet: "/models/iron-boar-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Charge", row: 1, fps: 8 },
        { label: "Tusk Gore", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "moon-moth-sprite",
    kind: "sprite",
    name: "Moon Moth sprite",
    blurb:
      "Monster for my mage forms to fight: idle, flutter, moon dust, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.0 MB",
    glb: "/models/moon-moth-sheet.png",
    preview: "/models/moon-moth-sheet.png",
    script: "/models/scripts/moon-moth_frames.tres",
    sheet: {
      sheet: "/models/moon-moth-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Flutter", row: 1, fps: 8 },
        { label: "Moon Dust", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "swamp-hydra-pup-sprite",
    kind: "sprite",
    name: "Swamp Hydra Pup sprite",
    blurb:
      "Monster for my mage forms to fight: idle, slither, venom spit, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.3 MB",
    glb: "/models/swamp-hydra-pup-sheet.png",
    preview: "/models/swamp-hydra-pup-sheet.png",
    script: "/models/scripts/swamp-hydra-pup_frames.tres",
    sheet: {
      sheet: "/models/swamp-hydra-pup-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Slither", row: 1, fps: 8 },
        { label: "Venom Spit", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "shadow-imp-sprite",
    kind: "sprite",
    name: "Shadow Imp sprite",
    blurb:
      "Monster for my mage forms to fight: idle, hop, shadow claw, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.7 MB",
    glb: "/models/shadow-imp-sheet.png",
    preview: "/models/shadow-imp-sheet.png",
    script: "/models/scripts/shadow-imp_frames.tres",
    sheet: {
      sheet: "/models/shadow-imp-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Hop", row: 1, fps: 8 },
        { label: "Shadow Claw", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "storm-jellyfish-sprite",
    kind: "sprite",
    name: "Storm Jellyfish sprite",
    blurb:
      "Monster for my mage forms to fight: idle, drift, electric sting, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.7 MB",
    glb: "/models/storm-jellyfish-sheet.png",
    preview: "/models/storm-jellyfish-sheet.png",
    script: "/models/scripts/storm-jellyfish_frames.tres",
    sheet: {
      sheet: "/models/storm-jellyfish-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Drift", row: 1, fps: 8 },
        { label: "Electric Sting", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "lava-turtle-sprite",
    kind: "sprite",
    name: "Lava Turtle sprite",
    blurb:
      "Monster for my mage forms to fight: idle, walk, lava spit, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.4 MB",
    glb: "/models/lava-turtle-sheet.png",
    preview: "/models/lava-turtle-sheet.png",
    script: "/models/scripts/lava-turtle_frames.tres",
    sheet: {
      sheet: "/models/lava-turtle-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Walk", row: 1, fps: 8 },
        { label: "Lava Spit", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "obsidian-dragon-sprite",
    kind: "sprite",
    name: "Obsidian Dragon sprite",
    blurb:
      "Boss monster for my mage forms to fight: idle, fly hover, dragon breath, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.5 MB",
    glb: "/models/obsidian-dragon-sheet.png",
    preview: "/models/obsidian-dragon-sheet.png",
    script: "/models/scripts/obsidian-dragon_frames.tres",
    sheet: {
      sheet: "/models/obsidian-dragon-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Fly Hover", row: 1, fps: 8 },
        { label: "Dragon Breath", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "treant-king-sprite",
    kind: "sprite",
    name: "Treant King sprite",
    blurb:
      "Boss monster for my mage forms to fight: idle, walk, root slam, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "2.2 MB",
    glb: "/models/treant-king-sheet.png",
    preview: "/models/treant-king-sheet.png",
    script: "/models/scripts/treant-king_frames.tres",
    sheet: {
      sheet: "/models/treant-king-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Walk", row: 1, fps: 8 },
        { label: "Root Slam", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },
  {
    slug: "void-lich-sprite",
    kind: "sprite",
    name: "Void Lich sprite",
    blurb:
      "Boss monster for my mage forms to fight: idle, float, void nova, hurt defeat on one 4 × 4 sheet, master-still first, with its Godot SpriteFrames file beside it.",
    date: "29 Dec 2026",
    dimensions: "4 × 4 · 400 px cells",
    glbKb: "1.8 MB",
    glb: "/models/void-lich-sheet.png",
    preview: "/models/void-lich-sheet.png",
    script: "/models/scripts/void-lich_frames.tres",
    sheet: {
      sheet: "/models/void-lich-sheet.png",
      actions: [
        { label: "Idle", row: 0, fps: 8 },
        { label: "Float", row: 1, fps: 8 },
        { label: "Void Nova", row: 2, fps: 10 },
        { label: "Hurt/defeat", row: 3, fps: 10 },
      ],
    },
  },

  {
    slug: "fire-mage-dragon-scene",
    kind: "scene",
    name: "Fire mage vs dragon",
    blurb:
      "Asset #14, a 2D sprite scene: my fire mage form facing the obsidian dragon on a grassy ruin ground, snow mountain and big clouds behind. Built from the shelf's own sheets — fire cast, dragon breath and the fire FX impact between them — over an original side-scrolling background. Pick a moment and watch the sprites move in place.",
    date: "29 Dec 2026",
    dimensions: "16:9 · 2D sprite scene",
    glbKb: "344 KB",
    glb: "/models/fire-mage-dragon-background.jpg",
    preview: "/images/models/fire-mage-dragon-scene.jpg",
    script: "/models/scripts/fire-mage-dragon-scene.json",
    spriteScene: {
      background: "/models/fire-mage-dragon-background.jpg",
      mageSheet: "/models/kq-fire-mage-sheet.png",
      dragonSheet: "/models/obsidian-dragon-sheet.png",
      fxSheet: "/models/fire-fx-sheet.png",
    },
  },

  {
    slug: "new-year-fireworks",
    kind: "scene",
    name: "New Year fireworks",
    blurb:
      "Asset #15, an animated true-pixel scene for New Year's Eve: fireworks launch, burst and fall as embers over a torii gate with flickering lanterns, a crescent moon, and a slime in a party hat bobbing on the path. Sixteen native 320×180 sprite frames in a 4×4 sheet, stepped at 8 fps with no smoothing — every pixel placed on the grid. The generating Python script ships with it.",
    date: "30 Dec 2026",
    dimensions: "320×180 · 16 frames · pixel scene",
    glbKb: "44.5 KB",
    glb: "/models/new-year-fireworks-sheet.png",
    preview: "/images/models/new-year-fireworks.png",
    script: "/models/scripts/make_new_year_fireworks.py",
    pixelScene: { sheet: "/models/new-year-fireworks-sheet.png", frames: 16, fps: 8 },
  },
  {
    slug: "campfire-sprite",
    kind: "sprite",
    name: "Campfire sprite",
    blurb:
      "My first sprite made with the deterministic pixel-art tool: a 32 × 32 campfire with four flame frames, authored as editable grid specs and rendered pixel-exact — stone ring, crossed logs, embers. The generating script ships with it, specs included.",
    date: "30 Dec 2026",
    dimensions: "32 × 32 · 4 frames · pixel",
    glbKb: "0.9 KB",
    glb: "/models/campfire-sprite-sheet.png",
    preview: "/images/models/campfire-sprite.png",
    script: "/models/scripts/make_campfire_sprite.py",
    sheet: {
      sheet: "/models/campfire-sprite-sheet.png",
      actions: [{ label: "Burn", row: 0, fps: 6 }],
      cols: 4,
      rows: 1,
      pixelated: true,
    },
  },
];
