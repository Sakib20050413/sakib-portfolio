/* ==========================================================================
   SAKIB.DEV — Unified Rigged 3D Studio + Capturable Physics Engine (v6.0)
   1) Canvas #1 (#heroAvatarCanvas inside fixed #characterStageWrap):
      - Loads unified Blender 5.3 rigged GLB (/static/models/sakib_studio_3d.glb?v=60)
      - 3-Pose State-Driven Arm Animation FSM:
          Pose 1 (Hero): Calm idle breathing & eye-tracking (ZERO typing!)
          Pose 2 (About): Grounded in ergonomic swivel chair, hands on armrests (ZERO typing!)
          Pose 3 (What I Do): Smoothly glides hands strictly ONTO mechanical keycaps & types!
      - Expressive Facial Micro-Animations (MouthPivot hover smile, BrowPivot focus/lift,
        EyePivot cursor/code tracking, natural double-blink EyelidPivot)
      - Dual Baked Procedural Floor Contact Shadows (Chair + Desk) -> ZERO floating in Cream Mode!
      - Precision Mobile Hero upper-framing (ZERO head-vs-name overlap) + Mobile Seated Desk
      - Offscreen WebGL rAF pause for cool 60fps mobile performance
   2) Canvas #2 (#techSpheresCanvas):
      - Magnetic-Inspect Raycast Physics (ZERO runaway cursor blast!)
      - Hover slows sphere, scales 1.18x, rotates emblem toward camera & shows live explainer tooltip
      - Click/tap captures & locks sphere + dispatches `sakib:techSelect` to Verified Stack below
   ========================================================================== */

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

