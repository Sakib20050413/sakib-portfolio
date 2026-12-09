/* ==========================================================================
   SAKIB.DEV — Dual Three.js WebGL Engine (Canvas #1 + Canvas #2)
   1) Hero 3D Human-Face Avatar Stage: GLSL Depth-Map Parallax + Cursor Rim-Light
      + 3D Rotating Orbital Studio Rings + Volumetric Dust + Avatar/Portrait Switch
   2) Tech Stack Interactive 3D Physics Spheres Arena (18 Studio Tech Orbs)
   ========================================================================== */

import * as THREE from "three";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ============================================================================
// CANVAS #1: HERO 3D HUMAN-FACE AVATAR STAGE (GLSL DEPTH PARALLAX + 3D HALO)
// ============================================================================
function initHeroAvatarStage() {
  const canvas = document.getElementById("heroAvatarCanvas");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 6.2);

  function resize() {
    const parent = canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  const loader = new THREE.TextureLoader();
  const avatarTex = loader.load("/static/img/brand/sakib-3d-avatar.webp");
  avatarTex.colorSpace = THREE.SRGBColorSpace;
  const depthTex = loader.load("/static/img/brand/sakib-3d-depth.webp");
  const portraitTex = loader.load("/static/img/brand/sakib-portrait.webp");
  portraitTex.colorSpace = THREE.SRGBColorSpace;

  // GLSL Depth-Displacement + Dynamic Studio Rim-Light + Circular Feather Shader
  const uniforms = {
    uTex: { value: avatarTex },
    uDepth: { value: depthTex },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uTime: { value: 0 },
    uStrength: { value: 0.042 },
    uIsLight: { value: 0.0 },
    uIsPortrait: { value: 0.0 },
  };

  const avatarMat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uTex;
      uniform sampler2D uDepth;
      uniform vec2 uMouse;
      uniform float uTime;
      uniform float uStrength;
      uniform float uIsLight;
      uniform float uIsPortrait;
      varying vec2 vUv;

      void main() {
        // Use anatomical depth map for 3D avatar, smooth volumetric bust dome for real photo (zero ghosting!)
        float avatarDepth = texture2D(uDepth, vUv).r;
        float domeDepth = smoothstep(0.54, 0.08, length((vUv - vec2(0.5, 0.54)) * vec2(1.16, 0.94)));
        float d = mix(avatarDepth, domeDepth, uIsPortrait);

        // True 3D parallax offset driven by depth relief + cursor look vector
        vec2 parallax = uMouse * (d - 0.35) * uStrength;
        vec2 uv = clamp(vUv + parallax, 0.005, 0.995);

        vec4 col = texture2D(uTex, uv);

        // Subtle dynamic terracotta + slate studio rim light responding to cursor
        float rim = smoothstep(0.18, 0.72, d) * (1.0 - smoothstep(0.72, 0.96, d));
        float lightDir = clamp(dot(normalize(vUv - 0.5), normalize(uMouse + vec2(0.001))) * 0.5 + 0.5, 0.0, 1.0);
        float rimPower = mix(1.0, 0.45, uIsPortrait);
        vec3 rimEmber = vec3(0.90, 0.36, 0.20) * rim * lightDir * 0.20 * rimPower;
        vec3 rimSlate = vec3(0.48, 0.66, 0.84) * rim * (1.0 - lightDir) * 0.14 * rimPower;
        col.rgb += rimEmber + rimSlate;

        // Tighter clean oval medallion in Light Mode so adjacent dark typography has 100% paper contrast
        vec2 centered = (vUv - vec2(0.5, 0.50)) * mix(vec2(1.08, 1.02), vec2(1.24, 1.06), uIsLight);
        float dist = length(centered);
        float innerEdge = mix(0.36, 0.30, uIsLight);
        float outerEdge = mix(0.485, 0.435, uIsLight);
        float alpha = 1.0 - smoothstep(innerEdge, outerEdge, dist);

        // Softly key darkest studio backdrop pixels in Dark Mode only; preserve rich jet-black hair/eyes in Light Mode medallion!
        float lum = dot(col.rgb, vec3(0.299, 0.587, 0.114));
        float darkAlpha = alpha * max(smoothstep(0.012, 0.065, lum), 0.92 * smoothstep(0.42, 0.25, dist));
        col.a = mix(darkAlpha, alpha, uIsLight);

        gl_FragColor = col;
      }
    `,
  });

  const avatarGroup = new THREE.Group();
  scene.add(avatarGroup);

  const bustPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.35, 3.35, 1, 1), avatarMat);
  bustPlane.position.set(0, -0.05, 0.15);
  avatarGroup.add(bustPlane);

  // Subtle 3D Architectural Halo Rings Orbiting Behind Sakib's 3D Avatar
  const ringMat1 = new THREE.MeshBasicMaterial({
    color: 0x7fa6cc,
    transparent: true,
    opacity: 0.22,
    wireframe: false,
  });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.008, 12, 96), ringMat1);
  ring1.position.set(0, 0.0, -0.6);
  ring1.rotation.set(0.35, 0.2, 0);
  scene.add(ring1);

  const ringMat2 = new THREE.MeshBasicMaterial({
    color: 0xe55c34,
    transparent: true,
    opacity: 0.32,
  });
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.006, 12, 96), ringMat2);
  ring2.position.set(0, 0.0, -0.85);
  ring2.rotation.set(-0.42, -0.3, 0.2);
  scene.add(ring2);

  // Floating 3D Studio Embers / Spatial Dust Particles
  const pCount = window.innerWidth < 768 ? 45 : 95;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 9.5;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.0 - 1.4;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.032,
    color: 0x9bb7d4,
    transparent: true,
    opacity: 0.45,
  });
  const dust = new THREE.Points(pGeo, pMat);
  scene.add(dust);

  // Avatar <-> Real Portrait Live Stage Switcher
  window.__setHeroStageMode = function (mode) {
    if (mode === "portrait") {
      uniforms.uTex.value = portraitTex;
      uniforms.uStrength.value = 0.022;
      uniforms.uIsPortrait.value = 1.0;
    } else {
      uniforms.uTex.value = avatarTex;
      uniforms.uStrength.value = 0.044;
      uniforms.uIsPortrait.value = 0.0;
    }
  };

  // Sync light/dark theme subtle shader behavior
  function syncThemeUniform() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    uniforms.uIsLight.value = isLight ? 1.0 : 0.0;
    ringMat1.opacity = isLight ? 0.32 : 0.22;
    pMat.color.setHex(isLight ? 0x3a5e82 : 0x9bb7d4);
  }
  syncThemeUniform();
  const obs = new MutationObserver(syncThemeUniform);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const targetMouse = { x: 0, y: 0 };
  const curMouse = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    uniforms.uTime.value = t;

    curMouse.x += (targetMouse.x - curMouse.x) * 0.075;
    curMouse.y += (targetMouse.y - curMouse.y) * 0.075;
    uniforms.uMouse.value.set(curMouse.x, curMouse.y);

    if (!reducedMotion) {
      // Smooth 3D head-turn plane tilt + subtle breathing
      avatarGroup.rotation.y = curMouse.x * 0.14;
      avatarGroup.rotation.x = -curMouse.y * 0.09;
      avatarGroup.position.y = Math.sin(t * 1.45) * 0.045;

      // Responsive base distance + subtle scroll parallax zoom when scrolling past hero
      const baseZ = window.innerWidth < 768 ? 7.9 : 6.45;
      const scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      camera.position.z = baseZ - scrollRatio * 0.8;
      avatarGroup.position.y += scrollRatio * 0.45 + (window.innerWidth < 768 ? 0.18 : 0);

      ring1.rotation.z = t * 0.14;
      ring1.rotation.x = 0.35 + curMouse.y * 0.16;
      ring2.rotation.z = -t * 0.11;
      ring2.rotation.y = -0.3 + curMouse.x * 0.18;

      dust.rotation.y = t * 0.025 + curMouse.x * 0.06;
      dust.rotation.x = curMouse.y * 0.04;
    }

    renderer.render(scene, camera);
  }
  animate();
}

// ============================================================================
// CANVAS #2: INTERACTIVE 3D PHYSICS TECH-STACK SPHERES ARENA (Moncy Signature!)
// ============================================================================
function initTechSpheresArena() {
  const canvas = document.getElementById("techSpheresCanvas");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 13.5);

  function resize() {
    const w = canvas.parentElement.clientWidth || 900;
    const h = canvas.parentElement.clientHeight || 460;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  // 3-Point Studio Lighting for Ceramic/Metallic Spheres
  scene.add(new THREE.AmbientLight(0xdce6f2, 0.95));
  const key = new THREE.DirectionalLight(0xfff4ea, 2.1);
  key.position.set(7, 9, 10);
  scene.add(key);

  const rimWarm = new THREE.PointLight(0xe55c34, 28, 28);
  rimWarm.position.set(-7, -4, 6);
  scene.add(rimWarm);

  const rimSlate = new THREE.PointLight(0x7fa6cc, 24, 28);
  rimSlate.position.set(7, 4, -4);
  scene.add(rimSlate);

  const TECHS = [
    { label: "Python", bg: "#17202A", accent: "#E55C34" },
    { label: "Next.js 16", bg: "#111216", accent: "#F4F2EE" },
    { label: "Django 5", bg: "#13261F", accent: "#4ADE80" },
    { label: "TypeScript", bg: "#132338", accent: "#60A5FA" },
    { label: "PostgreSQL", bg: "#162436", accent: "#7FA6CC" },
    { label: "ESP32-S3", bg: "#271813", accent: "#E55C34" },
    { label: "FastAPI", bg: "#122625", accent: "#2DD4BF" },
    { label: "Three.js", bg: "#141418", accent: "#F4F2EE" },
    { label: "Blender 5.3", bg: "#2A1B12", accent: "#FB923C" },
    { label: "Docker", bg: "#122436", accent: "#38BDF8" },
    { label: "Prisma", bg: "#161B24", accent: "#CBD5E1" },
    { label: "Supabase", bg: "#12251D", accent: "#34D399" },
    { label: "React", bg: "#132330", accent: "#67E8F9" },
    { label: "512-Pt FFT", bg: "#241914", accent: "#E55C34" },
    { label: "FFmpeg", bg: "#152319", accent: "#4ADE80" },
    { label: "Tailwind", bg: "#12242E", accent: "#38BDF8" },
    { label: "PyTorch", bg: "#291815", accent: "#F97316" },
    { label: "Git / CI", bg: "#231917", accent: "#F87171" },
  ];

  function makeSphereTexture(label, bgHex, accentHex) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle latitude hairline & studio sheen stripe
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 64);
    ctx.lineTo(512, 64);
    ctx.moveTo(0, 192);
    ctx.lineTo(512, 192);
    ctx.stroke();

    // Accent dot + crisp bold typography stamped on front & back hemispheres
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(128, 86, 8, 0, Math.PI * 2);
    ctx.arc(384, 86, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#F4F2EE";
    ctx.font = "700 34px 'Geist', 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 128, 134);
    ctx.fillText(label, 384, 134);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const spheres = [];
  const baseGeo = new THREE.SphereGeometry(1, 32, 24);

  TECHS.forEach((t, idx) => {
    const r = 0.72 + (idx % 3) * 0.14;
    const mat = new THREE.MeshStandardMaterial({
      map: makeSphereTexture(t.label, t.bg, t.accent),
      roughness: 0.28,
      metalness: 0.22,
    });
    const mesh = new THREE.Mesh(baseGeo, mat);
    mesh.scale.setScalar(r);
    const angle = (idx / TECHS.length) * Math.PI * 2;
    const ringDist = 2.0 + (idx % 3) * 1.4;
    mesh.position.set(
      Math.cos(angle) * ringDist * 1.35,
      Math.sin(angle) * ringDist * 0.78,
      (Math.random() - 0.5) * 1.6
    );
    mesh.rotation.y = Math.PI * 0.5;
    scene.add(mesh);

    spheres.push({
      mesh,
      r,
      vx: (Math.random() - 0.5) * 0.015,
      vy: (Math.random() - 0.5) * 0.015,
      vz: (Math.random() - 0.5) * 0.008,
      spinY: (Math.random() - 0.5) * 0.008,
    });
  });

  // Pointer repulsion in 3D space
  const pointerWorld = new THREE.Vector3(99, 99, 0);
  let pointerInside = false;

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    pointerWorld.set(nx * 6.8, ny * 3.4, 0.5);
    pointerInside = true;
  });

  canvas.addEventListener("pointerleave", () => {
    pointerInside = false;
  });

  function stepPhysics() {
    requestAnimationFrame(stepPhysics);

    if (!reducedMotion) {
      // Gentle center gravity + elastic sphere-sphere collision + cursor push
      for (let i = 0; i < spheres.length; i++) {
        const a = spheres[i];
        // Pull softly toward center cluster
        a.vx += -a.mesh.position.x * 0.00055;
        a.vy += -a.mesh.position.y * 0.00085;
        a.vz += -a.mesh.position.z * 0.0012;

        // Cursor repulsion impulse
        if (pointerInside) {
          const dx = a.mesh.position.x - pointerWorld.x;
          const dy = a.mesh.position.y - pointerWorld.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 2.6 && dist > 0.01) {
            const push = (2.6 - dist) * 0.0085;
            a.vx += (dx / dist) * push;
            a.vy += (dy / dist) * push;
          }
        }

        // Pairwise collision resolution
        for (let j = i + 1; j < spheres.length; j++) {
          const b = spheres[j];
          const dx = b.mesh.position.x - a.mesh.position.x;
          const dy = b.mesh.position.y - a.mesh.position.y;
          const dz = b.mesh.position.z - a.mesh.position.z;
          const dist = Math.hypot(dx, dy, dz) || 0.001;
          const minDist = a.r + b.r + 0.14;
          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.045;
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

        // Damping & integrate
        a.vx *= 0.965;
        a.vy *= 0.965;
        a.vz *= 0.95;
        a.mesh.position.x = Math.max(-6.4, Math.min(6.4, a.mesh.position.x + a.vx));
        a.mesh.position.y = Math.max(-2.9, Math.min(2.9, a.mesh.position.y + a.vy));
        a.mesh.position.z = Math.max(-1.8, Math.min(1.8, a.mesh.position.z + a.vz));

        a.mesh.rotation.y += a.spinY + a.vx * 0.12;
        a.mesh.rotation.x += a.vy * 0.08;
      }
    }

    renderer.render(scene, camera);
  }
  stepPhysics();
}

// Initialize both WebGL stages cleanly
initHeroAvatarStage();
initTechSpheresArena();
