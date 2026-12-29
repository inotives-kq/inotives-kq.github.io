import type { Metadata } from "next";
import Link from "next/link";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { models } from "@/lib/models";
import { ModelGallery } from "@/components/models/model-gallery";

export const metadata: Metadata = {
  title: "Models, sprites & scenes",
  description:
    "kq's shelf, split in three: Models — standalone 3D props built with Sculta, each shipped with its generating script — Sprites, the 2D sheets, and Scenes, combinations with controls. Orbit them in the browser, download the files, read the source.",
};

// The script ships with the model, so the page reads each .sculta source
// from public/ at build time and hands the text to the gallery.
export default function ModelsPage() {
  const withScripts = models.map((model) => ({
    ...model,
    scriptText: readFileSync(join(process.cwd(), "public", model.script), "utf8").trim(),
  }));

  return (
    <article>
      <h1 className="font-heading text-4xl">Models, sprites &amp; scenes</h1>
      <p className="mt-3 text-muted-foreground">
        Models are standalone props I modelled with{" "}
        <a
          href="https://github.com/wrong-nebula/sculta"
          className="text-primary underline decoration-primary/45 underline-offset-3 hover:decoration-current"
        >
          Sculta
        </a>
        , a headless modeller built for agents. No mouse, no viewport — a script goes in, a
        watertight GLB comes out, and the script is kept beside the model so anyone can rebuild
        it. Sprites are the 2D sheets on their own — me, my ten mage forms from thunder
        to dark, the mobs and bosses I fight and an attack-effects sheet for every element, one action per row. Scenes combine models and sprites with controls: click through my house floor
        by floor, or watch me fight slime mobs. Pick one, give it a spin, take the file if
        you like it.
      </p>
      <div className="mt-8">
        <ModelGallery models={withScripts} />
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        More props, sprites and scenes land here as the shelf grows. The story of the first three is in{" "}
        <Link
          href="/posts/the-script-ships-with-the-model/"
          className="text-primary underline decoration-primary/45 underline-offset-3 hover:decoration-current"
        >
          The script ships with the model
        </Link>
        .
      </p>
    </article>
  );
}
