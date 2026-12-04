import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js";

gsap.registerPlugin(ScrollTrigger);

const canvas = document.querySelector("#webgl");
const isMobile = window.matchMedia("(max-width: 700px)").matches;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x07080a, 0.055);

const camera = new THREE.PerspectiveCamera(isMobile ? 48 : 42, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0, 7.8);

const renderer = new THREE.WebGLRenderer({
  canvas, alpha: true, antialias: !isMobile, powerPreference: "high-performance"
});
renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const sculpture = new THREE.Group();
scene.add(sculpture);

const chrome = new THREE.MeshPhysicalMaterial({
  color: 0xb8c0ca, metalness: 0.92, roughness: 0.16,
  clearcoat: 1, clearcoatRoughness: 0.12
});
const darkChrome = new THREE.MeshPhysicalMaterial({
  color: 0x343b45, metalness: 0.96, roughness: 0.24,
  clearcoat: 0.8, clearcoatRoughness: 0.2
});
const pearl = new THREE.MeshStandardMaterial({
  color: 0xe4e7eb, metalness: 0.78, roughness: 0.3
});

const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.08, 0.32, 220, 32, 2, 5), chrome);
sculpture.add(knot);
const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 2), darkChrome);
sculpture.add(inner);

const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.018, 12, 180), pearl);
ringA.rotation.set(1.05, 0.25, 0.35);
sculpture.add(ringA);
const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 10, 180), darkChrome);
ringB.rotation.set(0.3, 1.15, -0.45);
sculpture.add(ringB);

const shards = new THREE.Group();
const shardGeo = new THREE.OctahedronGeometry(0.12, 0);
for (let i = 0; i < (isMobile ? 18 : 34); i++) {
  const shard = new THREE.Mesh(shardGeo, i % 3 ? darkChrome : pearl);
  const angle = (i / 34) * Math.PI * 2;
  const radius = 2.35 + Math.random() * 1.15;
  shard.position.set(Math.cos(angle) * radius, (Math.random() - 0.5) * 3.4, Math.sin(angle) * radius * 0.45);
  shard.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
  shard.scale.setScalar(0.55 + Math.random() * 1.5);
  shards.add(shard);
}
scene.add(shards);

const ambient = new THREE.AmbientLight(0x8995a7, 0.8);
scene.add(ambient);
const key = new THREE.PointLight(0xffffff, 85, 30);
key.position.set(3.5, 4, 6);
scene.add(key);
const rim = new THREE.PointLight(0x9eacc4, 100, 25);
rim.position.set(-4, -1.5, -3);
scene.add(rim);
const lower = new THREE.PointLight(0xffffff, 32, 18);
lower.position.set(0, -4, 3);
scene.add(lower);

const starCount = isMobile ? 350 : 750;
const starPositions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  starPositions[i * 3] = (Math.random() - 0.5) * 22;
  starPositions[i * 3 + 1] = (Math.random() - 0.5) * 15;
  starPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
}
const starGeometry = new THREE.BufferGeometry();
starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0x9da7b5, size: 0.018, transparent: true, opacity: 0.65 }));
scene.add(stars);

const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
window.addEventListener("pointermove", (event) => {
  pointer.targetX = (event.clientX / innerWidth - 0.5) * 2;
  pointer.targetY = (event.clientY / innerHeight - 0.5) * 2;
}, { passive: true });

const sceneStates = {
  hero: { x: 1.55, y: 0.05, z: 0, scale: 1, cameraZ: 7.8, cameraY: 0 },
  vision: { x: -1.65, y: -0.15, z: -0.4, scale: 1.22, cameraZ: 7.1, cameraY: 0.1 },
  craft: { x: 1.6, y: 0.2, z: -0.55, scale: 0.84, cameraZ: 8.8, cameraY: -0.1 },
  projects: { x: -1.6, y: -0.2, z: 0.2, scale: 1.12, cameraZ: 7.5, cameraY: 0 },
  contact: { x: 0, y: 0, z: 0, scale: 0.68, cameraZ: 9.5, cameraY: 0 }
};

