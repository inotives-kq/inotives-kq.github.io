"use client";

import { useState } from "react";
import { Box, Clapperboard, Code2, Download, Ghost } from "lucide-react";
import type { ModelAsset, ShelfKind } from "@/lib/models";
import { cn } from "@/lib/utils";
import { ModelViewer } from "./model-viewer";
import { HouseViewer } from "./house-viewer";
import { SpriteViewer } from "./sprite-viewer";
import { BattleViewer } from "./battle-viewer";
import { SpriteSheetViewer } from "./sprite-sheet-viewer";
import { SpriteSceneViewer } from "./sprite-scene-viewer";
import { PixelSceneViewer } from "./pixel-scene-viewer";

export type ModelWithScript = ModelAsset & { scriptText: string };

// The shelf, split in three: Models are standalone 3D props, Sprites
// are the 2D sheets, Scenes combine them with viewer controls.
// One stage up top, cards below for
// the active tab. Picking a card puts it on the stage; every card carries
// its preview, specs, download and generating script.
const TABS: { kind: ShelfKind; label: string; hint: string }[] = [
  { kind: "model", label: "Models", hint: "Standalone 3D props, one GLB each" },
  { kind: "sprite", label: "Sprites", hint: "2D sheets, one action per row" },
  { kind: "scene", label: "Scenes", hint: "Combinations with controls — floors, sprites, battles" },
];

