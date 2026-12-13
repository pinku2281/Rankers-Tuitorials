/* ==========================================================================
   RANKERS TUTORIALS — 100% VANILLA JS 60FPS 3D CANVAS CAMERA FLY-THROUGH
   Zero external CDN dependencies. Uses requestAnimationFrame + getBoundingClientRect().
   Live ambient 3D NCERT book, atomic rings & symbols even at scroll = 0.
   ========================================================================== */

(function () {
  'use strict';

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function createGlowSprite(innerColor, midColor, size) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const gctx = c.getContext('2d');
    const r = size / 2;
    const grad = gctx.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.35, midColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  }

  function rotY(p, a) {
    const ca = Math.cos(a), sa = Math.sin(a);
    return [p[0] * ca + p[2] * sa, p[1], -p[0] * sa + p[2] * ca];
  }

  function rotX(p, a) {
    const ca = Math.cos(a), sa = Math.sin(a);
    return [p[0], p[1] * ca - p[2] * sa, p[1] * sa + p[2] * ca];
  }

  function rotZ(p, a) {
    const ca = Math.cos(a), sa = Math.sin(a);
    return [p[0] * ca - p[1] * sa, p[0] * sa + p[1] * ca, p[2]];
  }

  const CUBE_VERTS = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
  ];
  const CUBE_EDGES = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];

  const PYRAMID_VERTS = [
    [0, -1.25, 0],
    [-1, 0.9, -1], [1, 0.9, -1], [1, 0.9, 1], [-1, 0.9, 1]
  ];
  const PYRAMID_EDGES = [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [1, 2], [2, 3], [3, 4], [4, 1]
  ];

  const PRISM_VERTS = [
    [0, -1.1, -1], [-1, 0.9, -1], [1, 0.9, -1],
    [0, -1.1, 1],  [-1, 0.9, 1],  [1, 0.9, 1]
  ];
  const PRISM_EDGES = [
    [0, 1], [1, 2], [2, 0],
    [3, 4], [4, 5], [5, 3],
    [0, 3], [1, 4], [2, 5]
  ];

  const TROPHY_VERTS = [
    [-1.15, -1.3, 0], [-0.6, -1.3, 0.85], [0.6, -1.3, 0.85],
    [1.15, -1.3, 0],  [0.6, -1.3, -0.85], [-0.6, -1.3, -0.85],
    [-0.78, -0.25, 0], [-0.4, -0.25, 0.58], [0.4, -0.25, 0.58],
    [0.78, -0.25, 0],  [0.4, -0.25, -0.58], [-0.4, -0.25, -0.58],
    [0, 0.35, 0],
    [-0.35, 0.95, 0], [0.35, 0.95, 0],
    [-0.95, 1.35, 0.4], [0.95, 1.35, 0.4], [0.95, 1.35, -0.4], [-0.95, 1.35, -0.4],
    [-1.6, -1.0, 0], [-1.55, -0.35, 0], [-0.95, -0.35, 0],
    [1.6, -1.0, 0],  [1.55, -0.35, 0],  [0.95, -0.35, 0]
  ];
  const TROPHY_EDGES = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
    [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 6],
    [0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11],
    [6, 12], [8, 12], [9, 12], [11, 12],
    [12, 13], [12, 14], [13, 14],
    [13, 15], [13, 18], [14, 16], [14, 17],
    [15, 16], [16, 17], [17, 18], [18, 15],
    [0, 19], [19, 20], [20, 21],
    [3, 22], [22, 23], [23, 24]
  ];

  let initialized = false;

  function bootRankersHero3D() {
    if (initialized) return;

    const heroSection = document.getElementById('scrolly-hero');
    const stickyEl = document.getElementById('scrolly-sticky');
    const canvas = document.getElementById('hero-3d-canvas');
    const progressBar = document.getElementById('hero-progress-bar');
    const hudCards = Array.prototype.slice.call(document.querySelectorAll('.hero-hud-card'));
    const hudDots = Array.prototype.slice.call(document.querySelectorAll('.hud-dot'));

    if (!heroSection || !stickyEl || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    initialized = true;

    const cyanSprite = createGlowSprite('rgba(224, 252, 255, 1)', 'rgba(0, 240, 255, 0.55)', 36);
    const goldSprite = createGlowSprite('rgba(255, 252, 220, 1)', 'rgba(255, 215, 0, 0.55)', 36);

    let width = 360;
    let height = 700;
    let fov = 420;
    let cx = 180;
    let cy = 280;

    function resizeHeroCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const rawW = rect.width > 0 ? rect.width : window.innerWidth;
      const rawH = rect.height > 0 ? rect.height : window.innerHeight;
      width = Math.max(280, rawW);
      height = Math.max(360, rawH);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fov = clamp(Math.min(width, height) * 0.95, 280, 720);
      cx = width * 0.5;
      cy = height * 0.40;
    }

    // Call immediately on script init + DOMContentLoaded + load + resize
    resizeHeroCanvas();
    window.addEventListener('resize', resizeHeroCanvas, { passive: true });
    window.addEventListener('load', resizeHeroCanvas, { passive: true });

    // Pre-allocate 3D Scene Entities
    const SYMBOLS = ['π', '∑', 'E=mc²', 'sin θ', 'H₂O', '√x', 'F=ma', 'a²+b²', 'λν', '1/f', 'V=IR', 'Δp'];
    const symbolNodes = [];
    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * Math.PI * 6.5 + (i % 3) * 0.45;
      const radius = 125 + (i % 4) * 48;
      symbolNodes.push({
        text: SYMBOLS[i % SYMBOLS.length],
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius * 0.78,
        baseZ: 90 + i * 48,
        isGold: i % 2 === 1,
        size: 16 + (i % 3) * 4,
        phase: i * 0.7
      });
    }

    const tunnelShapes = [];
    for (let i = 0; i < 16; i++) {
      const sideAngle = i * 1.9 + 0.5;
      const rad = i % 3 === 0 ? 148 : 196;
      tunnelShapes.push({
        kind: i % 4, // 0 cube, 1 pyramid, 2 prism, 3 atom
        x: Math.cos(sideAngle) * rad,
        y: Math.sin(sideAngle) * rad * 0.76,
        z: 880 + i * 74,
        scale: 38 + (i % 3) * 10,
        spinSpeed: (i % 2 === 0 ? 1 : -1) * (0.48 + (i % 3) * 0.18),
        isGold: i % 2 === 0,
        phase: i * 1.1
      });
    }

    const skyStars = [];
    for (let i = 0; i < 75; i++) {
      const rx = Math.sin(i * 12.9898) * 43758.5453;
      const ry = Math.sin(i * 78.233) * 28411.17;
      const fx = rx - Math.floor(rx);
      const fy = ry - Math.floor(ry);
      skyStars.push({
        x: (fx - 0.5) * 950,
        y: (fy - 0.5) * 900 - 150,
        z: 160 + (i % 15) * 85,
        size: (i % 3) + 1.4,
        isGold: i % 3 === 0,
        twinkle: i * 0.65
      });
    }

    let activeStageIdx = -1;
    function setHudStage(idx) {
      if (idx === activeStageIdx) return;
      activeStageIdx = idx;

      hudCards.forEach(function (card, i) {
        const active = i === idx;
        card.classList.toggle('is-active', active);
        card.setAttribute('aria-hidden', active ? 'false' : 'true');
      });

      hudDots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === idx);
      });
    }

    // Continuous smooth scroll progress computed directly from getBoundingClientRect()
    let smoothProgress = 0;
    let isHeroVisible = true;
    let rafId = null;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (entries) {
        isHeroVisible = entries[0] ? entries[0].isIntersecting : true;
        if (isHeroVisible && rafId === null) {
          rafId = window.requestAnimationFrame(animate);
        }
      }, { threshold: 0.01 });
      io.observe(heroSection);
    }

    let camX = 0;
    let camY = 0;
    let camZ = 0;
    let camPitch = 0;

    function projectPoint(wx, wy, wz) {
      const dx = wx - camX;
      const dy = wy - camY;
      const dz = wz - camZ;

      let y1 = dy;
      let z1 = dz;
      if (camPitch !== 0) {
        const cp = Math.cos(camPitch);
        const sp = Math.sin(camPitch);
        y1 = dy * cp - dz * sp;
        z1 = dy * sp + dz * cp;
      }

      if (z1 < -fov + 35) return null;
      const scale = fov / (fov + z1);
      return {
        x: cx + dx * scale,
        y: cy + y1 * scale,
        z: z1,
        scale: scale
      };
    }

    function drawNeonSegment(x1, y1, x2, y2, color, glowColor, widthCore, alpha) {
      if (alpha <= 0.02) return;
      ctx.lineCap = 'round';
      ctx.globalAlpha = alpha * 0.25;
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = widthCore * 3.1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = widthCore;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    function drawPolyhedron(verts, edges, ox, oy, oz, size, rx, ry, rz, color, glow, alpha) {
      if (alpha <= 0.02) return;
      const projected = [];
      for (let i = 0; i < verts.length; i++) {
        let p = verts[i];
        p = rotZ(p, rz);
        p = rotY(p, ry);
        p = rotX(p, rx);
        projected.push(projectPoint(ox + p[0] * size, oy + p[1] * size, oz + p[2] * size));
      }

      for (let e = 0; e < edges.length; e++) {
        const a = projected[edges[e][0]];
        const b = projected[edges[e][1]];
        if (!a || !b) continue;
        const avgZ = (a.z + b.z) * 0.5;
        const depthFade = clamp(1 - avgZ / 1300, 0.08, 1) * clamp((avgZ + fov - 60) / 140, 0, 1);
        const lw = clamp(1.9 * ((a.scale + b.scale) * 0.5), 0.7, 3.2);
        drawNeonSegment(a.x, a.y, b.x, b.y, color, glow, lw, alpha * depthFade);
      }
    }

    function drawGlowDot(sx, sy, radius, isGold, alpha) {
      if (alpha <= 0.02) return;
      const sprite = isGold ? goldSprite : cyanSprite;
      const d = radius * 4.2;
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprite, sx - d * 0.5, sy - d * 0.5, d, d);
    }

    function drawAtom3D(ox, oy, oz, size, time, alpha, useDepthFog) {
      if (alpha <= 0.02) return;
      const center = projectPoint(ox, oy, oz);
      if (!center) return;
      const depthFade = useDepthFog
        ? clamp(1 - center.z / 1300, 0.08, 1) * clamp((center.z + fov - 60) / 140, 0, 1)
        : 1;
      const a = alpha * depthFade;
      if (a <= 0.02) return;

      drawGlowDot(center.x, center.y, clamp(7 * center.scale, 3, 13), true, a);

      const tilts = [0.42, -0.42, 1.48];
      const segs = 18;
      for (let r = 0; r < 3; r++) {
        const tilt = tilts[r];
        const spin = time * (r === 1 ? -1.15 : 0.95) + r * 2.1;
        let prev = null;
        for (let s = 0; s <= segs; s++) {
          const th = (s / segs) * Math.PI * 2;
          let pt = [Math.cos(th) * size * 1.35, Math.sin(th) * size * 0.46, 0];
          pt = rotZ(pt, tilt);
          pt = rotY(pt, spin * 0.55);
          const pr = projectPoint(ox + pt[0], oy + pt[1], oz + pt[2]);
          if (pr && prev) {
            const col = r === 1 ? '#FFD700' : '#00F0FF';
            drawNeonSegment(prev.x, prev.y, pr.x, pr.y, col, col, clamp(1.5 * pr.scale, 0.7, 2.5), a * 0.82);
          }
          prev = pr;
        }
        const eTh = time * 2.4 + r * 2.1;
        let ep = [Math.cos(eTh) * size * 1.35, Math.sin(eTh) * size * 0.46, 0];
        ep = rotZ(ep, tilt);
        ep = rotY(ep, spin * 0.55);
        const ePr = projectPoint(ox + ep[0], oy + ep[1], oz + ep[2]);
        if (ePr) {
          drawGlowDot(ePr.x, ePr.y, clamp(5.5 * ePr.scale, 2.4, 9.5), r === 1, a);
        }
      }
    }

    // Stage 1: Rotating 3D Open NCERT Book + Live Orbiting Atomic Rings (moves unmistakably at scroll = 0)
    function drawOpenBookAndAtomHero(p, time) {
      const vis = 1 - smoothstep(0.24, 0.30, p);
      if (vis <= 0.01) return;

      const bookZ = 650;
      const bookY = 30 + Math.sin(time * 1.6) * 8;
      // Continuous live yaw rotation when idle, leveling forward cleanly as we dive into the pages
      const diveBlend = smoothstep(0.03, 0.22, p);
      const bookYaw = Math.sin(time * 0.85) * 0.38 * (1 - diveBlend);
      const bookPitch = -0.18 * (1 - diveBlend);
      const openWing = lerp(0.52, 0.08, diveBlend);
      const bw = 205;
      const bh = 135;

      function xformBook(lx, ly, lz) {
        let pt = [lx, ly, lz];
        pt = rotX(pt, bookPitch);
        pt = rotY(pt, bookYaw);
        return projectPoint(pt[0], bookY + pt[1], bookZ + pt[2]);
      }

      // Orbiting 3D Atomic Rings hovering directly over the glowing NCERT pages
      const atomAlpha = vis * (1 - smoothstep(0.14, 0.24, p));
      if (atomAlpha > 0.02) {
        drawAtom3D(0, bookY - 125, bookZ - 40, 128, time, atomAlpha, false);
      }

      const spineTop = xformBook(0, -bh * 0.8, 0);
      const spineBot = xformBook(0, bh * 0.8, 12);
      if (!spineTop || !spineBot) return;

      const pageCount = 4;
      for (let side = -1; side <= 1; side += 2) {
        const coverAng = side * (Math.PI * 0.36 + openWing);
        const cx3 = Math.sin(coverAng) * bw;
        const cz3 = -Math.cos(coverAng) * bw * 0.55;

        const cTop = xformBook(cx3, -bh * 0.8, cz3);
        const cBot = xformBook(cx3, bh * 0.8, cz3 + 12);

        if (cTop && cBot) {
          ctx.globalAlpha = vis * 0.14;
          ctx.fillStyle = side < 0 ? '#00F0FF' : '#FFD700';
          ctx.beginPath();
          ctx.moveTo(spineTop.x, spineTop.y);
          ctx.lineTo(cTop.x, cTop.y);
          ctx.lineTo(cBot.x, cBot.y);
          ctx.lineTo(spineBot.x, spineBot.y);
          ctx.closePath();
          ctx.fill();

          const col = side < 0 ? '#00F0FF' : '#FFD700';
          const lw = clamp(2.1 * spineTop.scale, 1.3, 4.2);
          drawNeonSegment(spineTop.x, spineTop.y, cTop.x, cTop.y, col, col, lw, vis);
          drawNeonSegment(cTop.x, cTop.y, cBot.x, cBot.y, col, col, lw, vis);
          drawNeonSegment(cBot.x, cBot.y, spineBot.x, spineBot.y, col, col, lw, vis);
        }

        for (let f = 1; f < pageCount; f++) {
          const pAng = side * (Math.PI * 0.22 + openWing * 0.85 + f * 0.14);
          const px3 = Math.sin(pAng) * (bw * 0.94);
          const pz3 = -Math.cos(pAng) * (bw * 0.5);
          const pTop = xformBook(px3, -bh * 0.77, pz3);
          const pBot = xformBook(px3, bh * 0.77, pz3 + 10);
          if (pTop && pBot) {
            const pCol = f % 2 === 0 ? '#7DD3FC' : '#FDE68A';
            drawNeonSegment(spineTop.x, spineTop.y, pTop.x, pTop.y, pCol, pCol, 1.1, vis * 0.55);
            drawNeonSegment(pTop.x, pTop.y, pBot.x, pBot.y, pCol, pCol, 1.0, vis * 0.55);
          }
        }
      }
      drawNeonSegment(spineTop.x, spineTop.y, spineBot.x, spineBot.y, '#FFFFFF', '#00F0FF', 2.2, vis);
    }

    function drawLensAndLasers(p, time) {
      const enter = smoothstep(0.47, 0.54, p);
      const exit = 1 - smoothstep(0.73, 0.79, p);
      const vis = enter * exit;
      if (vis <= 0.01) return;

      const lensZ = 2250;
      const focusZ = lensZ + 250;
      const lensRad = 145;
      const lensSpin = (p - 0.5) * 3.2 + time * 0.4;

      const meridians = 5;
      for (let m = 0; m < meridians; m++) {
        const ang = (m / meridians) * Math.PI + lensSpin;
        let prevL = null;
        for (let s = 0; s <= 16; s++) {
          const t = (s / 16) * Math.PI * 2;
          const pt = rotY([Math.sin(t) * 28, Math.cos(t) * lensRad, 0], ang);
          const pr = projectPoint(pt[0], pt[1], lensZ + pt[2]);
          if (pr && prevL) {
            drawNeonSegment(prevL.x, prevL.y, pr.x, pr.y, '#00F0FF', '#00F0FF', clamp(1.6 * pr.scale, 0.9, 2.8), vis * 0.72);
          }
          prevL = pr;
        }
      }

      const rimPts = [];
      for (let s = 0; s <= 24; s++) {
        const t = (s / 24) * Math.PI * 2;
        const pr = projectPoint(Math.cos(t) * lensRad, Math.sin(t) * lensRad, lensZ);
        if (pr) rimPts.push(pr);
      }
      if (rimPts.length > 4) {
        ctx.globalAlpha = vis * 0.14;
        ctx.fillStyle = '#00F0FF';
        ctx.beginPath();
        ctx.moveTo(rimPts[0].x, rimPts[0].y);
        for (let i = 1; i < rimPts.length; i++) ctx.lineTo(rimPts[i].x, rimPts[i].y);
        ctx.closePath();
        ctx.fill();

        for (let i = 1; i < rimPts.length; i++) {
          drawNeonSegment(rimPts[i - 1].x, rimPts[i - 1].y, rimPts[i].x, rimPts[i].y, '#7DD3FC', '#00F0FF', 2.2, vis * 0.9);
        }
      }

      const beamProg = smoothstep(0.51, 0.69, p);
      const focusPt = projectPoint(0, 0, focusZ);
      const beamAngles = [-1.4, -0.7, 0, 0.7, 1.4];
      const beamStartZ = Math.max(lensZ - 520, camZ - fov + 95);

      for (let b = 0; b < beamAngles.length; b++) {
        const ba = beamAngles[b];
        const bx = b === 2 ? 0 : Math.sin(ba) * 86;
        const by = b === 2 ? 0 : Math.cos(ba) * 86 - 35;
        const startPt = projectPoint(bx, by, beamStartZ);
        const lensHit = projectPoint(bx, by, lensZ);

        if (startPt && lensHit) {
          const hitAlpha = vis * smoothstep(0.0, 0.45, beamProg + 0.1);
          drawNeonSegment(startPt.x, startPt.y, lensHit.x, lensHit.y, '#FFD700', '#F59E0B', 2.1, hitAlpha);
        }
        if (lensHit && focusPt && beamProg > 0.2) {
          const convT = smoothstep(0.2, 0.9, beamProg);
          const ex = lerp(lensHit.x, focusPt.x, convT);
          const ey = lerp(lensHit.y, focusPt.y, convT);
          drawNeonSegment(lensHit.x, lensHit.y, ex, ey, '#FEF08A', '#FFD700', 2.6, vis);
        }
      }

      if (focusPt) {
        const flare = smoothstep(0.58, 0.73, p);
        const pulse = 1 + Math.sin(time * 5) * 0.15;
        drawGlowDot(focusPt.x, focusPt.y, (16 + flare * 38) * pulse, true, vis * (0.45 + flare * 0.55));
        drawGlowDot(focusPt.x, focusPt.y, (10 + flare * 20) * pulse, false, vis * 0.65);
      }
    }

    function drawConstellationTrophy(p, time) {
      const vis = smoothstep(0.73, 0.81, p);
      if (vis <= 0.01) return;

      const trophyBuild = smoothstep(0.75, 0.93, p);
      const trophyX = 0;
      const trophyY = -365;
      const trophyZ = 2920;
      const spinY = (p - 0.75) * 2.4 + time * 0.48;
      const size = 94;

      const projected = [];
      for (let i = 0; i < TROPHY_VERTS.length; i++) {
        let v = TROPHY_VERTS[i];
        v = rotY(v, spinY);
        v = rotX(v, -0.14);
        projected.push(projectPoint(trophyX + v[0] * size, trophyY + v[1] * size, trophyZ + v[2] * size));
      }

      const totalEdges = TROPHY_EDGES.length;
      const activeEdges = Math.floor(totalEdges * trophyBuild);

      for (let e = 0; e <= activeEdges && e < totalEdges; e++) {
        const a = projected[TROPHY_EDGES[e][0]];
        const b = projected[TROPHY_EDGES[e][1]];
        if (!a || !b) continue;
        const partial = e === activeEdges ? (totalEdges * trophyBuild - activeEdges) : 1;
        const ex = lerp(a.x, b.x, partial);
        const ey = lerp(a.y, b.y, partial);
        drawNeonSegment(a.x, a.y, ex, ey, '#FFD700', '#F59E0B', 2.0, vis * 0.92);
      }

      for (let i = 0; i < 19; i++) {
        const pr = projected[i];
        if (!pr) continue;
        const nodeVis = vis * smoothstep(i / 20, i / 20 + 0.15, trophyBuild + 0.1);
        drawGlowDot(pr.x, pr.y, 4.2, i % 3 !== 0, nodeVis);
      }

      const crestPos = projectPoint(trophyX, trophyY - 24, trophyZ);
      const badgeVis = vis * smoothstep(0.84, 0.96, p);
      if (crestPos && badgeVis > 0.02) {
        const fontSize = clamp(Math.round(28 * crestPos.scale), 16, 36);
        ctx.save();
        ctx.globalAlpha = badgeVis;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '800 ' + fontSize + 'px Outfit, system-ui, sans-serif';
        ctx.fillStyle = '#FEF3C7';
        ctx.fillText('100/100', crestPos.x, crestPos.y);

        ctx.font = '700 ' + Math.round(fontSize * 0.42) + 'px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillStyle = '#00F0FF';
        ctx.fillText('TOPPER CREST', crestPos.x, crestPos.y + fontSize * 0.85);
        ctx.restore();
      }
    }

    function animate(nowMs) {
      if (!isHeroVisible) {
        rafId = null;
        return;
      }

      const time = (nowMs || 0) * 0.001;

      // Compute continuous scroll progress via getBoundingClientRect() + smooth lerp
      const heroRect = heroSection.getBoundingClientRect();
      const stickyH = stickyEl.clientHeight || window.innerHeight || 700;
      const maxTravel = Math.max(1, heroSection.offsetHeight - stickyH);
      const targetProgress = clamp(-heroRect.top / maxTravel, 0, 1);
      smoothProgress += (targetProgress - smoothProgress) * 0.14;
      if (Math.abs(targetProgress - smoothProgress) < 0.0005) {
        smoothProgress = targetProgress;
      }
      const p = smoothProgress;

      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + Math.max(0.02, p).toFixed(4) + ')';
      }

      let stageIdx = 0;
      if (p >= 0.75) stageIdx = 3;
      else if (p >= 0.50) stageIdx = 2;
      else if (p >= 0.25) stageIdx = 1;
      setHudStage(stageIdx);

      // Camera Trajectory (gentle ambient horizontal sway even when p === 0)
      camX = Math.sin(time * 0.65) * 10 * (1 - p) + Math.sin(p * Math.PI * 2) * 14;
      if (p < 0.75) {
        camZ = lerp(0, 2460, p / 0.75);
        camY = Math.cos(time * 0.55) * 4 * (1 - p);
        camPitch = 0;
      } else {
        const t4 = (p - 0.75) / 0.25;
        camZ = lerp(2460, 2600, smoothstep(0, 1, t4));
        camY = lerp(0, -340, smoothstep(0, 1, t4));
        camPitch = lerp(0, -0.18, smoothstep(0, 1, t4));
      }

      ctx.clearRect(0, 0, width, height);

      // Layer 0: Multi-layered 3D Starfield (continuous gentle Z-drift at scroll = 0)
      const starBoost = 0.42 + smoothstep(0.65, 0.9, p) * 0.58;
      for (let i = 0; i < skyStars.length; i++) {
        const st = skyStars[i];
        const ambientDrift = (time * 38) % 1400;
        const zWorld = p < 0.75
          ? ((st.z - ambientDrift + 1400) % 1400) + camZ + 50
          : 2700 + (i % 14) * 55;
        const pr = projectPoint(st.x, st.y, zWorld);
        if (!pr) continue;
        const tw = 0.65 + 0.35 * Math.sin(time * 2.2 + st.twinkle);
        const fade = clamp(1 - pr.z / 1400, 0.12, 1) * starBoost * tw;
        drawGlowDot(pr.x, pr.y, st.size * (0.85 + pr.scale * 0.9), st.isGold, fade);
      }

      // Layer 1 (0% - 28%): Live drifting 3D Math/Science Symbols + Rotating 3D Open NCERT Book & Atomic Rings
      if (p < 0.34) {
        const symAlpha = 1 - smoothstep(0.22, 0.32, p);
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < symbolNodes.length; i++) {
          const s = symbolNodes[i];
          // Continuous forward Z drift even at scroll = 0!
          const zSpan = 1050;
          const zLive = ((s.baseZ - time * 55 + zSpan * 10) % zSpan) + 45;
          const sy = s.y + Math.sin(time * 1.4 + s.phase) * 12;
          const pr = projectPoint(s.x, sy, zLive);
          if (!pr) continue;
          const fade = clamp(1 - pr.z / 1000, 0, 1) * clamp((pr.z + fov - 55) / 140, 0, 1) * symAlpha;
          if (fade <= 0.02) continue;
          const fSize = clamp(Math.round(s.size * pr.scale * 1.48), 9, 44);
          ctx.font = '700 ' + fSize + 'px Outfit, system-ui, sans-serif';
          ctx.globalAlpha = fade * 0.92;
          ctx.fillStyle = s.isGold ? '#FFD700' : '#00F0FF';
          ctx.fillText(s.text, pr.x, pr.y);
        }
        ctx.restore();
        drawOpenBookAndAtomHero(p, time);
      }

      // Layer 2 (20% - 56%): 3D Geometry Tunnel (Cubes, Pyramids, Prisms & Atoms)
      if (p >= 0.16 && p <= 0.58) {
        const tunAlpha = smoothstep(0.18, 0.27, p) * (1 - smoothstep(0.49, 0.57, p));
        for (let r = 0; r < 5; r++) {
          const ringZ = 900 + r * 300;
          const pr = projectPoint(0, 0, ringZ);
          if (pr && pr.z > -fov + 80) {
            const rad = 210 * pr.scale;
            const ringFade = clamp(1 - pr.z / 1300, 0, 1) * tunAlpha * 0.28;
            ctx.globalAlpha = ringFade;
            ctx.strokeStyle = r % 2 === 0 ? '#00F0FF' : '#FFD700';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(pr.x, pr.y, rad, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        for (let i = 0; i < tunnelShapes.length; i++) {
          const sh = tunnelShapes[i];
          const rx = time * sh.spinSpeed + sh.phase;
          const ry = time * sh.spinSpeed * 1.25;
          const rz = sh.phase * 0.5;
          const col = sh.isGold ? '#FFD700' : '#00F0FF';
          const glow = sh.isGold ? '#F59E0B' : '#22D3EE';

          if (sh.kind === 0) {
            drawPolyhedron(CUBE_VERTS, CUBE_EDGES, sh.x, sh.y, sh.z, sh.scale, rx, ry, rz, col, glow, tunAlpha);
          } else if (sh.kind === 1) {
            drawPolyhedron(PYRAMID_VERTS, PYRAMID_EDGES, sh.x, sh.y, sh.z, sh.scale, rx, ry, rz, col, glow, tunAlpha);
          } else if (sh.kind === 2) {
            drawPolyhedron(PRISM_VERTS, PRISM_EDGES, sh.x, sh.y, sh.z, sh.scale, rx, ry, rz, col, glow, tunAlpha);
          } else {
            drawAtom3D(sh.x, sh.y, sh.z, sh.scale * 0.9, time, tunAlpha, true);
          }
        }
      }

      // Layer 3 (47% - 79%): Optical 3D Convex Lens & 5 Converging Golden Lasers
      if (p >= 0.47 && p <= 0.79) {
        drawLensAndLasers(p, time);
      }

      // Layer 4 (73% - 100%): Constellation Ascent & 3D Topper Trophy + 100/100 Crest
      if (p >= 0.73) {
        drawConstellationTrophy(p, time);
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(animate);
    }

    rafId = window.requestAnimationFrame(animate);
  }

  /* ========================================================================
     SHARED BATTERY-SAFE VIEWPORT 3D CONTROLLER (IntersectionObserver)
     Pauses requestAnimationFrame automatically when canvas leaves viewport.
     ======================================================================== */
  function createViewport3DStage(opts) {
    const stageEl = document.getElementById(opts.stageId);
    const stickyEl = document.getElementById(opts.stickyId);
    const canvas = document.getElementById(opts.canvasId);
    const progressBar = opts.progressBarId ? document.getElementById(opts.progressBarId) : null;

    if (!stageEl || !stickyEl || !canvas) return;
    if (canvas.dataset.r3dBooted === '1') return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    canvas.dataset.r3dBooted = '1';

    const state = {
      width: 360,
      height: 700,
      fov: 420,
      cx: 180,
      cy: 350,
      smoothProgress: 0
    };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const rawW = rect.width > 0 ? rect.width : window.innerWidth;
      const rawH = rect.height > 0 ? rect.height : window.innerHeight;
      state.width = Math.max(280, rawW);
      state.height = Math.max(360, rawH);
      canvas.width = Math.floor(state.width * dpr);
      canvas.height = Math.floor(state.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.fov = clamp(Math.min(state.width, state.height) * 0.92, 280, 720);
      state.cx = state.width * 0.5;
      state.cy = state.height * (opts.centerYRatio || 0.5);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('load', resize, { passive: true });

    let isVisible = false;
    let rafId = null;

    function project(wx, wy, wz) {
      if (wz < -state.fov + 40) return null;
      const sc = state.fov / (state.fov + wz);
      return {
        x: state.cx + wx * sc,
        y: state.cy + wy * sc,
        z: wz,
        scale: sc
      };
    }

    function drawNeon(x1, y1, x2, y2, color, glow, wCore, alpha) {
      if (alpha <= 0.02) return;
      ctx.lineCap = 'round';
      ctx.globalAlpha = alpha * 0.24;
      ctx.strokeStyle = glow;
      ctx.lineWidth = wCore * 3;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = wCore;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    function checkInitialVisible() {
      const r = stageEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      return r.bottom > -40 && r.top < vh + 40;
    }

    isVisible = checkInitialVisible();

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (entries) {
        isVisible = entries[0] ? entries[0].isIntersecting : false;
        if (isVisible && rafId === null) {
          rafId = window.requestAnimationFrame(tick);
        } else if (!isVisible && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }, { threshold: 0.01 });
      io.observe(stageEl);
    } else {
      isVisible = true;
    }

    function tick(nowMs) {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const time = (nowMs || 0) * 0.001;
      const stageRect = stageEl.getBoundingClientRect();
      const stickyH = stickyEl.clientHeight || window.innerHeight || 700;
      const maxTravel = Math.max(1, stageEl.offsetHeight - stickyH);
      const target = clamp(-stageRect.top / maxTravel, 0, 1);
      state.smoothProgress += (target - state.smoothProgress) * 0.16;
      if (Math.abs(target - state.smoothProgress) < 0.0005) {
        state.smoothProgress = target;
      }

      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + Math.max(0.03, state.smoothProgress).toFixed(4) + ')';
      }

      ctx.clearRect(0, 0, state.width, state.height);
      opts.onRender(ctx, state, state.smoothProgress, time, project, drawNeon);
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(tick);
    }

    // Draw initial frame immediately even before scroll intersection fires, then run if visible
    opts.onRender(ctx, state, 0, 0, project, drawNeon);
    ctx.globalAlpha = 1;
    if (isVisible) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  /* ========================================================================
     MIDDLE 3D SCROLLABLE ELEMENT: "CBSE 95+ MASTERY CORE"
     ======================================================================== */
  function bootCbse3DStage() {
    const statusPill = document.getElementById('cbse-3d-status-pill');
    const cyanDot = createGlowSprite('rgba(224, 252, 255, 1)', 'rgba(0, 240, 255, 0.55)', 32);
    const goldDot = createGlowSprite('rgba(255, 252, 220, 1)', 'rgba(255, 215, 0, 0.55)', 32);

    const OCTA_VERTS = [
      [0, -1.25, 0], [1.25, 0, 0], [0, 0, 1.25], [-1.25, 0, 0], [0, 0, -1.25], [0, 1.25, 0]
    ];
    const OCTA_EDGES = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ];

    const SHIELD_NODES = [
      { label: 'NCERT', ang: -Math.PI * 0.75, gold: false },
      { label: 'EXEMPLAR', ang: -Math.PI * 0.25, gold: true },
      { label: 'PYQs', ang: Math.PI * 0.25, gold: false },
      { label: 'MOCK TESTS', ang: Math.PI * 0.75, gold: true }
    ];

    const PARTICLES = [];
    for (let i = 0; i < 36; i++) {
      PARTICLES.push({
        ang: (i / 36) * Math.PI * 4,
        rad: 75 + (i % 5) * 32,
        yOff: ((i % 7) - 3) * 26,
        speed: (i % 2 === 0 ? 1 : -1) * (0.45 + (i % 4) * 0.14),
        isGold: i % 3 === 0,
        size: 1.8 + (i % 3) * 0.9
      });
    }

    let lastStatusTier = -1;

    createViewport3DStage({
      stageId: 'cbse-3d-stage',
      stickyId: 'cbse-3d-sticky',
      canvasId: 'cbse-3d-canvas',
      progressBarId: 'cbse-3d-progress-bar',
      centerYRatio: 0.53,
      onRender: function (ctx, st, p, time, project, drawNeon) {
        const coreZ = 420;
        const lockBlend = smoothstep(0.30, 0.78, p);
        const shieldReveal = smoothstep(0.46, 0.88, p);
        const crestReveal = smoothstep(0.60, 0.92, p);

        if (statusPill) {
          const tier = p < 0.34 ? 0 : (p < 0.72 ? 1 : 2);
          if (tier !== lastStatusTier) {
            lastStatusTier = tier;
            if (tier === 0) statusPill.textContent = 'Orbiting Core: NCERT · Exemplar · PYQs · Mocks';
            else if (tier === 1) statusPill.textContent = 'Converging Into 3D CBSE Mastery Shield...';
            else statusPill.textContent = '95+ CBSE Board Target Locked ✓';
          }
        }

        // Swirling wireframe particle cloud
        for (let i = 0; i < PARTICLES.length; i++) {
          const pt = PARTICLES[i];
          const a = pt.ang + time * pt.speed + p * 2.2;
          const rNow = pt.rad * lerp(1.15, 0.82, lockBlend);
          const wx = Math.cos(a) * rNow;
          const wy = pt.yOff * lerp(1.0, 0.55, lockBlend) + Math.sin(time + i) * 6;
          const wz = coreZ + Math.sin(a) * rNow;
          const pr = project(wx, wy, wz);
          if (!pr) continue;
          const sp = pt.isGold ? goldDot : cyanDot;
          const ds = pt.size * 5.2 * pr.scale;
          ctx.globalAlpha = clamp(0.45 + 0.45 * Math.sin(time * 2 + i), 0.15, 0.9);
          ctx.drawImage(sp, pr.x - ds * 0.5, pr.y - ds * 0.5, ds, ds);
        }

        // Central 3D Octahedron Core + Nested Spinning Cube
        const spinY = time * 0.65 + p * 3.4;
        const spinX = time * 0.35 - 0.25;
        const octaScale = 56 * (1 - shieldReveal * 0.35);

        const oProj = [];
        for (let i = 0; i < OCTA_VERTS.length; i++) {
          let v = rotY(OCTA_VERTS[i], spinY);
          v = rotX(v, spinX);
          oProj.push(project(v[0] * octaScale, v[1] * octaScale, coreZ + v[2] * octaScale));
        }
        for (let e = 0; e < OCTA_EDGES.length; e++) {
          const a = oProj[OCTA_EDGES[e][0]];
          const b = oProj[OCTA_EDGES[e][1]];
          if (a && b) {
            drawNeon(a.x, a.y, b.x, b.y, '#00F0FF', '#22D3EE', 1.6, 0.72 * (1 - crestReveal * 0.45));
          }
        }

        // Dual Tilted Orbital Rings
        const ringTilts = [0.46, -0.46];
        for (let r = 0; r < 2; r++) {
          const spin = time * (r === 0 ? 0.7 : -0.8) + p * 2.0;
          const rad = lerp(132, 108, lockBlend);
          let prev = null;
          for (let s = 0; s <= 24; s++) {
            const th = (s / 24) * Math.PI * 2;
            let v = [Math.cos(th) * rad, Math.sin(th) * rad * 0.38, 0];
            v = rotZ(v, ringTilts[r]);
            v = rotY(v, spin);
            const pr = project(v[0], v[1], coreZ + v[2]);
            if (pr && prev) {
              drawNeon(prev.x, prev.y, pr.x, pr.y, r === 0 ? '#00F0FF' : '#FFD700', '#F59E0B', 1.4, 0.52);
            }
            prev = pr;
          }
        }

        // 3D CBSE Hexagonal Mastery Shield (materializes on scroll)
        if (shieldReveal > 0.02) {
          const shieldR = lerp(70, 108, shieldReveal);
          const shieldYaw = Math.sin(time * 0.85) * 0.26 * shieldReveal;
          const pts = [];
          for (let k = 0; k < 6; k++) {
            const ka = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
            let sv = [Math.cos(ka) * shieldR * 0.92, Math.sin(ka) * shieldR * 1.06, 0];
            sv = rotY(sv, shieldYaw);
            pts.push(project(sv[0], sv[1], coreZ - 28 + sv[2]));
          }
          for (let k = 0; k < 6; k++) {
            const a = pts[k];
            const b = pts[(k + 1) % 6];
            if (a && b) {
              drawNeon(a.x, a.y, b.x, b.y, '#FFD700', '#F59E0B', 2.4, shieldReveal * 0.95);
            }
          }
        }

        // Orbiting Pillar Nodes ("NCERT", "EXEMPLAR", "PYQs", "MOCK TESTS") locking onto Shield corners
        const centerPr = project(0, 0, coreZ);
        for (let i = 0; i < SHIELD_NODES.length; i++) {
          const n = SHIELD_NODES[i];
          const orbitAng = n.ang + time * 0.55 * (1 - lockBlend * 0.85) + p * Math.PI * 1.6 * (1 - lockBlend);
          const orbitR = lerp(142, 88, lockBlend);
          let nx = Math.cos(orbitAng) * orbitR;
          let ny = Math.sin(orbitAng) * orbitR * 0.82;
          let nz = Math.sin(orbitAng + 1.1) * 95 * (1 - lockBlend) - 24 * lockBlend;
          const nPr = project(nx, ny, coreZ + nz);
          if (!nPr) continue;

          if (centerPr) {
            drawNeon(centerPr.x, centerPr.y, nPr.x, nPr.y, n.gold ? '#F59E0B' : '#22D3EE', '#00F0FF', 1.1, 0.36 + lockBlend * 0.35);
          }

          const sp = n.gold ? goldDot : cyanDot;
          const glowD = 26 * clamp(nPr.scale, 0.65, 1.35);
          ctx.globalAlpha = 0.95;
          ctx.drawImage(sp, nPr.x - glowD * 0.5, nPr.y - glowD * 0.5, glowD, glowD);

          ctx.save();
          ctx.font = '700 ' + clamp(Math.round(10.5 * nPr.scale), 9, 13) + 'px Outfit, system-ui, sans-serif';
          const padX = 8;
          const tw = ctx.measureText(n.label).width;
          const bw = tw + padX * 2;
          const bh = 22;
          const bx = nPr.x - bw * 0.5;
          const by = nPr.y - 26;
          ctx.fillStyle = 'rgba(11, 17, 32, 0.92)';
          ctx.strokeStyle = n.gold ? '#F59E0B' : '#22D3EE';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.rect(bx, by, bw, bh);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = n.gold ? '#FDE68A' : '#E0F2FE';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(n.label, nPr.x, by + bh * 0.5 + 0.5);
          ctx.restore();
        }

        // "95+ TARGET" Shield Crest Display
        if (crestReveal > 0.02 && centerPr) {
          ctx.save();
          ctx.globalAlpha = crestReveal;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const fs = clamp(Math.round(30 * st.fov / 400), 24, 34);
          ctx.font = '800 ' + fs + 'px Outfit, system-ui, sans-serif';
          ctx.fillStyle = '#FEF3C7';
          ctx.fillText('95+', st.cx, st.cy - 6);

          ctx.font = '800 ' + Math.round(fs * 0.36) + 'px Outfit, system-ui, sans-serif';
          ctx.fillStyle = '#00F0FF';
          ctx.fillText('CBSE TARGET', st.cx, st.cy + fs * 0.62);
          ctx.restore();
        }
      }
    });
  }

  /* ========================================================================
     BOTTOM 3D SCROLL FINALE: "AETHERBYTE STUDIOS" CYBER-SHOWCASE
     ======================================================================== */
  function bootAetherbyte3DStage() {
    const violetDot = createGlowSprite('rgba(243, 232, 255, 1)', 'rgba(167, 139, 250, 0.6)', 32);
    const goldDot = createGlowSprite('rgba(255, 252, 220, 1)', 'rgba(245, 158, 11, 0.6)', 32);
    const logoImg = document.getElementById('ab-3d-logo-img');
    const logoFallbacks = ['./aetherbyte-logo.jpg', './aetherbyte-logo.webp'];
    let fallbackIdx = 0;
    let useVectorFallback = !logoImg;

    if (logoImg) {
      function handleLogoError() {
        if (fallbackIdx < logoFallbacks.length) {
          const nextSrc = logoFallbacks[fallbackIdx];
          fallbackIdx += 1;
          logoImg.src = nextSrc;
        } else {
          logoImg.removeEventListener('error', handleLogoError);
          logoImg.hidden = true;
          logoImg.style.display = 'none';
          useVectorFallback = true;
        }
      }

      logoImg.addEventListener('error', handleLogoError);
      logoImg.addEventListener('load', function () {
        if (logoImg.naturalWidth > 0) {
          useVectorFallback = false;
          logoImg.hidden = false;
          logoImg.style.display = 'block';
        }
      });

      if (logoImg.complete && logoImg.naturalWidth === 0) {
        handleLogoError();
      }
    }

    const UI_FRAMES = [
      { x: -165, y: -35, z0: 260, w: 72, h: 48, isMobile: false },
      { x: 165,  y: -25, z0: 420, w: 36, h: 64, isMobile: true },
      { x: -145, y: 20,  z0: 610, w: 36, h: 64, isMobile: true },
      { x: 155,  y: -50, z0: 760, w: 76, h: 50, isMobile: false }
    ];

    createViewport3DStage({
      stageId: 'aetherbyte-3d-stage',
      stickyId: 'aetherbyte-3d-sticky',
      canvasId: 'aetherbyte-3d-canvas',
      progressBarId: 'aetherbyte-3d-progress-bar',
      centerYRatio: 0.25,
      onRender: function (ctx, st, p, time, project, drawNeon) {
        // 1. Deep Dark-Purple & Gold 3D Perspective Grid Floor receding into horizon
        const floorY = 128;
        const zScrollShift = (p * 420 + time * 55) % 100;
        for (let gz = 0; gz < 9; gz++) {
          const wz = 70 + gz * 100 - zScrollShift;
          if (wz < -st.fov + 80) continue;
          const fade = clamp(1 - wz / 900, 0.08, 0.48);
          const pL = project(-360, floorY, wz);
          const pR = project(360, floorY, wz);
          if (pL && pR) {
            drawNeon(pL.x, pL.y, pR.x, pR.y, gz % 2 === 0 ? '#A78BFA' : '#F59E0B', '#8B5CF6', 1.0, fade);
          }
        }
        for (let gx = -4; gx <= 4; gx++) {
          const wx = gx * 78;
          const pNear = project(wx, floorY, 20);
          const pFar = project(wx, floorY, 880);
          if (pNear && pFar) {
            drawNeon(pNear.x, pNear.y, pFar.x, pFar.y, gx % 2 === 0 ? '#8B5CF6' : '#F59E0B', '#A78BFA', 1.0, 0.28);
          }
        }

        // 2. Gliding 3D Wireframe Browser & Mobile UI Mockup Frames
        for (let f = 0; f < UI_FRAMES.length; f++) {
          const fr = UI_FRAMES[f];
          const wz = ((fr.z0 - p * 440 - time * 32 + 900) % 720) + 120;
          const bob = Math.sin(time * 1.3 + f * 1.4) * 10;
          const yaw = (f % 2 === 0 ? 1 : -1) * 0.26 + Math.sin(time * 0.6 + f) * 0.1;

          const corners = [
            [-fr.w, -fr.h, 0], [fr.w, -fr.h, 0], [fr.w, fr.h, 0], [-fr.w, fr.h, 0],
            [-fr.w, -fr.h + 13, 0], [fr.w, -fr.h + 13, 0]
          ];
          const projC = [];
          for (let c = 0; c < corners.length; c++) {
            const rv = rotY(corners[c], yaw);
            projC.push(project(fr.x + rv[0], fr.y + bob + rv[1], wz + rv[2]));
          }
          const alpha = clamp(1 - wz / 820, 0.12, 0.72);
          const edgeCol = fr.isMobile ? '#FDE68A' : '#A78BFA';
          const edgeGlow = fr.isMobile ? '#F59E0B' : '#8B5CF6';
          if (projC[0] && projC[1] && projC[2] && projC[3]) {
            drawNeon(projC[0].x, projC[0].y, projC[1].x, projC[1].y, edgeCol, edgeGlow, 1.3, alpha);
            drawNeon(projC[1].x, projC[1].y, projC[2].x, projC[2].y, edgeCol, edgeGlow, 1.3, alpha);
            drawNeon(projC[2].x, projC[2].y, projC[3].x, projC[3].y, edgeCol, edgeGlow, 1.3, alpha);
            drawNeon(projC[3].x, projC[3].y, projC[0].x, projC[0].y, edgeCol, edgeGlow, 1.3, alpha);
          }
          if (projC[4] && projC[5]) {
            drawNeon(projC[4].x, projC[4].y, projC[5].x, projC[5].y, '#F59E0B', '#F59E0B', 1.0, alpha * 0.8);
          }
        }

        // 3. Orbiting Light Rings around Central AetherByte Emblem
        const embZ = 340;
        const assemble = smoothstep(0.05, 0.78, p);
        const embSpin = Math.sin(time * 0.75) * 0.34 + (1 - assemble) * 0.55;

        for (let r = 0; r < 2; r++) {
          const tilt = r === 0 ? 0.42 : -0.42;
          const rSpin = time * (r === 0 ? 0.9 : -1.05);
          const rad = lerp(138, 156, assemble);
          let prev = null;
          for (let s = 0; s <= 24; s++) {
            const th = (s / 24) * Math.PI * 2;
            let rv = [Math.cos(th) * rad, Math.sin(th) * rad * 0.38, 0];
            rv = rotZ(rv, tilt);
            rv = rotY(rv, rSpin);
            const pr = project(rv[0], rv[1], embZ + rv[2]);
            if (pr && prev) {
              drawNeon(prev.x, prev.y, pr.x, pr.y, r === 0 ? '#A78BFA' : '#F59E0B', '#8B5CF6', 1.6, 0.72);
            }
            prev = pr;
          }
          const orbA = time * 1.9 + r * Math.PI;
          let ov = [Math.cos(orbA) * rad, Math.sin(orbA) * rad * 0.38, 0];
          ov = rotZ(ov, tilt);
          ov = rotY(ov, rSpin);
          const opr = project(ov[0], ov[1], embZ + ov[2]);
          if (opr) {
            const sp = r === 0 ? violetDot : goldDot;
            ctx.globalAlpha = 0.95;
            ctx.drawImage(sp, opr.x - 14, opr.y - 14, 28, 28);
          }
        }

        // 4A. Animate Real AetherByte Studios Logo Image with Scroll Scale + 3D Tilt
        if (logoImg && !useVectorFallback) {
          const logoScale = lerp(0.60, 1.05, assemble);
          const floatY = Math.sin(time * 1.6) * 6;
          const rotYDeg = Math.sin(time * 0.85) * 9 * (0.4 + 0.6 * assemble);
          const rotXDeg = Math.cos(time * 0.7) * 5;
          logoImg.style.transform =
            'translate3d(-50%, calc(-50% + ' + floatY.toFixed(2) + 'px), 0) ' +
            'perspective(600px) rotateX(' + rotXDeg.toFixed(2) + 'deg) ' +
            'rotateY(' + rotYDeg.toFixed(2) + 'deg) scale(' + logoScale.toFixed(3) + ')';
          return;
        }

        // 4B. Automatic Fallback Procedural Vector Hexagonal 'A' (when logo image missing)
        const spread = (1 - assemble) * 44;
        const hexR = 68;
        const hexOuter = [];
        const hexInner = [];
        for (let k = 0; k < 6; k++) {
          const ang = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
          const oxOff = Math.cos(ang) * spread;
          const oyOff = Math.sin(ang) * spread;
          let vo = rotY([Math.cos(ang) * hexR + oxOff, Math.sin(ang) * hexR + oyOff, -8], embSpin);
          let vi = rotY([Math.cos(ang) * (hexR * 0.78), Math.sin(ang) * (hexR * 0.78), 10], embSpin);
          hexOuter.push(project(vo[0], vo[1], embZ + vo[2]));
          hexInner.push(project(vi[0], vi[1], embZ + vi[2]));
        }

        for (let k = 0; k < 6; k++) {
          const aO = hexOuter[k];
          const bO = hexOuter[(k + 1) % 6];
          const aI = hexInner[k];
          const bI = hexInner[(k + 1) % 6];
          if (aO && bO) drawNeon(aO.x, aO.y, bO.x, bO.y, '#F59E0B', '#F59E0B', 2.4, 0.9);
          if (aI && bI) drawNeon(aI.x, aI.y, bI.x, bI.y, '#C4B5FD', '#8B5CF6', 1.3, 0.72);
          if (aO && aI) drawNeon(aO.x, aO.y, aI.x, aI.y, '#A78BFA', '#8B5CF6', 1.0, 0.45);
        }

        const aSplit = (1 - assemble) * 28;
        const leftLeg = [rotY([-26 - aSplit, 28, -4], embSpin), rotY([-aSplit * 0.3, -30 - aSplit, -4], embSpin)];
        const rightLeg = [rotY([aSplit * 0.3, -30 - aSplit, -4], embSpin), rotY([26 + aSplit, 28, -4], embSpin)];
        const crossBar = [rotY([-16, 8 + aSplit * 0.6, -4], embSpin), rotY([16, 8 + aSplit * 0.6, -4], embSpin)];

        const pLL0 = project(leftLeg[0][0], leftLeg[0][1], embZ + leftLeg[0][2]);
        const pLL1 = project(leftLeg[1][0], leftLeg[1][1], embZ + leftLeg[1][2]);
        const pRL0 = project(rightLeg[0][0], rightLeg[0][1], embZ + rightLeg[0][2]);
        const pRL1 = project(rightLeg[1][0], rightLeg[1][1], embZ + rightLeg[1][2]);
        const pCB0 = project(crossBar[0][0], crossBar[0][1], embZ + crossBar[0][2]);
        const pCB1 = project(crossBar[1][0], crossBar[1][1], embZ + crossBar[1][2]);

        if (pLL0 && pLL1) drawNeon(pLL0.x, pLL0.y, pLL1.x, pLL1.y, '#FEF3C7', '#F59E0B', 3.4, 0.98);
        if (pRL0 && pRL1) drawNeon(pRL0.x, pRL0.y, pRL1.x, pRL1.y, '#FEF3C7', '#F59E0B', 3.4, 0.98);
        if (pCB0 && pCB1) drawNeon(pCB0.x, pCB0.y, pCB1.x, pCB1.y, '#FDE68A', '#F59E0B', 3.0, 0.96);
      }
    });
  }

  function bootAll3DStages() {
    bootRankersHero3D();
    bootCbse3DStage();
    bootAetherbyte3DStage();
  }

  window.initRankersHero3D = bootAll3DStages;

  // Guarantee immediate execution whether script runs before or after DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAll3DStages);
  } else {
    bootAll3DStages();
  }
})();