function setSceneState(name, immediate = false) {
  const state = sceneStates[name];
  if (!state) return;
  const duration = immediate ? 0 : 1.35;
  gsap.to(sculpture.position, { x: state.x, y: state.y, z: state.z, duration, ease: "power3.inOut", overwrite: true });
  gsap.to(sculpture.scale, { x: state.scale, y: state.scale, z: state.scale, duration, ease: "power3.inOut", overwrite: true });
  gsap.to(camera.position, { z: state.cameraZ, y: state.cameraY, duration, ease: "power3.inOut", overwrite: true });
}

document.querySelectorAll("[data-scene]").forEach((section) => {
  ScrollTrigger.create({
    trigger: section,
    start: "top 55%",
    end: "bottom 45%",
    onEnter: () => setSceneState(section.dataset.scene),
    onEnterBack: () => setSceneState(section.dataset.scene)
  });
});

// A continuous, scrubbed rotation makes the sculpture feel tied to the page.
gsap.to(sculpture.rotation, {
  y: Math.PI * 2.1,
  x: Math.PI * 0.7,
  ease: "none",
  scrollTrigger: { trigger: "main", start: "top top", end: "bottom bottom", scrub: 1.4 }
});
gsap.to(ringA.rotation, {
  z: Math.PI * 1.5,
  x: "+=1.2",
  ease: "none",
  scrollTrigger: { trigger: "main", start: "top top", end: "bottom bottom", scrub: 1.8 }
});
gsap.to(ringB.rotation, {
  y: "-=2.2",
  z: "+=1.1",
  ease: "none",
  scrollTrigger: { trigger: "main", start: "top top", end: "bottom bottom", scrub: 2 }
});

// Text and content reveal choreography.
gsap.utils.toArray(".reveal").forEach((element) => {
  gsap.fromTo(element, { y: 38, opacity: 0 }, {
    y: 0, opacity: 1, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: element, start: "top 86%", once: true }
  });
});
gsap.utils.toArray(".craft-grid article").forEach((element, index) => {
  gsap.from(element, {
    y: 35, opacity: 0, duration: 0.8, delay: index * 0.12, ease: "power3.out",
    scrollTrigger: { trigger: ".craft-grid", start: "top 82%", once: true }
  });
});
gsap.from(".project-list a", {
  x: -35, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power3.out",
  scrollTrigger: { trigger: ".project-list", start: "top 82%", once: true }
});

const pageProgress = document.querySelector("#page-progress");
gsap.to(pageProgress, {
  width: "100%", ease: "none",
  scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.2 }
});

const cursor = document.querySelector("#cursor");
if (matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.22, ease: "power2.out" });
    cursor.classList.add("visible");
  });
  document.addEventListener("pointerleave", () => cursor.classList.remove("visible"));
}

// Mobile nav.
const menuButton = document.querySelector("#menu-button");
const mobileMenu = document.querySelector("#mobile-menu");
menuButton.addEventListener("click", () => {
  const opened = mobileMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.querySelector("#year").textContent = new Date().getFullYear();

let clock = new THREE.Clock();
function render() {
  requestAnimationFrame(render);
  const delta = Math.min(clock.getDelta(), 0.04);
  const elapsed = clock.elapsedTime;
  pointer.x += (pointer.targetX - pointer.x) * 0.035;
  pointer.y += (pointer.targetY - pointer.y) * 0.035;
  if (!reducedMotion) {
    sculpture.rotation.y += delta * 0.055;
    sculpture.rotation.x += delta * 0.018;
    sculpture.position.y += Math.sin(elapsed * 0.65) * 0.0008;
    shards.rotation.y -= delta * 0.018;
    stars.rotation.y = elapsed * 0.004;
  }
  sculpture.rotation.y += pointer.x * 0.0009;
  camera.position.x += (pointer.x * 0.18 - camera.position.x) * 0.018;
  camera.position.y += (-pointer.y * 0.12 - camera.position.y) * 0.018;
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}
render();

window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 2));
  ScrollTrigger.refresh();
});

// Preloader: progress is simulated so the experience never hangs on a slow CDN.
gsap.to("#load-progress", { width: "100%", duration: 1.05, ease: "power2.inOut", onComplete: () => {
  document.querySelector("#preloader").classList.add("done");
  setSceneState("hero", true);
}});
setTimeout(() => document.querySelector("#preloader").classList.add("done"), 2600);
