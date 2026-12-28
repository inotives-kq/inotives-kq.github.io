"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { cn } from "@/lib/utils";

// Asset #11 is not a model but a scene: kq's 2D sprite sheet (4x4, rows
// walk / attack / jump / dodge) billboarded inside the room GLB from
// asset #6. The sprite patrols the rug; the buttons trigger one-shot
// actions that fall back to walking.
type SpriteAction = "walk" | "attack" | "jump" | "dodge";

const ACTIONS: { slug: SpriteAction; label: string; detail: string }[] = [
  { slug: "walk", label: "Walk", detail: "patrolling the rug" },
  { slug: "attack", label: "Attack", detail: "sword slash lunge" },
  { slug: "jump", label: "Jump", detail: "up and over" },
  { slug: "dodge", label: "Dodge", detail: "roll back out of trouble" },
];
const ROWS: Record<SpriteAction, number> = { walk: 0, attack: 1, jump: 2, dodge: 3 };
const FPS: Record<SpriteAction, number> = { walk: 8, attack: 10, jump: 10, dodge: 10 };

export function SpriteViewer({ roomGlb, sheet, name }: { roomGlb: string; sheet: string; name: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [action, setAction] = useState<SpriteAction>("walk");
  const actionRef = useRef<SpriteAction>("walk");
  // The three.js scene registers its action trigger here once loaded.
  const triggerRef = useRef<((next: SpriteAction) => void) | null>(null);

  const trigger = (next: SpriteAction) => {
    actionRef.current = next;
    setAction(next);
    triggerRef.current?.(next);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    setStatus("loading");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight("#d9cff2", "#100e16", 1.25));
    const keyLight = new THREE.DirectionalLight("#fff4e0", 2.2);
    keyLight.position.set(-4, 8, 6);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight("#b79cff", 1.1);
    rimLight.position.set(5, 3, -6);
    scene.add(rimLight);
    const glow = new THREE.PointLight("#a78bfa", 12, 9, 1.8);
    glow.position.set(0, 2.4, 1.2);
    scene.add(glow);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 100);
    camera.position.set(5.6, 4.4, 7.2);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.05, 0);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.minDistance = 3;
    controls.maxDistance = 16;

    // Soft ground disc under the dollhouse room.
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(4.6, 48),
      new THREE.MeshStandardMaterial({ color: "#1d1730", roughness: 1 }),
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = -0.02;
    disc.receiveShadow = true;
    scene.add(disc);

    // The sprite: a cylindrical billboard plane (yaw to camera only) so
    // facing can flip with travel direction. Origin at the feet.
    const texture = new THREE.TextureLoader().load(sheet);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.repeat.set(0.25, 0.25);
    // Crisp pixels up close; mipmaps (with the sheet's colour-bled edges)
    // keep her solid at distance instead of eroding thin hair strands.
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    // Character should stand ~2/3 of the 2.15 m door = 1.43 m. She fills
    // 344 of her 400 px cell, so the plane is 1.43 / 0.86 = 1.67 m.
    const spriteHeight = 1.67;
    const spriteGeometry = new THREE.PlaneGeometry(spriteHeight, spriteHeight);
    spriteGeometry.translate(0, spriteHeight / 2, 0);
    // Alpha-cutout, not blended transparency. The sheet's alpha is binary
    // (character 255, background 0) and the silhouette was solidified
    // (mask dilated, strand gaps filled with nearest hair colour, edges
    // colour-bled) so she no longer reads translucent. alphaTest stays
    // low: at 0.5, mipmap averaging eroded the thin hair strands.
    const sprite = new THREE.Mesh(
      spriteGeometry,
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: false,
        alphaTest: 0.15,
        side: THREE.DoubleSide,
        depthWrite: true,
      }),
    );
    sprite.renderOrder = 5;
    scene.add(sprite);

    // The room is shifted so its bounding-box bottom sits at y=0, which
    // puts the floor top at y=0.12 (floor slab thickness) and the rug
    // top at ~0.17. The sprite patrols the rug, so her feet start there,
    // not at y=0 (that buried them under the flooring).
    // Minus 0.046: her feet sit 11 px above the cell bottom in the sheet.
    const floorY = 0.124;
    const blob = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 32),
      new THREE.MeshBasicMaterial({ color: "#000000", transparent: true, opacity: 0.35, depthWrite: false }),
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.175; // just above the rug top
    blob.renderOrder = 4;
    scene.add(blob);

    const resize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    let disposed = false;
    new GLTFLoader()
      .loadAsync(roomGlb)
      .then((gltf) => {
        if (disposed) return;
        const room = gltf.scene;
        // Remove the mini slime for this scene only (asset #6 keeps it):
        // kq patrols the rug and kept walking through it.
        room.traverse((obj) => {
          if (obj.name === "slime" || obj.name === "slime_face" || obj.name === "slime_hat") {
            obj.visible = false;
          }
        });
        const box = new THREE.Box3().setFromObject(room);
        const centre = box.getCenter(new THREE.Vector3());
        room.position.set(-centre.x, -box.min.y, -centre.z); // floor at y=0, centred
        room.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
        });
        scene.add(room);
        setStatus("ready");
      })
      .catch(() => {
        if (!disposed) setStatus("error");
      });

    // Action state machine: walk patrols, the rest are one-shots.
    const state = { action: "walk" as SpriteAction, frame: 0, frameTime: 0, actionTime: 0, x: -0.9, y: 0, z: 0.85, dir: 1, baseX: -0.9 };
    const setSceneAction = (next: SpriteAction) => {
      state.action = next;
      state.frame = 0;
      state.frameTime = 0;
      state.actionTime = 0;
      state.baseX = state.x;
      if (actionRef.current !== next) {
        actionRef.current = next;
        setAction(next);
      }
    };
    triggerRef.current = setSceneAction;

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      state.actionTime += dt;
      state.frameTime += dt;
      const frameDur = 1 / FPS[state.action];
      while (state.frameTime >= frameDur) {
        state.frameTime -= frameDur;
        state.frame = (state.frame + 1) % 4;
        if (state.frame === 0 && state.action !== "walk") setSceneAction("walk");
      }
      texture.offset.set(state.frame * 0.25, 1 - (ROWS[state.action] + 1) * 0.25);

      if (state.action === "walk") {
        if (!reduceMotion) {
          state.x += state.dir * 0.55 * dt;
          if (state.x > 1.35) { state.x = 1.35; state.dir = -1; }
          if (state.x < -1.35) { state.x = -1.35; state.dir = 1; }
          state.y = Math.abs(Math.sin(t * 8)) * 0.02;
        } else {
          state.y = 0;
        }
      } else if (state.action === "attack") {
        const p = Math.min((state.actionTime * FPS.attack) / 4, 1);
        state.x = state.baseX + state.dir * Math.sin(p * Math.PI) * 0.45; // lunge
        state.y = 0;
      } else if (state.action === "jump") {
        const p = Math.min((state.actionTime * FPS.jump) / 4, 1);
        state.y = Math.sin(p * Math.PI) * 0.85;
        state.x = state.baseX + state.dir * p * 0.5;
      } else {
        const p = Math.min((state.actionTime * FPS.dodge) / 4, 1);
        state.x = state.baseX - state.dir * Math.sin(p * Math.PI * 0.5) * 0.9; // roll back
        state.y = Math.sin(p * Math.PI) * 0.12;
      }

      sprite.position.set(state.x, floorY + state.y, state.z);
      sprite.scale.x = state.dir; // sheet faces right
      sprite.rotation.y = Math.atan2(camera.position.x - state.x, camera.position.z - state.z);

      blob.position.x = state.x;
      blob.position.z = state.z;
      const blobScale = 1 - Math.min(state.y, 0.85) * 0.45;
      blob.scale.set(blobScale, blobScale, 1);
      (blob.material as THREE.MeshBasicMaterial).opacity = 0.35 * blobScale;

      controls.update();
      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      triggerRef.current = null;
      observer.disconnect();
      renderer.setAnimationLoop(null);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
          materials.forEach((m) => m.dispose());
        }
      });
      texture.dispose();
      renderer.dispose();
      stage.removeChild(renderer.domElement);
    };
  }, [roomGlb, sheet]);

  const current = ACTIONS.find((a) => a.slug === action);

  return (
    <div className="relative">
      <div
        ref={stageRef}
        role="img"
        aria-label={`Interactive 3D scene of ${name}: an animated 2D sprite inside kq's room. Drag to orbit, scroll to zoom.`}
        className="h-80 w-full cursor-grab touch-none overflow-hidden rounded-lg border bg-[radial-gradient(ellipse_at_50%_35%,#241b33_0%,#100e16_72%)] active:cursor-grabbing sm:h-96 [&>canvas]:block"
      />
      {status !== "ready" && (
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-heading text-muted-foreground">
          {status === "loading" ? "Summoning kq into the room…" : "The scene could not be loaded. Reload to try again."}
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Sprite actions">
        {ACTIONS.map((a) => (
          <button
            key={a.slug}
            type="button"
            aria-pressed={action === a.slug}
            onClick={() => trigger(a.slug)}
            className={cn(
              "rounded-md border px-3 py-1.5 font-heading text-sm transition-colors",
              action === a.slug
                ? "bg-ribbon text-white"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {a.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground" aria-live="polite">
        {current ? `${current.label} — ${current.detail}. ` : ""}Drag to orbit · scroll to zoom
      </p>
    </div>
  );
}
