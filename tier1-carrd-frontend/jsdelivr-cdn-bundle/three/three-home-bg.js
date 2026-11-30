// Landing/Home Interactive 3D Background with Instant WebP Poster Fallback
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { shouldAutoUpgrade3D, claimContextSlot, releaseContextSlot } from "./three-capability-gate.js";

export async function mountHomeBackground(sceneConfig = {}) {
  const existing = document.getElementById("cs-home-bg-stage");
  if (existing) existing.remove();

  const stage = document.createElement("div");
  stage.id = "cs-home-bg-stage";
  stage.setAttribute("aria-hidden", "true");

  if (sceneConfig.fallback_poster_url) {
    const poster = document.createElement("img");
    poster.className = "cs-bg-poster";
    poster.src = sceneConfig.fallback_poster_url;
    poster.alt = "";
    poster.decoding = "async";
    poster.fetchPriority = "high";
    stage.appendChild(poster);
  }

  document.body.prepend(stage);

  if (sceneConfig.enabled === false || !shouldAutoUpgrade3D()) {
    return { dispose: () => stage.remove() };
  }

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power"
  });
  const maxDpr = Number(sceneConfig.max_dpr || 1.5);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = Number(sceneConfig.exposure || 1.15);
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camCfg = sceneConfig.camera || {};
  const camera = new THREE.PerspectiveCamera(
    Number(camCfg.fov || 42),
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    100
  );
  camera.position.set(
    Number(camCfg.x ?? 0),
    Number(camCfg.y ?? 0.3),
    Number(camCfg.z ?? 4.6)
  );

  // Studio 3-point lighting
  const lights = sceneConfig.lights || {};
  const ambient = new THREE.AmbientLight(lights.ambient_color || "#1e293b", Number(lights.ambient_intensity ?? 1.4));
  const keyLight = new THREE.DirectionalLight(lights.key_color || "#2dd4bf", Number(lights.key_intensity ?? 2.4));
  keyLight.position.set(3.5, 4.5, 4);
  const rimLight = new THREE.DirectionalLight(lights.rim_color || "#38bdf8", Number(lights.rim_intensity ?? 1.6));
  rimLight.position.set(-4, -2, -3);
  scene.add(ambient, keyLight, rimLight);

  const pivot = new THREE.Group();
  scene.add(pivot);

  let disposed = false;
  let paused = false;
  let rafId = 0;
  let warmFrames = 0;
  let pointerX = 0;
  let pointerY = 0;

  const controller = {
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("carrd:three:home-visibility", onVisibilityHook);
      document.removeEventListener("visibilitychange", onTabVisibility);
      releaseContextSlot(controller);
      renderer.dispose();
      renderer.domElement.remove();
    }
  };

  claimContextSlot(controller);

  // Restore WebP fallback immediately if GPU context is lost
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    renderer.domElement.classList.remove("is-ready");
    controller.dispose();
  });

  if (sceneConfig.mode === "GlbEnvironment" && sceneConfig.glb_url) {
    try {
      const loader = new GLTFLoader();
      const draco = new DRACOLoader();
      draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
      loader.setDRACOLoader(draco);
      loader.setMeshoptDecoder(MeshoptDecoder);

      const gltf = await loader.loadAsync(sceneConfig.glb_url);
      if (disposed) return controller;

      const box = new THREE.Box3().setFromObject(gltf.scene);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const scale = 2.4 / maxDim;
      gltf.scene.scale.setScalar(scale);
      gltf.scene.position.sub(center.multiplyScalar(scale));
      pivot.add(gltf.scene);
    } catch (err) {
      console.warn("[ThreeHomeBg] GLB load failed, falling back to procedural sculpture:", err);
      addProceduralSculpture(pivot, sceneConfig);
    }
  } else {
    addProceduralSculpture(pivot, sceneConfig);
  }

  function onResize() {
    if (disposed) return;
    camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function onPointerMove(e) {
    pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    pointerY = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
  }

  function onVisibilityHook(e) {
    paused = e.detail?.active === false;
  }

  function onTabVisibility() {
    paused = document.hidden;
  }

  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("carrd:three:home-visibility", onVisibilityHook);
  document.addEventListener("visibilitychange", onTabVisibility);

  const rotSpeed = Number(sceneConfig.rotation_speed ?? 0.22);
  const parallax = Number(sceneConfig.pointer_parallax ?? 0.35);
  const targetFps = Math.min(Math.max(Number(sceneConfig.target_fps || 60), 24), 60);
  const frameIntervalMs = 1000 / targetFps;
  let lastRenderTime = 0;

  function animate(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (paused || now - lastRenderTime < frameIntervalMs) return;
    lastRenderTime = now;

    const t = now * 0.001;
    pivot.rotation.y = t * rotSpeed + pointerX * parallax;
    pivot.rotation.x += (pointerY * parallax * 0.5 - pivot.rotation.x) * 0.05;

    renderer.render(scene, camera);

    if (warmFrames < 2) {
      warmFrames += 1;
      if (warmFrames === 2) {
        renderer.domElement.classList.add("is-ready");
      }
    }
  }

  rafId = requestAnimationFrame(animate);
  return controller;
}

function addProceduralSculpture(group, cfg) {
  const geom = new THREE.IcosahedronGeometry(1.35, 3);
  const mat = new THREE.MeshPhysicalMaterial({
    color: cfg.primary_color || "#0f766e",
    emissive: cfg.emissive_color || "#042f2e",
    roughness: 0.28,
    metalness: 0.65,
    wireframe: Boolean(cfg.wireframe)
  });
  const mesh = new THREE.Mesh(geom, mat);
  group.add(mesh);
}
