import * as THREE from './three.module.min.js';
import { GLTFLoader } from './GLTFLoader.js';

console.log('MOAI MODULE LOADED');

let model = null;
let baseRotY = 0;
let baseRotX = 0;

// ===============================
// ROTATION (ONLY LEFT / RIGHT)
// ===============================

let targetRotY = 0;
let currentRotY = 0;

const container = document.getElementById('moai-3d');
if (!container) {
  console.error('Container #moai-3d not found');
}

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);
camera.position.set(0, 0, 3.5);

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

// ===============================
// LIGHTS
// ===============================

// ===============================
// CINEMATIC WARM LIGHTING
// ===============================

const warmColor = 0xffffff;

// Soft ambient (warm)
scene.add(new THREE.AmbientLight(warmColor, 0.7));

// Key light (main warm light)
const keyLight = new THREE.DirectionalLight(warmColor, 5);
keyLight.position.set(3, 4, 2);
scene.add(keyLight);

// Fill light (cooler + softer to keep contrast)
const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
fillLight.position.set(-3, 2, 2);
scene.add(fillLight);

// Rim / back light (slightly warm for stone edge)
const rimLight = new THREE.DirectionalLight(warmColor, 1);
rimLight.position.set(0, 3, -4);
scene.add(rimLight);

// Hemisphere (subtle)
const hemi = new THREE.HemisphereLight(0xffffff, 0x222222, 0.25);
scene.add(hemi);

// ===============================
// LOAD MODEL
// ===============================

const loader = new GLTFLoader();

loader.load(
  '/wp-content/uploads/moai/animal_crossing_new_horizons_moai_statue.glb',
  (gltf) => {
    console.log('GLB LOADED');

    model = gltf.scene;
    scene.add(model);
    // FIX INITIAL FACING DIRECTION
    baseRotY = Math.PI * 0.25; // ← чаще всего Moai смотрят "назад"
    model.rotation.y = baseRotY;

    baseRotX = 0.2;         
    model.rotation.x = baseRotX;

    // AUTO CENTER + SCALE
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    model.position.sub(center);
    model.position.y -= size.y * 1.1;

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 2.5 / maxDim;
    model.scale.setScalar(scale);

    camera.lookAt(0, 0, 0);

    console.log('Model size:', size);

    animate();
  },
  undefined,
  (err) => console.error('GLB ERROR', err)
);

// ===============================
// POINTER (MOUSE + TOUCH) — ONLY Y
// ===============================

function onPointerMove(x) {
  const nx = (x / window.innerWidth) * 2 - 1;

  // ограничиваем поворот, чтобы не "отрывалась"
  targetRotY = nx * 0.4; // ~ +-23°
}

// MOUSE
window.addEventListener('mousemove', (e) => {
  onPointerMove(e.clientX);
});

// TOUCH
window.addEventListener(
  'touchmove',
  (e) => {
    if (e.touches.length > 0) {
      const t = e.touches[0];
      onPointerMove(t.clientX);
    }
  },
  { passive: true }
);

// ===============================
// ANIMATE
// ===============================

function animate() {
  requestAnimationFrame(animate);

  if (model) {
    // smooth easing
    currentRotY += (targetRotY - currentRotY) * 0.08;

    model.rotation.y = baseRotY + currentRotY;
  }

  renderer.render(scene, camera);
}

// ===============================
// RESIZE
// ===============================

window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  camera.aspect = container.clientWidth / container.clientHeight;
  renderer.setSize(container.clientWidth, container.clientHeight);
});