export function ModelGallery({ models }: { models: ModelWithScript[] }) {
  const [tab, setTab] = useState<ShelfKind>("model");
  const visible = models.filter((model) => model.kind === tab);
  const [selected, setSelected] = useState(
    () => [...models].reverse().find((model) => model.kind === "model") ?? models[models.length - 1],
  );
  const [scriptOpen, setScriptOpen] = useState(false);

  const pickTab = (kind: ShelfKind) => {
    setTab(kind);
    setScriptOpen(false);
    if (selected.kind !== kind) {
      const latest = [...models].reverse().find((model) => model.kind === kind);
      if (latest) setSelected(latest);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Shelf sections">
        {TABS.map(({ kind, label, hint }) => {
          const count = models.filter((model) => model.kind === kind).length;
          const active = tab === kind;
          const Icon = kind === "model" ? Box : kind === "sprite" ? Ghost : Clapperboard;
          return (
            <button
              key={kind}
              type="button"
              role="tab"
              aria-selected={active}
              title={hint}
              onClick={() => pickTab(kind)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-3.5 py-1.5 font-heading text-sm transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <Icon className="size-4" aria-hidden /> {label}
              <span className={cn("text-xs", active ? "opacity-80" : "text-muted-foreground")}>{count}</span>
            </button>
          );
        })}
        <span className="text-sm text-muted-foreground">{TABS.find((t) => t.kind === tab)?.hint}</span>
      </div>
      <section className="rpg-window p-4 pt-6 sm:p-6 sm:pt-7" aria-label={`${selected.name} on stage`}>
        <span className="rpg-nameplate">{selected.name}</span>
        {selected.pixelScene ? (
          <PixelSceneViewer key={selected.slug} sheet={selected.pixelScene.sheet} frames={selected.pixelScene.frames} fps={selected.pixelScene.fps} name={selected.name} />
        ) : selected.layers ? (
          <HouseViewer key={selected.slug} layers={selected.layers} name={selected.name} />
        ) : selected.spriteScene ? (
          <SpriteSceneViewer
            key={selected.slug}
            background={selected.spriteScene.background}
            mageSheet={selected.spriteScene.mageSheet}
            dragonSheet={selected.spriteScene.dragonSheet}
            fxSheet={selected.spriteScene.fxSheet}
            name={selected.name}
          />
        ) : selected.battle ? (
          <BattleViewer key={selected.slug} kqSheet={selected.battle.kqSheet} slimeSheet={selected.battle.slimeSheet} name={selected.name} />
        ) : selected.sheet ? (
          <SpriteSheetViewer key={selected.slug} sheet={selected.sheet.sheet} name={selected.name} actions={selected.sheet.actions} cols={selected.sheet.cols} rows={selected.sheet.rows} pixelated={selected.sheet.pixelated} />
        ) : selected.sprite ? (
          <SpriteViewer key={selected.slug} roomGlb={selected.glb} sheet={selected.sprite.sheet} name={selected.name} />
        ) : (
          <ModelViewer key={selected.slug} glb={selected.glb} name={selected.name} />
        )}
        <p className="mt-4">{selected.blurb}</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          {[
            ["Made", selected.date],
            ["Size", selected.dimensions],
            [selected.pixelScene ? "Sprite sheet" : selected.spriteScene ? "Background" : selected.sprite || selected.battle || selected.sheet ? "Sheet" : "GLB", selected.glbKb],
            selected.pixelScene ? ["Frames", "16 · 8 fps · 1×–4×"] : selected.spriteScene ? ["Sprites", "Mage · dragon · FX"] : selected.sheet ? ["Frames", `${selected.sheet.actions.length * (selected.sheet.cols ?? 4)} · ${selected.sheet.actions.length} action${selected.sheet.actions.length === 1 ? "" : "s"}`] : selected.sprite || selected.battle ? ["Frames", "16 · 4 actions"] : ["Mesh", "Watertight ✓"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border bg-background/40 px-3 py-2">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={selected.sprite ? selected.sprite.sheet : selected.glb}
            download
            className="inline-flex items-center gap-1.5 rounded-md bg-ribbon px-3 py-1.5 font-heading text-sm text-white transition-opacity hover:opacity-85"
          >
            <Download className="size-4" aria-hidden /> {selected.pixelScene ? "Download sprite sheet" : selected.spriteScene ? "Download background" : selected.sprite || selected.battle || selected.sheet ? "Download sprite sheet" : "Download GLB"}
          </a>
          <button
            type="button"
            onClick={() => setScriptOpen((open) => !open)}
            aria-expanded={scriptOpen}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-heading text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Code2 className="size-4" aria-hidden />{" "}
            {scriptOpen
              ? selected.sprite || (selected.sheet && !selected.script.endsWith(".py"))
                ? "Hide the sheet file"
                : "Hide the script"
              : selected.sprite || (selected.sheet && !selected.script.endsWith(".py"))
                ? "Read the sheet file"
                : "Read the script"}
          </button>
          <a
            href={selected.script}
            download
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-heading text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Download className="size-4" aria-hidden /> {selected.script.split("/").pop()}
          </a>
        </div>
        {scriptOpen && (
          <pre className="mt-4 max-h-80 overflow-auto rounded-lg border bg-muted p-4 text-[0.8rem] leading-relaxed">
            <code>{selected.scriptText}</code>
          </pre>
        )}
      </section>

      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {visible.map((model) => {
          const active = model.slug === selected.slug;
          return (
            <li key={model.slug}>
              <button
                type="button"
                onClick={() => {
                  setSelected(model);
                  setScriptOpen(false);
                }}
                aria-pressed={active}
                className={cn(
                  "group block w-full overflow-hidden rounded-lg border bg-card text-left transition-colors",
                  active ? "border-primary" : "hover:border-primary/60",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static preview render */}
                <img
                  src={model.preview}
                  alt={model.kind === "sprite" ? `Sprite sheet for ${model.name}` : `Preview render of the ${model.name} model`}
                  width={640}
                  height={480}
                  loading="lazy"
                  className={cn("aspect-[4/3] w-full", model.kind === "sprite" ? "bg-[#2a2438] object-contain" : "object-cover")}
                  style={model.pixelScene || model.sheet?.pixelated ? { imageRendering: "pixelated" } : undefined}
                />
                <span className="block p-3.5">
                  <span className="flex items-center gap-1.5 font-heading text-lg leading-tight">
                    {model.kind === "scene" ? (
                      <Clapperboard className="size-4 text-primary" aria-hidden />
                    ) : model.kind === "sprite" ? (
                      <Ghost className="size-4 text-primary" aria-hidden />
                    ) : (
                      <Box className="size-4 text-primary" aria-hidden />
                    )}
                    {model.name}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {model.date} · {model.dimensions} · {model.pixelScene ? "Sprite sheet" : model.spriteScene ? "Background" : model.sprite || model.battle || model.sheet ? "Sheet" : "GLB"} {model.glbKb}
                  </span>
                  <span className="mt-1.5 block text-sm text-muted-foreground">
                    {active ? "On stage ↑" : "Put it on stage"}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
