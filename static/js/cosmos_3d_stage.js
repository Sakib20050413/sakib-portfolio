/**
 * cosmos_3d_stage.js — Hybrid Cosmos Studio × MoncyDev Scroll-Driven 3D Engine
 * Renders a studio-lit PBR 5-layer Hardware/AI Engineering Core with:
 *   - Real-time procedural copper-trace PCB normal/roughness canvas texture
 *   - PMREM RoomEnvironment metallic & sapphire-glass reflections (no heavy 15MB GLB lag)
 *   - Cursor-tracking damped inertia
 *   - Scroll-driven camera flight & 5-layer Exploded View synced to #hardware
 *   - Strict mobile optimization (DPR cap <= 1.5) & prefers-reduced-motion guard
 */

import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

(function bootCosmosStage() {
  const canvas = document.getElementById("cosmos-3d-canvas");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth < 768;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (err) {
    canvas.style.display = "none";
    return;
  }

  const maxDpr = isMobile ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();

  // Studio environment reflections (Apple / Cosmos Studio metallic sheen)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 46 : 36,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0.45, isMobile ? 8.8 : 7.0);

  // Studio 3-point lighting (warm key, cool rim, signal lime micro-accent)
  const ambient = new THREE.AmbientLight(0xdbe4ff, 0.45);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.8);
  keyLight.position.set(5, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xa8c4ff, 2.4);
  rimLight.position.set(-6, 4, -4);
  scene.add(rimLight);

  const accentLight = new THREE.PointLight(0xc8ff2e, 3.2, 16);
  accentLight.position.set(2.4, -1.2, 3.4);
  scene.add(accentLight);

  const warmLight = new THREE.PointLight(0xe89b3c, 2.4, 14);
  warmLight.position.set(-2.6, 2.2, 2.8);
  scene.add(warmLight);

  // Procedural PCB copper-trace canvas texture (zero external HTTP requests!)
  function buildPcbTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0a110e";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle precision grid
    ctx.strokeStyle = "rgba(200, 255, 46, 0.09)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    // Copper bus traces radiating from center silicon pad
    ctx.strokeStyle = "#b58338";
    ctx.lineWidth = 2.5;
    for (let k = 0; k < 28; k++) {
      const angle = (k / 28) * Math.PI * 2;
      const r1 = 68;
      const r2 = 165 + (k % 3) * 28;
      const x1 = 256 + Math.cos(angle) * r1;
      const y1 = 256 + Math.sin(angle) * r1;
      const x2 = 256 + Math.cos(angle) * r2;
      const y2 = 256 + Math.sin(angle) * r2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.fillStyle = k % 4 === 0 ? "#c8ff2e" : "#d9a24c";
      ctx.beginPath();
      ctx.arc(x2, y2, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center QFN footprint frame
    ctx.strokeStyle = "#d9a24c";
    ctx.lineWidth = 3;
    ctx.strokeRect(194, 194, 124, 124);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  // Materials — Cosmos Obsidian & Brushed Titanium industrial palette
  const matObsidian = new THREE.MeshPhysicalMaterial({
    color: 0x0d0e12,
    metalness: 0.88,
    roughness: 0.26,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
  });

  const matTitanium = new THREE.MeshPhysicalMaterial({
    color: 0x8e929b,
    metalness: 0.96,
    roughness: 0.22,
  });

  const matGold = new THREE.MeshStandardMaterial({
    color: 0xd9a24c,
    metalness: 0.96,
    roughness: 0.2,
  });

  const matPcb = new THREE.MeshStandardMaterial({
    map: buildPcbTexture(),
    metalness: 0.42,
    roughness: 0.34,
  });

  const matSapphire = new THREE.MeshPhysicalMaterial({
    color: 0xeaf2ff,
    metalness: 0.05,
    roughness: 0.06,
    transmission: 0.72,
    thickness: 0.6,
    ior: 1.55,
    transparent: true,
    opacity: 0.82,
  });

  const matSignalLime = new THREE.MeshStandardMaterial({
    color: 0xc8ff2e,
    emissive: 0xc8ff2e,
    emissiveIntensity: 1.9,
    roughness: 0.2,
  });

  const matAmber = new THREE.MeshStandardMaterial({
    color: 0xe89b3c,
    emissive: 0xe89b3c,
    emissiveIntensity: 1.5,
    roughness: 0.25,
  });

  // Root Assembly Group
  const coreRoot = new THREE.Group();
  scene.add(coreRoot);

  // =========================================================================
  // 5 EXPLODABLE ENGINEERING LAYERS (for #hardware Exploded-View storytelling!)
  // =========================================================================

  // Layer 1 (Bottom): Machined Aluminum Heatsink + Gold I/O Pin Bus
  const layerHeatsink = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 2.35), matObsidian);
  layerHeatsink.add(basePlate);
  // Cooling fins
  for (let i = -4; i <= 4; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.11, 0.055), matTitanium);
    fin.position.set(0, -0.12, i * 0.22);
    layerHeatsink.add(fin);
  }
  // 4-side gold header pins
  const pinGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.24, 8);
  for (let i = -3; i <= 3; i++) {
    for (const side of [-1, 1]) {
      const pA = new THREE.Mesh(pinGeo, matGold);
      pA.position.set(i * 0.28, -0.15, side * 1.12);
      layerHeatsink.add(pA);
      const pB = new THREE.Mesh(pinGeo, matGold);
      pB.position.set(side * 1.12, -0.15, i * 0.28);
      layerHeatsink.add(pB);
    }
  }
  layerHeatsink.userData.baseY = -0.52;
  layerHeatsink.userData.explodeY = -1.65;
  layerHeatsink.position.y = layerHeatsink.userData.baseY;
  coreRoot.add(layerHeatsink);

  // Layer 2: Multi-layer ESP32-S3 Copper-Trace PCB Deck
  const layerPcb = new THREE.Group();
  const pcbSlab = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.1, 2.48), matPcb);
  layerPcb.add(pcbSlab);
  const pcbTrim = new THREE.Mesh(
    new THREE.TorusGeometry(1.76, 0.022, 12, 4),
    matTitanium
  );
  pcbTrim.rotation.x = Math.PI / 2;
  pcbTrim.rotation.z = Math.PI / 4;
  layerPcb.add(pcbTrim);
  // Corner mounting standoffs
  for (const sx of [-1.06, 1.06]) {
    for (const sz of [-1.06, 1.06]) {
      const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 6), matGold);
      nut.position.set(sx, 0.05, sz);
      layerPcb.add(nut);
    }
  }
  layerPcb.userData.baseY = -0.18;
  layerPcb.userData.explodeY = -0.78;
  layerPcb.position.y = layerPcb.userData.baseY;
  coreRoot.add(layerPcb);

  // Layer 3 (Center): ESP32-S3 / TinyML Silicon Core & Acoustic FFT Ring
  const layerSilicon = new THREE.Group();
  const dieFrame = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.22, 1.22), matObsidian);
  layerSilicon.add(dieFrame);
  const dieCap = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.26, 0.86), matTitanium);
  layerSilicon.add(dieCap);
  const neuralCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), matSignalLime);
  neuralCore.position.y = 0.22;
  layerSilicon.add(neuralCore);
  // Precision FFT signal ring
  const signalRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.018, 16, 64), matAmber);
  signalRing.rotation.x = Math.PI / 2;
  layerSilicon.add(signalRing);
  layerSilicon.userData.baseY = 0.14;
  layerSilicon.userData.explodeY = 0.15;
  layerSilicon.position.y = layerSilicon.userData.baseY;
  coreRoot.add(layerSilicon);

  // Layer 4: Orbital Telemetry Gyro Ring (RF / I2S Sensor Array)
  const layerGyro = new THREE.Group();
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.028, 18, 72), matTitanium);
  outerRing.rotation.x = Math.PI / 2;
  layerGyro.add(outerRing);
  const pulseArc = new THREE.Mesh(
    new THREE.TorusGeometry(1.62, 0.036, 16, 48, Math.PI * 0.45),
    matSignalLime
  );
  pulseArc.rotation.x = Math.PI / 2;
  layerGyro.add(pulseArc);
  // 4 sensor satellite nodes
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const node = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.16), matObsidian);
    node.position.set(Math.cos(a) * 1.62, 0, Math.sin(a) * 1.62);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 12), i % 2 === 0 ? matSignalLime : matAmber);
    dot.position.y = 0.08;
    node.add(dot);
    layerGyro.add(node);
  }
  layerGyro.userData.baseY = 0.42;
  layerGyro.userData.explodeY = 1.05;
  layerGyro.position.y = layerGyro.userData.baseY;
  coreRoot.add(layerGyro);

  // Layer 5 (Top): Sapphire Optical Sensor Lens & Machined Crown Bezel
  const layerCrown = new THREE.Group();
  const bezelRing = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.075, 20, 64), matObsidian);
  bezelRing.rotation.x = Math.PI / 2;
  layerCrown.add(bezelRing);
  const sapphireLens = new THREE.Mesh(
    new THREE.CylinderGeometry(1.02, 1.02, 0.14, 48),
    matSapphire
  );
  layerCrown.add(sapphireLens);
  const accentHalo = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.012, 12, 64), matSignalLime);
  accentHalo.rotation.x = Math.PI / 2;
  accentHalo.position.y = 0.09;
  layerCrown.add(accentHalo);
  layerCrown.userData.baseY = 0.72;
  layerCrown.userData.explodeY = 1.88;
  layerCrown.position.y = layerCrown.userData.baseY;
  coreRoot.add(layerCrown);

  const layers = [layerHeatsink, layerPcb, layerSilicon, layerGyro, layerCrown];

  // Subtle architectural dust field (restrained count for crisp zero-slop depth)
  const particleCount = isMobile ? 45 : 110;
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 18;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xa6a5a0,
    size: 0.032,
    transparent: true,
    opacity: 0.42,
  });
  const dust = new THREE.Points(pGeo, pMat);
  scene.add(dust);

  // Theme reactive lighting sync
  function syncThemeColors() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    pMat.color.setHex(isLight ? 0x222328 : 0xa6a5a0);
    pMat.opacity = isLight ? 0.25 : 0.42;
    matSignalLime.emissiveIntensity = isLight ? 0.85 : 1.9;
    renderer.toneMappingExposure = isLight ? 1.0 : 1.15;
  }
  syncThemeColors();
  window.addEventListener("sakib:theme-change", syncThemeColors);

  // Scroll & Pointer state (controlled seamlessly by GSAP ScrollTrigger or native scroll)
  const state = {
    scrollProgress: 0,
    explodeFactor: 0,
    targetX: isMobile ? 0 : 1.75,
    targetY: isMobile ? 0.35 : 0.05,
    targetZ: 0,
    targetRotX: 0.32,
    targetRotY: -0.45,
    pointerX: 0,
    pointerY: 0,
    scale: isMobile ? 0.72 : 1.0,
    canvasOpacity: 1.0,
  };

  // Expose interactive control for #hardware Exploded View buttons
  window.Sakib3DStage = {
    setExplode(val) {
      state.manualExplode = val;
    },
    focusLayer(index) {
      layers.forEach((l, idx) => {
        l.scale.setScalar(idx === index ? 1.08 : 0.96);
      });
    },
    resetFocus() {
      layers.forEach((l) => l.scale.setScalar(1.0));
    },
  };

  if (!prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
        state.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
      },
      { passive: true }
    );
  }

  function updateScrollChoreography() {
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / docH));
    state.scrollProgress = p;

    // Check proximity to #hardware section for dramatic Exploded View
    const hwEl = document.getElementById("hardware");
    let hwFactor = 0;
    if (hwEl) {
      const rect = hwEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const centerDist = Math.abs(rect.top + rect.height * 0.4 - vh * 0.5);
      hwFactor = Math.max(0, 1 - centerDist / (vh * 0.85));
    }

    if (typeof state.manualExplode === "number") {
      state.explodeFactor = state.manualExplode;
    } else {
      state.explodeFactor = hwFactor;
    }

    const mobileNow = window.innerWidth < 768;
    if (mobileNow) {
      state.targetX = 0;
      state.targetY = p < 0.18 ? -0.35 : 0;
      state.canvasOpacity = p < 0.18 ? 0.28 : hwFactor > 0.25 ? 0.38 : 0.14;
      state.scale = 0.58 + hwFactor * 0.08;
    } else {
      if (p < 0.22) {
        // Chapter 1: Hero — bold right-stage monolith framed cleanly clear of left bio
        const t = p / 0.22;
        state.targetX = THREE.MathUtils.lerp(2.12, 0.4, t);
        state.targetY = THREE.MathUtils.lerp(0.58, -0.1, t);
        state.scale = THREE.MathUtils.lerp(0.96, 0.82, t);
        state.canvasOpacity = THREE.MathUtils.lerp(1.0, 0.26, t);
      } else if (hwFactor > 0.1) {
        // Chapter 3: Hardware Lab — Exploded View right-side spotlight
        state.targetX = THREE.MathUtils.lerp(-1.95, 2.02, hwFactor);
        state.targetY = THREE.MathUtils.lerp(0.0, 0.42, hwFactor);
        state.scale = THREE.MathUtils.lerp(0.78, 0.92, hwFactor);
        state.canvasOpacity = THREE.MathUtils.lerp(0.22, 0.92, hwFactor);
      } else if (p < 0.72) {
        // Chapter 2: Projects — subtle ambient left backdrop keeping cards 100% legible
        state.targetX = -2.25;
        state.targetY = 0.1;
        state.scale = 0.78;
        state.canvasOpacity = 0.14;
      } else {
        // Chapter 4: Credentials & Contact — calm reassembled right monolith
        state.targetX = 2.15;
        state.targetY = -0.05;
        state.scale = 0.82;
        state.canvasOpacity = 0.34;
      }
    }

    state.targetRotY = -0.45 + p * Math.PI * 2.6;
    state.targetRotX = 0.32 + Math.sin(p * Math.PI * 2) * 0.22 + hwFactor * 0.12;
  }

  window.addEventListener("scroll", updateScrollChoreography, { passive: true });
  updateScrollChoreography();

  // Resize handler
  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    updateScrollChoreography();
  });

  // Main animation loop (pauses cleanly when tab is hidden to save GPU/battery)
  let currentExplode = 0;
  let currentOpacity = 1;
  const clock = new THREE.Clock();

  function tick() {
    if (!document.hidden) {
      const t = clock.getElapsedTime();

      // Smoothly interpolate root position, scale & rotation
      const lerpAmt = prefersReducedMotion ? 1 : 0.065;
      coreRoot.position.x = THREE.MathUtils.lerp(coreRoot.position.x, state.targetX, lerpAmt);
      coreRoot.position.y = THREE.MathUtils.lerp(
        coreRoot.position.y,
        state.targetY + (prefersReducedMotion ? 0 : Math.sin(t * 0.9) * 0.09),
        lerpAmt
      );

      const s = THREE.MathUtils.lerp(coreRoot.scale.x, state.scale, lerpAmt);
      coreRoot.scale.setScalar(s);

      const pRotY = prefersReducedMotion ? 0 : state.pointerX * 0.32;
      const pRotX = prefersReducedMotion ? 0 : -state.pointerY * 0.22;

      coreRoot.rotation.y = THREE.MathUtils.lerp(
        coreRoot.rotation.y,
        state.targetRotY + pRotY + (prefersReducedMotion ? 0 : t * 0.12),
        lerpAmt
      );
      coreRoot.rotation.x = THREE.MathUtils.lerp(
        coreRoot.rotation.x,
        state.targetRotX + pRotX,
        lerpAmt
      );

      // Exploded view interpolation across all 5 engineering layers
      currentExplode = THREE.MathUtils.lerp(currentExplode, state.explodeFactor, lerpAmt);
      for (const layer of layers) {
        const y = THREE.MathUtils.lerp(layer.userData.baseY, layer.userData.explodeY, currentExplode);
        layer.position.y = y;
      }

      // Subtle sub-component motion
      if (!prefersReducedMotion) {
        neuralCore.rotation.y = t * 0.95;
        neuralCore.rotation.x = Math.sin(t * 0.7) * 0.4;
        layerGyro.rotation.y = -t * 0.32;
        signalRing.rotation.z = t * 0.45;
        dust.rotation.y = t * 0.025;
      }

      currentOpacity = THREE.MathUtils.lerp(currentOpacity, state.canvasOpacity, 0.08);
      canvas.style.opacity = currentOpacity.toFixed(3);

      renderer.render(scene, camera);
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(tick);
    }
  }

  tick();
  if (prefersReducedMotion) {
    // Render one clean static frame on scroll for reduced-motion users
    window.addEventListener("scroll", () => renderer.render(scene, camera), { passive: true });
  }
})();
