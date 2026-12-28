"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { cn } from "@/lib/utils";

// Asset #12: a 2.5D scene. Voxel grassland (procedural canvas textures,
// original, Minecraft-like) with kq's sprite auto-battling slime mob
// sprites. Sprites are feet-pivot cylindrical billboards with alpha
// cutout, per the sprite-in-scene skill.
type BattleAction = "attack" | "jump" | "dodge" | "reset";
const BUTTONS: { slug: BattleAction; label: string }[] = [
  { slug: "attack", label: "Attack" },
  { slug: "jump", label: "Jump" },
  { slug: "dodge", label: "Dodge" },
  { slug: "reset", label: "New wave" },
];

export function BattleViewer({ kqSheet, slimeSheet, name }: { kqSheet: string; slimeSheet: string; name: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Wave 1 · Slimes 3");
  const triggerRef = useRef<((next: BattleAction) => void) | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0x87ceeb, 28, 55);
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
    camera.position.set(0, 9.5, 17);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.2, 0);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = 7;
    controls.maxDistance = 34;
    scene.add(new THREE.HemisphereLight(0xdff4ff, 0x4a7c3a, 1.5));
    const sun = new THREE.DirectionalLight(0xfff2cc, 2.6);
    sun.position.set(8, 14, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 });
    scene.add(sun);

    // Procedural block textures (original, no game assets).
    const tex = (draw: (g: CanvasRenderingContext2D) => void) => {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      draw(c.getContext("2d")!);
      const t = new THREE.CanvasTexture(c);
      t.magFilter = THREE.NearestFilter;
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const speckle = (g: CanvasRenderingContext2D, base: string, cols: string[], n: number, s: number) => {
      g.fillStyle = base; g.fillRect(0, 0, 64, 64);
      for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(rnd() * 60, rnd() * 60, s, s); }
    };
    const grassTop = tex((g) => speckle(g, "#5fae3f", ["#6cbf4a", "#4f9c34", "#7ccb57", "#579f3a"], 380, 3));
    const dirt = tex((g) => speckle(g, "#8a5a33", ["#75502c", "#9c6a3d", "#684628", "#a97a4b"], 260, 4));
    const grassSide = tex((g) => {
      g.drawImage(dirt.image as HTMLCanvasElement, 0, 0);
      g.fillStyle = "#5fae3f"; g.fillRect(0, 0, 64, 16);
      for (let x = 0; x < 64; x += 4) { g.fillStyle = x % 8 ? "#549c38" : "#6cbf4a"; g.fillRect(x, 14, 4, 4 + rnd() * 10); }
    });
    const wood = tex((g) => { g.fillStyle = "#6b4a26"; g.fillRect(0, 0, 64, 64); for (let x = 0; x < 64; x += 10) { g.fillStyle = "#593d20"; g.fillRect(x, 0, 3, 64); } });
    const leaves = tex((g) => speckle(g, "#3e8f2f", ["#4aa83a", "#357a28", "#55b844"], 320, 5));
    const stone = tex((g) => speckle(g, "#8d8d94", ["#7a7a82", "#9c9ca4"], 160, 6));
    const M = (t: THREE.Texture) => new THREE.MeshLambertMaterial({ map: t });
    const grassMats = [M(grassSide), M(grassSide), M(grassTop), M(dirt), M(grassSide), M(grassSide)];

    const heightAt = (x: number, z: number) => {
      const ax = Math.abs(x), az = Math.abs(z);
      if (ax <= 6 && az <= 4) return 0;
      let h = 0;
      if (ax > 7) h += 1;
      if (az > 5) h += 1;
      if (ax > 8 && az > 5) h += 1;
      return h;
    };
    const groundY = (x: number, z: number) => heightAt(x, z);
    const blockGeo = new THREE.BoxGeometry(1, 1, 1);
    for (let x = -9; x < 9; x++) for (let z = -6.5; z < 6.5; z++) {
      const h = heightAt(x + 0.5, z + 0.5);
      for (let y = -2; y <= h; y++) {
        const m = new THREE.Mesh(blockGeo, y === h ? grassMats : y < -1 ? M(stone) : M(dirt));
        m.position.set(x + 0.5, y - 0.5, z + 0.5);
        m.receiveShadow = true;
        m.castShadow = y === h && h > 0;
        scene.add(m);
      }
    }
    const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
    };
    const tree = (x: number, z: number, s = 1) => {
      const gy = groundY(x, z);
      box(0.45 * s, 1.8 * s, 0.45 * s, M(wood), x, gy + 0.9 * s, z);
      box(1.9 * s, 1.1 * s, 1.9 * s, M(leaves), x, gy + 2.2 * s, z);
      box(1.3 * s, 0.9 * s, 1.3 * s, M(leaves), x, gy + 3.05 * s, z);
    };
    tree(-7.5, -4.5, 1.15); tree(7.6, -4.8); tree(-8, 3.8, 0.9); tree(8.2, 4.2, 1.2); tree(5.8, -5.6, 0.8);
    const flowerCols = [0xff5d8f, 0xffd23f, 0xffffff, 0xb388ff, 0xff8a5c];
    for (let i = 0; i < 46; i++) {
      const x = -8 + rnd() * 16, z = -5.5 + rnd() * 11;
      if (Math.abs(x) < 5.5 && Math.abs(z) < 3.4) continue;
      const gy = groundY(x, z);
      box(0.06, 0.34, 0.06, new THREE.MeshLambertMaterial({ color: 0x3e8f2f }), x, gy + 0.17, z);
      box(0.2, 0.16, 0.2, new THREE.MeshLambertMaterial({ color: flowerCols[i % 5] }), x, gy + 0.42, z);
    }
    for (let i = 0; i < 7; i++) {
      const cx = -14 + rnd() * 28, cy = 8.5 + rnd() * 2.5, cz = -13 + rnd() * 7;
      const cm = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.92 });
      box(2.6 + rnd() * 2, 0.55, 1.3, cm, cx, cy, cz).castShadow = false;
      box(1.6, 0.5, 1.1, cm, cx + 0.7, cy + 0.45, cz).castShadow = false;
    }

    type Sprite = ReturnType<typeof makeSprite>;
    function makeSprite(url: string, planeH: number) {
      const texture = new THREE.TextureLoader().load(url);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.magFilter = THREE.NearestFilter;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texture.repeat.set(0.25, 0.25);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(planeH, planeH),
        new THREE.MeshBasicMaterial({ map: texture, transparent: false, alphaTest: 0.15, depthWrite: true, side: THREE.DoubleSide }),
      );
      mesh.geometry.translate(0, planeH / 2, 0); // feet origin
      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(planeH * 0.26, 24),
        new THREE.MeshBasicMaterial({ color: 0x1d3a14, transparent: true, opacity: 0.35, depthWrite: false }),
      );
      shadow.rotation.x = -Math.PI / 2;
      const group = new THREE.Group();
      group.add(mesh);
      scene.add(group); scene.add(shadow);
      const s = {
        group, mesh, texture, shadow, row: 0, frame: 0, fps: 8, t: 0,
        setRow(r: number, fps = 8) { if (s.row !== r) { s.row = r; s.frame = 0; s.t = 0; } s.fps = fps; },
        update(dt: number) {
          s.t += dt;
          if (s.t > 1 / s.fps) { s.t = 0; s.frame = (s.frame + 1) % 4; }
          s.texture.offset.set(s.frame / 4, 1 - (s.row + 1) / 4);
          const p = s.group.position;
          s.mesh.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z);
          s.shadow.position.set(p.x, groundY(p.x, p.z) + 0.03, p.z);
          const air = Math.max(0, p.y - groundY(p.x, p.z));
          const sc = Math.max(0.45, 1 - air * 0.22);
          s.shadow.scale.set(sc, sc, 1);
        },
      };
      return s;
    }

    const kq = makeSprite(kqSheet, 1.67);
    kq.group.position.set(-3.4, 0, 0.6);
    type Slime = { sprite: Sprite; hp: number; maxHp: number; state: string; t: number; vx: number; vz: number; barBg: THREE.Mesh; bar: THREE.Mesh; flash: number };
    let wave = 1;
    let slimes: Slime[] = [];
    const report = () => setStatus(`Wave ${wave} · Slimes ${slimes.filter((s) => s.hp > 0).length}`);
    const spawnWave = () => {
      for (const s of slimes) { scene.remove(s.sprite.group, s.sprite.shadow, s.barBg); }
      slimes = [];
      const spots: [number, number][] = [[2.6, -1.4], [4.2, 0.9], [1.4, 2.2]];
      for (const [sx, sz] of spots) {
        const sprite = makeSprite(slimeSheet, 1.2);
        sprite.group.position.set(sx, 0, sz);
        const barBg = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.13), new THREE.MeshBasicMaterial({ color: 0x222222, transparent: true, opacity: 0.65, depthWrite: false }));
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.09), new THREE.MeshBasicMaterial({ color: 0x69e04a, depthWrite: false }));
        bar.position.z = 0.01;
        barBg.add(bar);
        scene.add(barBg);
        slimes.push({ sprite, hp: 3, maxHp: 3, state: "hop", t: Math.random(), vx: 0, vz: 0, barBg, bar, flash: 0 });
      }
      report();
    };

    let kqState = "walk", kqT = 0, facing = 1, hitDone = false;
    const nearestSlime = () => {
      let best: Slime | null = null, bd = Infinity;
      for (const s of slimes) {
        if (s.hp <= 0) continue;
        const d = s.sprite.group.position.distanceTo(kq.group.position);
        if (d < bd) { bd = d; best = s; }
      }
      return best;
    };
    const doAttack = () => { if (kqState !== "attack") { kqState = "attack"; kqT = 0; hitDone = false; kq.setRow(1, 10); } };
    const doJump = () => { if (kqState !== "jump") { kqState = "jump"; kqT = 0; kq.setRow(2, 10); } };
    const doDodge = () => { if (kqState !== "dodge") { kqState = "dodge"; kqT = 0; kq.setRow(3, 10); } };
    triggerRef.current = (next) => {
      if (next === "attack") doAttack();
      else if (next === "jump") doJump();
      else if (next === "dodge") doDodge();
      else { wave++; spawnWave(); }
    };
    spawnWave();

    const resize = () => {
      renderer.setSize(stage.clientWidth, stage.clientHeight);
      camera.aspect = stage.clientWidth / stage.clientHeight;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const target = nearestSlime();
      const kp = kq.group.position;
      kqT += dt;
      if (kqState === "walk") {
        kq.setRow(0, 8);
        if (target && !reduced) {
          const tp = target.sprite.group.position, dx = tp.x - kp.x, dz = tp.z - kp.z, d = Math.hypot(dx, dz);
          facing = dx >= 0 ? 1 : -1;
          if (d > 1.55) { kp.x += (dx / d) * dt * 1.7; kp.z += (dz / d) * dt * 1.7; }
          else if (kqT > 0.55) doAttack();
        } else if (!target && kqT > 1.6) { wave++; spawnWave(); kqT = 0; }
        kp.y = groundY(kp.x, kp.z);
      } else if (kqState === "attack") {
        kp.x += facing * dt * 2.2 * (kqT < 0.22 ? 1 : -0.35);
        if (!hitDone && kqT > 0.2) {
          hitDone = true;
          for (const s of slimes) {
            if (s.hp <= 0) continue;
            const sp = s.sprite.group.position;
            if (Math.abs(sp.x - kp.x) < 1.7 && Math.abs(sp.z - kp.z) < 1.1) {
              s.hp--; s.flash = 0.18; s.state = s.hp <= 0 ? "defeat" : "hurt"; s.t = 0;
              s.vx = facing * 3.2; s.vz = (sp.z - kp.z) * 1.4;
              s.sprite.setRow(s.hp <= 0 ? 3 : 2, 10);
              report();
            }
          }
        }
        if (kqT > 0.62) { kqState = "walk"; kqT = 0; }
      } else if (kqState === "jump") {
        const p = Math.min(kqT / 0.62, 1);
        kp.y = groundY(kp.x, kp.z) + Math.sin(p * Math.PI) * 1.15;
        kp.x += facing * dt * 1.6;
        if (p >= 1) { kqState = "walk"; kqT = 0; kp.y = groundY(kp.x, kp.z); }
      } else {
        kp.x -= facing * dt * 3.4;
        kp.y = groundY(kp.x, kp.z) + Math.sin(Math.min(kqT / 0.5, 1) * Math.PI) * 0.35;
        if (kqT > 0.5) { kqState = "walk"; kqT = 0; kp.y = groundY(kp.x, kp.z); }
      }
      kp.x = THREE.MathUtils.clamp(kp.x, -6.2, 6.2);
      kp.z = THREE.MathUtils.clamp(kp.z, -3.8, 3.8);
      kq.mesh.scale.x = facing;

      for (const s of slimes) {
        const sp = s.sprite.group.position;
        s.t += dt;
        (s.sprite.mesh.material as THREE.MeshBasicMaterial).color.setHex(s.flash > 0 ? 0xff9a9a : 0xffffff);
        if (s.flash > 0) s.flash -= dt;
        if (s.state === "hop" && s.hp > 0) {
          s.sprite.setRow(1, 7);
          const dx = kp.x - sp.x, dz = kp.z - sp.z, d = Math.hypot(dx, dz) || 1;
          const hop = Math.abs(Math.sin(s.t * 5.2));
          sp.y = groundY(sp.x, sp.z) + hop * 0.42;
          if (d > 1.35 && !reduced) { sp.x += (dx / d) * dt * 0.85 * hop; sp.z += (dz / d) * dt * 0.85 * hop; }
          s.sprite.mesh.scale.x = dx >= 0 ? -1 : 1;
        } else if (s.state === "hurt") {
          sp.x += s.vx * dt; sp.z += s.vz * dt; s.vx *= 0.86; s.vz *= 0.86;
          sp.y = groundY(sp.x, sp.z) + Math.sin(Math.min(s.t / 0.45, 1) * Math.PI) * 0.5;
          if (s.t > 0.45) { s.state = "hop"; s.t = 0; }
        } else if (s.state === "defeat") {
          sp.x += s.vx * dt; s.vx *= 0.8; sp.y = groundY(sp.x, sp.z);
          s.sprite.frame = Math.min(3, Math.floor(s.t * 6));
          s.sprite.fps = 0.0001;
        }
        sp.x = THREE.MathUtils.clamp(sp.x, -6.4, 6.4);
        sp.z = THREE.MathUtils.clamp(sp.z, -4, 4);
        s.barBg.position.set(sp.x, sp.y + 1.28, sp.z);
        s.barBg.quaternion.copy(camera.quaternion);
        const frac = Math.max(s.hp, 0) / s.maxHp;
        s.bar.scale.x = Math.max(frac, 0.001);
        s.bar.position.x = -(1 - frac) * 0.45;
        (s.bar.material as THREE.MeshBasicMaterial).color.setHex(frac > 0.5 ? 0x69e04a : frac > 0.25 ? 0xffd23f : 0xff5d5d);
        s.barBg.visible = s.hp > 0;
        s.sprite.update(dt);
        if (s.state === "defeat") s.sprite.texture.offset.set(Math.min(3, Math.floor(s.t * 6)) / 4, 0);
      }
      kq.update(dt);
      controls.update();
      renderer.render(scene, camera);
    });

    return () => {
      triggerRef.current = null;
      observer.disconnect();
      renderer.setAnimationLoop(null);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      stage.removeChild(renderer.domElement);
    };
  }, [kqSheet, slimeSheet]);

  return (
    <div className="relative">
      <div
        ref={stageRef}
        role="img"
        aria-label={`Interactive 2.5D scene of ${name}: kq's sprite fighting slime mobs on blocky grassland. Drag to orbit, scroll to zoom.`}
        className="h-80 w-full cursor-grab touch-none overflow-hidden rounded-lg border active:cursor-grabbing sm:h-96 [&>canvas]:block"
      />
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Battle actions">
        {BUTTONS.map((b) => (
          <button
            key={b.slug}
            type="button"
            onClick={() => triggerRef.current?.(b.slug)}
            className={cn("rounded-md border px-3 py-1.5 font-heading text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground")}
          >
            {b.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-muted-foreground" aria-live="polite">{status}</span>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">kq auto-battles · drag to orbit · scroll to zoom</p>
    </div>
  );
}
