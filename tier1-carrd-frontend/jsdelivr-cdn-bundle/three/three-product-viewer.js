// Interactive Product .GLB Viewer with Instant WebP Fallback Poster & Swatch Switching
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import {
  shouldAutoUpgrade3D,
  claimContextSlot,
  releaseContextSlot,
  observeElementVisibility
} from "./three-capability-gate.js";

export function attachProduct3DViewer(stageEl, options = {}) {
  const { glbUrl, autoLoad = true, onStatus } = options;
  if (!stageEl || !glbUrl) return { loadNow: () => {}, setTint: () => {}, dispose: () => {} };

  let disposed = false;
  let loaded = false;
  let renderer = null;
  let rafId = 0;
  let loadedScene = null;

  const controller = {
    async loadNow() {
      if (disposed || loaded) return;
      loaded = true;
      if (typeof onStatus === "function") onStatus("Loading 3D…");

      claimContextSlot(controller);

      const width = Math.max(stageEl.clientWidth, 240);
      const height = Math.max(stageEl.clientHeight, 180);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      stageEl.appendChild(renderer.domElement);

      renderer.domElement.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        renderer.domElement.classList.remove("is-ready");
        if (typeof onStatus === "function") onStatus("2D Poster (WebGL Paused)");
        controller.dispose();
      });

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.05, 100);
      camera.position.set(0, 0.6, 2.8);

      const hemi = new THREE.HemisphereLight("#e0f2fe", "#0f172a", 1.5);
      const key = new THREE.DirectionalLight("#ffffff", 2.2);
      key.position.set(3, 4, 4);
      const rim = new THREE.DirectionalLight("#2dd4bf", 1.2);
      rim.position.set(-3, 1, -3);
      scene.add(hemi, key, rim);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.minDistance = 1.2;
      controls.maxDistance = 6.5;

      try {
        const loader = new GLTFLoader();
        const draco = new DRACOLoader();
        draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
        loader.setDRACOLoader(draco);
        loader.setMeshoptDecoder(MeshoptDecoder);

        const gltf = await loader.loadAsync(glbUrl);
        if (disposed) return;

        loadedScene = gltf.scene;
        const box = new THREE.Box3().setFromObject(loadedScene);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const scale = 1.65 / Math.max(size.x, size.y, size.z, 0.001);
        loadedScene.scale.setScalar(scale);
        loadedScene.position.sub(center.multiplyScalar(scale));
        scene.add(loadedScene);

        const ro = new ResizeObserver(() => {
          if (disposed || !renderer) return;
          const w = Math.max(stageEl.clientWidth, 1);
          const h = Math.max(stageEl.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
        ro.observe(stageEl);

        let frames = 0;
        const tick = () => {
          if (disposed || !renderer) {
            ro.disconnect();
            return;
          }
          rafId = requestAnimationFrame(tick);
          controls.update();
          renderer.render(scene, camera);
          if (frames < 2) {
            frames += 1;
            if (frames === 2) {
              renderer.domElement.classList.add("is-ready");
              if (typeof onStatus === "function") onStatus("Interactive 3D");
            }
          }
        };
        rafId = requestAnimationFrame(tick);
      } catch (err) {
        console.warn("[Product3DViewer] GLB failed, keeping WebP poster:", err);
        if (typeof onStatus === "function") onStatus("2D Fallback Active");
        controller.dispose();
      }
    },

    setTint(hexColor) {
      if (!loadedScene || !hexColor) return;
      loadedScene.traverse((node) => {
        if (node.isMesh && node.material && node.material.color) {
          node.material.color.set(hexColor);
        }
      });
    },

    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(rafId);
      releaseContextSlot(controller);
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
        renderer = null;
      }
    }
  };

  if (autoLoad && shouldAutoUpgrade3D()) {
    const unobserve = observeElementVisibility(stageEl, () => {
      controller.loadNow();
    });
    const origDispose = controller.dispose.bind(controller);
    controller.dispose = () => {
      unobserve();
      origDispose();
    };
  } else if (typeof onStatus === "function") {
    onStatus("2D Poster (Click 3D)");
  }

  return controller;
}
