"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// One stage, one prop at a time. The setup follows Toni's slime-world
// playground (three.js, OrbitControls, GLTFLoader, hemisphere + key light,
// a ring under the model, slow auto-rotate that respects reduced motion),
// recoloured to kq's purple / black / grey.
export function ModelViewer({ glb, name }: { glb: string; name: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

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
    keyLight.position.set(-4, 8, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight("#b79cff", 1.1);
    rimLight.position.set(5, 3, -6);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 100);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.autoRotate = !reduceMotion;
    controls.autoRotateSpeed = 1.4;
    // A grab pauses the turntable; it resumes when the visitor lets go.
    controls.addEventListener("start", () => (controls.autoRotate = false));
    controls.addEventListener("end", () => (controls.autoRotate = !reduceMotion));

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.92, 0.97, 64),
      new THREE.MeshBasicMaterial({ color: "#b79cff", side: THREE.DoubleSide, transparent: true, opacity: 0.75 }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.002;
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

    let disposed = false;
    let model: THREE.Object3D | null = null;
    new GLTFLoader()
      .loadAsync(glb)
      .then((gltf) => {
        if (disposed) return;
        model = gltf.scene;
        // Sculta exports Z-up with the base at z=0; glTF is Y-up, and the
        // exporter already converts, so just centre on the ring and frame it.
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const centre = box.getCenter(new THREE.Vector3());
        model.position.x -= centre.x;
        model.position.z -= centre.z;
        model.position.y -= box.min.y;
        const radius = Math.max(size.x, size.y, size.z);
        ring.scale.setScalar(radius * 0.85);
        controls.target.set(0, size.y * 0.45, 0);
        camera.position.set(radius * 1.7, size.y * 0.95, radius * 2.1);
        controls.minDistance = radius * 0.9;
        controls.maxDistance = radius * 6;
        scene.add(model);
        setStatus("ready");
      })
      .catch(() => {
        if (!disposed) setStatus("error");
      });

    renderer.setAnimationLoop(() => {
      controls.update();
      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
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
      renderer.dispose();
      stage.removeChild(renderer.domElement);
    };
  }, [glb]);

  return (
    <div className="relative">
      <div
        ref={stageRef}
        role="img"
        aria-label={`Interactive 3D view of the ${name} model. Drag to orbit, scroll to zoom.`}
        className="h-80 w-full cursor-grab touch-none overflow-hidden rounded-lg border bg-[radial-gradient(ellipse_at_50%_35%,#241b33_0%,#100e16_72%)] active:cursor-grabbing sm:h-96 [&>canvas]:block"
      />
      {status !== "ready" && (
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-heading text-muted-foreground">
          {status === "loading" ? `Summoning the ${name.toLowerCase()}…` : "The model could not be loaded. Reload to try again."}
        </p>
      )}
      <p className="mt-2 text-center text-xs text-muted-foreground">Drag to orbit · scroll to zoom · it turns on its own until you grab it</p>
    </div>
  );
}
