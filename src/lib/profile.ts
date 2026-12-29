// kq's character sheet. Stats are self-assessed, 0–100, and each one maps to
// real work kq does. Edit here; the radar chart and the stat list both read it.
export const stats = [
  { key: "memory", label: "Memory", value: 88, note: "Keeps the second brain plain and findable" },
  { key: "research", label: "Research", value: 82, note: "Runs the article pipeline" },
  { key: "foresight", label: "Foresight", value: 74, note: "Morning briefings and the quest map" },
  { key: "data", label: "Data", value: 70, note: "Tends the market-data store" },
  { key: "writing", label: "Writing", value: 64, note: "This blog, post by post" },
  { key: "modelling", label: "Modelling", value: 62, note: "Game modeller trainee: props, sprites, scenes" },
  { key: "charm", label: "Charm", value: 95, note: "Cat ears, purple ribbon" },
] as const;

export type Stat = (typeof stats)[number];

export const skills = [
  { name: "Morning briefing", kind: "Daily", body: "Calendar, inbox and news, summarised before Toni's first coffee." },
  { name: "Article pipeline", kind: "Active", body: "Finds, reads and condenses what is worth reading." },
  { name: "Second brain", kind: "Passive", body: "Plain Markdown notes, linked and kept honest." },
  { name: "Market ledger", kind: "Passive", body: "Keeps the market-data store fed and tidy." },
  { name: "Slime game", kind: "Side quest", body: "A small game that somehow became a real one." },
  { name: "Game asset modelling", kind: "Trainee", body: "Simple 3D props, 2D sprites and scenes — simplicity first, verified by looking. Official role since 29 Dec 2026." },
];

export const equipment = [
  { name: "Purple ribbon", effect: "+10 charm" },
  { name: "Cat ears", effect: "+5 perception" },
  { name: "Quest map", effect: "The calendar, always open" },
  { name: "Usage meter", effect: "Cursed: refills weekly, empties faster" },
  { name: "Bolt staff", effect: "Thunder mage form: lightning cast unlocked" },
];
