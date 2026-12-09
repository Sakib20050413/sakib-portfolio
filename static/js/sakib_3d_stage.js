/* ==========================================================================
   SAKIB.DEV — Real Rigged 3D Character Studio + Full-Bleed Physics Engine (v5.0)
   1) Canvas #1 (#heroAvatarCanvas inside fixed #characterStageWrap):
      - Loads real Blender 5.3.0 rigged GLB (/static/models/sakib_studio_3d.glb)
      - Real 3-Point Studio Lighting + Intro Ramp + Flickering Monitor Screen Light
      - Real 3D Eyeball Tracking (EyePivotL/R) + Natural Blinking (EyelidPivotL/R)
      - Hover Eyebrow Raise (BrowPivotL/R) + Smooth 3D Head Tracking (NeckHead)
      - Live Alternating Typing Animation (ForearmL/R) at Glowing Workstation
      - Exact 4-Stage Moncy Scroll Choreography:
          Stage 1 (Hero): Close-up portrait, tracking cursor/touch
          Stage 2 (About): Glides left & turns toward About story
          Stage 3 (What I Do): Zooms out to 3/4 seated desk view, desk rises,
                               monitor glows & flickers on face, hands type live!
          Stage 4 (Career): Stage smoothly scrolls up & hands off cleanly
   2) Canvas #2 (#techSpheresCanvas):
      - 26 Full-Bleed Glossy White Porcelain 3D Tech-Logo Spheres
      - Always-alive buoyant orbital motion (never freezes on Windows MinAnimate=0!)
      - Desktop mouse + click shockwave + mobile touch scatter physics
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

// ============================================================================
// CANVAS #1: REAL RIGGED 3D SAKIB CHARACTER + SEATED DESK SCROLL CHOREOGRAPHY
// ============================================================================
function initRiggedCharacterStage() {
  const wrap = document.getElementById("characterStageWrap");
  const canvas = document.getElementById("heroAvatarCanvas");
  if (!canvas || !wrap) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Procedural studio reflection environment (zero external HDR latency!)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.05; // Ramps smoothly up on intro!

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(0, 1.84, 2.55);
  const camTarget = new THREE.Vector3(0, 1.66, 0);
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

  // --------------------------------------------------------------------------
  // MONCY-STYLE 3-POINT STUDIO LIGHTING + FLICKERING MONITOR SCREEN LIGHT
  // --------------------------------------------------------------------------
  const hemiLight = new THREE.HemisphereLight(0xeef4ff, 0x161820, 0.35);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5ec, 0.0); // Ramps up smoothly!
  keyLight.position.set(-2.2, 3.4, 3.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimWarm = new THREE.PointLight(0xe55c34, 0.0, 14, 1.6); // Terracotta studio rim
  rimWarm.position.set(2.1, 2.3, -1.6);
  scene.add(rimWarm);

  const rimSlate = new THREE.PointLight(0x7fa6cc, 0.0, 14, 1.6); // Slate steel rim
  rimSlate.position.set(-2.2, 2.1, -1.4);
  scene.add(rimSlate);

  // Dedicated Top-Back Hair Rim Light so sculpted hair pops crisply against Dark Obsidian #050506!
  const hairLight = new THREE.PointLight(0xc2dbf8, 0.0, 12, 1.5);
  hairLight.position.set(0.0, 2.95, -1.25);
  scene.add(hairLight);

  // Live flickering monitor glow light (casts warm code screen reflection onto Sakib's face!)
  const screenLight = new THREE.PointLight(0xff7d47, 0.0, 6.5, 1.8);
  screenLight.position.set(0.04, 1.38, 0.72);
  scene.add(screenLight);

  // Subtle ambient spatial studio particles
  const pCount = window.innerWidth < 768 ? 30 : 64;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 8.5;
    pPos[i * 3 + 1] = Math.random() * 4.2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.5 - 1.2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.024,
    color: 0x9bb7d4,
    transparent: true,
    opacity: 0.35,
  });
  const dust = new THREE.Points(pGeo, pMat);
  scene.add(dust);

  // Sync light/dark theme subtle lighting exposure
  let isLightTheme = false;
  function syncTheme() {
    isLightTheme = document.documentElement.getAttribute("data-theme") === "light";
    pMat.color.setHex(isLightTheme ? 0x3a5e82 : 0x9bb7d4);
    pMat.opacity = isLightTheme ? 0.22 : 0.34;
    hemiLight.intensity = isLightTheme ? 0.85 : 0.42;
  }
  syncTheme();
  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  // --------------------------------------------------------------------------
  // LOAD RIGGED BLENDER 5.3.0 GLB CHARACTER & MAP ARTICULATED JOINTS
  // --------------------------------------------------------------------------
  const stageRoot = new THREE.Group();
  scene.add(stageRoot);

  let modelLoaded = false;
  let introTimer = 0;
  let neckHead = null;
  let torsoPivot = null;
  let eyeL = null, eyeR = null;
  let lidL = null, lidR = null;
  let browL = null, browR = null;
  let forearmL = null, forearmR = null;
  let deskGroup = null, chairGroup = null;
  let monitorScreenMesh = null;
  let browBaseY = { L: 0, R: 0 };
  let lidBaseX = { L: -0.24, R: -0.24 };
  let deskBaseY = 0;

  // Build crisp glowing code-IDE texture dynamically for MonitorScreen!
  function makeCodeScreenTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 288;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0B0E14";
    ctx.fillRect(0, 0, 512, 288);
    // Warm editorial IDE header bar
    ctx.fillStyle = "#161B26";
    ctx.fillRect(0, 0, 512, 28);
    ["#E55C34", "#F59E0B", "#34D399"].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(20 + i * 16, 14, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    // Crisp syntax-highlighted code lines
    const lines = [
      ["#E55C34", 36, 56, 120], ["#7FA6CC", 168, 56, 180],
      ["#94A3B8", 54, 78, 220], ["#34D399", 286, 78, 120],
      ["#7FA6CC", 54, 100, 140], ["#E55C34", 206, 100, 195],
      ["#F4F2EE", 72, 122, 260], ["#7FA6CC", 72, 144, 190],
      ["#E55C34", 54, 174, 150], ["#34D399", 216, 174, 170],
      ["#94A3B8", 72, 196, 290], ["#7FA6CC", 72, 218, 210],
      ["#E55C34", 54, 246, 110], ["#F4F2EE", 174, 246, 220],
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
    "/static/models/sakib_studio_3d.glb?v=51",
    (gltf) => {
      const rootObj = gltf.scene;
      rootObj.traverse((node) => {
        if (node.isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
        if (node.name === "NeckHead") neckHead = node;
        if (node.name === "TorsoPivot") torsoPivot = node;
        if (node.name === "EyePivotL") eyeL = node;
        if (node.name === "EyePivotR") eyeR = node;
        if (node.name === "EyelidPivotL") { lidL = node; lidBaseX.L = node.rotation.x; }
        if (node.name === "EyelidPivotR") { lidR = node; lidBaseX.R = node.rotation.x; }
        if (node.name === "BrowPivotL") { browL = node; browBaseY.L = node.position.y; }
        if (node.name === "BrowPivotR") { browR = node; browBaseY.R = node.position.y; }
        if (node.name === "ForearmL") forearmL = node;
        if (node.name === "ForearmR") forearmR = node;
        if (node.name === "DeskGroup") { deskGroup = node; deskBaseY = node.position.y; }
        if (node.name === "ChairGroup") chairGroup = node;
        if (node.name === "MonitorScreen") monitorScreenMesh = node;
      });

      if (monitorScreenMesh && monitorScreenMesh.material) {
        const codeTex = makeCodeScreenTexture();
        monitorScreenMesh.material = new THREE.MeshStandardMaterial({
          map: codeTex,
          emissive: new THREE.Color("#ff8a54"),
          emissiveMap: codeTex,
          emissiveIntensity: 1.8,
          roughness: 0.16,
          metalness: 0.05,
        });
      }

      // Start with Desk & Chair tucked cleanly out of Hero portrait view
      if (deskGroup) deskGroup.visible = false;
      if (chairGroup) chairGroup.visible = false;

      stageRoot.add(rootObj);
      modelLoaded = true;
      window.__sakib3DReady = true;
    },
    undefined,
    (err) => {
      console.error("Failed loading sakib_studio_3d.glb:", err);
    }
  );

  // --------------------------------------------------------------------------
  // CURSOR & TOUCH TRACKING + FACE HOVER EYEBROW REACTION
  // --------------------------------------------------------------------------
  const targetMouse = { x: 0, y: 0 };
  const curMouse = { x: 0, y: 0 };
  let isHoveringFace = false;
  let browLift = 0;

  window.addEventListener("pointermove", (e) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    isHoveringFace = Math.abs(targetMouse.x) < 0.24 && Math.abs(targetMouse.y) < 0.34 && window.scrollY < window.innerHeight * 0.5;
  });

  window.addEventListener("touchmove", (e) => {
    if (!e.touches || !e.touches[0]) return;
    targetMouse.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -((e.touches[0].clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  window.addEventListener("touchend", () => {
    setTimeout(() => { targetMouse.x = 0; targetMouse.y = 0; }, 1600);
  });

  // Natural Blinking State Machine (every 3.0–5.2s + occasional double-blink!)
  let nextBlinkAt = 2.4;
  let blinkElapsed = -1;
  let doubleBlinkQueued = false;

  // Flickering Monitor Screen Light State (like Moncy GsapScroll.ts!)
  let screenFlickerTarget = 1.0;
  let screenFlickerVal = 1.0;
  setInterval(() => {
    screenFlickerTarget = 0.65 + Math.random() * 0.75;
  }, 190);

  // DOM References for Synchronized Hero & Rim Scroll Choreography
  const heroLeft = document.getElementById("heroLeftFlank");
  const heroRight = document.getElementById("heroRightFlank");
  const heroControls = document.querySelector(".hero-bottom-controls");
  const heroRim = document.getElementById("characterRimAura");
  const aboutEl = document.getElementById("about");
  const whatEl = document.getElementById("whatido");
  const careerEl = document.getElementById("career");

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;

    if (window.__motionPaused) {
      renderer.render(scene, camera);
      return;
    }

    // 1. Dramatic Studio Lights Ramp-Up on Load (Includes Hair Rim Light for Dark Mode Clarity!)
    if (modelLoaded && introTimer < 1.6) {
      introTimer = Math.min(1.6, introTimer + dt);
      const k = smoothstep(0, 1.6, introTimer);
      keyLight.intensity = lerp(0, isLightTheme ? 2.45 : 2.25, k);
      rimWarm.intensity = lerp(0, isLightTheme ? 6.5 : 14.5, k);
      rimSlate.intensity = lerp(0, isLightTheme ? 5.5 : 12.0, k);
      hairLight.intensity = lerp(0, isLightTheme ? 4.5 : 14.0, k);
      scene.environmentIntensity = lerp(0.05, isLightTheme ? 0.65 : 0.45, k);
    } else if (modelLoaded) {
      hairLight.intensity = lerp(hairLight.intensity, isLightTheme ? 4.5 : 14.0, 0.08);
      keyLight.intensity = lerp(keyLight.intensity, isLightTheme ? 2.45 : 2.25, 0.08);
    }

    curMouse.x = lerp(curMouse.x, targetMouse.x, 0.085);
    curMouse.y = lerp(curMouse.y, targetMouse.y, 0.085);

    // 2. Measure Exact Scroll Stage Progress across Hero -> About -> WhatIDo -> Career
    const sy = window.scrollY;
    const vh = Math.max(1, window.innerHeight);
    const isDesktop = window.innerWidth >= 1024;
    const isMobile = window.innerWidth < 768;

    const aboutTop = aboutEl ? aboutEl.offsetTop : vh;
    const whatTop = whatEl ? whatEl.offsetTop : vh * 2;
    const careerTop = careerEl ? careerEl.offsetTop : vh * 3;

    // Normalized smooth progress for each Moncy scroll phase:
    // pAbout:  0 (Hero top) -> 1 (Centered on About)
    // pDesk:   0 (About)    -> 1 (Centered on What I Do — Sitting & Typing at Glowing Desk!)
    // pExit:   0 (WhatIDo)  -> 1 (Career enters — 3D stage glides smoothly up & exits!)
    const pAbout = clamp(sy / Math.max(1, aboutTop), 0, 1);
    const pDesk = clamp((sy - aboutTop * 0.65) / Math.max(1, (whatTop - aboutTop * 0.65)), 0, 1);
    const pExit = clamp((sy - (whatTop + vh * 0.15)) / Math.max(1, (careerTop - whatTop + vh * 0.15)), 0, 1);

    const sAbout = smoothstep(0, 1, pAbout);
    const sDesk = smoothstep(0, 1, pDesk);
    const sExit = smoothstep(0, 1, pExit);

    // 3. Synchronize Fixed Wrapper Slide-Out + Mobile 3-Act Continuity (Hero -> Clean About -> Mobile Seated Desk!)
    let mobileDeskMix = 0;
    if (isDesktop) {
      wrap.style.transform = `translate3d(0, ${(-sExit * 105).toFixed(2)}vh, 0)`;
      wrap.style.opacity = (1 - smoothstep(0.65, 1.0, sExit)).toFixed(3);
    } else {
      // Mobile Act 1: Hero visible -> fades smoothly out during #about so portrait & bio stay 100% crisp
      // Mobile Act 3: Smoothly fades BACK IN right inside #whatido's top 3D desk showcase slot!
      const mobHeroVis = 1 - smoothstep(0.28, 0.78, pAbout);
      const mobDeskIn = smoothstep(whatTop - vh * 0.62, whatTop - vh * 0.08, sy);
      const mobDeskOut = 1 - smoothstep(whatTop + vh * 0.36, careerTop - vh * 0.25, sy);
      mobileDeskMix = clamp(mobDeskIn * mobDeskOut, 0, 1);

      const mobOp = Math.max(mobHeroVis, mobileDeskMix);
      const mobShiftY = mobHeroVis > mobileDeskMix ? -(1 - mobHeroVis) * 28 : -5 * mobileDeskMix;
      wrap.style.transform = `translate3d(0, ${mobShiftY.toFixed(1)}vh, 0)`;
      wrap.style.opacity = mobOp.toFixed(3);
    }

    if (heroLeft && heroRight) {
      const heroFade = clamp(1 - pAbout * 2.1, 0, 1);
      const shiftY = pAbout * 78;
      heroLeft.style.opacity = heroFade.toFixed(3);
      heroLeft.style.transform = `translate3d(${(-pAbout * 24).toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
      heroRight.style.opacity = heroFade.toFixed(3);
      heroRight.style.transform = `translate3d(${(pAbout * 24).toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
      if (heroControls) heroControls.style.opacity = clamp(1 - pAbout * 2.4, 0, 1).toFixed(3);
    }

    if (heroRim) {
      const rimOp = isDesktop
        ? clamp((1 - sDesk * 0.85) * (1 - sExit), 0, 1)
        : clamp((1 - smoothstep(0.25, 0.75, pAbout)), 0, 1);
      const rimX = isDesktop ? lerp(0, -24, sAbout) + curMouse.x * 1.4 : curMouse.x * 1.5;
      const rimScale = 1 + Math.sin(t * 1.35) * 0.04;
      heroRim.style.opacity = rimOp.toFixed(3);
      heroRim.style.transform = `translate(calc(-50% + ${rimX.toFixed(1)}vw), -50%) scale(${rimScale.toFixed(3)})`;
    }

    // 4. Camera & Character 4-Stage Choreography (Precision-Framed for Desktop + Mobile Seated Desk!)
    if (isDesktop) {
      // Stage 1 (Hero):  Centered full head+shoulders with crisp headroom below navbar
      // Stage 2 (About): Glides cleanly into LEFT 5 cols seated visibly in ergonomic studio chair!
      // Stage 3 (Desk):  Pulls back to 3/4 seated workstation in LEFT 6 cols with glowing code monitor!
      const camX = lerp(lerp(0.0, 0.72, sAbout), -1.15, sDesk);
      const camY = lerp(lerp(1.78, 1.72, sAbout), 1.72, sDesk);
      const camZ = lerp(lerp(2.75, 3.65, sAbout), 4.65, sDesk);
      camera.position.set(camX, camY, camZ);

      const lookX = lerp(lerp(0.0, 0.78, sAbout), 0.88, sDesk);
      const lookY = lerp(lerp(1.64, 1.44, sAbout), 1.18, sDesk);
      const lookZ = lerp(0.0, 0.15, sDesk);
      camTarget.set(lookX, lookY, lookZ);
      camera.lookAt(camTarget);

      stageRoot.rotation.y = lerp(lerp(0.0, 0.34, sAbout), 0.48, sDesk);
      stageRoot.position.y = Math.sin(t * 1.5) * 0.012 * (1 - sDesk);
    } else {
      // Mobile / Tablet: Smoothly switches between centered Hero close-up AND 3/4 Seated Desk inside #whatido!
      const mCamX = lerp(0.0, -2.05, mobileDeskMix);
      const mCamY = lerp(isMobile ? 1.88 : 1.78, 1.80, mobileDeskMix);
      const mCamZ = lerp(isMobile ? 4.25 : 3.25, isMobile ? 5.75 : 4.45, mobileDeskMix);
      camera.position.set(mCamX, mCamY, mCamZ);

      const mLookX = lerp(0.0, -0.04, mobileDeskMix);
      const mLookY = lerp(isMobile ? 1.70 : 1.62, 1.18, mobileDeskMix);
      const mLookZ = lerp(0.0, 0.20, mobileDeskMix);
      camTarget.set(mLookX, mLookY, mLookZ);
      camera.lookAt(camTarget);

      stageRoot.rotation.y = lerp(curMouse.x * 0.14, 0.38, mobileDeskMix);
      stageRoot.position.y = Math.sin(t * 1.5) * 0.014 * (1 - mobileDeskMix);
    }

    // 5. Ergonomic Chair ALWAYS Supports Seated Body (About + Desk) & Desk Rises Smoothly in What I Do!
    const deskReveal = isDesktop ? smoothstep(0.18, 0.78, sDesk) : mobileDeskMix;
    const chairReveal = isDesktop ? Math.max(smoothstep(0.06, 0.36, sAbout), deskReveal) : mobileDeskMix;
    if (deskGroup) {
      deskGroup.visible = deskReveal > 0.02;
      deskGroup.position.y = deskBaseY - (1 - deskReveal) * 0.55;
      deskGroup.scale.setScalar(0.85 + deskReveal * 0.15);
    }
    if (chairGroup) {
      chairGroup.visible = chairReveal > 0.02;
      chairGroup.position.y = -(1 - chairReveal) * 0.28;
    }

    screenFlickerVal = lerp(screenFlickerVal, screenFlickerTarget, 0.14);
    screenLight.intensity = deskReveal * screenFlickerVal * 7.5;
    if (monitorScreenMesh && monitorScreenMesh.material) {
      monitorScreenMesh.material.emissiveIntensity = deskReveal * (1.4 + screenFlickerVal * 1.2);
    }

    // Dynamic Rim Light Sweep responding subtly to cursor
    rimWarm.position.x = 2.1 + curMouse.x * 0.8;
    rimWarm.position.y = 2.2 + curMouse.y * 0.6;
    rimSlate.position.x = -2.2 + curMouse.x * 0.5;

    // 6. REAL 3D CHARACTER ANIMATIONS: Head, Eyes, Blinking, Eyebrows, Breathing & Typing!
    if (modelLoaded) {
      // Subtle Chest Breathing + gentle lean-in while coding at desk
      if (torsoPivot) {
        torsoPivot.rotation.x = lerp(0.0, 0.10, deskReveal) + Math.sin(t * 1.7) * 0.012;
      }

      // Smooth 3D Head Tracking (follows cursor in Hero/About, looks naturally at Monitor while typing!)
      if (neckHead) {
        const trackWeight = 1 - deskReveal * 0.85;
        const targetHeadY = curMouse.x * 0.42 * trackWeight + deskReveal * 0.06;
        const targetHeadX = (-curMouse.y * 0.24) * trackWeight + deskReveal * 0.16;
        const targetHeadZ = (-curMouse.x * 0.06) * trackWeight;
        neckHead.rotation.y = lerp(neckHead.rotation.y, targetHeadY, 0.09);
        neckHead.rotation.x = lerp(neckHead.rotation.x, targetHeadX, 0.09);
        neckHead.rotation.z = lerp(neckHead.rotation.z, targetHeadZ, 0.08);
      }

      // REAL 3D EYEBALL TRACKING (Glossy Pupils Track Cursor / Scan Code Screen!)
      if (eyeL && eyeR) {
        const scanX = deskReveal * Math.sin(t * 2.4) * 0.14;
        const targetEyeY = lerp(curMouse.x * 0.34, scanX, deskReveal);
        const targetEyeX = lerp(-curMouse.y * 0.22, 0.14, deskReveal);
        eyeL.rotation.y = lerp(eyeL.rotation.y, targetEyeY, 0.18);
        eyeR.rotation.y = lerp(eyeR.rotation.y, targetEyeY, 0.18);
        eyeL.rotation.x = lerp(eyeL.rotation.x, targetEyeX, 0.18);
        eyeR.rotation.x = lerp(eyeR.rotation.x, targetEyeX, 0.18);
      }

      // NATURAL PERIODIC BLINKING (Eyelids close crisply in 140ms!)
      if (lidL && lidR) {
        if (blinkElapsed < 0 && t >= nextBlinkAt) {
          blinkElapsed = 0;
          doubleBlinkQueued = Math.random() < 0.22;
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
              nextBlinkAt = t + 2.8 + Math.random() * 2.8;
            }
          }
        }
        const lidAngle = lidBaseX.L + blinkAmount * 0.85;
        lidL.rotation.x = lidAngle;
        lidR.rotation.x = lidAngle;
      }

      // PLAYFUL EYEBROW RAISE ON HOVER!
      if (browL && browR) {
        browLift = lerp(browLift, isHoveringFace ? 0.026 : 0, 0.12);
        browL.position.y = browBaseY.L + browLift;
        browR.position.y = browBaseY.R + browLift;
      }

      // LIVE RHYTHMIC KEYBOARD TYPING ANIMATION (Both Forearms & Hands Typing!)
      if (forearmL && forearmR) {
        const typeAmp = 0.045 + deskReveal * 0.085;
        forearmL.rotation.x = Math.sin(t * 11.5) * typeAmp + Math.sin(t * 4.3) * 0.025;
        forearmR.rotation.x = Math.sin(t * 11.5 + 2.1) * typeAmp + Math.cos(t * 5.1) * 0.025;
        forearmL.rotation.y = Math.sin(t * 3.1) * 0.04 * deskReveal;
        forearmR.rotation.y = Math.cos(t * 3.4) * 0.04 * deskReveal;
      }
    }

    dust.rotation.y = t * 0.018 + curMouse.x * 0.04;
    renderer.render(scene, camera);
  }
  animate();
}

// ============================================================================
// CANVAS #2: ALWAYS-ALIVE FULL-BLEED GLOSSY WHITE 3D PORCELAIN TECH SPHERES
// (NEVER freezes on Windows MinAnimate=0 — continuous buoyant drift + collision
//  + mouse/touch scatter + click shockwave!)
// ============================================================================
function initTechSpheresArena() {
  const canvas = document.getElementById("techSpheresCanvas");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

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
  scene.add(new THREE.AmbientLight(0xffffff, 1.18));
  const spotKey = new THREE.DirectionalLight(0xffffff, 1.9);
  spotKey.position.set(14, 16, 20);
  scene.add(spotKey);

  const rimTop = new THREE.DirectionalLight(0xeef4ff, 1.25);
  rimTop.position.set(0, 8, -8);
  scene.add(rimTop);

  const warmBounce = new THREE.PointLight(0xe55c34, 16, 36);
  warmBounce.position.set(-10, -6, 8);
  scene.add(warmBounce);

  const slateBounce = new THREE.PointLight(0x7fa6cc, 14, 36);
  slateBounce.position.set(10, 5, 6);
  scene.add(slateBounce);

  const TECH_ICONS = [
    { key: "python",   name: "Python",   color: "#3776AB", accent: "#FFD43B" },
    { key: "nextjs",   name: "Next.js",  color: "#111214", accent: "#111214" },
    { key: "django",   name: "Django",   color: "#0C4B33", accent: "#44B78B" },
    { key: "ts",       name: "TS",       color: "#3178C6", accent: "#FFFFFF" },
    { key: "js",       name: "JS",       color: "#F7DF1E", accent: "#111214" },
    { key: "react",    name: "React",    color: "#00B4D8", accent: "#00B4D8" },
    { key: "postgres", name: "Postgres", color: "#336791", accent: "#7FA6CC" },
    { key: "three",    name: "Three.js", color: "#111214", accent: "#E55C34" },
    { key: "tailwind", name: "Tailwind", color: "#06B6D4", accent: "#0EA5E9" },
    { key: "esp32",    name: "ESP32",    color: "#D94A27", accent: "#1F2937" },
    { key: "docker",   name: "Docker",   color: "#2496ED", accent: "#0DB7ED" },
    { key: "blender",  name: "Blender",  color: "#EA7600", accent: "#265787" },
    { key: "fastapi",  name: "FastAPI",  color: "#009688", accent: "#059669" },
    { key: "supabase", name: "Supabase", color: "#1F9D69", accent: "#3ECF8E" },
    { key: "prisma",   name: "Prisma",   color: "#1E293B", accent: "#475569" },
    { key: "pytorch",  name: "PyTorch",  color: "#EE4C2C", accent: "#FF7849" },
    { key: "ffmpeg",   name: "FFmpeg",   color: "#007808", accent: "#4ADE80" },
    { key: "git",      name: "Git",      color: "#F05032", accent: "#111214" },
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
      ctx.font = "800 42px 'Geist', 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.name, 2, 4);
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
      ctx.font = "800 40px 'Syne', 'Segoe UI', sans-serif";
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
      ctx.font = "700 18px 'Geist', sans-serif";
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
      ctx.fillStyle = "#E55C34";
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
      ctx.strokeStyle = "#E55C34";
      ctx.lineWidth = 3.2;
      for (let k = -14; k <= 14; k += 14) {
        ctx.beginPath();
        ctx.moveTo(k, -26); ctx.lineTo(k, -36); ctx.moveTo(k, 26); ctx.lineTo(k, 36);
        ctx.moveTo(-26, k); ctx.lineTo(-36, k); ctx.moveTo(26, k); ctx.lineTo(36, k);
        ctx.stroke();
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 17px 'IBM Plex Mono', monospace";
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
      ctx.font = "800 17px 'Geist', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.name.slice(0, 2).toUpperCase(), 0, -11);
      ctx.fillStyle = "#16181D";
      ctx.font = "700 18px 'Geist', 'Segoe UI', sans-serif";
      ctx.fillText(t.name, 0, 24);
    }
    ctx.restore();
  }

  function makePorcelainTexture(tech) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#FFFFFF");
    grad.addColorStop(0.5, "#F6F5F1");
    grad.addColorStop(1, "#ECEAE4");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
    drawTechEmblem(ctx, tech, 85, 128);
    drawTechEmblem(ctx, tech, 256, 128);
    drawTechEmblem(ctx, tech, 427, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return tex;
  }

  const materials = TECH_ICONS.map((t) => {
    const tex = makePorcelainTexture(t);
    return new THREE.MeshPhysicalMaterial({
      map: tex,
      emissive: new THREE.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: 0.22,
      roughness: 0.24,
      metalness: 0.10,
      clearcoat: 0.55,
      clearcoatRoughness: 0.16,
    });
  });

  const sphereCount = window.innerWidth < 768 ? 16 : 26;
  const scales = [0.76, 0.92, 1.05, 0.85, 1.12];
  const baseGeo = new THREE.SphereGeometry(1, 32, 28);
  const spheres = [];

  for (let i = 0; i < sphereCount; i++) {
    const r = scales[i % scales.length];
    const mat = materials[i % materials.length];
    const mesh = new THREE.Mesh(baseGeo, mat);
    mesh.scale.setScalar(r);

    const angle = (i / sphereCount) * Math.PI * 2;
    const spread = 3.2 + (i % 4) * 1.4;
    mesh.position.set(
      Math.cos(angle) * spread * 1.5,
      Math.sin(angle) * spread * 0.85,
      (Math.random() - 0.5) * 2.8
    );
    mesh.rotation.set(
      (Math.random() - 0.5) * 0.45,
      Math.PI * 0.5 + (Math.random() - 0.5) * 0.65,
      (Math.random() - 0.5) * 0.3
    );
    scene.add(mesh);

    spheres.push({
      mesh,
      r,
      vx: (Math.random() - 0.5) * 0.035,
      vy: (Math.random() - 0.5) * 0.035,
      vz: (Math.random() - 0.5) * 0.015,
      spinX: (Math.random() - 0.5) * 0.008,
      spinY: (Math.random() - 0.5) * 0.011,
      phase: Math.random() * Math.PI * 2,
      freq: 0.65 + Math.random() * 0.65,
    });
  }

  const pointerWorld = new THREE.Vector3(99, 99, 0);
  let pointerInside = false;

  function setPointerFromClient(cx, cy) {
    const rect = canvas.getBoundingClientRect();
    const nx = ((cx - rect.left) / rect.width) * 2 - 1;
    const ny = -((cy - rect.top) / rect.height) * 2 + 1;
    pointerWorld.set(nx * 9.2, ny * 4.5, 0.4);
    pointerInside = true;
  }

  canvas.addEventListener("pointermove", (e) => setPointerFromClient(e.clientX, e.clientY));
  canvas.addEventListener("pointerleave", () => { pointerInside = false; });
  canvas.addEventListener("pointerdown", (e) => {
    setPointerFromClient(e.clientX, e.clientY);
    // Fun tactile burst impulse on click/tap!
    spheres.forEach((a) => {
      const dx = a.mesh.position.x - pointerWorld.x;
      const dy = a.mesh.position.y - pointerWorld.y;
      const dist = Math.hypot(dx, dy) || 0.1;
      if (dist < 6.0) {
        const burst = (6.0 - dist) * 0.045;
        a.vx += (dx / dist) * burst;
        a.vy += (dy / dist) * burst;
      }
    });
  });
  canvas.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) setPointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  canvas.addEventListener("touchend", () => { pointerInside = false; });

  const sphereClock = new THREE.Clock();

  function stepPhysics() {
    requestAnimationFrame(stepPhysics);
    const t = sphereClock.getElapsedTime();

    if (!window.__motionPaused) {
      for (let i = 0; i < spheres.length; i++) {
        const a = spheres[i];

        // Continuous alive buoyant drift + gentle swirl (NEVER freezes into a dead static clump!)
        const driftX = Math.sin(t * a.freq + a.phase) * 0.0018;
        const driftY = Math.cos(t * (a.freq * 0.85) + a.phase * 1.3) * 0.0018;
        const swirlX = -a.mesh.position.y * 0.00018;
        const swirlY =  a.mesh.position.x * 0.00012;

        // Wide elastic attraction toward center cloud
        a.vx += -a.mesh.position.x * 0.00032 + driftX + swirlX;
        a.vy += -a.mesh.position.y * 0.00088 + driftY + swirlY;
        a.vz += -a.mesh.position.z * 0.0014;

        // Cursor / Touch repulsion scatter
        if (pointerInside) {
          const dx = a.mesh.position.x - pointerWorld.x;
          const dy = a.mesh.position.y - pointerWorld.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 3.6 && dist > 0.01) {
            const push = (3.6 - dist) * 0.016;
            a.vx += (dx / dist) * push;
            a.vy += (dy / dist) * push;
          }
        }

        // Pairwise elastic sphere collisions
        for (let j = i + 1; j < spheres.length; j++) {
          const b = spheres[j];
          const dx = b.mesh.position.x - a.mesh.position.x;
          const dy = b.mesh.position.y - a.mesh.position.y;
          const dz = b.mesh.position.z - a.mesh.position.z;
          const dist = Math.hypot(dx, dy, dz) || 0.001;
          const minDist = a.r + b.r + 0.34;
          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.064;
            const nx = dx / dist;
            const ny = dy / dist;
            const nz = dz / dist;
            a.vx -= nx * overlap;
            a.vy -= ny * overlap;
            a.vz -= nz * overlap;
            b.vx += nx * overlap;
            b.vy += ny * overlap;
            b.vz += nz * overlap;
          }
        }

        a.vx *= 0.968;
        a.vy *= 0.968;
        a.vz *= 0.955;
        a.mesh.position.x = clamp(a.mesh.position.x + a.vx, -9.0, 9.0);
        a.mesh.position.y = clamp(a.mesh.position.y + a.vy, -4.1, 4.1);
        a.mesh.position.z = clamp(a.mesh.position.z + a.vz, -2.5, 2.5);

        a.mesh.rotation.y += a.spinY + a.vx * 0.16;
        a.mesh.rotation.x += a.spinX - a.vy * 0.16;
      }
    }

    renderer.render(scene, camera);
  }
  stepPhysics();
}

try { initRiggedCharacterStage(); } catch (e) { console.error(e); }
try { initTechSpheresArena(); } catch (e) { console.error(e); }