window.__motionPaused = false;
window.__toggleStudioMotion = function () {
  window.__motionPaused = !window.__motionPaused;
  document.documentElement.setAttribute("data-motion", window.__motionPaused ? "reduced" : "full");
  return !window.__motionPaused;
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, mn, mx) {
  return Math.max(mn, Math.min(mx, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / Math.max(0.0001, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Build soft multi-lobe floor AO contact shadow texture (prevents Light/Cream Mode floating!)
function makeContactShadowTexture(mode) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 512, 512);

  function softEllipse(cx, cy, rx, ry, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    g.addColorStop(0, `rgba(22, 18, 14, ${alpha})`);
    g.addColorStop(0.55, `rgba(22, 18, 14, ${alpha * 0.42})`);
    g.addColorStop(1, "rgba(22, 18, 14, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (mode === "chair") {
    // Broad soft under-chair ambient shadow
    softEllipse(256, 250, 175, 170, 0.42);
    // 5 subtle star-caster anchor lobes
    for (let i = 0; i < 5; i++) {
      const ang = ((i * 72 + 18) * Math.PI) / 180;
      softEllipse(256 + Math.cos(ang) * 104, 246 - Math.sin(ang) * 104, 34, 34, 0.34);
    }
    // 2 sneaker footprint shadows slightly forward (+Z in Three.js -> +Y on canvas)
    softEllipse(205, 412, 46, 58, 0.38);
    softEllipse(307, 412, 46, 58, 0.38);
  } else {
    // Broad soft under-desk ambient shadow + left/right sled feet shadows
    softEllipse(256, 256, 232, 148, 0.24);
    softEllipse(72, 256, 36, 175, 0.42);
    softEllipse(440, 256, 36, 175, 0.42);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// CANVAS #1: UNIFIED RIGGED 3D SAKIB CHARACTER + 3-POSE FSM & GROUNDED CHAIR
// ============================================================================
function initRiggedCharacterStage() {
  const wrap = document.getElementById("characterStageWrap");
  const canvas = document.getElementById("heroAvatarCanvas");
  if (!canvas || !wrap) return;

  const isMobileInit = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileInit ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Procedural studio reflection environment (disposed immediately after bake to save RAM!)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envTex = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.05;
  envScene.dispose();
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(0, 1.76, 2.72);
  const camTarget = new THREE.Vector3(0, 1.60, 0);
  camera.lookAt(camTarget);

  function resize() {
    const w = wrap.clientWidth || window.innerWidth;
    const h = wrap.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  // Studio 3-Point + Hair Rim + Flickering Monitor Screen Light
  const hemiLight = new THREE.HemisphereLight(0xf3f7ff, 0x161822, 0.42);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff6ee, 0.0);
  keyLight.position.set(-2.2, 3.6, 3.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(isMobileInit ? 512 : 1024, isMobileInit ? 512 : 1024);
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);

  const rimWarm = new THREE.PointLight(0xf06035, 0.0, 14, 1.6);
  rimWarm.position.set(2.1, 2.3, -1.6);
  scene.add(rimWarm);

  const rimSlate = new THREE.PointLight(0x64b5f6, 0.0, 14, 1.6);
  rimSlate.position.set(-2.2, 2.1, -1.4);
  scene.add(rimSlate);

  // Dedicated Top-Back Hair Rim Light (crisp separation against Obsidian Dark #07080C)
  const hairLight = new THREE.PointLight(0xc2dcfa, 0.0, 12, 1.5);
  hairLight.position.set(0.0, 2.95, -1.25);
  scene.add(hairLight);

  // Flickering Monitor Screen Light illuminating Sakib's face while typing
  const screenLight = new THREE.PointLight(0xff7d47, 0.0, 6.5, 1.8);
  screenLight.position.set(0.02, 1.36, 0.68);
  scene.add(screenLight);

  // Subtle spatial studio motes
  const pCount = isMobileInit ? 26 : 56;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 8.5;
    pPos[i * 3 + 1] = Math.random() * 4.2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.5 - 1.2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.022,
    color: 0x9bb7d4,
    transparent: true,
    opacity: 0.30,
  });
  const dust = new THREE.Points(pGeo, pMat);
  scene.add(dust);

  // Ground Contact Shadow Materials (stronger grounding in Warm Cream Day Mode!)
  const chairShadowMat = new THREE.MeshBasicMaterial({
    map: makeContactShadowTexture("chair"),
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const deskShadowMat = new THREE.MeshBasicMaterial({
    map: makeContactShadowTexture("desk"),
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
  });

  // Real-time directional shadow catcher plane flush at Y = 0.0005
  const floorCatcherMat = new THREE.ShadowMaterial({ opacity: 0.14 });
  const floorCatcher = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 5.5), floorCatcherMat);
  floorCatcher.rotation.x = -Math.PI / 2;
  floorCatcher.position.y = 0.0005;
  floorCatcher.receiveShadow = true;

  let isLightTheme = false;
  function syncTheme() {
    isLightTheme = document.documentElement.getAttribute("data-theme") === "light";
    pMat.color.setHex(isLightTheme ? 0x27517a : 0x9bb7d4);
    pMat.opacity = isLightTheme ? 0.18 : 0.30;
    hemiLight.intensity = isLightTheme ? 0.88 : 0.44;
    chairShadowMat.opacity = isLightTheme ? 0.56 : 0.30;
    deskShadowMat.opacity = isLightTheme ? 0.50 : 0.26;
    floorCatcherMat.opacity = isLightTheme ? 0.22 : 0.12;
  }
  syncTheme();
  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  // --------------------------------------------------------------------------
  // LOAD UNIFIED RIGGED BLENDER 5.3 GLB & MAP ARMATURE BONES + RIG PIVOTS
  // --------------------------------------------------------------------------
  const stageRoot = new THREE.Group();
  stageRoot.add(floorCatcher);
  scene.add(stageRoot);

  let modelLoaded = false;
  let introTimer = 0;

  let torsoPivot = null;
  let neckHead = null;
  let shoulderL = null, shoulderR = null;
  let forearmL = null, forearmR = null;
  let handL = null, handR = null;
  let lowerBody = null;
  let mouthPivot = null;
  let eyeL = null, eyeR = null;
  let lidL = null, lidR = null;
  let browL = null, browR = null;
  let deskGroup = null, chairGroup = null;
  let monitorScreenMesh = null;

  let browBaseY = { L: 0, R: 0 };
  let lidBaseX = { L: -0.24, R: -0.24 };
  let deskBaseY = 0;

  // Dynamic glowing IDE screen CanvasTexture
  function makeCodeScreenTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 288;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0B0E16";
    ctx.fillRect(0, 0, 512, 288);
    ctx.fillStyle = "#171D2B";
    ctx.fillRect(0, 0, 512, 28);
    ["#F06035", "#F59E0B", "#34D399"].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(20 + i * 16, 14, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    const lines = [
      ["#F06035", 36, 56, 120], ["#64B5F6", 168, 56, 180],
      ["#94A3B8", 54, 78, 220], ["#34D399", 286, 78, 120],
      ["#64B5F6", 54, 100, 140], ["#F06035", 206, 100, 195],
      ["#F6F3ED", 72, 122, 260], ["#64B5F6", 72, 144, 190],
      ["#F06035", 54, 174, 150], ["#34D399", 216, 174, 170],
      ["#94A3B8", 72, 196, 290], ["#64B5F6", 72, 218, 210],
      ["#F06035", 54, 246, 110], ["#F6F3ED", 174, 246, 220],
    ];
    lines.forEach(([col, x, y, w]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(x, y, w, 9, 4);
      ctx.fill();
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const loader = new GLTFLoader();
  loader.load(
    "/static/models/sakib_studio_3d.glb?v=60",
    (gltf) => {
      const rootObj = gltf.scene;
      rootObj.traverse((node) => {
        if (node.isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
        const n = node.name;
        if (n === "TorsoPivot") torsoPivot = node;
        if (n === "NeckHead") neckHead = node;
        if (n === "ShoulderPivotL") shoulderL = node;
        if (n === "ShoulderPivotR") shoulderR = node;
        if (n === "ForearmPivotL") forearmL = node;
        if (n === "ForearmPivotR") forearmR = node;
        if (n === "HandPivotL") handL = node;
        if (n === "HandPivotR") handR = node;
        if (n === "LowerBody") lowerBody = node;
        if (n === "MouthPivot") mouthPivot = node;
        if (n === "EyePivotL") eyeL = node;
        if (n === "EyePivotR") eyeR = node;
        if (n === "EyelidPivotL") { lidL = node; lidBaseX.L = node.rotation.x; }
        if (n === "EyelidPivotR") { lidR = node; lidBaseX.R = node.rotation.x; }
        if (n === "BrowPivotL") { browL = node; browBaseY.L = node.position.y; }
        if (n === "BrowPivotR") { browR = node; browBaseY.R = node.position.y; }
        if (n === "DeskGroup") { deskGroup = node; deskBaseY = node.position.y; }
        if (n === "ChairGroup") chairGroup = node;
        if (n === "MonitorScreen") monitorScreenMesh = node;
      });

      if (monitorScreenMesh && monitorScreenMesh.material) {
        const codeTex = makeCodeScreenTexture();
        monitorScreenMesh.material = new THREE.MeshStandardMaterial({
          map: codeTex,
          emissive: new THREE.Color("#ff844d"),
          emissiveMap: codeTex,
          emissiveIntensity: 1.85,
          roughness: 0.16,
          metalness: 0.05,
        });
      }

      // Attach procedural AO floor contact shadow planes right onto Chair & Desk!
      if (chairGroup) {
        const cShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 1.48), chairShadowMat);
        cShadow.rotation.x = -Math.PI / 2;
        cShadow.position.set(0, 0.002, 0.14);
        cShadow.renderOrder = -1;
        chairGroup.add(cShadow);
        chairGroup.visible = false;
      }
      if (deskGroup) {
        const dShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 1.25), deskShadowMat);
        dShadow.rotation.x = -Math.PI / 2;
        dShadow.position.set(0, 0.001, 0);
        dShadow.renderOrder = -2;
        deskGroup.add(dShadow);
        deskGroup.visible = false;
      }
      if (lowerBody) lowerBody.visible = false;

      stageRoot.add(rootObj);
      modelLoaded = true;
      window.__sakib3DReady = true;
      startStageLoop();
    },
    undefined,
    (err) => {
      console.error("Failed loading sakib_studio_3d.glb:", err);
    }
  );

  // --------------------------------------------------------------------------
  // CURSOR & TOUCH TRACKING + EXPRESSIVE FACE HOVER STATE
  // --------------------------------------------------------------------------
  const targetMouse = { x: 0, y: 0 };
  const curMouse = { x: 0, y: 0 };
  let isHoveringFace = false;
  let browLift = 0;
  let smileAmt = 0.25;

  window.addEventListener("pointermove", (e) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    isHoveringFace =
      Math.abs(targetMouse.x) < 0.24 &&
      Math.abs(targetMouse.y) < 0.36 &&
      window.scrollY < window.innerHeight * 0.65;
  });

  window.addEventListener("touchmove", (e) => {
    if (!e.touches || !e.touches[0]) return;
    targetMouse.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -((e.touches[0].clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  window.addEventListener("touchend", () => {
    setTimeout(() => { targetMouse.x = 0; targetMouse.y = 0; }, 1600);
  });

  // Natural Blinking State Machine (every 2.8–5.2s + occasional double-blink)
  let nextBlinkAt = 2.2;
  let blinkElapsed = -1;
  let doubleBlinkQueued = false;

  // Monitor Flicker Glow State
  let screenFlickerTarget = 1.0;
  let screenFlickerVal = 1.0;
  setInterval(() => {
    screenFlickerTarget = 0.68 + Math.random() * 0.72;
  }, 190);

  // DOM References
  const heroLeft = document.getElementById("heroLeftFlank");
  const heroRight = document.getElementById("heroRightFlank");
  const heroControls = document.querySelector(".hero-bottom-controls");
  const heroRim = document.getElementById("characterRimAura");
  const aboutEl = document.getElementById("about");
  const whatEl = document.getElementById("whatido");
  const careerEl = document.getElementById("career");

  const clock = new THREE.Clock();
  let stageRaf = null;
  let stageRunning = false;

  function startStageLoop() {
    if (stageRunning || document.hidden) return;
    stageRunning = true;
    clock.getDelta(); // reset delta after pause so no jump!
    stageRaf = requestAnimationFrame(animate);
  }

  function stopStageLoop() {
    if (stageRaf !== null) {
      cancelAnimationFrame(stageRaf);
      stageRaf = null;
    }
    stageRunning = false;
  }

  window.addEventListener("scroll", () => { startStageLoop(); }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopStageLoop();
    else startStageLoop();
  });

  function animate() {
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;

    // 1. Measure Exact Scroll Progress across Hero -> About -> What I Do -> Career
    const sy = window.scrollY;
    const vh = Math.max(1, window.innerHeight);
    const isDesktop = window.innerWidth >= 1024;
    const isMobile = window.innerWidth < 768;

    const aboutTop = aboutEl ? aboutEl.offsetTop : vh;
    const whatTop = whatEl ? whatEl.offsetTop : vh * 2;
    const careerTop = careerEl ? careerEl.offsetTop : vh * 3;

    const pAbout = clamp(sy / Math.max(1, aboutTop), 0, 1);
    const pDesk = clamp((sy - aboutTop * 0.65) / Math.max(1, whatTop - aboutTop * 0.65), 0, 1);
    const pExit = clamp((sy - (whatTop + vh * 0.16)) / Math.max(1, careerTop - whatTop + vh * 0.16), 0, 1);

    const sAbout = smoothstep(0, 1, pAbout);
    const sDesk = smoothstep(0, 1, pDesk);
    const sExit = smoothstep(0, 1, pExit);

    // 2. Synchronize Fixed Wrapper Slide-Out + Mobile 3-Act Continuity
    let mobileDeskMix = 0;
    let stageVisibleAlpha = 1;
    if (isDesktop) {
      stageVisibleAlpha = 1 - smoothstep(0.65, 1.0, sExit);
      wrap.style.transform = `translate3d(0, ${(-sExit * 105).toFixed(2)}vh, 0)`;
      wrap.style.opacity = stageVisibleAlpha.toFixed(3);
      wrap.style.maskImage = "";
      wrap.style.webkitMaskImage = "";
    } else {
      const mobHeroVis = 1 - smoothstep(0.24, 0.72, pAbout);
      const mobDeskIn = smoothstep(whatTop - vh * 0.62, whatTop - vh * 0.08, sy);
      const mobDeskOut = 1 - smoothstep(whatTop + vh * 0.36, careerTop - vh * 0.22, sy);
      mobileDeskMix = clamp(mobDeskIn * mobDeskOut, 0, 1);

      stageVisibleAlpha = Math.max(mobHeroVis, mobileDeskMix);
      const mobShiftY = mobHeroVis > mobileDeskMix ? -(1 - mobHeroVis) * 22 : -4 * mobileDeskMix;
      wrap.style.transform = `translate3d(0, ${mobShiftY.toFixed(1)}vh, 0)`;
      wrap.style.opacity = stageVisibleAlpha.toFixed(3);

      // Clean soft fade at mobile Hero lower chest so sweater hem melts above hero title!
      if (isMobile && mobileDeskMix < 0.12) {
        wrap.style.maskImage = "linear-gradient(to bottom, #000 54%, transparent 68%)";
        wrap.style.webkitMaskImage = "linear-gradient(to bottom, #000 54%, transparent 68%)";
      } else {
        wrap.style.maskImage = "";
        wrap.style.webkitMaskImage = "";
      }
    }

    // Offscreen GPU pause once 3D character is cleanly hidden past #whatido!
    if (stageVisibleAlpha <= 0.005 && modelLoaded) {
      stopStageLoop();
      return;
    }

    stageRaf = requestAnimationFrame(animate);

    if (window.__motionPaused) {
      renderer.render(scene, camera);
      return;
    }

    // 3. Dramatic Studio Lights Intro Ramp-Up (Calibrated so hair stays rich charcoal & face never blows out!)
    if (modelLoaded && introTimer < 1.5) {
      introTimer = Math.min(1.5, introTimer + dt);
      const k = smoothstep(0, 1.5, introTimer);
      keyLight.intensity = lerp(0, isLightTheme ? 1.85 : 2.05, k);
      rimWarm.intensity = lerp(0, isLightTheme ? 4.2 : 12.0, k);
      rimSlate.intensity = lerp(0, isLightTheme ? 3.5 : 10.0, k);
      hairLight.intensity = lerp(0, isLightTheme ? 2.2 : 8.5, k);
      scene.environmentIntensity = lerp(0.05, isLightTheme ? 0.42 : 0.36, k);
    } else if (modelLoaded) {
      hairLight.intensity = lerp(hairLight.intensity, isLightTheme ? 2.2 : 8.5, 0.08);
      keyLight.intensity = lerp(keyLight.intensity, isLightTheme ? 1.85 : 2.05, 0.08);
      scene.environmentIntensity = lerp(scene.environmentIntensity, isLightTheme ? 0.42 : 0.36, 0.08);
    }

    curMouse.x = lerp(curMouse.x, targetMouse.x, 0.085);
    curMouse.y = lerp(curMouse.y, targetMouse.y, 0.085);

    // Hero overlay scroll fade
    if (heroLeft && heroRight) {
      const heroFade = clamp(1 - pAbout * 2.1, 0, 1);
      const shiftY = pAbout * 72;
      heroLeft.style.opacity = heroFade.toFixed(3);
      heroLeft.style.transform = `translate3d(${(-pAbout * 20).toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
      heroRight.style.opacity = heroFade.toFixed(3);
      heroRight.style.transform = `translate3d(${(pAbout * 20).toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
      if (heroControls) heroControls.style.opacity = clamp(1 - pAbout * 2.4, 0, 1).toFixed(3);
    }

    if (heroRim) {
      const rimOp = isDesktop
        ? clamp((1 - sDesk * 0.85) * (1 - sExit), 0, 1)
        : clamp(1 - smoothstep(0.24, 0.72, pAbout), 0, 1);
      const rimX = isDesktop ? lerp(0, -24, sAbout) + curMouse.x * 1.4 : curMouse.x * 1.4;
      const rimScale = 1 + Math.sin(t * 1.35) * 0.035;
      heroRim.style.opacity = rimOp.toFixed(3);
      heroRim.style.transform = `translate(calc(-50% + ${rimX.toFixed(1)}vw), -50%) scale(${rimScale.toFixed(3)})`;
    }

    // 4. Precision Desktop & Mobile Camera Choreography (ZERO Mobile Head Overlap!)
    if (isDesktop) {
      const camX = lerp(lerp(0.0, 0.76, sAbout), -1.32, sDesk);
      const camY = lerp(lerp(1.74, 1.56, sAbout), 1.66, sDesk);
      const camZ = lerp(lerp(2.74, 4.08, sAbout), 4.72, sDesk);
      camera.position.set(camX, camY, camZ);

      const lookX = lerp(lerp(0.0, 0.82, sAbout), 0.86, sDesk);
      const lookY = lerp(lerp(1.58, 1.20, sAbout), 1.12, sDesk);
      const lookZ = lerp(0.0, 0.18, sDesk);
      camTarget.set(lookX, lookY, lookZ);
      camera.lookAt(camTarget);

      stageRoot.rotation.y = lerp(lerp(0.0, 0.34, sAbout), 0.46, sDesk);
      stageRoot.position.y = Math.sin(t * 1.4) * 0.008 * (1 - sAbout);
    } else {
      // Mobile Hero: character bust sits cleanly in upper 10%..55% of viewport; bottom 45% clear for name!
      // Mobile Desk (#whatido): 3/4 seated workstation with full hair, chair & contact shadow visible!
      const mCamX = lerp(0.0, -1.96, mobileDeskMix);
      const mCamY = lerp(isMobile ? 1.52 : 1.64, 1.76, mobileDeskMix);
      const mCamZ = lerp(isMobile ? 4.55 : 3.45, isMobile ? 5.88 : 4.55, mobileDeskMix);
      camera.position.set(mCamX, mCamY, mCamZ);

      const mLookX = lerp(0.0, -0.02, mobileDeskMix);
      const mLookY = lerp(isMobile ? 1.24 : 1.40, 1.06, mobileDeskMix);
      const mLookZ = lerp(0.0, 0.22, mobileDeskMix);
      camTarget.set(mLookX, mLookY, mLookZ);
      camera.lookAt(camTarget);

      stageRoot.rotation.y = lerp(curMouse.x * 0.14, 0.36, mobileDeskMix);
      stageRoot.position.y = Math.sin(t * 1.4) * 0.008 * (1 - mobileDeskMix);
    }

    // 5. Grounded Chair, Seated Lower Body & Glowing Workstation Visibility
    const deskReveal = isDesktop ? smoothstep(0.18, 0.78, sDesk) : mobileDeskMix;
    const chairReveal = isDesktop ? Math.max(smoothstep(0.06, 0.36, sAbout), deskReveal) : mobileDeskMix;
    if (deskGroup) {
      deskGroup.visible = deskReveal > 0.02;
      deskGroup.position.y = deskBaseY - (1 - deskReveal) * 0.48;
      deskGroup.scale.setScalar(0.88 + deskReveal * 0.12);
    }
    if (chairGroup) {
      chairGroup.visible = chairReveal > 0.02;
      chairGroup.position.y = -(1 - chairReveal) * 0.22;
    }
    if (lowerBody) {
      lowerBody.visible = chairReveal > 0.02;
    }
    floorCatcher.visible = chairReveal > 0.02;

    screenFlickerVal = lerp(screenFlickerVal, screenFlickerTarget, 0.14);
    screenLight.intensity = deskReveal * screenFlickerVal * (isLightTheme ? 2.2 : 4.2);
    if (monitorScreenMesh && monitorScreenMesh.material) {
      monitorScreenMesh.material.emissiveIntensity = deskReveal * (1.4 + screenFlickerVal * 1.2);
    }

    rimWarm.position.x = 2.1 + curMouse.x * 0.75;
    rimWarm.position.y = 2.2 + curMouse.y * 0.55;
    rimSlate.position.x = -2.2 + curMouse.x * 0.45;

    // 6. STATE-DRIVEN 3-POSE ARM ANIMATION FSM + EXPRESSIVE FACE MICRO-ANIMATIONS!
    if (modelLoaded) {
      // Exact FSM Blends:
      //   Hero (typeBlend=0, armRestBlend=0): Calm relaxed arms, ZERO typing!
      //   About (armRestBlend -> 1, typeBlend=0): Hands resting calmly on armrests, ZERO typing!
      //   What I Do (typeBlend -> 1): Hands glide strictly ONTO mechanical keycaps & type!
      const typeBlend = smoothstep(0.45, 0.86, deskReveal);
      const armRestBlend = isDesktop ? smoothstep(0.08, 0.44, sAbout) * (1 - typeBlend) : 0;

      if (torsoPivot) {
        const leanX = lerp(lerp(0.0, 0.02, armRestBlend), 0.10, typeBlend);
        torsoPivot.rotation.x = leanX + Math.sin(t * 1.55) * 0.009;
      }

      // Smooth 3D Head Tracking & Section-Aware Micro-Tilt
      if (neckHead) {
        const trackWeight = 1 - deskReveal * 0.85;
        const aboutTurn = isDesktop ? 0.10 * sAbout * (1 - sDesk) : 0;
        const targetHeadY = curMouse.x * 0.40 * trackWeight + aboutTurn + deskReveal * Math.sin(t * 0.85) * 0.045;
        const targetHeadX = (-curMouse.y * 0.22) * trackWeight + deskReveal * 0.13 + Math.sin(t * 0.75) * 0.015 * armRestBlend;
        const targetHeadZ = (-curMouse.x * 0.07 + (isHoveringFace ? 0.05 : 0)) * trackWeight + Math.sin(t * 1.7) * 0.02 * typeBlend;
        neckHead.rotation.y = lerp(neckHead.rotation.y, targetHeadY, 0.09);
        neckHead.rotation.x = lerp(neckHead.rotation.x, targetHeadX, 0.09);
        neckHead.rotation.z = lerp(neckHead.rotation.z, targetHeadZ, 0.08);
      }

      // 3D Eyeball Tracking (cursor on Hero/About, scanning code on Monitor at Desk!)
      if (eyeL && eyeR) {
        const scanX = deskReveal * Math.sin(t * 2.3) * 0.13;
        const targetEyeY = lerp(curMouse.x * 0.34, scanX, deskReveal);
        const targetEyeX = lerp(-curMouse.y * 0.20, 0.13, deskReveal);
        eyeL.rotation.y = lerp(eyeL.rotation.y, targetEyeY, 0.18);
        eyeR.rotation.y = lerp(eyeR.rotation.y, targetEyeY, 0.18);
        eyeL.rotation.x = lerp(eyeL.rotation.x, targetEyeX, 0.18);
        eyeR.rotation.x = lerp(eyeR.rotation.x, targetEyeX, 0.18);
      }

      // Natural Blinking
      if (lidL && lidR) {
        if (blinkElapsed < 0 && t >= nextBlinkAt) {
          blinkElapsed = 0;
          doubleBlinkQueued = Math.random() < 0.24;
        }
        let blinkAmount = 0;
        if (blinkElapsed >= 0) {
          blinkElapsed += dt;
          const dur = 0.15;
          if (blinkElapsed < dur) {
            blinkAmount = Math.sin((blinkElapsed / dur) * Math.PI);
          } else {
            blinkElapsed = -1;
            if (doubleBlinkQueued) {
              doubleBlinkQueued = false;
              nextBlinkAt = t + 0.14;
            } else {
              nextBlinkAt = t + 2.8 + Math.random() * 2.6;
            }
          }
        }
        const lidAngle = lidBaseX.L + blinkAmount * 0.86;
        lidL.rotation.x = lidAngle;
        lidR.rotation.x = lidAngle;
      }

      // Expressive Asymmetric Eyebrows (warm hover lift vs focused coding furrow)
      if (browL && browR) {
        const targetBrow = isHoveringFace ? 0.026 : -0.005 * typeBlend;
        browLift = lerp(browLift, targetBrow, 0.12);
        browL.position.y = browBaseY.L + browLift * 1.12;
        browR.position.y = browBaseY.R + browLift * 0.92;
        browL.rotation.z = lerp(browL.rotation.z, -0.05 * typeBlend, 0.1);
        browR.rotation.z = lerp(browR.rotation.z,  0.05 * typeBlend, 0.1);
      }

      // Expressive Dynamic Smile (MouthPivot warms up on hover, focuses subtly while coding)
      if (mouthPivot) {
        const targetSmile = isHoveringFace ? 1.0 : lerp(0.32, 0.04, typeBlend);
        smileAmt = lerp(smileAmt, targetSmile, 0.08);
        mouthPivot.scale.set(0.95 + smileAmt * 0.20, 1.0, 0.82 + smileAmt * 0.45);
        mouthPivot.rotation.x = -smileAmt * 0.12;
      }

      // 3-Pose Smooth Articulated Arm Rig (Exact Blender-Verified World Keycap Alignment!)
      if (shoulderL && shoulderR && forearmL && forearmR) {
        // Pose 1 (Hero Idle):      sh=(+0.04, 0, ±0.05),   fa=(-0.20, 0, ∓0.05),  hd=(+0.04, 0, 0)
        // Pose 2 (About Armrest):  sh=(+0.08, 0, ±0.06),   fa=(-1.45, 0, ∓0.04),  hd=(+0.06, 0, ±0.05)
        // Pose 3 (Desk Keycaps):   sh=(-0.56, ∓0.14, ∓0.14), fa=(-0.98, 0, ∓0.34), hd=(-0.06, 0, ±0.28)
        const baseShX = lerp(0.04, 0.08, armRestBlend);
        const baseShZ = lerp(0.05, 0.06, armRestBlend);
        const baseFaX = lerp(-0.20, -1.45, armRestBlend);
        const baseFaZ = lerp(-0.05, -0.04, armRestBlend);
        const baseHdX = lerp(0.04, 0.06, armRestBlend);
        const baseHdZ = lerp(0.0, 0.05, armRestBlend);

        // Crisp on-keycap micro-tap ONLY when typeBlend > 0 (0.000 on Hero & About!)
        const tapL = Math.sin(t * 10.5) * 0.022 * typeBlend;
        const tapR = Math.sin(t * 10.5 + Math.PI) * 0.022 * typeBlend;
        const microBreath = Math.sin(t * 1.55) * 0.008 * (1 - typeBlend);

        shoulderL.rotation.set(
          lerp(baseShX, -0.56, typeBlend) + microBreath,
          lerp(0.0, -0.14, typeBlend),
          lerp(baseShZ, -0.14, typeBlend)
        );
        shoulderR.rotation.set(
          lerp(baseShX, -0.56, typeBlend) + microBreath,
          lerp(0.0,  0.14, typeBlend),
          lerp(-baseShZ, 0.14, typeBlend)
        );

        forearmL.rotation.set(
          lerp(baseFaX, -0.98, typeBlend) + tapL,
          Math.sin(t * 3.1) * 0.022 * typeBlend,
          lerp(baseFaZ, -0.34, typeBlend)
        );
        forearmR.rotation.set(
          lerp(baseFaX, -0.98, typeBlend) + tapR,
          Math.cos(t * 3.4) * 0.022 * typeBlend,
          lerp(-baseFaZ, 0.34, typeBlend)
        );

        if (handL && handR) {
          handL.rotation.set(
            lerp(baseHdX, -0.06, typeBlend) + Math.sin(t * 10.5 + 0.45) * 0.025 * typeBlend,
            0,
            lerp(baseHdZ, 0.28, typeBlend)
          );
          handR.rotation.set(
            lerp(baseHdX, -0.06, typeBlend) + Math.sin(t * 10.5 + Math.PI + 0.45) * 0.025 * typeBlend,
            0,
            lerp(-baseHdZ, -0.28, typeBlend)
          );
        }
      }
    }

    dust.rotation.y = t * 0.016 + curMouse.x * 0.035;
    renderer.render(scene, camera);
  }

  startStageLoop();
}

// ============================================================================
// CANVAS #2: CAPTURABLE MAGNETIC-INSPECT 3D PORCELAIN TECH SPHERES
// (Zero runaway cursor repulsion! Hover slows & faces emblem forward + live
//  tooltip; click/tap captures & filters Verified Stack below!)
// ============================================================================
function initTechSpheresArena() {
  const canvas = document.getElementById("techSpheresCanvas");
  if (!canvas) return;

  const isMobileInit = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileInit ? 1.35 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 17.5);

  function resize() {
    const parent = canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : 640;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  // Studio Porcelain Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 1.16));
  const spotKey = new THREE.DirectionalLight(0xffffff, 1.85);
  spotKey.position.set(14, 16, 20);
  scene.add(spotKey);

  const rimTop = new THREE.DirectionalLight(0xeef4ff, 1.2);
  rimTop.position.set(0, 8, -8);
  scene.add(rimTop);

  const warmBounce = new THREE.PointLight(0xf06035, 14, 36);
  warmBounce.position.set(-10, -6, 8);
  scene.add(warmBounce);

  const slateBounce = new THREE.PointLight(0x64b5f6, 13, 36);
  slateBounce.position.set(10, 5, 6);
  scene.add(slateBounce);

  const TECH_ICONS = [
    { key: "python",   name: "Python",      query: "Python",      color: "#3776AB", accent: "#FFD43B", desc: "Django backends, FastAPI APIs, Blender & AI pipelines" },
    { key: "nextjs",   name: "Next.js 16",  query: "Next.js",     color: "#111214", accent: "#111214", desc: "SSR storefronts, API routes & edge deploys (Aloron Shop)" },
    { key: "django",   name: "Django 5",    query: "Django",      color: "#0C4B33", accent: "#44B78B", desc: "Full-stack web portals, auth & ORM (CodeQuest, Lost & Found)" },
    { key: "ts",       name: "TypeScript",  query: "TypeScript",  color: "#3178C6", accent: "#FFFFFF", desc: "Type-safe Next.js storefronts, Prisma schemas & test suites" },
    { key: "js",       name: "JavaScript",  query: "JavaScript",  color: "#F7DF1E", accent: "#111214", desc: "Interactive Three.js stages, DOM state & Chart.js UIs" },
    { key: "react",    name: "React",       query: "React",       color: "#00B4D8", accent: "#00B4D8", desc: "Stateful UI components, debounced search & live carts" },
    { key: "postgres", name: "PostgreSQL",  query: "PostgreSQL",  color: "#336791", accent: "#64B5F6", desc: "Production relational modeling & Neon/Supabase cloud DBs" },
    { key: "three",    name: "Three.js",    query: "Three.js",    color: "#111214", accent: "#F06035", desc: "Interactive 3D portfolio stages & CodeQuest rover sims" },
    { key: "tailwind", name: "Tailwind",    query: "Tailwind",    color: "#06B6D4", accent: "#0EA5E9", desc: "Responsive design systems & rapid editorial UI builds" },
    { key: "esp32",    name: "ESP32-S3",    query: "ESP32",       color: "#D94A27", accent: "#1F2937", desc: "Dual-core MCU running 512-pt FFT & lightning telemetry" },
    { key: "docker",   name: "Docker",      query: "Docker",      color: "#2496ED", accent: "#0DB7ED", desc: "Reproducible multi-service FastAPI + Postgres stacks" },
    { key: "blender",  name: "Blender 5.3", query: "Blender",     color: "#EA7600", accent: "#265787", desc: "Headless 3D character sculpting, rigging & Python renders" },
    { key: "fastapi",  name: "FastAPI",     query: "FastAPI",     color: "#009688", accent: "#059669", desc: "Async multi-tenant REST APIs with RBAC & JWT auth" },
    { key: "supabase", name: "Supabase",    query: "Supabase",    color: "#1F9D69", accent: "#3ECF8E", desc: "Managed cloud Postgres for live Next.js & Django apps" },
    { key: "prisma",   name: "Prisma",      query: "Prisma",      color: "#1E293B", accent: "#475569", desc: "Type-safe PostgreSQL modeling & schema migrations" },
    { key: "pytorch",  name: "PyTorch",     query: "PyTorch",     color: "#EE4C2C", accent: "#FF7849", desc: "Building neural net & tensor training foundations" },
    { key: "ffmpeg",   name: "FFmpeg",      query: "FFmpeg",      color: "#007808", accent: "#4ADE80", desc: "GTX 1060 NVENC h264 video mastering & -14 LUFS audio" },
    { key: "git",      name: "Git",         query: "Git",         color: "#F05032", accent: "#111214", desc: "Feature branches, PR reviews & clean release history" },
  ];

  function drawTechEmblem(ctx, t, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    if (t.key === "ts" || t.key === "js") {
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.roundRect(-40, -40, 80, 80, 14);
      ctx.fill();
      ctx.fillStyle = t.accent;
      ctx.font = "800 40px 'Space Grotesk', 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.key.toUpperCase(), 2, 4);
    } else if (t.key === "react") {
      ctx.strokeStyle = t.color;
      ctx.lineWidth = 4.5;
      for (let a = 0; a < 3; a++) {
        ctx.save();
        ctx.rotate((a * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, 40, 15, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (t.key === "nextjs") {
      ctx.fillStyle = "#111214";
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 40px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("N", 0, 2);
    } else if (t.key === "python") {
      ctx.fillStyle = "#3776AB";
      ctx.beginPath();
      ctx.roundRect(-26, -34, 34, 34, 11);
      ctx.fill();
      ctx.fillStyle = "#FFD43B";
      ctx.beginPath();
      ctx.roundRect(-8, -8, 34, 34, 11);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(-15, -22, 3.8, 0, Math.PI * 2);
      ctx.arc(15, 15, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111214";
      ctx.font = "700 17px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Python", 0, 48);
    } else if (t.key === "django") {
      ctx.fillStyle = "#0C4B33";
      ctx.beginPath();
      ctx.roundRect(-40, -30, 80, 60, 14);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 36px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("dj", 0, 2);
    } else if (t.key === "three") {
      ctx.strokeStyle = "#111214";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -36); ctx.lineTo(34, 24); ctx.lineTo(-34, 24); ctx.closePath(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -12); ctx.lineTo(16, 15); ctx.lineTo(-16, 15); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = "#F06035";
      ctx.beginPath();
      ctx.arc(0, 6, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (t.key === "tailwind") {
      ctx.fillStyle = "#06B6D4";
      ctx.beginPath();
      ctx.moveTo(-34, -4); ctx.bezierCurveTo(-22, -24, -6, -24, 4, -8); ctx.bezierCurveTo(14, 10, 26, 8, 36, -10);
      ctx.bezierCurveTo(24, 14, 8, 14, -2, -2); ctx.bezierCurveTo(-12, -16, -24, -14, -34, -4); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-34, 16); ctx.bezierCurveTo(-22, -4, -6, -4, 4, 12); ctx.bezierCurveTo(14, 30, 26, 28, 36, 10);
      ctx.bezierCurveTo(24, 34, 8, 34, -2, 18); ctx.bezierCurveTo(-12, 4, -24, 6, -34, 16); ctx.fill();
    } else if (t.key === "esp32") {
      ctx.fillStyle = "#181A20";
      ctx.beginPath();
      ctx.roundRect(-26, -26, 52, 52, 8);
      ctx.fill();
      ctx.strokeStyle = "#F06035";
      ctx.lineWidth = 3.2;
      for (let k = -14; k <= 14; k += 14) {
        ctx.beginPath();
        ctx.moveTo(k, -26); ctx.lineTo(k, -36); ctx.moveTo(k, 26); ctx.lineTo(k, 36);
        ctx.moveTo(-26, k); ctx.lineTo(-36, k); ctx.moveTo(26, k); ctx.lineTo(36, k);
        ctx.stroke();
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 17px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("ESP", 0, 1);
    } else if (t.key === "blender") {
      ctx.strokeStyle = "#EA7600";
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.arc(4, 4, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#265787";
      ctx.beginPath();
      ctx.arc(4, 4, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#EA7600";
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(-34, -12); ctx.lineTo(0, -16);
      ctx.moveTo(-32, 14); ctx.lineTo(-12, 4);
      ctx.stroke();
    } else {
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.arc(0, -12, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 16px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.name.slice(0, 2).toUpperCase(), 0, -11);
      ctx.fillStyle = "#16181D";
      ctx.font = "700 17px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(t.name, 0, 24);
    }
    ctx.restore();
  }

  // UV alignment: u = 0.25 (x = 128 on 512px canvas) maps straight to +Z (front face at rot.y = 0!)
  function makePorcelainTexture(tech) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#FFFFFF");
    grad.addColorStop(0.5, "#F9F5EE");
    grad.addColorStop(1, "#EDE6DA");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
    drawTechEmblem(ctx, tech, 128, 128);
    drawTechEmblem(ctx, tech, 298, 128);
    drawTechEmblem(ctx, tech, 469, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return tex;
  }

  const cachedTextures = TECH_ICONS.map((t) => makePorcelainTexture(t));

  const sphereCount = isMobileInit ? 16 : 24;
  const scales = [0.78, 0.94, 1.04, 0.86, 1.10];
  const baseGeo = new THREE.SphereGeometry(1, isMobileInit ? 24 : 32, isMobileInit ? 18 : 24);
  const spheres = [];
  const sphereMeshes = [];

  for (let i = 0; i < sphereCount; i++) {
    const r = scales[i % scales.length];
    const techIdx = i % TECH_ICONS.length;
    const tech = TECH_ICONS[techIdx];
    const tex = cachedTextures[techIdx];

    // Individual lightweight material per sphere sharing cached texture (enables crisp per-sphere highlight!)
    const mat = new THREE.MeshPhysicalMaterial({
      map: tex,
      emissive: new THREE.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: 0.20,
      roughness: 0.24,
      metalness: 0.08,
      clearcoat: 0.52,
      clearcoatRoughness: 0.16,
    });

    const mesh = new THREE.Mesh(baseGeo, mat);
    mesh.scale.setScalar(r);

    const angle = (i / sphereCount) * Math.PI * 2;
    const spread = 3.1 + (i % 4) * 1.35;
    mesh.position.set(
      Math.cos(angle) * spread * 1.48,
      Math.sin(angle) * spread * 0.82,
      (Math.random() - 0.5) * 2.4
    );
    mesh.rotation.set(
      (Math.random() - 0.5) * 0.25,
      (Math.random() - 0.5) * 0.85,
      0
    );
    scene.add(mesh);
    sphereMeshes.push(mesh);

    const entry = {
      mesh,
      mat,
      tech,
      r,
      curScale: r,
      vx: (Math.random() - 0.5) * 0.012,
      vy: (Math.random() - 0.5) * 0.012,
      vz: (Math.random() - 0.5) * 0.006,
      spinX: (Math.random() - 0.5) * 0.0022,
      spinY: (Math.random() - 0.5) * 0.0042,
      phase: Math.random() * Math.PI * 2,
      freq: 0.45 + Math.random() * 0.45,
    };
    mesh.userData.sphereEntry = entry;
    spheres.push(entry);
  }

  // Raycaster + Floating Frosted Tooltip Elements
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2(99, 99);
  const projVec = new THREE.Vector3();

  let hoveredSphere = null;
  let lockedSphere = null;
  let pointerOnCanvas = false;

  const ttEl = document.getElementById("techSphereTooltip");
  const ttDot = document.getElementById("techTtDot");
  const ttName = document.getElementById("techTtName");
  const ttDesc = document.getElementById("techTtDesc");
  const ttHint = document.getElementById("techTtHint");

  function updateRaycastFromClient(cx, cy) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    pointerNDC.x = ((cx - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((cy - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(sphereMeshes, false);
    return hits.length > 0 ? hits[0].object.userData.sphereEntry : null;
  }

  function updateTooltipUI(active) {
    if (!ttEl) return;
    if (!active) {
      ttEl.classList.remove("is-visible");
      ttEl.setAttribute("aria-hidden", "true");
      return;
    }
    const rect = canvas.getBoundingClientRect();
    projVec.copy(active.mesh.position).project(camera);
    const sx = (projVec.x * 0.5 + 0.5) * rect.width;
    const sy = (-projVec.y * 0.5 + 0.5) * rect.height;

    if (ttDot) ttDot.style.background = active.tech.color;
    if (ttName) ttName.textContent = active.tech.name;
    if (ttDesc) ttDesc.textContent = active.tech.desc;
    if (ttHint) ttHint.textContent = active === lockedSphere ? "Captured · Click again to release" : "Click to capture & filter stack";

    const ttW = Math.min(280, rect.width - 24);
    const clampedX = clamp(sx - ttW * 0.5, 12, Math.max(12, rect.width - ttW - 12));
    const clampedY = clamp(sy - 88, 12, Math.max(12, rect.height - 96));
    ttEl.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
    ttEl.classList.add("is-visible");
    ttEl.setAttribute("aria-hidden", "false");
  }

  canvas.style.cursor = "grab";

  canvas.addEventListener("pointermove", (e) => {
    pointerOnCanvas = true;
    hoveredSphere = updateRaycastFromClient(e.clientX, e.clientY);
    canvas.style.cursor = hoveredSphere ? "pointer" : "grab";
  });

  canvas.addEventListener("pointerleave", () => {
    pointerOnCanvas = false;
    hoveredSphere = null;
    canvas.style.cursor = "grab";
  });

  canvas.addEventListener("pointerdown", (e) => {
    const hit = updateRaycastFromClient(e.clientX, e.clientY);
    if (hit) {
      lockedSphere = lockedSphere === hit ? null : hit;
      // Freeze the captured sphere in place so user can inspect it effortlessly!
      hit.vx = 0;
      hit.vy = 0;
      hit.vz = 0;
      // Gentle ripple to neighboring spheres ONLY (NEVER blasts target away!)
      spheres.forEach((o) => {
        if (o === hit) return;
        const dx = o.mesh.position.x - hit.mesh.position.x;
        const dy = o.mesh.position.y - hit.mesh.position.y;
        const dist = Math.hypot(dx, dy) || 0.1;
        if (dist < 4.8) {
          const ripple = (4.8 - dist) * 0.0085;
          o.vx += (dx / dist) * ripple;
          o.vy += (dy / dist) * ripple;
        }
      });
      window.dispatchEvent(new CustomEvent("sakib:techSelect", { detail: lockedSphere ? hit.tech : null }));
    } else if (lockedSphere) {
      lockedSphere = null;
      window.dispatchEvent(new CustomEvent("sakib:techSelect", { detail: null }));
    }
  });

  // Offscreen WebGL Pause via IntersectionObserver for ice-cool mobile GPU!
  const sphereClock = new THREE.Clock();
  let techVisible = true;
  let techRaf = null;
  const whiteCol = new THREE.Color("#ffffff");
  const accentCol = new THREE.Color("#f06035");

  function startTechLoop() {
    if (techRaf !== null || !techVisible || document.hidden) return;
    techRaf = requestAnimationFrame(stepPhysics);
  }

  function stopTechLoop() {
    if (techRaf !== null) {
      cancelAnimationFrame(techRaf);
      techRaf = null;
    }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => {
        techVisible = entry.isIntersecting;
        if (techVisible) startTechLoop();
        else stopTechLoop();
      },
      { rootMargin: "140px" }
    ).observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopTechLoop();
    else startTechLoop();
  });

  function stepPhysics() {
    if (!techVisible || document.hidden) {
      techRaf = null;
      return;
    }
    techRaf = requestAnimationFrame(stepPhysics);
    const t = sphereClock.getElapsedTime();
    const activeSphere = lockedSphere || hoveredSphere;

    if (!window.__motionPaused) {
      for (let i = 0; i < spheres.length; i++) {
        const a = spheres[i];
        const isActive = a === activeSphere;

        if (isActive) {
          // Magnetic-Inspect: smoothly decelerates, scales up 1.18x, rotates emblem toward camera!
          a.vx *= 0.72;
          a.vy *= 0.72;
          a.vz *= 0.72;
          a.curScale = lerp(a.curScale, a.r * 1.18, 0.14);
          a.mesh.scale.setScalar(a.curScale);

          const targetRotY = Math.round(a.mesh.rotation.y / (Math.PI * 2)) * (Math.PI * 2);
          a.mesh.rotation.y = lerp(a.mesh.rotation.y, targetRotY, 0.14);
          a.mesh.rotation.x = lerp(a.mesh.rotation.x, 0, 0.14);
          a.mesh.rotation.z = lerp(a.mesh.rotation.z, 0, 0.14);

          a.mat.emissive.lerp(accentCol, 0.14);
          a.mat.emissiveIntensity = lerp(a.mat.emissiveIntensity, 0.42, 0.14);
        } else {
          // Calm buoyant orbital drift (easy to catch & click!)
          const driftX = Math.sin(t * a.freq + a.phase) * 0.00055;
          const driftY = Math.cos(t * (a.freq * 0.85) + a.phase * 1.3) * 0.00055;
          const swirlX = -a.mesh.position.y * 0.00007;
          const swirlY =  a.mesh.position.x * 0.00005;

          a.vx += -a.mesh.position.x * 0.00024 + driftX + swirlX;
          a.vy += -a.mesh.position.y * 0.00062 + driftY + swirlY;
          a.vz += -a.mesh.position.z * 0.0012;

          a.curScale = lerp(a.curScale, a.r, 0.10);
          a.mesh.scale.setScalar(a.curScale);

          a.mat.emissive.lerp(whiteCol, 0.10);
          a.mat.emissiveIntensity = lerp(a.mat.emissiveIntensity, 0.20, 0.10);
        }

        // Gentle elastic sphere collisions
        for (let j = i + 1; j < spheres.length; j++) {
          const b = spheres[j];
          const dx = b.mesh.position.x - a.mesh.position.x;
          const dy = b.mesh.position.y - a.mesh.position.y;
          const dz = b.mesh.position.z - a.mesh.position.z;
          const dist = Math.hypot(dx, dy, dz) || 0.001;
          const minDist = a.curScale + b.curScale + 0.32;
          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.048;
            const nx = dx / dist;
            const ny = dy / dist;
            const nz = dz / dist;
            if (a !== activeSphere) {
              a.vx -= nx * overlap;
              a.vy -= ny * overlap;
              a.vz -= nz * overlap;
            }
            if (b !== activeSphere) {
              b.vx += nx * overlap;
              b.vy += ny * overlap;
              b.vz += nz * overlap;
            }
          }
        }

        a.vx *= 0.955;
        a.vy *= 0.955;
        a.vz *= 0.945;
        a.mesh.position.x = clamp(a.mesh.position.x + a.vx, -8.8, 8.8);
        a.mesh.position.y = clamp(a.mesh.position.y + a.vy, -3.9, 3.9);
        a.mesh.position.z = clamp(a.mesh.position.z + a.vz, -2.2, 2.2);

        if (!isActive) {
          a.mesh.rotation.y += a.spinY + a.vx * 0.08;
          a.mesh.rotation.x = lerp(a.mesh.rotation.x + a.spinX, 0, 0.02);
        }
      }
    }

    updateTooltipUI(activeSphere);
    renderer.render(scene, camera);
  }

  startTechLoop();
}

try { initRiggedCharacterStage(); } catch (e) { console.error(e); }
try { initTechSpheresArena(); } catch (e) { console.error(e); }
