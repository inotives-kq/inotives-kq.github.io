"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import type { ModelLayer } from "@/lib/models";
import { cn } from "@/lib/utils";

// kq's house, one GLB per floor (garden, 1F, 2F, 3F, roof), stacked at the
// origin in world coordinates so the five layers reassemble exactly.
// Toni's idea: click a floor to zoom into it. "Pull apart" explodes the
// stack so every floor reads at once, dollhouse-style.
type ViewState = { exploded: boolean; focused: string | null };

const EXPLODE_STEP = 2.2; // metres per layer index, garden/1F stay put
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function HouseViewer({ layers, name }: { layers: ModelLayer[]; name: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [view, setView] = useState<ViewState>({ exploded: false, focused: null });
  const viewRef = useRef(view);
  // The three.js scene registers its state applier here once loaded.
  const applyRef = useRef<((next: ViewState) => void) | null>(null);

  const update = (next: ViewState) => {
    viewRef.current = next;
    setView(next);
    applyRef.current?.(next);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    setStatus("loading");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight("#d9cff2", "#100e16", 1.25));
    const keyLight = new THREE.DirectionalLight("#fff4e0", 2.2);
    keyLight.position.set(-18, 30, 22);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight("#b79cff", 1.1);
    rimLight.position.set(20, 12, -24);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 400);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.autoRotate = !reduceMotion;
    controls.autoRotateSpeed = 0.9;
    controls.addEventListener("start", () => (controls.autoRotate = false));
    controls.addEventListener("end", () => {
      controls.autoRotate = !reduceMotion && !viewRef.current.focused;
    });

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.96, 0.985, 96),
      new THREE.MeshBasicMaterial({ color: "#b79cff", side: THREE.DoubleSide, transparent: true, opacity: 0.6 }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);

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

    type LayerNode = {
      slug: string;
      group: THREE.Group;
      box: THREE.Box3;
      materials: { material: THREE.Material & { opacity: number; transparent: boolean }; opacity: number }[];
    };
    let nodes: LayerNode[] = [];
    let disposed = false;
    // Tween bookkeeping, advanced in the animation loop.
    let tween: {
      start: number;
      duration: number;
      fromCam: THREE.Vector3;
      toCam: THREE.Vector3;
      fromTarget: THREE.Vector3;
      toTarget: THREE.Vector3;
      fromY: number[];
      toY: number[];
      fromOpacity: number[];
      toOpacity: number[];
    } | null = null;
    let homeCam = new THREE.Vector3();
    let homeTarget = new THREE.Vector3();

    const layerY = (index: number, exploded: boolean) =>
      exploded ? Math.max(0, index - 1) * EXPLODE_STEP : 0;

    const applyView = (next: ViewState) => {
      if (!nodes.length) return;
      const toY = nodes.map((_, i) => layerY(i, next.exploded));
      const toOpacity = nodes.map((node) =>
        next.focused && node.slug !== next.focused ? 0.12 : 1,
      );
      let toCam = homeCam.clone();
      let toTarget = homeTarget.clone();
      if (next.focused) {
        const index = nodes.findIndex((n) => n.slug === next.focused);
        const node = nodes[index];
        const centre = node.box.getCenter(new THREE.Vector3());
        centre.y += toY[index];
        const size = node.box.getSize(new THREE.Vector3());
        const radius = Math.max(size.x, size.z, size.y * 2);
        // Frame from front-right-above: the open dollhouse side.
        toTarget = centre;
        toCam = centre.clone().add(new THREE.Vector3(radius * 0.95, radius * 0.75, radius * 1.15));
        controls.minDistance = 2;
        controls.maxDistance = 160;
      } else {
        controls.minDistance = 8;
        controls.maxDistance = 160;
      }
      controls.autoRotate = !reduceMotion && !next.focused;
      tween = {
        start: performance.now(),
        duration: reduceMotion ? 0 : 650,
        fromCam: camera.position.clone(),
        toCam,
        fromTarget: controls.target.clone(),
        toTarget,
        fromY: nodes.map((n) => n.group.position.y),
        toY,
        fromOpacity: nodes.map((n) => n.materials[0]?.material.opacity ?? 1),
        toOpacity,
      };
    };
    applyRef.current = applyView;

    const loader = new GLTFLoader();
    Promise.all(layers.map((layer) => loader.loadAsync(layer.glb)))
      .then((gltfs) => {
        if (disposed) return;
        const root = new THREE.Group();
        nodes = gltfs.map((gltf, i) => {
          const group = new THREE.Group();
          group.name = layers[i].slug;
          group.add(gltf.scene);
          const materials: LayerNode["materials"] = [];
          gltf.scene.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              obj.userData.layerSlug = layers[i].slug;
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              // Clone so fading one floor never fades another sharing a material.
              const cloned = mats.map((m) => {
                const copy = m.clone() as THREE.Material & { opacity: number; transparent: boolean };
                materials.push({ material: copy, opacity: copy.opacity });
                return copy;
              });
              obj.material = Array.isArray(obj.material) ? cloned : cloned[0];
            }
          });
          root.add(group);
          return { slug: layers[i].slug, group, box: new THREE.Box3(), materials };
        });
        // Centre the whole stack once from the combined bbox; layers keep
        // their world offsets relative to each other.
        const combined = new THREE.Box3();
        nodes.forEach((node) => {
          node.box.setFromObject(node.group);
          combined.union(node.box);
        });
        const centre = combined.getCenter(new THREE.Vector3());
        root.position.set(-centre.x, -combined.min.y, -centre.z);
        nodes.forEach((node) => {
          node.box.translate(root.position);
        });
        scene.add(root);
        const size = combined.getSize(new THREE.Vector3());
        ring.scale.setScalar(Math.max(size.x, size.z) * 0.72);
        homeTarget = new THREE.Vector3(0, size.y * 0.32, 0);
        homeCam = new THREE.Vector3(size.x * 1.05, size.y * 1.15, size.x * 1.25);
        camera.position.copy(homeCam);
        controls.target.copy(homeTarget);
        controls.minDistance = 8;
        controls.maxDistance = 160;
        setStatus("ready");
        applyView(viewRef.current);
      })
      .catch(() => {
        if (!disposed) setStatus("error");
      });

    // Click (not drag) a floor to focus it; click empty space to go back.
    const raycaster = new THREE.Raycaster();
    let downAt: { x: number; y: number } | null = null;
    const onPointerDown = (event: PointerEvent) => {
      downAt = { x: event.clientX, y: event.clientY };
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!downAt || !nodes.length) return;
      const moved = Math.hypot(event.clientX - downAt.x, event.clientY - downAt.y);
      downAt = null;
      if (moved >= 5) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const pointer = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(nodes.map((n) => n.group), true);
      const slug = hits[0]?.object.userData.layerSlug as string | undefined;
      const current = viewRef.current;
      if (slug && slug !== current.focused) {
        update({ ...current, focused: slug });
      } else if (!slug && current.focused) {
        update({ ...current, focused: null });
      }
    };
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && viewRef.current.focused) {
        update({ ...viewRef.current, focused: null });
      }
    };
    window.addEventListener("keydown", onKeyDown);

    renderer.setAnimationLoop(() => {
      if (tween) {
        const t = tween.duration === 0 ? 1 : Math.min(1, (performance.now() - tween.start) / tween.duration);
        const e = easeInOutCubic(t);
        camera.position.lerpVectors(tween.fromCam, tween.toCam, e);
        controls.target.lerpVectors(tween.fromTarget, tween.toTarget, e);
        nodes.forEach((node, i) => {
          node.group.position.y = THREE.MathUtils.lerp(tween!.fromY[i], tween!.toY[i], e);
          const opacity = THREE.MathUtils.lerp(tween!.fromOpacity[i], tween!.toOpacity[i], e);
          node.materials.forEach(({ material, opacity: base }) => {
            material.opacity = base * opacity;
            material.transparent = opacity < 1;
            material.depthWrite = opacity >= 1;
          });
        });
        if (t >= 1) tween = null;
      }
      controls.update();
      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      applyRef.current = null;
      observer.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      renderer.setAnimationLoop(null);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
          materials.forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      stage.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- layers are static per asset
  }, []);

  const focusedLayer = layers.find((layer) => layer.slug === view.focused);

  return (
    <div className="relative">
      <div
        ref={stageRef}
        role="img"
        aria-label={`Interactive 3D view of ${name}, one model per floor. Click a floor to zoom into it, drag to orbit, scroll to zoom.`}
        className="h-80 w-full cursor-grab touch-none overflow-hidden rounded-lg border bg-[radial-gradient(ellipse_at_50%_35%,#241b33_0%,#100e16_72%)] active:cursor-grabbing sm:h-96 [&>canvas]:block"
      />
      {status !== "ready" && (
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-heading text-muted-foreground">
          {status === "loading" ? "Building the house, floor by floor…" : "The house could not be loaded. Reload to try again."}
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="House floors">
        <button
          type="button"
          aria-pressed={!view.focused}
          onClick={() => update({ ...view, focused: null })}
          className={cn(
            "rounded-md border px-3 py-1.5 font-heading text-sm transition-colors",
            !view.focused ? "bg-ribbon text-white" : "text-muted-foreground hover:bg-accent hover:text-foreground",
          )}
        >
          Whole house
        </button>
        {layers.map((layer) => (
          <button
            key={layer.slug}
            type="button"
            aria-pressed={view.focused === layer.slug}
            onClick={() => update({ ...view, focused: view.focused === layer.slug ? null : layer.slug })}
            className={cn(
              "rounded-md border px-3 py-1.5 font-heading text-sm transition-colors",
              view.focused === layer.slug
                ? "bg-ribbon text-white"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {layer.label}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={view.exploded}
          onClick={() => update({ ...view, exploded: !view.exploded })}
          className={cn(
            "ml-auto rounded-md border px-3 py-1.5 font-heading text-sm transition-colors",
            view.exploded ? "bg-ribbon text-white" : "text-muted-foreground hover:bg-accent hover:text-foreground",
          )}
        >
          {view.exploded ? "Stack it back" : "Pull apart"}
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground" aria-live="polite">
        {focusedLayer
          ? `${focusedLayer.label} — ${focusedLayer.detail}. Click empty space or press Esc to go back.`
          : "Click a floor to zoom into it · drag to orbit · scroll to zoom"}
      </p>
    </div>
  );
}
