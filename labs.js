/* ==========================================================================
   RANKERS TUTORIALS — INTERACTIVE LABS, BOARD COPY CHECKER & NOTES VAULT
   100% CSP-Safe (Zero innerHTML sinks) • GPU-Only Motion • Mobile-First
   ========================================================================== */

(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  /* ========================================================================
     FEATURE 1: TOUCH-SLIDER "CBSE VISUAL MINI-LAB"
     Tab 1: Concave Mirror Ray Simulator (SVG)
     Tab 2: Quadratic Parabola & Roots Visualizer (Canvas)
     ======================================================================== */
  function initCbseVisualMiniLab() {
    const tabMirror = document.getElementById('tab-lab-mirror');
    const tabParabola = document.getElementById('tab-lab-parabola');
    const panelMirror = document.getElementById('panel-lab-mirror');
    const panelParabola = document.getElementById('panel-lab-parabola');

    // Tab 1 Elements (Concave Mirror)
    const mirrorSvg = document.getElementById('mirror-lab-svg');
    const mirrorSlider = document.getElementById('mirror-pos-slider');
    const mirrorStepBtns = Array.prototype.slice.call(document.querySelectorAll('.mirror-step-pill'));
    const mirrorPosTitle = document.getElementById('mirror-pos-label');
    const resPosEl = document.getElementById('mirror-res-pos');
    const resSizeEl = document.getElementById('mirror-res-size');
    const resNatureEl = document.getElementById('mirror-res-nature');

    // Tab 2 Elements (Quadratic Parabola)
    const paraCanvas = document.getElementById('parabola-canvas');
    const sliderA = document.getElementById('para-a-slider');
    const sliderB = document.getElementById('para-b-slider');
    const sliderC = document.getElementById('para-c-slider');
    const valAEl = document.getElementById('para-a-val');
    const valBEl = document.getElementById('para-b-val');
    const valCEl = document.getElementById('para-c-val');
    const eqTextEl = document.getElementById('para-eq-text');
    const discTextEl = document.getElementById('para-disc-text');
    const rootsPillEl = document.getElementById('para-nature-pill');

    const MIRROR_CASES = Object.freeze([
      Object.freeze({
        label: 'At Infinity (u = \u2212\u221e)',
        pos: 'At Focus (F)',
        size: 'Highly Diminished (Point)',
        nature: 'Real & Inverted'
      }),
      Object.freeze({
        label: 'Beyond C (u > 2f)',
        pos: 'Between F and C',
        size: 'Diminished',
        nature: 'Real & Inverted'
      }),
      Object.freeze({
        label: 'At Center of Curvature (C)',
        pos: 'At C',
        size: 'Same Size',
        nature: 'Real & Inverted'
      }),
      Object.freeze({
        label: 'Between C & F (f < u < 2f)',
        pos: 'Beyond C',
        size: 'Enlarged (Magnified)',
        nature: 'Real & Inverted'
      }),
      Object.freeze({
        label: 'At Focus (F)',
        pos: 'At Infinity (Parallel Rays)',
        size: 'Highly Enlarged',
        nature: 'Real & Inverted'
      }),
      Object.freeze({
        label: 'Between Pole (P) & Focus (F)',
        pos: 'Behind the Mirror',
        size: 'Enlarged (Magnified)',
        nature: 'Virtual & Erect'
      })
    ]);

    function mirrorCurveX(y) {
      const dy = y - 112;
      return 244 - dy * dy * 0.0023;
    }

    function addArrowHead(group, x1, y1, x2, y2, color, tPos) {
      const t = typeof tPos === 'number' ? tPos : 0.55;
      const mx = x1 + (x2 - x1) * t;
      const my = y1 + (y2 - y1) * t;
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const sz = 6.2;
      const p1x = mx - sz * Math.cos(ang - 0.52);
      const p1y = my - sz * Math.sin(ang - 0.52);
      const p2x = mx - sz * Math.cos(ang + 0.52);
      const p2y = my - sz * Math.sin(ang + 0.52);
      group.appendChild(svgEl('polygon', {
        points: mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + p1x.toFixed(1) + ',' + p1y.toFixed(1) + ' ' + p2x.toFixed(1) + ',' + p2y.toFixed(1),
        fill: color
      }));
    }

    function addRayLine(group, x1, y1, x2, y2, color, dashed, showArrow, arrowT) {
      const attrs = {
        x1: x1.toFixed(1),
        y1: y1.toFixed(1),
        x2: x2.toFixed(1),
        y2: y2.toFixed(1),
        stroke: color,
        'stroke-width': dashed ? '1.7' : '2.1',
        'stroke-linecap': 'round'
      };
      if (dashed) attrs['stroke-dasharray'] = '4 4';
      group.appendChild(svgEl('line', attrs));
      if (showArrow) addArrowHead(group, x1, y1, x2, y2, color, arrowT);
    }

    function drawArrowObject(group, x, baseY, tipY, color, labelText, dashed, labelBelow) {
      const attrs = {
        x1: x.toFixed(1),
        y1: baseY.toFixed(1),
        x2: x.toFixed(1),
        y2: tipY.toFixed(1),
        stroke: color,
        'stroke-width': '3.0',
        'stroke-linecap': 'round'
      };
      if (dashed) attrs['stroke-dasharray'] = '4 3';
      group.appendChild(svgEl('line', attrs));

      const dir = tipY < baseY ? -1 : 1;
      const head = [
        x.toFixed(1) + ',' + tipY.toFixed(1),
        (x - 4.5).toFixed(1) + ',' + (tipY - dir * 7).toFixed(1),
        (x + 4.5).toFixed(1) + ',' + (tipY - dir * 7).toFixed(1)
      ].join(' ');
      group.appendChild(svgEl('polygon', { points: head, fill: color }));

      if (labelText) {
        const lbl = svgEl('text', {
          x: x.toFixed(1),
          y: labelBelow ? (tipY + 13).toFixed(1) : (tipY - 7).toFixed(1),
          fill: color,
          'font-size': '10.5',
          'font-weight': '800',
          'text-anchor': 'middle',
          'font-family': 'Outfit, system-ui, sans-serif'
        });
        lbl.textContent = labelText;
        group.appendChild(lbl);
      }
    }

    function renderConcaveMirror(idx) {
      if (!mirrorSvg) return;
      const cIdx = Math.max(0, Math.min(5, Number(idx) || 0));
      const meta = MIRROR_CASES[cIdx];

      if (mirrorPosTitle) mirrorPosTitle.textContent = meta.label;
      if (resPosEl) resPosEl.textContent = meta.pos;
      if (resSizeEl) resSizeEl.textContent = meta.size;
      if (resNatureEl) resNatureEl.textContent = meta.nature;

      mirrorStepBtns.forEach(function (btn, bIdx) {
        btn.classList.toggle('is-active', bIdx === cIdx);
        btn.setAttribute('aria-pressed', bIdx === cIdx ? 'true' : 'false');
      });

      while (mirrorSvg.firstChild) mirrorSvg.removeChild(mirrorSvg.firstChild);

      const axisY = 112;
      const px = 244;
      const fx = 190;
      const cx = 136;

      // Principal Axis
      mirrorSvg.appendChild(svgEl('line', {
        x1: '10', y1: String(axisY), x2: '332', y2: String(axisY),
        stroke: '#475569', 'stroke-width': '1.4'
      }));

      // Concave Mirror Arc + Silvered Back Hatches
      mirrorSvg.appendChild(svgEl('path', {
        d: 'M 230 34 Q 258 112 230 190',
        fill: 'none',
        stroke: '#00F0FF',
        'stroke-width': '3.4',
        'stroke-linecap': 'round'
      }));
      for (let hy = 40; hy <= 184; hy += 12) {
        const hx = mirrorCurveX(hy);
        mirrorSvg.appendChild(svgEl('line', {
          x1: (hx + 1).toFixed(1),
          y1: hy,
          x2: (hx + 7).toFixed(1),
          y2: hy - 5,
          stroke: '#64748B',
          'stroke-width': '1.3'
        }));
      }

      // Key Points C, F, P
      [
        { x: cx, txt: 'C' },
        { x: fx, txt: 'F' },
        { x: px, txt: 'P' }
      ].forEach(function (pt) {
        mirrorSvg.appendChild(svgEl('circle', {
          cx: pt.x, cy: axisY, r: '3.2', fill: '#F8FAFC', stroke: '#00F0FF', 'stroke-width': '1.4'
        }));
        const t = svgEl('text', {
          x: pt.x + (pt.txt === 'P' ? 10 : 0),
          y: axisY + (pt.txt === 'P' ? -7 : 15),
          fill: '#94A3B8',
          'font-size': '10.5',
          'font-weight': '800',
          'text-anchor': 'middle',
          'font-family': 'Outfit, system-ui, sans-serif'
        });
        t.textContent = pt.txt;
        mirrorSvg.appendChild(t);
      });

      const raysGroup = svgEl('g', {});
      mirrorSvg.appendChild(raysGroup);

      if (cIdx === 0) {
        // Infinity -> parallel rays converging sharply at F
        const infTxt = svgEl('text', {
          x: '30', y: '56', fill: '#FBBF24', 'font-size': '10', 'font-weight': '700',
          'font-family': 'Outfit, system-ui, sans-serif'
        });
        infTxt.textContent = 'From \u221e';
        raysGroup.appendChild(infTxt);

        [72, 152].forEach(function (ry) {
          const hitX = mirrorCurveX(ry);
          addRayLine(raysGroup, 14, ry, hitX, ry, '#FBBF24', false, true, 0.5);
          addRayLine(raysGroup, hitX, ry, fx, axisY, '#34D399', false, true, 0.55);
        });
        raysGroup.appendChild(svgEl('circle', {
          cx: fx, cy: axisY, r: '5.5', fill: '#34D399', stroke: '#FFFFFF', 'stroke-width': '1.4'
        }));
        const iLbl = svgEl('text', {
          x: fx, y: axisY - 11, fill: '#6EE7B7', 'font-size': '10', 'font-weight': '800',
          'text-anchor': 'middle', 'font-family': 'Outfit, system-ui, sans-serif'
        });
        iLbl.textContent = 'Image (F)';
        raysGroup.appendChild(iLbl);
        return;
      }

      if (cIdx === 4) {
        // Object at F -> Parallel reflected rays to Infinity
        const ox = fx;
        const topY = 74;
        const hit1 = mirrorCurveX(topY);
        addRayLine(raysGroup, ox, topY, hit1, topY, '#FBBF24', false, true, 0.55);
        addRayLine(raysGroup, hit1, topY, 96, 180, '#34D399', false, true, 0.55);
        addRayLine(raysGroup, ox, topY, px, axisY, '#FDE68A', false, true, 0.55);
        addRayLine(raysGroup, px, axisY, 134, 190, '#22D3EE', false, true, 0.55);
        drawArrowObject(raysGroup, ox, axisY, topY, '#FBBF24', 'Object', false, false);
        return;
      }

      if (cIdx === 5) {
        // Object Between P & F -> Virtual & Erect Image Behind Mirror
        const ox = 216;
        const topY = 86;
        const hit1 = mirrorCurveX(topY);
        const imgX = 302;
        const imgTopY = 58;

        addRayLine(raysGroup, ox, topY, hit1, topY, '#FBBF24', false, true, 0.5);
        addRayLine(raysGroup, hit1, topY, 136, 138, '#34D399', false, true, 0.65);
        addRayLine(raysGroup, hit1, topY, imgX, imgTopY, '#6EE7B7', true, false, 0.5);

        addRayLine(raysGroup, ox, topY, px, axisY, '#FDE68A', false, true, 0.55);
        addRayLine(raysGroup, px, axisY, 174, 177, '#22D3EE', false, true, 0.6);
        addRayLine(raysGroup, px, axisY, imgX, imgTopY, '#7DD3FC', true, false, 0.5);

        drawArrowObject(raysGroup, ox, axisY, topY, '#FBBF24', 'Obj', false, false);
        drawArrowObject(raysGroup, imgX, axisY, imgTopY, '#34D399', 'Virtual Image', true, false);
        return;
      }

      // Cases 1, 2, 3: Real & Inverted Images
      const configs = {
        1: { ox: 74, topY: 70 },   // Beyond C -> Img between F & C
        2: { ox: 136, topY: 72 },  // At C -> Img at C (same size)
        3: { ox: 164, topY: 86 }   // Between C & F -> Img beyond C (enlarged)
      };
      const cfg = configs[cIdx];
      const fLen = 54;
      const uVal = px - cfg.ox;
      const vVal = (uVal * fLen) / (uVal - fLen);
      const imgX = px - vVal;
      const objH = axisY - cfg.topY;
      const imgTopY = axisY + objH * (vVal / uVal);

      const hit1 = mirrorCurveX(cfg.topY);
      const hit2 = mirrorCurveX(imgTopY);

      addRayLine(raysGroup, cfg.ox, cfg.topY, hit1, cfg.topY, '#FBBF24', false, true, 0.5);
      addRayLine(raysGroup, hit1, cfg.topY, imgX, imgTopY, '#34D399', false, true, 0.72);
      addRayLine(raysGroup, cfg.ox, cfg.topY, hit2, imgTopY, '#FDE68A', false, true, 0.48);
      addRayLine(raysGroup, hit2, imgTopY, imgX, imgTopY, '#22D3EE', false, true, 0.55);

      drawArrowObject(raysGroup, cfg.ox, axisY, cfg.topY, '#FBBF24', 'Object', false, false);
      drawArrowObject(raysGroup, imgX, axisY, imgTopY, '#34D399', 'Image', false, true);
    }

    // Tab 2: Quadratic Parabola Plotter
    const A_MAP = [-3, -2, -1, 1, 2, 3];

    function formatSignedTerm(coef, sym) {
      if (coef === 0) return '';
      const sign = coef > 0 ? ' + ' : ' \u2212 ';
      const absC = Math.abs(coef);
      if (sym) {
        return sign + (absC === 1 ? '' : absC) + sym;
      }
      return sign + absC;
    }

    function renderParabola() {
      if (!paraCanvas || !sliderA || !sliderB || !sliderC) return;
      const ctx = paraCanvas.getContext('2d');
      if (!ctx) return;

      const aIdx = Math.max(0, Math.min(A_MAP.length - 1, parseInt(sliderA.value, 10) || 0));
      const a = A_MAP[aIdx];
      const b = parseInt(sliderB.value, 10) || 0;
      const c = parseInt(sliderC.value, 10) || 0;

      if (valAEl) valAEl.textContent = String(a);
      if (valBEl) valBEl.textContent = String(b);
      if (valCEl) valCEl.textContent = String(c);

      const lead = (a === -1 ? '\u2212' : (a === 1 ? '' : String(a))) + 'x\u00b2';
      const eq = 'y = ' + lead + formatSignedTerm(b, 'x') + formatSignedTerm(c, '');
      if (eqTextEl) eqTextEl.textContent = eq;

      const D = b * b - 4 * a * c;
      if (discTextEl) discTextEl.textContent = 'D = b\u00b2 \u2212 4ac = ' + D;

      if (rootsPillEl) {
        if (D > 0) {
          const r1 = ((-b + Math.sqrt(D)) / (2 * a)).toFixed(2);
          const r2 = ((-b - Math.sqrt(D)) / (2 * a)).toFixed(2);
          rootsPillEl.textContent = 'D > 0 (2 Real & Distinct Roots: ' + r1 + ', ' + r2 + ')';
          rootsPillEl.className = 'lab-nature-pill is-emerald';
        } else if (D === 0) {
          const r0 = (-b / (2 * a)).toFixed(2);
          rootsPillEl.textContent = 'D = 0 (2 Equal Real Roots: ' + r0 + ')';
          rootsPillEl.className = 'lab-nature-pill is-gold';
        } else {
          rootsPillEl.textContent = 'D < 0 (No Real Roots)';
          rootsPillEl.className = 'lab-nature-pill is-rose';
        }
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = 320;
      const cssH = 210;
      paraCanvas.width = Math.floor(cssW * dpr);
      paraCanvas.height = Math.floor(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(0, 0, cssW, cssH);
      ctx.fillStyle = '#070D1B';
      ctx.fillRect(0, 0, cssW, cssH);

      const xMin = -6, xMax = 6;
      const yMin = -8, yMax = 8;
      function toPxX(xv) { return ((xv - xMin) / (xMax - xMin)) * cssW; }
      function toPxY(yv) { return cssH - ((yv - yMin) / (yMax - yMin)) * cssH; }

      // Grid Lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      for (let gx = -5; gx <= 5; gx++) {
        ctx.beginPath();
        ctx.moveTo(toPxX(gx), 0);
        ctx.lineTo(toPxX(gx), cssH);
        ctx.stroke();
      }
      for (let gy = -6; gy <= 6; gy += 2) {
        ctx.beginPath();
        ctx.moveTo(0, toPxY(gy));
        ctx.lineTo(cssW, toPxY(gy));
        ctx.stroke();
      }

      // Main X & Y Axes
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, toPxY(0));
      ctx.lineTo(cssW, toPxY(0));
      ctx.moveTo(toPxX(0), 0);
      ctx.lineTo(toPxX(0), cssH);
      ctx.stroke();

      // Parabola Curve
      ctx.strokeStyle = '#00F0FF';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      let started = false;
      for (let sx = 0; sx <= cssW; sx += 2) {
        const xv = xMin + (sx / cssW) * (xMax - xMin);
        const yv = a * xv * xv + b * xv + c;
        const py = toPxY(yv);
        if (!started) {
          ctx.moveTo(sx, py);
          started = true;
        } else {
          ctx.lineTo(sx, py);
        }
      }
      ctx.stroke();

      // Vertex marker
      const vx = -b / (2 * a);
      const vy = a * vx * vx + b * vx + c;
      if (vy >= yMin - 2 && vy <= yMax + 2) {
        ctx.fillStyle = '#A78BFA';
        ctx.beginPath();
        ctx.arc(toPxX(vx), toPxY(vy), 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Real Root Intercept Dots
      if (D >= 0) {
        const roots = D === 0
          ? [-b / (2 * a)]
          : [(-b + Math.sqrt(D)) / (2 * a), (-b - Math.sqrt(D)) / (2 * a)];
        roots.forEach(function (rv) {
          if (rv < xMin || rv > xMax) return;
          const rx = toPxX(rv);
          const ry = toPxY(0);
          ctx.fillStyle = '#FFD700';
          ctx.strokeStyle = '#070B16';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(rx, ry, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
      }
    }

    function switchLabTab(showMirror) {
      if (!tabMirror || !tabParabola || !panelMirror || !panelParabola) return;
      tabMirror.classList.toggle('is-active', showMirror);
      tabParabola.classList.toggle('is-active', !showMirror);
      tabMirror.setAttribute('aria-selected', showMirror ? 'true' : 'false');
      tabParabola.setAttribute('aria-selected', showMirror ? 'false' : 'true');
      panelMirror.hidden = !showMirror;
      panelParabola.hidden = showMirror;
      if (!showMirror) renderParabola();
    }

    if (tabMirror && tabParabola) {
      tabMirror.addEventListener('click', function () { switchLabTab(true); });
      tabParabola.addEventListener('click', function () { switchLabTab(false); });
    }

    if (mirrorSlider) {
      mirrorSlider.addEventListener('input', function () {
        renderConcaveMirror(mirrorSlider.value);
      });
      renderConcaveMirror(mirrorSlider.value);
    }

    mirrorStepBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (mirrorSlider) mirrorSlider.value = String(idx);
        renderConcaveMirror(idx);
      });
    });

    [sliderA, sliderB, sliderC].forEach(function (sl) {
      if (sl) sl.addEventListener('input', renderParabola);
    });
    renderParabola();
  }

  /* ========================================================================
     FEATURE 2: HYBRID PARAMETRIC + NON-REPEATING "BOARD COPY CHECKER"
     Persistent localStorage lock: rankers_used_copy_sigs_v1 (60-try dedup)
     ======================================================================== */
  const COPY_USED_SIGS_KEY = 'rankers_used_copy_sigs_v1';

  function rInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function rPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function fmtClean(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) return String(n);
    return Number.isInteger(n) ? String(n) : Number(n.toFixed(2)).toString();
  }

  function readUsedCopySet() {
    try {
      const raw = window.localStorage.getItem(COPY_USED_SIGS_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr) : new Set();
    } catch (err) {
      return new Set();
    }
  }

  function saveUsedCopySig(sig) {
    if (!sig) return;
    try {
      const set = readUsedCopySet();
      set.add(sig);
      const arr = Array.from(set).slice(-1500);
      window.localStorage.setItem(COPY_USED_SIGS_KEY, JSON.stringify(arr));
    } catch (err) {
      // Ignore storage failures safely
    }
  }

  const PARAM_COPY_GENERATORS = Object.freeze([
    function copyMirrorSignU() {
      const f = rPick([10, 12, 15, 18, 20, 24, 25, 30]);
      let u = rInt(14, 58);
      if (u === f) u += 3;
      return {
        sig: 'copy_phy_mirror_u|' + f + '_' + u,
        tag: 'Class 10 Physics · Light',
        prompt: 'Find image distance when an object is placed ' + u + ' cm in front of a concave mirror of focal length ' + f + ' cm.',
        steps: [
          'Step 1: Focal length of concave mirror f = \u2212' + f + ' cm',
          'Step 2: Object distance u = +' + u + ' cm',
          'Step 3: Mirror Formula: 1/v + 1/u = 1/f',
          'Step 4: Rearrange for image distance: 1/v = 1/f \u2212 1/u'
        ],
        bugIdx: 1,
        fix: 'Object distance u is ALWAYS negative (u = \u2212' + u + ' cm) by New Cartesian Sign Convention — catching this saves 2 marks!'
      };
    },
    function copyConvexMirrorFormula() {
      const R = rPick([16, 20, 24, 28, 30, 32, 36, 40, 44, 48, 50]);
      const f = R / 2;
      const u = rPick([12, 15, 18, 20, 25, 30, 35]);
      return {
        sig: 'copy_phy_mirror_conv|' + R + '_' + u,
        tag: 'Class 10 Physics · Light',
        prompt: 'A convex mirror of radius of curvature ' + R + ' cm has an object at ' + u + ' cm in front of it. Find v.',
        steps: [
          'Step 1: Radius of curvature R = +' + R + ' cm \u21d2 f = R/2 = +' + f + ' cm',
          'Step 2: Object distance u = \u2212' + u + ' cm',
          'Step 3: Apply Mirror Formula: 1/v \u2212 1/u = 1/f',
          'Step 4: Image forms behind the convex mirror (+v in cm)'
        ],
        bugIdx: 2,
        fix: 'Mirror Formula always uses PLUS: 1/v + 1/u = 1/f (minus is only for Lenses!). Writing the wrong formula loses 1.5 marks.'
      };
    },
    function copyLensPowerCmToM() {
      const fCm = rPick([10, 20, 25, 40, 50, 80, 100]);
      const wrongP = fmtClean(1 / fCm);
      const rightP = fmtClean(100 / fCm);
      return {
        sig: 'copy_phy_lens_cm|' + fCm,
        tag: 'Class 10 Physics · Lens Power',
        prompt: 'Calculate the power of a convex lens whose focal length is ' + fCm + ' cm.',
        steps: [
          'Step 1: Given convex lens focal length f = +' + fCm + ' cm',
          'Step 2: Using P = 1 / f directly \u21d2 P = 1 / ' + fCm + ' = +' + wrongP + ' D',
          'Step 3: SI unit of optical power is Dioptre (D)',
          'Step 4: Positive sign (+D) indicates a converging lens'
        ],
        bugIdx: 1,
        fix: 'Always convert focal length from cm to m (f = ' + fmtClean(fCm / 100) + ' m) before using P = 1/f! Correct Power = +' + rightP + ' D.'
      };
    },
    function copyLensFormulaSign() {
      const u = rPick([12, 15, 18, 20, 24, 30, 36]);
      const v = rPick([20, 24, 30, 36, 40, 45, 60]);
      return {
        sig: 'copy_phy_lens_sign|' + u + '_' + v,
        tag: 'Class 10 Physics · Lenses',
        prompt: 'A convex lens forms a real image at ' + v + ' cm when object is at ' + u + ' cm in front of it. Set up focal length f.',
        steps: [
          'Step 1: Object distance u = \u2212' + u + ' cm, Real image distance v = +' + v + ' cm',
          'Step 2: Using Lens Formula: 1/v + 1/u = 1/f',
          'Step 3: Convex lens has positive focal length (+f)',
          'Step 4: Express final focal length in centimetres (cm)'
        ],
        bugIdx: 1,
        fix: 'Lens Formula uses a MINUS sign: 1/v \u2212 1/u = 1/f! Confusing it with Mirror Formula reverses u’s contribution.'
      };
    },
    function copyOhmsLawCurrent() {
      const R = rPick([2, 3, 4, 5, 6, 8, 10, 12]);
      const I = rPick([2, 3, 4, 5, 6]);
      const V = R * I;
      return {
        sig: 'copy_phy_ohm|' + V + '_' + R,
        tag: 'Class 10 Electricity',
        prompt: 'Find the current flowing through a ' + R + ' \u03a9 resistor connected across a ' + V + ' V battery.',
        steps: [
          'Step 1: Potential difference V = ' + V + ' V',
          'Step 2: Circuit resistance R = ' + R + ' \u03a9',
          'Step 3: By Ohm\u2019s Law, Current I = V \u00d7 R',
          'Step 4: SI Unit of current is Ampere (A)'
        ],
        bugIdx: 2,
        fix: 'Since V = I \u00d7 R, Current I = V / R = ' + V + '/' + R + ' = ' + I + ' A (never V \u00d7 R!).'
      };
    },
    function copyElectricEnergyUnit() {
      const P = rPick([60, 100, 150, 200, 250, 400, 500, 750, 1000]);
      const t = rPick([5, 8, 10, 12, 15, 20, 30]);
      const E = P * t;
      return {
        sig: 'copy_phy_energy_u|' + P + '_' + t,
        tag: 'Class 10 Electricity',
        prompt: 'Calculate electrical energy consumed by a ' + P + ' W appliance running for ' + t + ' seconds.',
        steps: [
          'Step 1: Power P = ' + P + ' W, Time t = ' + t + ' s',
          'Step 2: Electrical energy E = P \u00d7 t',
          'Step 3: E = ' + P + ' \u00d7 ' + t + ' = ' + E,
          'Step 4: Energy consumed E = ' + E + ' W'
        ],
        bugIdx: 3,
        fix: 'Watt (W) is Power! SI Unit of Electrical Energy is Joule (J): E = ' + E + ' J. Wrong SI unit loses \u00bd\u20131 mark.'
      };
    },
    function copyKilowattToWatt() {
      const kw = rPick([1.2, 1.5, 2, 2.5, 3, 3.5, 4]);
      const mins = rPick([5, 10, 15, 20]);
      const secs = mins * 60;
      const wrongE = fmtClean(kw * secs);
      return {
        sig: 'copy_phy_kw_w|' + kw + '_' + mins,
        tag: 'Class 10 Electricity',
        prompt: 'Find energy in Joules consumed by a ' + kw + ' kW heater in ' + mins + ' minutes.',
        steps: [
          'Step 1: Convert time into seconds: t = ' + mins + ' \u00d7 60 = ' + secs + ' s',
          'Step 2: Use formula E = P \u00d7 t directly with P = ' + kw + ' \u21d2 ' + wrongE + ' J',
          'Step 3: Standard SI unit of Energy is Joule (J)',
          'Step 4: Energy depends linearly on time t'
        ],
        bugIdx: 1,
        fix: 'Forgot to convert kW to Watts (' + kw + ' kW = ' + fmtClean(kw * 1000) + ' W)! Correct answer = ' + fmtClean(kw * 1000 * secs) + ' J.'
      };
    },
    function copyParallelResistors() {
      const R = rPick([4, 6, 8, 10, 12, 16, 18, 20, 24]);
      return {
        sig: 'copy_phy_par|' + R,
        tag: 'Class 10 Electricity',
        prompt: 'Two identical resistors of ' + R + ' \u03a9 each are connected in PARALLEL. Find equivalent resistance.',
        steps: [
          'Step 1: Given R\u2081 = ' + R + ' \u03a9 and R\u2082 = ' + R + ' \u03a9 in parallel',
          'Step 2: Equivalent resistance R_eq = R\u2081 + R\u2082 = ' + (2 * R) + ' \u03a9',
          'Step 3: Potential difference across both parallel branches stays equal',
          'Step 4: Resistance is measured in Ohm (\u03a9)'
        ],
        bugIdx: 1,
        fix: 'R\u2081 + R\u2082 is for SERIES! For parallel, 1/R_eq = 1/' + R + ' + 1/' + R + ' \u21d2 R_eq = ' + fmtClean(R / 2) + ' \u03a9.'
      };
    },
    function copyJouleHeatingFormula() {
      const I = rPick([2, 3, 4, 5, 6, 7]);
      const R = rPick([3, 4, 5, 8, 10, 12]);
      const t = rPick([5, 6, 10, 12, 15, 20]);
      return {
        sig: 'copy_phy_joule|' + I + '_' + R + '_' + t,
        tag: 'Class 10 Electricity',
        prompt: 'Find heat produced when ' + I + ' A current flows through ' + R + ' \u03a9 for ' + t + ' s.',
        steps: [
          'Step 1: Given Current I = ' + I + ' A, Resistance R = ' + R + ' \u03a9',
          'Step 2: Time t = ' + t + ' s',
          'Step 3: By Joule\u2019s Law, Heat H = I \u00d7 R \u00d7 t = ' + (I * R * t) + ' J',
          'Step 4: Heat energy is expressed in Joules (J)'
        ],
        bugIdx: 2,
        fix: 'Heat is proportional to I\u00b2: H = I\u00b2Rt = ' + (I * I * R * t) + ' J! Missing the square on current loses full marks.'
      };
    },
    function copyC9AccelerationUnit() {
      const u = rPick([0, 2, 4, 5, 6, 8, 10]);
      const a = rPick([2, 3, 4, 5, 6]);
      const t = rPick([3, 4, 5, 6, 8]);
      const v = u + a * t;
      return {
        sig: 'copy_phy_c9_acc|' + u + '_' + a + '_' + t,
        tag: 'Class 9 Physics · Motion',
        prompt: 'A bike accelerates uniformly from ' + u + ' m/s to ' + v + ' m/s in ' + t + ' s. Find acceleration.',
        steps: [
          'Step 1: Initial velocity u = ' + u + ' m/s, Final velocity v = ' + v + ' m/s',
          'Step 2: Formula: a = (v \u2212 u) / t = (' + v + ' \u2212 ' + u + ') / ' + t,
          'Step 3: Magnitude a = ' + a,
          'Step 4: Final Answer: Acceleration a = ' + a + ' m/s'
        ],
        bugIdx: 3,
        fix: 'm/s is Speed/Velocity! Correct SI unit of Acceleration is m/s\u00b2: a = ' + a + ' m/s\u00b2.'
      };
    },
    function copyC9ForceUnit() {
      const m = rPick([3, 4, 5, 6, 8, 10, 12, 15, 20]);
      const a = rPick([2, 3, 4, 5, 6, 7, 8]);
      const F = m * a;
      return {
        sig: 'copy_phy_c9_force|' + m + '_' + a,
        tag: 'Class 9 Physics · Force',
        prompt: 'Find force required to accelerate a ' + m + ' kg block at ' + a + ' m/s\u00b2.',
        steps: [
          'Step 1: Given mass m = ' + m + ' kg',
          'Step 2: Given acceleration a = ' + a + ' m/s\u00b2',
          'Step 3: Newton\u2019s 2nd Law: F = m \u00d7 a = ' + F,
          'Step 4: Applied Force F = ' + F + ' kg\u00b7m/s'
        ],
        bugIdx: 3,
        fix: 'Unit of Force is Newton (N = kg\u00b7m/s\u00b2), whereas kg\u00b7m/s is Momentum! Always write F = ' + F + ' N.'
      };
    },
    function copyC9SpeedConversion() {
      const kmh = rPick([18, 36, 54, 72, 90, 108, 126, 144]);
      const wrongMs = fmtClean((kmh * 18) / 5);
      const rightMs = fmtClean((kmh * 5) / 18);
      return {
        sig: 'copy_phy_c9_spd|' + kmh,
        tag: 'Class 9 Physics · Motion',
        prompt: 'Convert a car’s speed of ' + kmh + ' km/h into SI units (m/s).',
        steps: [
          'Step 1: Given speed = ' + kmh + ' km/h',
          'Step 2: Multiply by 18/5 \u21d2 ' + kmh + ' \u00d7 (18/5) = ' + wrongMs + ' m/s',
          'Step 3: Time unit in SI system is seconds (s)',
          'Step 4: Final speed reported in m/s'
        ],
        bugIdx: 1,
        fix: 'To convert km/h \u2192 m/s, multiply by 5/18 (not 18/5)! Correct speed = ' + rightMs + ' m/s.'
      };
    },
    function copyQuadFormulaSignB() {
      const r1 = rPick([1, 2, 3, 4, 5]);
      let r2 = rPick([-4, -3, -2, -1, 6, 7]);
      if (r2 === r1) r2 += 2;
      const a = rPick([1, 2]);
      const b = -a * (r1 + r2);
      const c = a * r1 * r2;
      const D = b * b - 4 * a * c;
      const bStr = b >= 0 ? '+ ' + b + 'x' : '\u2212 ' + Math.abs(b) + 'x';
      const cStr = c >= 0 ? '+ ' + c : '\u2212 ' + Math.abs(c);
      return {
        sig: 'copy_math_qf|' + a + '_' + r1 + '_' + r2,
        tag: 'Class 10 Quadratic Eq.',
        prompt: 'Solve ' + (a === 1 ? '' : a) + 'x\u00b2 ' + bStr + ' ' + cStr + ' = 0 using Quadratic Formula.',
        steps: [
          'Step 1: Coefficients a = ' + a + ', b = ' + b + ', c = ' + c,
          'Step 2: Discriminant D = b\u00b2 \u2212 4ac = ' + D + ' > 0',
          'Step 3: Quadratic Formula: x = (+b \u00b1 \u221aD) / (2a)',
          'Step 4: Equation has 2 distinct real roots'
        ],
        bugIdx: 2,
        fix: 'Quadratic Formula starts with MINUS b: x = (\u2212b \u00b1 \u221aD) / (2a)! Writing +b flips the signs of both roots.'
      };
    },
    function copyQuadDiscriminant() {
      const a = rPick([1, 2, 3, 4]);
      const b = rPick([3, 5, 7, 9]);
      const c = rPick([2, 4, 6, 8]);
      return {
        sig: 'copy_math_disc|' + a + '_' + b + '_' + c,
        tag: 'Class 10 Quadratic Eq.',
        prompt: 'Test the nature of roots for ' + (a === 1 ? '' : a) + 'x\u00b2 \u2212 ' + b + 'x + ' + c + ' = 0.',
        steps: [
          'Step 1: Here a = ' + a + ', b = \u2212' + b + ', c = ' + c,
          'Step 2: Discriminant D = b\u00b2 + 4ac = ' + (b * b + 4 * a * c),
          'Step 3: Real roots exist only if D \u2265 0',
          'Step 4: State root nature based on sign of D'
        ],
        bugIdx: 1,
        fix: 'Discriminant is D = b\u00b2 \u2212 4ac (minus 4ac, not plus!): actual D = ' + (b * b - 4 * a * c) + '.'
      };
    },
    function copyTrigComplementary() {
      const th = rPick([18, 22, 25, 32, 35, 38, 42, 50, 55, 62, 68, 72]);
      return {
        sig: 'copy_math_trig_comp|' + th,
        tag: 'Class 10 Trigonometry',
        prompt: 'Evaluate sin(90\u00b0 \u2212 ' + th + '\u00b0) \u00b7 cos(' + th + '\u00b0) + sin\u00b2(' + th + '\u00b0).',
        steps: [
          'Step 1: We apply sin(90\u00b0 \u2212 ' + th + '\u00b0) = \u2212cos(' + th + '\u00b0)',
          'Step 2: Substitute back into product expression',
          'Step 3: Recall identity cos\u00b2\u03b8 + sin\u00b2\u03b8 = 1',
          'Step 4: Final value evaluates to 1'
        ],
        bugIdx: 0,
        fix: 'In Quadrant I (90\u00b0 \u2212 \u03b8), ratios are positive: sin(90\u00b0 \u2212 ' + th + '\u00b0) = +cos(' + th + '\u00b0), giving cos\u00b2' + th + '\u00b0 + sin\u00b2' + th + '\u00b0 = 1.'
      };
    },
    function copyTrigIdentitySwap() {
      const ang = rPick([15, 20, 30, 35, 40, 45, 55, 60, 70]);
      return {
        sig: 'copy_math_trig_id|' + ang,
        tag: 'Class 10 Trigonometry',
        prompt: 'Prove that (sec\u00b2' + ang + '\u00b0 \u2212 1) / tan\u00b2' + ang + '\u00b0 = 1.',
        steps: [
          'Step 1: Take LHS = (sec\u00b2' + ang + '\u00b0 \u2212 1) / tan\u00b2' + ang + '\u00b0',
          'Step 2: By identity 1 + sec\u00b2\u03b8 = tan\u00b2\u03b8, substitute numerator',
          'Step 3: Numerator and denominator share tan\u00b2' + ang + '\u00b0',
          'Step 4: Ratio simplifies cleanly to 1 = RHS'
        ],
        bugIdx: 1,
        fix: 'The true Pythagorean identity is 1 + tan\u00b2\u03b8 = sec\u00b2\u03b8 (not 1 + sec\u00b2\u03b8 = tan\u00b2\u03b8!), so sec\u00b2\u03b8 \u2212 1 = tan\u00b2\u03b8.'
      };
    },
    function copyAPNthTerm() {
      const a = rInt(2, 16);
      const d = rInt(3, 11);
      const n = rInt(8, 22);
      const correct = a + (n - 1) * d;
      return {
        sig: 'copy_math_ap|' + a + '_' + d + '_' + n,
        tag: 'Class 10 AP Series',
        prompt: 'Find the ' + n + 'th term of the AP: ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ...',
        steps: [
          'Step 1: First term a = ' + a + ', Common difference d = ' + d,
          'Step 2: Term number n = ' + n,
          'Step 3: General term formula: a\u2099 = a + n\u00b7d',
          'Step 4: Value a_' + n + ' = ' + correct
        ],
        bugIdx: 2,
        fix: 'AP general term formula is a\u2099 = a + (n \u2212 1)d! Writing n\u00b7d instead of (n \u2212 1)d costs step-marking credit.'
      };
    },
    function copyMensurationDiameterRadius() {
      const d = rPick([14, 21, 28, 35, 42, 49, 56]);
      const h = rPick([6, 8, 10, 12, 15, 20]);
      const r = d / 2;
      const wrongCSA = 2 * (22 / 7) * d * h;
      return {
        sig: 'copy_math_diam|' + d + '_' + h,
        tag: 'Class 10 Mensuration',
        prompt: 'Find Curved Surface Area of a cylinder with base diameter ' + d + ' cm and height ' + h + ' cm.',
        steps: [
          'Step 1: Given Cylinder diameter d = ' + d + ' cm, height h = ' + h + ' cm',
          'Step 2: Substitute r = ' + d + ' cm into CSA = 2\u03c0rh = ' + wrongCSA + ' cm\u00b2',
          'Step 3: Take \u03c0 = 22/7',
          'Step 4: Express final Curved Surface Area in cm\u00b2'
        ],
        bugIdx: 1,
        fix: 'Diameter was substituted instead of Radius! Use r = d/2 = ' + fmtClean(r) + ' cm \u21d2 correct CSA = ' + fmtClean(2 * (22 / 7) * r * h) + ' cm\u00b2.'
      };
    },
    function copyConeSlantHeight() {
      const triple = rPick([[3, 4, 5], [5, 12, 13], [7, 24, 25], [8, 15, 17]]);
      const k = rPick([1, 2, 3]);
      const r = triple[0] * k;
      const h = triple[1] * k;
      return {
        sig: 'copy_math_cone|' + r + '_' + h,
        tag: 'Class 10 Mensuration',
        prompt: 'Find slant height l for a cone of radius r = ' + r + ' cm and vertical height h = ' + h + ' cm.',
        steps: [
          'Step 1: Given r = ' + r + ' cm and h = ' + h + ' cm',
          'Step 2: Slant height l = h + r = ' + (h + r) + ' cm',
          'Step 3: Slant height connects apex to circle rim',
          'Step 4: Unit of slant height is cm'
        ],
        bugIdx: 1,
        fix: 'Slant height follows Pythagoras: l = \u221a(h\u00b2 + r\u00b2) = ' + (triple[2] * k) + ' cm (never h + r!).'
      };
    },
    function copyCoordDistanceSign() {
      const x1 = rInt(-4, 4);
      const y1 = rInt(-4, 4);
      const dx = rPick([3, 4, 5, 6, 8]);
      const dy = dx === 3 ? 4 : (dx === 4 ? 3 : (dx === 6 ? 8 : (dx === 8 ? 6 : 12)));
      const x2 = x1 + dx;
      const y2 = y1 + dy;
      return {
        sig: 'copy_math_dist|' + x1 + '_' + y1 + '_' + x2 + '_' + y2,
        tag: 'Class 10 Coordinate Geom.',
        prompt: 'Find distance between A(' + x1 + ', ' + y1 + ') and B(' + x2 + ', ' + y2 + ').',
        steps: [
          'Step 1: Coordinates: (x\u2081, y\u2081) = (' + x1 + ', ' + y1 + '), (x\u2082, y\u2082) = (' + x2 + ', ' + y2 + ')',
          'Step 2: Distance d = \u221a((x\u2082 + x\u2081)\u00b2 + (y\u2082 + y\u2081)\u00b2)',
          'Step 3: Square differences and sum cleanly',
          'Step 4: Distance is always non-negative (units)'
        ],
        bugIdx: 1,
        fix: 'Distance Formula subtracts coordinates: \u221a((x\u2082 \u2212 x\u2081)\u00b2 + (y\u2082 \u2212 y\u2081)\u00b2), giving ' + fmtClean(Math.hypot(dx, dy)) + ' units!'
      };
    },
    function copyC9HeronSemiPerimeter() {
      const base = rPick([[6, 8, 10], [9, 12, 15], [10, 24, 26], [13, 14, 15], [8, 15, 17]]);
      const k = rPick([1, 2, 3]);
      const a = base[0] * k, b = base[1] * k, c = base[2] * k;
      const perim = a + b + c;
      return {
        sig: 'copy_math_heron|' + a + '_' + b + '_' + c,
        tag: 'Class 9 Maths · Heron',
        prompt: 'Using Heron\u2019s formula, find area of triangle with sides ' + a + ' cm, ' + b + ' cm, ' + c + ' cm.',
        steps: [
          'Step 1: Side lengths a = ' + a + ', b = ' + b + ', c = ' + c + ' cm',
          'Step 2: Semi-perimeter s = a + b + c = ' + perim + ' cm',
          'Step 3: Area = \u221a(s(s \u2212 a)(s \u2212 b)(s \u2212 c))',
          'Step 4: Report area in cm\u00b2'
        ],
        bugIdx: 1,
        fix: 's is HALF perimeter: s = (a + b + c) / 2 = ' + fmtClean(perim / 2) + ' cm! Using full perimeter blows up the area.'
      };
    }
  ]);

  const CURATED_CHEM_BIO_COPIES = Object.freeze([
    {
      sig: 'copy_chem_mg_bal',
      tag: 'Class 10 Chemistry · Ch 1',
      prompt: 'Write a balanced chemical equation for magnesium ribbon burning in oxygen.',
      steps: [
        'Step 1: Reactants: Magnesium (Mg) and Oxygen (O\u2082)',
        'Step 2: Product formed: Magnesium Oxide (MgO)',
        'Step 3: Balanced equation: Mg(s) + O\u2082(g) \u2192 MgO(s)',
        'Step 4: Dazzling white flame forms white powder'
      ],
      bugIdx: 2,
      fix: 'Unbalanced Oxygen! Balance atoms on both sides: 2Mg(s) + O\u2082(g) \u2192 2MgO(s).'
    },
    {
      sig: 'copy_chem_bacl2_ppt',
      tag: 'Class 10 Chemistry · Ch 1',
      prompt: 'Show the double displacement reaction between BaCl\u2082 and Na\u2082SO\u2084 solutions.',
      steps: [
        'Step 1: Reactants: BaCl\u2082(aq) + Na\u2082SO\u2084(aq)',
        'Step 2: Products: BaSO\u2084(g) + 2NaCl(aq)',
        'Step 3: Balanced ions exchanged cleanly',
        'Step 4: Example of a double displacement reaction'
      ],
      bugIdx: 1,
      fix: 'BaSO\u2084 is a WHITE SOLID PRECIPITATE (s), not a gas (g)! Writing (s) + white ppt locks full CBSE marks.'
    },
    {
      sig: 'copy_chem_fe_cuso4',
      tag: 'Class 10 Chemistry · Ch 1',
      prompt: 'State color observation when an iron nail is dipped in copper sulphate solution.',
      steps: [
        'Step 1: Reaction: Fe(s) + CuSO\u2084(aq) \u2192 FeSO\u2084(aq) + Cu(s)',
        'Step 2: Iron is more reactive than Copper',
        'Step 3: Blue solution turns deep brick-red color',
        'Step 4: Brownish copper layer deposits on the nail'
      ],
      bugIdx: 2,
      fix: 'FeSO\u2084(aq) turns the Blue CuSO\u2084 solution PALE GREEN (not brick-red)! Copper on the nail appears reddish-brown.'
    },
    {
      sig: 'copy_chem_pbno3_heat',
      tag: 'Class 10 Chemistry · Ch 1',
      prompt: 'Identify the gas fumes evolved on heating lead nitrate [Pb(NO\u2083)\u2082].',
      steps: [
        'Step 1: 2Pb(NO\u2083)\u2082(s) \u2192 2PbO(s) + 4NO\u2082(g) + O\u2082(g)',
        'Step 2: Thermal decomposition reaction on heating',
        'Step 3: Colorless, odorless NO\u2082 fumes are evolved',
        'Step 4: Yellow residue of PbO stays in boiling tube'
      ],
      bugIdx: 2,
      fix: 'NO\u2082 is famous in CBSE exams for BROWN FUMES (never colorless)! Identifying brown fumes locks full marks.'
    },
    {
      sig: 'copy_chem_ca_lime',
      tag: 'Class 10 Chemistry · Ch 1',
      prompt: 'Give the reaction and common name of Calcium Oxide reacting vigorously with water.',
      steps: [
        'Step 1: CaO(s) + H\u2082O(l) \u2192 Ca(OH)\u2082(aq) + Heat',
        'Step 2: CaO is Quicklime; Ca(OH)\u2082 is Slaked lime',
        'Step 3: Large heat evolved makes reaction endothermic',
        'Step 4: Example of a combination reaction'
      ],
      bugIdx: 2,
      fix: 'Heat is RELEASED (beaker becomes hot) \u21d2 it is an EXOTHERMIC reaction, not endothermic!'
    },
    {
      sig: 'copy_chem_pop_gypsum',
      tag: 'Class 10 Chemistry · Ch 2',
      prompt: 'Write the chemical formula and use of Plaster of Paris (POP).',
      steps: [
        'Step 1: Chemical name: Calcium sulphate hemihydrate',
        'Step 2: Obtained by heating Gypsum at 373 K',
        'Step 3: Formula of POP: CaSO\u2084\u00b72H\u2082O',
        'Step 4: Used for setting fractured bones smoothly'
      ],
      bugIdx: 2,
      fix: 'CaSO\u2084\u00b72H\u2082O is Gypsum! Plaster of Paris has half water molecule: CaSO\u2084\u00b7\u00bdH\u2082O.'
    },
    {
      sig: 'copy_chem_bleach_soda',
      tag: 'Class 10 Chemistry · Ch 2',
      prompt: 'Match Bleaching Powder and Baking Soda to their chemical formulas.',
      steps: [
        'Step 1: Bleaching powder is prepared from dry slaked lime + Cl\u2082',
        'Step 2: Formula of Bleaching powder: CaOCl\u2082',
        'Step 3: Formula of Baking soda: Na\u2082CO\u2083\u00b710H\u2082O',
        'Step 4: Baking soda acts as a mild antacid'
      ],
      bugIdx: 2,
      fix: 'Na\u2082CO\u2083\u00b710H\u2082O is WASHING SODA! Baking soda is Sodium hydrogencarbonate (NaHCO\u2083).'
    },
    {
      sig: 'copy_chem_ph_tooth',
      tag: 'Class 10 Chemistry · Ch 2',
      prompt: 'Explain pH level causing tooth enamel decay.',
      steps: [
        'Step 1: Tooth enamel is made of calcium hydroxyapatite',
        'Step 2: Mouth bacteria produce acids breaking down sugar',
        'Step 3: Enamel corrodes when mouth pH rises above 8.5',
        'Step 4: Basic toothpaste helps neutralize excess acid'
      ],
      bugIdx: 2,
      fix: 'Tooth decay starts when mouth pH FALLS BELOW 5.5 (acidic), never above 8.5!'
    },
    {
      sig: 'copy_chem_amp_oxide',
      tag: 'Class 10 Chemistry · Ch 3',
      prompt: 'Define amphoteric oxides with two balanced CBSE textbook examples.',
      steps: [
        'Step 1: Metal oxides reacting with BOTH acids and bases are amphoteric',
        'Step 2: Examples: Al\u2082O\u2083 and ZnO',
        'Step 3: Al\u2082O\u2083 + NaOH \u2192 NaAlO\u2082 + H\u2082O (unbalanced Na & H)',
        'Step 4: Produces salt and water cleanly'
      ],
      bugIdx: 2,
      fix: 'Aluminum oxide needs 2 moles each: Al\u2082O\u2083 + 2NaOH \u2192 2NaAlO\u2082 + H\u2082O to balance Na and Al!'
    },
    {
      sig: 'copy_chem_roast_calc',
      tag: 'Class 10 Chemistry · Ch 3',
      prompt: 'Differentiate Roasting and Calcination of metal ores.',
      steps: [
        'Step 1: Roasting converts sulphide ores into oxides',
        'Step 2: Calcination heats carbonate ores strongly',
        'Step 3: Roasting heats ore in limited/no air; Calcination uses excess O\u2082',
        'Step 4: Both steps precede metal reduction'
      ],
      bugIdx: 2,
      fix: 'Swapped! ROASTING heats sulphide ores in EXCESS air; CALCINATION heats carbonate ores in LIMITED/NO air.'
    },
    {
      sig: 'copy_chem_zn_hcl',
      tag: 'Class 10 Chemistry · Ch 2',
      prompt: 'Show what happens when Zinc granules react with dilute H\u2082SO\u2084.',
      steps: [
        'Step 1: Metal + Acid \u2192 Salt + Hydrogen gas',
        'Step 2: Equation: Zn(s) + H\u2082SO\u2084(aq) \u2192 ZnSO\u2084(aq) + H(g)',
        'Step 3: Hydrogen gas bubbles out through soap solution',
        'Step 4: Gas burns with a distinct POP sound near flame'
      ],
      bugIdx: 1,
      fix: 'Hydrogen exists as a diatomic gas H\u2082(g), NEVER monoatomic H(g)! Write ZnSO\u2084(aq) + H\u2082(g).'
    },
    {
      sig: 'copy_chem_carbon_alkene',
      tag: 'Class 10 Chemistry · Ch 4',
      prompt: 'Identify the general formulas for Alkanes and Alkenes.',
      steps: [
        'Step 1: Alkanes contain only C\u2013C single bonds',
        'Step 2: General formula of Alkenes: C\u2099H\u2082\u2099\u208a\u2082',
        'Step 3: Alkenes contain at least one C=C double bond',
        'Step 4: First alkene member is Ethene (C\u2082H\u2084)'
      ],
      bugIdx: 1,
      fix: 'C\u2099H\u2082\u2099\u208a\u2082 is for ALKANES! General formula of Alkenes is C\u2099H\u2082\u2099.'
    },
    {
      sig: 'copy_chem_graphite',
      tag: 'Class 10 Chemistry · Ch 4',
      prompt: 'Compare electrical conductivity of Diamond and Graphite.',
      steps: [
        'Step 1: Both are crystalline allotropes of Carbon',
        'Step 2: In Diamond, carbon bonds to 4 others cleanly (no free e\u207b)',
        'Step 3: Graphite is an insulator like Diamond with 4 covalent bonds per C',
        'Step 4: Diamond is the hardest natural substance'
      ],
      bugIdx: 2,
      fix: 'Each C in Graphite bonds to only 3 carbons leaving 1 free electron \u21d2 Graphite is a GOOD CONDUCTOR of electricity!'
    },
    {
      sig: 'copy_chem_fe_steam',
      tag: 'Class 10 Chemistry · Ch 3',
      prompt: 'Write the balanced reaction of Iron with Steam.',
      steps: [
        'Step 1: Iron does not react with cold or hot water',
        'Step 2: Iron reacts with steam: 3Fe(s) + 4H\u2082O(g) \u2192 FeO(s) + 4H\u2082(g)',
        'Step 3: Hydrogen gas is liberated',
        'Step 4: Oxide stays as solid residue'
      ],
      bugIdx: 1,
      fix: 'Left side has 3 Fe & 4 O! The oxide product formed with steam is Fe\u2083O\u2084(s), not FeO(s).'
    },
    {
      sig: 'copy_chem_ester_sapon',
      tag: 'Class 10 Chemistry · Ch 4',
      prompt: 'Describe Esterification and Ethanol combustion balancing.',
      steps: [
        'Step 1: Ethanol + Ethanoic acid forms sweet-smelling Ester + Water',
        'Step 2: Conc. H\u2082SO\u2084 acts as dehydrating agent',
        'Step 3: Combustion of Ethanol: CH\u2083CH\u2082OH + O\u2082 \u2192 CO\u2082 + H\u2082O',
        'Step 4: Hydrolysis of ester with NaOH gives Soap (Saponification)'
      ],
      bugIdx: 2,
      fix: 'Combustion equation is unbalanced! Proper balancing is C\u2082H\u2085OH + 3O\u2082 \u2192 2CO\u2082 + 3H\u2082O.'
    },
    {
      sig: 'copy_bio_xylem_phloem',
      tag: 'Class 10 Biology · Life Proc.',
      prompt: 'State transport roles of Xylem and Phloem in vascular plants.',
      steps: [
        'Step 1: Xylem conducts water and dissolved minerals upward from roots',
        'Step 2: Xylem translocation requires bidirectional flow using ATP',
        'Step 3: Phloem transports synthesized food (sucrose) from leaves',
        'Step 4: Root pressure & transpirational pull drive water column'
      ],
      bugIdx: 1,
      fix: 'XYLEM is strictly UNIDIRECTIONAL (upward, physical forces); PHLOEM performs BIDIRECTIONAL food translocation using ATP!'
    },
    {
      sig: 'copy_bio_artery_vein',
      tag: 'Class 10 Biology · Circulation',
      prompt: 'Differentiate between Arteries and Veins structurally.',
      steps: [
        'Step 1: Arteries carry blood away from heart under high pressure',
        'Step 2: Arteries have thick, elastic walls',
        'Step 3: Arteries contain valves inside to prevent blood backflow',
        'Step 4: Capillaries allow single-cell-thick material exchange'
      ],
      bugIdx: 2,
      fix: 'VEINS have valves to prevent backflow under low pressure — Arteries do NOT have valves!'
    },
    {
      sig: 'copy_bio_anaerobic',
      tag: 'Class 10 Biology · Respiration',
      prompt: 'Write the end products of anaerobic respiration in human muscle cells during sprinting.',
      steps: [
        'Step 1: Glucose breaks down into Pyruvate in cytoplasm',
        'Step 2: Lack of O\u2082 triggers anaerobic pathway in muscles',
        'Step 3: End products in muscles: Ethanol + CO\u2082 + Energy',
        'Step 4: Accumulation causes painful muscle cramps'
      ],
      bugIdx: 2,
      fix: 'Ethanol + CO\u2082 is in YEAST fermentation! Human muscles produce LACTIC ACID + Energy during oxygen shortage.'
    },
    {
      sig: 'copy_bio_stomata',
      tag: 'Class 10 Biology · Nutrition',
      prompt: 'Explain how guard cells regulate opening and closing of stomata.',
      steps: [
        'Step 1: Stomata are tiny pores on leaf epidermis for gas exchange',
        'Step 2: Transpiration water loss happens through stomata',
        'Step 3: When water flows OUT of guard cells, they swell & open pore',
        'Step 4: Guard cells shrink when water exits, closing the pore'
      ],
      bugIdx: 2,
      fix: 'Opposite! Guard cells SWELL and curve to OPEN the pore when water flows IN (not out)!'
    },
    {
      sig: 'copy_bio_nephron',
      tag: 'Class 10 Biology · Excretion',
      prompt: 'Describe urine formation steps inside a human nephron.',
      steps: [
        'Step 1: Nephron is the structural filtration unit of kidney',
        'Step 2: Glomerulus inside Bowman\u2019s capsule filters blood',
        'Step 3: Tubular part reabsorbs glucose, amino acids & water',
        'Step 4: Urine drains directly out via hepatic portal vein'
      ],
      bugIdx: 3,
      fix: 'Urine flows from kidneys through URETERS into Urinary Bladder (not hepatic portal vein!).'
    },
    {
      sig: 'copy_bio_reflex',
      tag: 'Class 10 Biology · Control',
      prompt: 'Trace the reflex arc pathway when your hand touches a hot plate.',
      steps: [
        'Step 1: Heat receptor in skin detects thermal stimulus',
        'Step 2: Motor neuron sends sensory signal from skin to spinal cord',
        'Step 3: Relay neuron processes impulse rapidly in spinal cord',
        'Step 4: Muscle effector pulls hand away immediately'
      ],
      bugIdx: 1,
      fix: 'SENSORY neuron brings impulse from receptor to spinal cord; MOTOR neuron carries command out to muscle effector!'
    },
    {
      sig: 'copy_bio_hormones_plant',
      tag: 'Class 10 Biology · Phytohormones',
      prompt: 'State roles of Auxin and Abscisic Acid in plants.',
      steps: [
        'Step 1: Auxin promotes cell elongation at growing shoot tip',
        'Step 2: Auxin helps stems bend toward sunlight (phototropism)',
        'Step 3: Abscisic acid accelerates rapid stem & fruit growth',
        'Step 4: Cytokinins promote fast cell division in seeds/fruits'
      ],
      bugIdx: 2,
      fix: 'Abscisic Acid (ABA) INHIBITS growth and causes wilting of leaves! Auxin/Gibberellin promote growth.'
    },
    {
      sig: 'copy_bio_endocrine',
      tag: 'Class 10 Biology · Hormones',
      prompt: 'Match Thyroid and Pancreatic hormones to their functions.',
      steps: [
        'Step 1: Pancreas secretes Insulin to regulate blood sugar level',
        'Step 2: Thyroid gland needs Iron to synthesize Thyroxine',
        'Step 3: Pituitary secretes Growth Hormone',
        'Step 4: Adrenaline prepares body for emergency fight-or-flight'
      ],
      bugIdx: 1,
      fix: 'Thyroid needs IODINE (not Iron!) to synthesize Thyroxine — deficiency causes Goitre!'
    },
    {
      sig: 'copy_bio_repro',
      tag: 'Class 10 Biology · Reproduction',
      prompt: 'Match Amoeba, Hydra, and Spirogyra to asexual reproduction modes.',
      steps: [
        'Step 1: Amoeba divides cleanly by Binary Fission',
        'Step 2: Hydra reproduces via Fragmentation using tentacles',
        'Step 3: Spirogyra filament breaks into pieces (Fragmentation)',
        'Step 4: Rhizopus reproduces rapidly via microscopic Spores'
      ],
      bugIdx: 1,
      fix: 'Hydra reproduces by BUDDING (a regenerative bud detaches cleanly) — Spirogyra uses Fragmentation!'
    },
    {
      sig: 'copy_bio_mendel',
      tag: 'Class 10 Biology · Heredity',
      prompt: 'Give F2 phenotypic ratios of Mendel’s Monohybrid and Dihybrid crosses.',
      steps: [
        'Step 1: Tall trait (T) is dominant over dwarf (t)',
        'Step 2: Monohybrid F2 phenotypic ratio is 3 : 1 (Tall : Dwarf)',
        'Step 3: Dihybrid F2 phenotypic ratio is 1 : 2 : 1',
        'Step 4: Independent assortment creates new trait combinations'
      ],
      bugIdx: 2,
      fix: '1:2:1 is Monohybrid GENOTYPIC ratio! Dihybrid F2 phenotypic ratio is 9 : 3 : 3 : 1.'
    },
    {
      sig: 'copy_bio_sex_chr',
      tag: 'Class 10 Biology · Heredity',
      prompt: 'Explain sex determination mechanism in human offspring.',
      steps: [
        'Step 1: Mother carries XX sex chromosomes (produces only X eggs)',
        'Step 2: Father carries XY sex chromosomes (produces X or Y sperm)',
        'Step 3: Egg fusing with Y-bearing sperm forms a baby girl (XX)',
        'Step 4: Biological sex is determined solely by father’s chromosome'
      ],
      bugIdx: 2,
      fix: 'X (egg) + Y (sperm) produces XY = BABY BOY! Girl (XX) forms when X (egg) fuses with X (sperm).'
    },
    {
      sig: 'copy_bio_trophic_10',
      tag: 'Class 10 Biology · Environment',
      prompt: 'Apply the 10% Energy Law if Producers trap 5,000 J of solar energy.',
      steps: [
        'Step 1: Producers (Grass) hold 5,000 J energy',
        'Step 2: Herbivores (Deer) receive 10% \u21d2 500 J',
        'Step 3: Carnivores (Lion) receive 10% of 500 J \u21d2 500 J',
        'Step 4: Most energy is lost as heat to surroundings'
      ],
      bugIdx: 2,
      fix: '10% of 500 J = 50 J (not 500 J)! Each higher trophic level receives only one-tenth of previous energy.'
    },
    {
      sig: 'copy_bio_c9_cell',
      tag: 'Class 9 Biology · Cell Organelles',
      prompt: 'Identify Mitochondria, Lysosomes, and Hypotonic cell behavior.',
      steps: [
        'Step 1: Mitochondria generate ATP (powerhouse of the cell)',
        'Step 2: Lysosomes contain digestive enzymes (suicide bags)',
        'Step 3: Cell shrinks rapidly when placed inside hypotonic solution',
        'Step 4: Ribosomes carry out intracellular protein synthesis'
      ],
      bugIdx: 2,
      fix: 'In HYPOTONIC solution (higher external water conc.), water moves INTO cell so it SWELLS UP (it shrinks in HYPERTONIC)!'
    }
  ]);

  function initBoardCopyChecker() {
    const tagEl = document.getElementById('checker-topic-tag');
    const caughtBadge = document.getElementById('checker-caught-badge');
    const promptEl = document.getElementById('checker-question-prompt');
    const stepsListEl = document.getElementById('checker-steps-list');
    const feedbackEl = document.getElementById('checker-feedback-box');
    const feedbackTitleEl = document.getElementById('checker-feedback-title');
    const feedbackTextEl = document.getElementById('checker-feedback-text');
    const nextBtn = document.getElementById('checker-next-btn');

    if (!promptEl || !stepsListEl || !nextBtn) return;

    let currentCard = null;
    let currentSolved = false;
    let caughtCount = 0;
    let lastSig = '';
    let copyCounter = 0;

    function buildUniqueCopy(usedSet) {
      copyCounter += 1;
      const unseenCurated = CURATED_CHEM_BIO_COPIES.filter(function (c) {
        return !usedSet.has(c.sig) && c.sig !== lastSig;
      });

      // Blend ~30% unseen Chemistry/Biology curated cards & ~70% fresh randomized Physics/Maths parametric copies
      if (unseenCurated.length > 0 && copyCounter % 3 === 0) {
        return rPick(unseenCurated);
      }

      // Collision-check loop (up to 60 fresh parameter regenerations) across all 21 Physics/Maths generators
      for (let attempt = 0; attempt < 60; attempt++) {
        const genFn = PARAM_COPY_GENERATORS[Math.floor(Math.random() * PARAM_COPY_GENERATORS.length)];
        const candidate = genFn();
        if (!usedSet.has(candidate.sig) && candidate.sig !== lastSig) {
          return candidate;
        }
      }

      // If parametric search somehow collided on 60 tries, try unseen curated card cleanly
      if (unseenCurated.length > 0) {
        return rPick(unseenCurated);
      }

      // Ultimate fallback: iterate every generator systematically until an unseen signature is found
      for (let g = 0; g < PARAM_COPY_GENERATORS.length; g++) {
        for (let k = 0; k < 4; k++) {
          const fallbackCand = PARAM_COPY_GENERATORS[g]();
          if (!usedSet.has(fallbackCand.sig) && fallbackCand.sig !== lastSig) {
            return fallbackCand;
          }
        }
      }
      return PARAM_COPY_GENERATORS[0]();
    }

    function loadNextCopy() {
      const usedSet = readUsedCopySet();
      currentCard = buildUniqueCopy(usedSet);
      lastSig = currentCard.sig;
      saveUsedCopySig(currentCard.sig);
      currentSolved = false;

      if (tagEl) tagEl.textContent = currentCard.tag;
      promptEl.textContent = currentCard.prompt;
      if (feedbackEl) {
        feedbackEl.hidden = true;
        feedbackEl.classList.remove('is-success', 'is-retry');
      }

      while (stepsListEl.firstChild) stepsListEl.removeChild(stepsListEl.firstChild);

      currentCard.steps.forEach(function (stepText, stepIdx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'checker-line-btn';
        btn.textContent = stepText;

        btn.addEventListener('click', function () {
          if (currentSolved) return;

          if (stepIdx === currentCard.bugIdx) {
            currentSolved = true;
            btn.classList.remove('is-wrong-shake');
            btn.classList.add('is-caught');

            const allBtns = stepsListEl.querySelectorAll('.checker-line-btn');
            allBtns.forEach(function (b) { b.disabled = true; });

            caughtCount += 1;
            if (caughtBadge) caughtBadge.textContent = 'Caught: ' + caughtCount;

            if (feedbackEl) {
              feedbackEl.classList.remove('is-retry');
              feedbackEl.classList.add('is-success');
              feedbackEl.hidden = false;
            }
            if (feedbackTitleEl) feedbackTitleEl.textContent = '\u2705 Mistake Spotted! (+25 XP)';
            if (feedbackTextEl) feedbackTextEl.textContent = currentCard.fix;

            if (window.RankersXP && typeof window.RankersXP.award === 'function') {
              window.RankersXP.award(25, 'xp_' + currentCard.sig, '+25 XP \u2022 Board Mistake Caught!');
            }
          } else {
            btn.classList.remove('is-wrong-shake');
            void btn.offsetWidth; // trigger GPU shake replay cleanly
            btn.classList.add('is-wrong-shake');

            if (feedbackEl) {
              feedbackEl.classList.remove('is-success');
              feedbackEl.classList.add('is-retry');
              feedbackEl.hidden = false;
            }
            if (feedbackTitleEl) feedbackTitleEl.textContent = 'Check closely — this step is right!';
            if (feedbackTextEl) feedbackTextEl.textContent = 'Inspect signs (+/-), formula power, balancing, or SI unit on another step.';
          }
        });

        stepsListEl.appendChild(btn);
      });
    }

    nextBtn.addEventListener('click', loadNextCopy);
    loadNextCopy();
  }

  /* ========================================================================
     FEATURE 4: 1-TAP CHAPTER NOTES & SAMPLE PAPER WHATSAPP VAULT
     ======================================================================== */
  function initNotesWhatsAppVault() {
    const classSel = document.getElementById('notes-class');
    const subjSel = document.getElementById('notes-subject');
    const chapSel = document.getElementById('notes-chapter');
    const matSel = document.getElementById('notes-material');
    const previewEl = document.getElementById('notes-preview-tag');
    const waBtn = document.getElementById('notes-wa-btn');

    if (!classSel || !subjSel || !chapSel || !matSel || !waBtn) return;

    function updateNotesLink() {
      const cls = classSel.value;
      const subjLabel = subjSel.value === 'science' ? 'Science' : 'Mathematics';
      const selectedOpt = chapSel.options[chapSel.selectedIndex];
      const chapName = selectedOpt ? selectedOpt.textContent : 'Complete Syllabus';
      const material = matSel.value;

      if (previewEl) {
        previewEl.textContent = 'Ready: Class ' + cls + ' ' + subjLabel + ' \u2022 ' + material;
      }

      const msg = [
        'Hello Pankaj Sir, please share free CBSE ' + material + ':',
        '',
        'Class: Class ' + cls,
        'Subject: ' + subjLabel,
        'Chapter: ' + chapName,
        'From: Rankers Tutorials Website'
      ].join('\n');

      waBtn.href = 'https://wa.me/919934234400?text=' + encodeURIComponent(msg);
      waBtn.setAttribute('target', '_blank');
      waBtn.setAttribute('rel', 'noopener noreferrer');
    }

    function populateNotesChapters() {
      const data = window.RANKERS_QUIZ_DATA || {};
      const cls = classSel.value;
      const subj = subjSel.value;
      const chapters = (data[cls] && data[cls][subj]) ? data[cls][subj] : [];

      while (chapSel.firstChild) chapSel.removeChild(chapSel.firstChild);

      chapters.forEach(function (ch) {
        const opt = document.createElement('option');
        opt.value = ch.id;
        opt.textContent = ch.name;
        chapSel.appendChild(opt);
      });

      updateNotesLink();
    }

    classSel.addEventListener('change', populateNotesChapters);
    subjSel.addEventListener('change', populateNotesChapters);
    chapSel.addEventListener('change', updateNotesLink);
    matSel.addEventListener('change', updateNotesLink);

    populateNotesChapters();
  }

  function bootLabs() {
    initCbseVisualMiniLab();
    initBoardCopyChecker();
    initNotesWhatsAppVault();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootLabs);
  } else {
    bootLabs();
  }
})();
