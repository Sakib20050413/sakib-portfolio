/* ==========================================================================
   SAKIB.DEV — Dual Three.js WebGL Engine (v4.1 — Zero Deformation + Full-Bleed)
   1) Canvas #1 (#heroAvatarCanvas): Rigid Non-Deforming 3D Sakib Bust Stage
      - ZERO UV pixel warping (eyes/face NEVER distort on mouse move!)
      - Smooth rigid 3D yaw/pitch tilt + parallax slide + dynamic studio rim light
      - Continuous scroll-scrubbed handoff choreography into #about (GsapScroll style)
   2) Canvas #2 (#techSpheresCanvas): Full-Bleed Glossy White Porcelain 3D Tech Orbs
      - 26 bright ceramic spheres with crisp custom vector tech logos (zero clipped text)
      - Scroll-triggered gentle gather + elastic collision + cursor scatter
   ========================================================================== */

import * as THREE from "three";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ============================================================================
// CANVAS #1: RIGID NON-DEFORMING 3D SAKIB CHARACTER STAGE
// ============================================================================
function initHeroAvatarStage() {
  const canvas = document.getElementById("heroAvatarCanvas");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 6.4);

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
  avatarTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  // 100% NON-DEFORMING SHADER: UV is untouched (vUv -> zero face/eye melting!).
  // Only smooth dynamic edge rim-lighting & clean studio oval feathering.
  const uniforms = {
    uTex: { value: avatarTex },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uIsLight: { value: 0.0 },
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
      uniform vec2 uMouse;
      uniform float uIsLight;
      varying vec2 vUv;

      void main() {
        // STRICT RIGID SAMPLING: zero UV warping so eyes/face NEVER deform!
        vec4 col = texture2D(uTex, vUv);

        // Clean oval feathering so Sakib's 3D bust integrates seamlessly into studio backdrop
        vec2 centered = (vUv - vec2(0.5, 0.50)) * mix(vec2(1.06, 1.01), vec2(1.30, 1.05), uIsLight);
        float dist = length(centered);
        float innerEdge = mix(0.36, 0.31, uIsLight);
        float outerEdge = mix(0.485, 0.435, uIsLight);
        float alpha = 1.0 - smoothstep(innerEdge, outerEdge, dist);

        // Dynamic directional studio rim sheen along the silhouette edge (no pixel warp!)
        float edgeRim = smoothstep(0.22, 0.44, dist) * alpha;
        vec2 dir = normalize(vUv - 0.5 + vec2(0.0001));
        float lightAlign = clamp(dot(dir, normalize(uMouse + vec2(0.35, 0.25))) * 0.5 + 0.5, 0.0, 1.0);
        vec3 warmRim = vec3(0.90, 0.36, 0.20) * edgeRim * lightAlign * mix(0.22, 0.10, uIsLight);
        vec3 slateRim = vec3(0.50, 0.65, 0.80) * edgeRim * (1.0 - lightAlign) * mix(0.18, 0.08, uIsLight);
        col.rgb += warmRim + slateRim;

        // Softly blend darkest corner void pixels in dark theme; keep rich jet-black hair in light theme
        float lum = dot(col.rgb, vec3(0.299, 0.587, 0.114));
        float darkAlpha = alpha * max(smoothstep(0.012, 0.06, lum), 0.94 * smoothstep(0.43, 0.26, dist));
        col.a = mix(darkAlpha, alpha, uIsLight);

        gl_FragColor = col;
      }
    `,
  });

  // Rigid slightly curved studio stage mesh (gentle smooth 3D bust volume with zero distortion)
  const geo = new THREE.PlaneGeometry(3.45, 3.45, 24, 24);
  const posAttr = geo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const nx = x / 1.725;
    const ny = y / 1.725;
    const curveZ = Math.max(0, 1 - (nx * nx * 0.65 + ny * ny * 0.45)) * 0.22;
    posAttr.setZ(i, curveZ);
  }
  geo.computeVertexNormals();

  const avatarGroup = new THREE.Group();
  scene.add(avatarGroup);

  const bustMesh = new THREE.Mesh(geo, avatarMat);
  bustMesh.position.set(0, -0.06, 0.1);
  avatarGroup.add(bustMesh);

  // Subtle ambient studio depth dust (NO weird orbiting rings!)
  const pCount = window.innerWidth < 768 ? 36 : 70;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 9.5;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 6.0;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 3.5 - 1.5;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.026,
    color: 0x9bb7d4,
    transparent: true,
    opacity: 0.32,
  });
  const dust = new THREE.Points(pGeo, pMat);
  scene.add(dust);

  // Sync light/dark theme subtle shader behavior
  function syncThemeUniform() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    uniforms.uIsLight.value = isLight ? 1.0 : 0.0;
    pMat.color.setHex(isLight ? 0x3a5e82 : 0x9bb7d4);
    pMat.opacity = isLight ? 0.22 : 0.32;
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

  // Hero scroll choreography elements (GsapScroll.ts style smooth scrub!)
  const heroLeft = document.getElementById("heroLeftFlank");
  const heroRight = document.getElementById("heroRightFlank");
  const heroControls = document.querySelector(".hero-bottom-controls");
  const heroRim = document.getElementById("characterRimAura");

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    curMouse.x += (targetMouse.x - curMouse.x) * 0.075;
    curMouse.y += (targetMouse.y - curMouse.y) * 0.075;
    uniforms.uMouse.value.set(curMouse.x, curMouse.y);

    const vh = Math.max(1, window.innerHeight);
    const scrollProgress = Math.max(0, Math.min(1, window.scrollY / (vh * 0.92)));
    const isDesktop = window.innerWidth >= 1024;
    const isMobile = window.innerWidth < 768;

    if (!reducedMotion) {
      // Smooth RIGID 3D turn + gentle parallax slide + scroll-scrubbed handoff
      const scrollTurnY = isDesktop ? scrollProgress * 0.34 : 0;
      const scrollSlideX = isDesktop ? -scrollProgress * 0.95 : 0;

      avatarGroup.rotation.y = curMouse.x * 0.19 + scrollTurnY;
      avatarGroup.rotation.x = -curMouse.y * 0.10;
      avatarGroup.rotation.z = -curMouse.x * 0.025;

      avatarGroup.position.x = curMouse.x * 0.06 + scrollSlideX;
      avatarGroup.position.y =
        Math.sin(t * 1.45) * 0.045 +
        curMouse.y * 0.08 +
        scrollProgress * 0.35 +
        (isMobile ? 0.16 : 0);

      const baseZ = isMobile ? 7.9 : 6.4;
      camera.position.z = baseZ - scrollProgress * 0.95;

      dust.rotation.y = t * 0.02 + curMouse.x * 0.05;
      dust.rotation.x = curMouse.y * 0.03;

      // Scrub hero text flanks smoothly on scroll (matching Moncy tl1!)
      if (isDesktop && heroLeft && heroRight) {
        const fade = Math.max(0, 1 - scrollProgress * 1.85);
        const shiftY = scrollProgress * 72;
        heroLeft.style.opacity = fade.toFixed(3);
        heroLeft.style.transform = `translate3d(${(-scrollProgress * 28).toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
        heroRight.style.opacity = fade.toFixed(3);
        heroRight.style.transform = `translate3d(${(scrollProgress * 28).toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
        if (heroControls) {
          heroControls.style.opacity = Math.max(0, 1 - scrollProgress * 2.2).toFixed(3);
        }
      }
      if (heroRim) {
        const rimScale = 1 + Math.sin(t * 1.2) * 0.035 - scrollProgress * 0.25;
        heroRim.style.transform = `translate(-50%, -50%) translate3d(${(curMouse.x * 16).toFixed(1)}px, ${(curMouse.y * -10).toFixed(1)}px, 0) scale(${rimScale.toFixed(3)})`;
      }
    }

    renderer.render(scene, camera);
  }
  animate();
}

// ============================================================================
// CANVAS #2: FULL-BLEED GLOSSY WHITE CERAMIC 3D TECH SPHERES (Moncy Signature!)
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

  // Bright Studio Porcelain Lighting (mirrors Moncy TechStack.tsx!)
  scene.add(new THREE.AmbientLight(0xffffff, 1.15));

  const spotKey = new THREE.DirectionalLight(0xffffff, 1.85);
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

  // Crisp High-Contrast Vector Tech Icons on Bright White Glossy Porcelain Spheres
  const TECH_ICONS = [
    { key: "python", name: "Python", color: "#3776AB", accent: "#FFD43B" },
    { key: "nextjs", name: "Next.js", color: "#111214", accent: "#111214" },
    { key: "django", name: "Django", color: "#0C4B33", accent: "#44B78B" },
    { key: "ts", name: "TS", color: "#3178C6", accent: "#FFFFFF" },
    { key: "js", name: "JS", color: "#F7DF1E", accent: "#111214" },
    { key: "react", name: "React", color: "#00B4D8", accent: "#00B4D8" },
    { key: "postgres", name: "Postgres", color: "#336791", accent: "#7FA6CC" },
    { key: "three", name: "Three.js", color: "#111214", accent: "#E55C34" },
    { key: "tailwind", name: "Tailwind", color: "#06B6D4", accent: "#0EA5E9" },
    { key: "esp32", name: "ESP32", color: "#D94A27", accent: "#1F2937" },
    { key: "docker", name: "Docker", color: "#2496ED", accent: "#0DB7ED" },
    { key: "blender", name: "Blender", color: "#EA7600", accent: "#265787" },
    { key: "fastapi", name: "FastAPI", color: "#009688", accent: "#059669" },
    { key: "supabase", name: "Supabase", color: "#1F9D69", accent: "#3ECF8E" },
    { key: "prisma", name: "Prisma", color: "#1E293B", accent: "#475569" },
    { key: "pytorch", name: "PyTorch", color: "#EE4C2C", accent: "#FF7849" },
    { key: "ffmpeg", name: "FFmpeg", color: "#007808", accent: "#4ADE80" },
    { key: "git", name: "Git", color: "#F05032", accent: "#111214" },
  ];

  // Draw crisp centered vector icon badge at (cx, cy) on white porcelain canvas
  function drawTechEmblem(ctx, t, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);

    if (t.key === "ts" || t.key === "js") {
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.roundRect(-42, -42, 84, 84, 14);
      ctx.fill();
      ctx.fillStyle = t.accent;
      ctx.font = "800 44px 'Geist', 'Segoe UI', sans-serif";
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
        ctx.ellipse(0, 0, 42, 16, 0, 0, Math.PI * 2);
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
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 42px 'Syne', 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("N", 0, 2);
    } else if (t.key === "python") {
      // Iconic dual interlocking Python capsules
      ctx.fillStyle = "#3776AB";
      ctx.beginPath();
      ctx.roundRect(-28, -36, 36, 36, 12);
      ctx.fill();
      ctx.fillStyle = "#FFD43B";
      ctx.beginPath();
      ctx.roundRect(-8, -8, 36, 36, 12);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(-16, -24, 4, 0, Math.PI * 2);
      ctx.arc(16, 16, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111214";
      ctx.font = "700 20px 'Geist', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Python", 0, 50);
    } else if (t.key === "django") {
      ctx.fillStyle = "#0C4B33";
      ctx.beginPath();
      ctx.roundRect(-42, -32, 84, 64, 14);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 38px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("dj", 0, 2);
    } else if (t.key === "three") {
      ctx.strokeStyle = "#111214";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -38);
      ctx.lineTo(36, 26);
      ctx.lineTo(-36, 26);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(18, 16);
      ctx.lineTo(-18, 16);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = "#E55C34";
      ctx.beginPath();
      ctx.arc(0, 6, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (t.key === "tailwind") {
      ctx.fillStyle = "#06B6D4";
      ctx.beginPath();
      ctx.moveTo(-36, -4);
      ctx.bezierCurveTo(-24, -26, -6, -26, 4, -8);
      ctx.bezierCurveTo(14, 10, 28, 8, 38, -10);
      ctx.bezierCurveTo(26, 14, 8, 14, -2, -2);
      ctx.bezierCurveTo(-12, -18, -26, -16, -36, -4);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-36, 18);
      ctx.bezierCurveTo(-24, -4, -6, -4, 4, 14);
      ctx.bezierCurveTo(14, 32, 28, 30, 38, 12);
      ctx.bezierCurveTo(26, 36, 8, 36, -2, 20);
      ctx.bezierCurveTo(-12, 4, -26, 6, -36, 18);
      ctx.fill();
    } else if (t.key === "esp32") {
      // Crisp IC microcontroller symbol
      ctx.fillStyle = "#181A20";
      ctx.beginPath();
      ctx.roundRect(-28, -28, 56, 56, 8);
      ctx.fill();
      ctx.strokeStyle = "#E55C34";
      ctx.lineWidth = 3.5;
      for (let k = -16; k <= 16; k += 16) {
        ctx.beginPath();
        ctx.moveTo(k, -28); ctx.lineTo(k, -38);
        ctx.moveTo(k, 28); ctx.lineTo(k, 38);
        ctx.moveTo(-28, k); ctx.lineTo(-38, k);
        ctx.moveTo(28, k); ctx.lineTo(38, k);
        ctx.stroke();
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 18px 'IBM Plex Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("ESP", 0, 1);
    } else if (t.key === "blender") {
      ctx.strokeStyle = "#EA7600";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(4, 4, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#265787";
      ctx.beginPath();
      ctx.arc(4, 4, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#EA7600";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-36, -12); ctx.lineTo(0, -18);
      ctx.moveTo(-34, 16); ctx.lineTo(-14, 4);
      ctx.stroke();
    } else {
      // Clean studio circular ring mark + crisp centered brand wordmark
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.arc(0, -12, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 18px 'Geist', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.name.slice(0, 2).toUpperCase(), 0, -11);

      ctx.fillStyle = "#16181D";
      ctx.font = "700 20px 'Geist', 'Segoe UI', sans-serif";
      ctx.fillText(t.name, 0, 26);
    }

    ctx.restore();
  }

  function makePorcelainTexture(tech) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");

    // Soft pure studio porcelain ceramic finish
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#FFFFFF");
    grad.addColorStop(0.5, "#F6F5F1");
    grad.addColorStop(1, "#ECEAE4");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Stamp emblem at 3 evenly spaced equatorial longitudes so every angle shows a crisp logo!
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

  // 26 Mixed-Size Glossy White Ceramic Spheres (like Moncy's 30 floating orbs)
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
    const spread = 3.0 + (i % 4) * 1.45;
    mesh.position.set(
      Math.cos(angle) * spread * 1.45,
      Math.sin(angle) * spread * 0.88 - 2.2,
      (Math.random() - 0.5) * 2.8
    );
    // Face emblem cleanly toward camera with gentle natural variation
    mesh.rotation.set(
      (Math.random() - 0.5) * 0.45,
      Math.PI * 0.5 + (Math.random() - 0.5) * 0.65,
      (Math.random() - 0.5) * 0.3
    );
    scene.add(mesh);

    spheres.push({
      mesh,
      r,
      vx: (Math.random() - 0.5) * 0.018,
      vy: (Math.random() - 0.5) * 0.018,
      vz: (Math.random() - 0.5) * 0.01,
      spinX: (Math.random() - 0.5) * 0.005,
      spinY: (Math.random() - 0.5) * 0.007,
    });
  }

  // Activate smooth center gravity pull when #techstack enters view (mirrors Moncy TechStack.tsx!)
  let arenaActive = false;
  const sectionEl = document.getElementById("techstack");
  if (sectionEl && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) arenaActive = true;
        });
      },
      { threshold: 0.1 }
    );
    io.observe(sectionEl);
  } else {
    arenaActive = true;
  }

  const pointerWorld = new THREE.Vector3(99, 99, 0);
  let pointerInside = false;

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    pointerWorld.set(nx * 9.0, ny * 4.5, 0.4);
    pointerInside = true;
    arenaActive = true;
  });

  canvas.addEventListener("pointerleave", () => {
    pointerInside = false;
  });

  function stepPhysics() {
    requestAnimationFrame(stepPhysics);

    if (!reducedMotion && arenaActive) {
      for (let i = 0; i < spheres.length; i++) {
        const a = spheres[i];
        // Elastic wide horizontal spread + gentle vertical centering (mirrors Moncy TechStack wide cloud!)
        a.vx += -a.mesh.position.x * 0.00032;
        a.vy += -a.mesh.position.y * 0.00095;
        a.vz += -a.mesh.position.z * 0.0014;

        // Kinematic cursor ball scatter
        if (pointerInside) {
          const dx = a.mesh.position.x - pointerWorld.x;
          const dy = a.mesh.position.y - pointerWorld.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 3.2 && dist > 0.01) {
            const push = (3.2 - dist) * 0.012;
            a.vx += (dx / dist) * push;
            a.vy += (dy / dist) * push;
          }
        }

        // Smooth pairwise sphere-sphere elastic collision
        for (let j = i + 1; j < spheres.length; j++) {
          const b = spheres[j];
          const dx = b.mesh.position.x - a.mesh.position.x;
          const dy = b.mesh.position.y - a.mesh.position.y;
          const dz = b.mesh.position.z - a.mesh.position.z;
          const dist = Math.hypot(dx, dy, dz) || 0.001;
          const minDist = a.r + b.r + 0.34;
          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.062;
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

        // Damping & soft viewport bounds
        a.vx *= 0.962;
        a.vy *= 0.962;
        a.vz *= 0.95;
        a.mesh.position.x = Math.max(-8.8, Math.min(8.8, a.mesh.position.x + a.vx));
        a.mesh.position.y = Math.max(-4.0, Math.min(4.0, a.mesh.position.y + a.vy));
        a.mesh.position.z = Math.max(-2.4, Math.min(2.4, a.mesh.position.z + a.vz));

        a.mesh.rotation.y += a.spinY + a.vx * 0.14;
        a.mesh.rotation.x += a.spinX - a.vy * 0.14;
      }
    }

    renderer.render(scene, camera);
  }
  stepPhysics();
}

// Boot both WebGL stages cleanly
try { initHeroAvatarStage(); } catch (e) {}
try { initTechSpheresArena(); } catch (e) {}
