// Live Three.js 0.186.1 Editor, .GLB Budget Validator & WebP/LQIP Fallback Generator
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export const MAX_PRODUCT_GLB_BYTES = 800 * 1024; // 800 KB strict budget
export const MAX_BG_GLB_BYTES = 1200 * 1024;     // 1.2 MB strict budget

export function createStudio3DViewport(containerEl, options = {}) {
  const width = Math.max(containerEl.clientWidth, 320);
  const height = Math.max(containerEl.clientHeight, 260);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true // Required for 1-click WebP poster snapshot capture
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  containerEl.innerHTML = "";
  containerEl.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.05, 100);
  camera.position.set(0, 0.45, 3.6);

  const ambient = new THREE.AmbientLight("#1e293b", 1.5);
  const keyLight = new THREE.DirectionalLight("#2dd4bf", 2.4);
  keyLight.position.set(3.5, 4.5, 4);
  const rimLight = new THREE.DirectionalLight("#38bdf8", 1.5);
  rimLight.position.set(-3.5, -1.5, -3);
  scene.add(ambient, keyLight, rimLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  const pivot = new THREE.Group();
  scene.add(pivot);

  if (options.defaultProcedural) {
    setProceduralMesh("#0f766e", true);
  }

  function setProceduralMesh(primaryColor = "#0f766e", wireframe = true) {
    clearPivot();
    const geom = new THREE.IcosahedronGeometry(1.3, 3);
    const mat = new THREE.MeshPhysicalMaterial({
      color: primaryColor,
      emissive: "#042f2e",
      roughness: 0.28,
      metalness: 0.65,
      wireframe
    });
    pivot.add(new THREE.Mesh(geom, mat));
  }

  function clearPivot() {
    while (pivot.children.length > 0) {
      pivot.remove(pivot.children[0]);
    }
  }

  async function loadGlbArrayBuffer(arrayBuffer) {
    const loader = new GLTFLoader();
    const gltf = await new Promise((resolve, reject) => {
      loader.parse(arrayBuffer, "", resolve, reject);
    });
    clearPivot();
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 2.0 / Math.max(size.x, size.y, size.z, 0.001);
    gltf.scene.scale.setScalar(scale);
    gltf.scene.position.sub(center.multiplyScalar(scale));
    pivot.add(gltf.scene);
  }

  function captureFallbackPosterPair() {
    renderer.render(scene, camera);
    const posterWebpDataUrl = renderer.domElement.toDataURL("image/webp", 0.84);

    // Create tiny 24x15 LQIP blur placeholder (< 1 KB)
    const tiny = document.createElement("canvas");
    tiny.width = 24;
    tiny.height = 15;
    const ctx = tiny.getContext("2d");
    ctx.drawImage(renderer.domElement, 0, 0, 24, 15);
    const lqipDataUrl = tiny.toDataURL("image/webp", 0.45);

    return { posterWebpDataUrl, lqipDataUrl };
  }

  let rotSpeed = 0;
  function setAutoRotateSpeed(speed) {
    rotSpeed = Number(speed || 0);
  }

  function setColors(primaryHex, keyHex) {
    if (keyHex) keyLight.color.set(keyHex);
    pivot.traverse((node) => {
      if (node.isMesh && node.material && node.material.color && primaryHex) {
        node.material.color.set(primaryHex);
      }
    });
  }

  let rafId = 0;
  function loop() {
    rafId = requestAnimationFrame(loop);
    if (rotSpeed !== 0) pivot.rotation.y += rotSpeed * 0.016;
    controls.update();
    renderer.render(scene, camera);
  }
  loop();

  return {
    loadGlbArrayBuffer,
    setProceduralMesh,
    setAutoRotateSpeed,
    setColors,
    captureFallbackPosterPair,
    dispose: () => cancelAnimationFrame(rafId)
  };
}

export async function inspectAndValidateGlbFile(file, maxBytes = MAX_PRODUCT_GLB_BYTES) {
  const buffer = await file.arrayBuffer();
  const view = new DataView(buffer);
  const magic = buffer.byteLength >= 12 ? view.getUint32(0, true) : 0;
  if (magic !== 0x46546c67) {
    throw new Error("Invalid .glb binary header (expected glTF magic 0x46546C67).");
  }
  const withinBudget = buffer.byteLength <= maxBytes;
  return {
    buffer,
    byteLength: buffer.byteLength,
    kb: (buffer.byteLength / 1024).toFixed(1),
    withinBudget,
    budgetKb: (maxBytes / 1024).toFixed(0)
  };
}

export async function optimizeImageFileToWebpAndLqip(file, maxWidth = 960) {
  const bitmap = await createImageBitmap(file);
  const ratio = Math.min(1, maxWidth / Math.max(bitmap.width, 1));
  const targetW = Math.max(1, Math.round(bitmap.width * ratio));
  const targetH = Math.max(1, Math.round(bitmap.height * ratio));

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, targetW, targetH);
  const posterWebpDataUrl = canvas.toDataURL("image/webp", 0.84);

  const lqipCanvas = document.createElement("canvas");
  lqipCanvas.width = 24;
  lqipCanvas.height = Math.max(1, Math.round(24 * (targetH / targetW)));
  lqipCanvas.getContext("2d").drawImage(bitmap, 0, 0, lqipCanvas.width, lqipCanvas.height);
  const lqipDataUrl = lqipCanvas.toDataURL("image/webp", 0.45);

  return { posterWebpDataUrl, lqipDataUrl, width: targetW, height: targetH };
}
