// Editable, procedural Three.js laboratory scene. No external 3D model assets required.
// Adjust the values below to change the scene's palette, density, and motion.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js';

const CONFIG = {
  colors: { glass: 0x9bd5c5, water: 0x5bc9c1, accent: 0xb7e8d2, particle: 0xc6f5e1 },
  particleCount: 220,
  motion: 0.22,
  maxPixelRatio: 1.5,
  mobilePixelRatio: 1,
};

const host = document.querySelector('#parallax-scene');
if (!host || !('WebGLRenderingContext' in window)) throw new Error('WebGL is not supported.');

const css = document.createElement('style');
css.textContent = `
  #parallax-scene .three-stage{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;opacity:.94}
  #parallax-scene .three-stage canvas{display:block;width:100%;height:100%;}
  #parallax-scene .halo,#parallax-scene .ring{z-index:1;pointer-events:none}
  #parallax-scene .portrait-shell{z-index:3}
  #parallax-scene .specimen-label,#parallax-scene .data-chip,#parallax-scene .molecule{z-index:4}
  @media(max-width:680px){#parallax-scene .three-stage{opacity:.68}}
`;
document.head.append(css);

const stage = document.createElement('div');
stage.className = 'three-stage';
stage.setAttribute('aria-hidden', 'true');
const canvas = document.createElement('canvas');
canvas.setAttribute('aria-hidden', 'true');
stage.append(canvas);
host.prepend(stage);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
} catch (error) {
  stage.remove();
  throw error;
}

renderer.setClearColor(0x000000, 0);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 680 ? CONFIG.mobilePixelRatio : CONFIG.maxPixelRatio));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
camera.position.set(0, 0, 11.5);
scene.add(new THREE.HemisphereLight(0xc9f6e8, 0x0b201f, 2.1));
const keyLight = new THREE.PointLight(0x80e0cb, 34, 20, 2);
keyLight.position.set(-4, 3.2, 4);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0x80aeda, 25, 18, 2);
rimLight.position.set(4, -1.5, 3);
scene.add(rimLight);

const props = new THREE.Group();
scene.add(props);
const glassMaterial = new THREE.MeshPhysicalMaterial({ color: CONFIG.colors.glass, metalness: 0.05, roughness: 0.12, transmission: 0.72, thickness: 0.22, transparent: true, opacity: 0.48, side: THREE.DoubleSide, clearcoat: 1, clearcoatRoughness: 0.08 });
const edgeMaterial = new THREE.MeshStandardMaterial({ color: 0xbde9dd, metalness: 0.3, roughness: 0.2, transparent: true, opacity: 0.72 });
const liquidMaterial = new THREE.MeshPhysicalMaterial({ color: CONFIG.colors.water, roughness: 0.2, metalness: 0.12, transparent: true, opacity: 0.75, emissive: CONFIG.colors.water, emissiveIntensity: 0.14 });

function addBeaker(x, y, scale = 1, phase = 0) {
  const group = new THREE.Group();
  group.position.set(x, y, -0.4);
  group.scale.setScalar(scale);
  // Straight glass body, rim, measurement marks, and sample liquid.
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.43, 1.3, 32, 1, true), glassMaterial);
  group.add(body);
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.045, 32), edgeMaterial);
  bottom.position.y = -0.65;
  group.add(bottom);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.025, 8, 36), edgeMaterial);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.65;
  group.add(rim);
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.405, 0.405, 0.35, 32), liquidMaterial);
  liquid.position.y = -0.42;
  group.add(liquid);
  for (let i = 0; i < 4; i++) {
    const mark = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.012, 0.012), edgeMaterial);
    mark.position.set(-0.2, -0.28 + i * 0.19, 0.435);
    group.add(mark);
  }
  group.userData.phase = phase;
  props.add(group);
  return group;
}

function addFlask(x, y, scale = 1, phase = 0) {
  const group = new THREE.Group();
  group.position.set(x, y, -0.7);
  group.scale.setScalar(scale);
  const points = [new THREE.Vector2(0.12, 0.58), new THREE.Vector2(0.15, 0.24), new THREE.Vector2(0.22, 0.04), new THREE.Vector2(0.72, -0.55), new THREE.Vector2(0.8, -0.68), new THREE.Vector2(0.75, -0.73), new THREE.Vector2(0, -0.73)];
  const vessel = new THREE.Mesh(new THREE.LatheGeometry(points, 32), glassMaterial);
  group.add(vessel);
  const neckRim = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 8, 24), edgeMaterial);
  neckRim.rotation.x = Math.PI / 2;
  neckRim.position.y = 0.58;
  group.add(neckRim);
  const fluid = new THREE.Mesh(new THREE.SphereGeometry(0.49, 32, 20, 0, Math.PI * 2, 0.65, 1.8), liquidMaterial);
  fluid.scale.set(1, 0.63, 1);
  fluid.position.y = -0.25;
  group.add(fluid);
  group.userData.phase = phase;
  props.add(group);
  return group;
}

