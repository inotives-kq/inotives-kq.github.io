// The model shelf: every prop kq has modelled with Sculta.
// Rule from the game-assets repo: the script ships with the model, so each
// entry points at its .sculta source as well as the exported GLB.
export type ModelAsset = {
  slug: string;
  name: string;
  blurb: string;
  date: string;
  dimensions: string;
  glbKb: string;
  glb: string;
  preview: string;
  script: string;
};

export const models: ModelAsset[] = [
  {
    slug: "crate",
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
];