const vessels = [
  addBeaker(-3.05, 0.95, 0.9, 0.2),
  addFlask(3.05, 0.42, 0.95, 1.1),
  addBeaker(2.42, -1.95, 0.55, 2.1),
  addFlask(-2.78, -2.1, 0.56, 2.8),
];

// A suspended sampling vial at upper right.
const vial = new THREE.Group();
vial.position.set(2.35, 2.05, -0.2);
const vialBody = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.75, 24, 1, true), glassMaterial);
vial.add(vialBody);
const vialCap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.13, 24), new THREE.MeshStandardMaterial({ color: 0x9ed8c4, metalness: 0.38, roughness: 0.25 }));
vialCap.position.y = 0.43;
vial.add(vialCap);
const vialLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.25, 24), liquidMaterial);
vialLiquid.position.y = -0.19;
vial.add(vialLiquid);
props.add(vial);

// Fine rings give the composition a water-ripple / orbital laboratory motif.
const rippleGroup = new THREE.Group();
rippleGroup.position.set(0, -0.15, -1.8);
for (let i = 0; i < 4; i++) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45 + i * 0.22, 0.006, 5, 120), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x72bdb0 : 0xb1e5d1, transparent: true, opacity: 0.11 - i * 0.015 }));
  ring.rotation.x = Math.PI / 2.6;
  rippleGroup.add(ring);
}
scene.add(rippleGroup);

const particlePositions = new Float32Array(CONFIG.particleCount * 3);
for (let i = 0; i < CONFIG.particleCount; i++) {
  particlePositions[i * 3] = (Math.random() - 0.5) * 9.2;
  particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 6.8;
  particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 2.5 - 1.2;
}
const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
const particleMaterial = new THREE.PointsMaterial({ color: CONFIG.colors.particle, size: 0.023, transparent: true, opacity: 0.62, sizeAttenuation: true });
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

let targetX = 0;
let targetY = 0;
let pointerX = 0;
let pointerY = 0;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.addEventListener('pointermove', (event) => {
  if (event.pointerType === 'touch') return;
  const rect = host.getBoundingClientRect();
  targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
  targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
}, { passive: true });

function resize() {
  const width = Math.max(host.clientWidth, 1);
  const height = Math.max(host.clientHeight, 1);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.position.z = width < 500 ? 14.5 : width < 800 ? 12.8 : 11.5;
  camera.updateProjectionMatrix();
}
const resizeObserver = new ResizeObserver(resize);
resizeObserver.observe(host);
resize();

const clock = new THREE.Clock();
let frameId;
function animate() {
  frameId = requestAnimationFrame(animate);
  const time = clock.getElapsedTime();
  const speed = reducedMotion ? 0 : CONFIG.motion;
  pointerX += (targetX - pointerX) * 0.025;
  pointerY += (targetY - pointerY) * 0.025;
  props.rotation.y = pointerX * 0.055 + Math.sin(time * 0.16) * 0.018 * speed;
  props.rotation.x = -pointerY * 0.035;
  props.position.x = pointerX * 0.12;
  props.position.y = -pointerY * 0.08;
  vessels.forEach((vessel) => {
    vessel.rotation.y = Math.sin(time * 0.38 + vessel.userData.phase) * 0.12 * speed;
    vessel.position.y += Math.sin(time * 0.75 + vessel.userData.phase) * 0.0007 * speed;
  });
  vial.rotation.z = Math.sin(time * 0.35) * 0.07 * speed;
  rippleGroup.rotation.z = time * 0.025 * speed;
  rippleGroup.scale.setScalar(1 + Math.sin(time * 0.55) * 0.025 * speed);
  particles.rotation.y = time * 0.008 * speed + pointerX * 0.025;
  renderer.render(scene, camera);
}
animate();

// Pause rendering when the tab is hidden to save battery and GPU time.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) cancelAnimationFrame(frameId);
  else if (!reducedMotion) animate();
});
