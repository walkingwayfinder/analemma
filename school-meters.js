/* ================= SCHOOL METER SIDEBAR (BOLIDE, PERNICIOUS, CADENCE) ================= */
window.SchoolMeters = (() => {
  let prevMadness = 0;
  let laneGridObserver = null;
  let cadenceStateCache = {
    echoes: 0,
    rest: 0,
    aria: 0,
    fanfare: 0,
    fugue: 0,
    bridgeLaneId: null
  };

  // Cycle order for Grand Symphony: Pink (#e879f9) -> Orange (#ff6b35) -> Yellow (#facc15) -> Green (#39ff14) -> Cyan (#22d3ee) -> Pink
  const SYMPHONY_CYCLE_COLORS = ['#e879f9', '#ff6b35', '#facc15', '#39ff14', '#22d3ee'];

  const MELODY_STYLES = {
    echoes:   { hex: '#ff6b35', rgb: '255, 107, 53',  glyphs: ['♪', '𝅝', '♩'], tier: 'bridge', turns: 1 },
    rest:     { hex: '#39ff14', rgb: '57, 255, 20',   glyphs: ['𝅝', '♪', '𝅝'], tier: 'bridge', turns: 1 },
    aria:     { hex: '#22d3ee', rgb: '34, 211, 238',  glyphs: ['♪', '♩', '𝅝'], tier: 'aura',   turns: 3 },
    fanfare:  { hex: '#e879f9', rgb: '232, 121, 249', glyphs: ['♩', '♪', '♩', '♩'], tier: 'aura', turns: 3 },
    fugue:    { hex: '#facc15', rgb: '250, 204, 21',  glyphs: ['𝅝', '♩', '♩', '♪'], tier: 'aura', turns: 3 },
    symphony: { hex: '#e879f9', rgb: '232, 121, 249', glyphs: ['♪', '♩', '𝅝'], tier: 'symphony', turns: 3 }
  };

  function $(id) { return document.getElementById(id); }

  function syncSidebarVisibility() {
    const rightSidebar = $('school-meter-sidebar');
    const leftSidebar = $('school-meter-sidebar-left');
    if (!rightSidebar) return;

    const bolideEl = $('meter-panel-bolide');
    const pernEl = $('meter-panel-pernicious');
    const cadEl = $('meter-panel-cadence');

    const bolideVis = Boolean(bolideEl && !bolideEl.classList.contains('hidden'));
    const pernVis = Boolean(pernEl && !pernEl.classList.contains('hidden'));
    const cadVis = Boolean(cadEl && !cadEl.classList.contains('hidden'));
    const otherVisCount = (bolideVis ? 1 : 0) + (pernVis ? 1 : 0);

    // Dual-sidebar split: if 2+ bars are active AND Cadence is one of them,
    // Cadence gets full lane height on the left while Heat/Agitation sit on the right.
    const splitCadenceLeft = Boolean(leftSidebar && cadVis && otherVisCount >= 1);

    if (cadEl && leftSidebar) {
      if (splitCadenceLeft && cadEl.parentElement !== leftSidebar) {
        leftSidebar.appendChild(cadEl);
      } else if (!splitCadenceLeft && cadEl.parentElement !== rightSidebar) {
        rightSidebar.appendChild(cadEl);
      }
    }

    if (bolideEl) {
      bolideEl.classList.toggle('meter-compact', bolideVis && pernVis);
    }
    if (pernEl) {
      pernEl.classList.toggle('meter-compact', bolideVis && pernVis);
    }

    if (leftSidebar) {
      leftSidebar.classList.toggle('hidden', !splitCadenceLeft);
      leftSidebar.classList.toggle('flex', splitCadenceLeft);
    }

    const anyRightVisible = splitCadenceLeft ? (otherVisCount > 0) : (cadVis || otherVisCount > 0);
    rightSidebar.classList.toggle('hidden', !anyRightVisible);
    rightSidebar.classList.toggle('flex', anyRightVisible);
  }

  /* ---- CROSS-LANE ROW ALIGNMENT (ALL ARENAS & MIND PALACES) ---- */
  function syncLaneRowAlignment() {
    // Fixed 5-pill stacks natively maintain uniform row alignment without vertical shifting.
  }

  function ensureLaneAlignmentObserver() {
    if (laneGridObserver) return;
    const grid = $('lane-grid');
    if (!grid || typeof MutationObserver === 'undefined') return;
    laneGridObserver = new MutationObserver(() => requestAnimationFrame(syncLaneRowAlignment));
    laneGridObserver.observe(grid, { childList: true, subtree: true });
    window.addEventListener('resize', syncLaneRowAlignment);
  }

  /* ---- 1. SCHOOL BOLIDE: SCULPTED WILDFIRE & PARTICLE EFFECTS ---- */
  function computeBolideProfile(h) {
    if (h <= 0) return { tier: 0, scaleX: 0.42, scaleY: 0.22, glow: 6, sparks: 2, waveDur: 2.1, driftMax: 8, riseMax: 75 };
    if (h <= 3) {
      const t = h / 3;
      return { tier: 1, scaleX: 0.52 + t * 0.14, scaleY: 0.34 + t * 0.18, glow: Math.round(10 + t * 6), sparks: 5 + h * 2, waveDur: 1.65 - t * 0.22, driftMax: 12, riseMax: 105 };
    }
    if (h <= 6) {
      const t = (h - 3) / 3;
      return { tier: 2, scaleX: 0.68 + t * 0.24, scaleY: 0.54 + t * 0.28, glow: Math.round(16 + t * 14), sparks: Math.round(12 + t * 8), waveDur: 1.32 - t * 0.32, driftMax: 18, riseMax: 150 };
    }
    if (h < 10) {
      const t = (h - 6) / 3;
      return { tier: 3, scaleX: 0.94 + t * 0.28, scaleY: 0.84 + t * 0.34, glow: Math.round(30 + t * 22), sparks: Math.round(22 + t * 12), waveDur: 0.85 - t * 0.25, driftMax: 28, riseMax: 195 };
    }
    const extra = Math.min(4, h - 10);
    return { tier: 4, scaleX: 1.24 + extra * 0.08, scaleY: 1.22 + extra * 0.10, glow: 64 + extra * 10, sparks: 38 + extra * 4, waveDur: 0.38, driftMax: 42, riseMax: 240 };
  }

  let bolideSpendHandler = null;
  let bolideSpendWired = false;
  let bolideSpendState = { heatToSpend: 0, maxSpend: 0, canSpend: false };

  function ensureBolideStepperWired() {
    if (bolideSpendWired) return;
    const minusBtn = $('btn-bolide-heat-minus');
    const plusBtn = $('btn-bolide-heat-plus');
    if (!minusBtn || !plusBtn) return;
    bolideSpendWired = true;
    minusBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!bolideSpendState.canSpend || !bolideSpendHandler) return;
      bolideSpendHandler(Math.max(0, bolideSpendState.heatToSpend - 1));
    });
    plusBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!bolideSpendState.canSpend || !bolideSpendHandler) return;
      bolideSpendHandler(Math.min(bolideSpendState.maxSpend, bolideSpendState.heatToSpend + 1));
    });
  }

  function updateBolide({ visible = false, heat = 0, burnout = 0, heatToSpend = 0, canSpend = false, onChangeSpend = null } = {}) {
    ensureLaneAlignmentObserver();
    ensureBolideStepperWired();
    const panel = $('meter-panel-bolide');
    if (!panel) return;
    panel.classList.toggle('hidden', !visible);
    if (!visible) { syncSidebarVisibility(); return; }
    const h = Math.max(0, Number(heat) || 0), b = Math.max(0, Number(burnout) || 0);
    const maxSpend = Math.min(2, h);
    const staged = Math.max(0, Math.min(maxSpend, Number(heatToSpend) || 0));
    if (typeof onChangeSpend === 'function') bolideSpendHandler = onChangeSpend;
    bolideSpendState = { heatToSpend: staged, maxSpend, canSpend: Boolean(canSpend && maxSpend > 0) };

    const valEl = $('bolide-meter-value'), stageEl = $('bolide-meter-stage');
    const extBadge = $('bolide-meter-extinction'), burnEl = $('bolide-meter-burnout');
    const stepWrap = $('bolide-meter-stepper');
    const spendValEl = $('bolide-meter-spend-val');
    const minusBtn = $('btn-bolide-heat-minus');
    const plusBtn = $('btn-bolide-heat-plus');

    if (valEl) valEl.textContent = String(h);
    if (extBadge) extBadge.classList.toggle('ready', h >= 3);
    if (burnEl) { burnEl.classList.toggle('hidden', b <= 0); burnEl.textContent = `🔥 Burnout: ${b}`; }
    if (stepWrap && spendValEl && minusBtn && plusBtn) {
      spendValEl.textContent = `☄ +${staged}`;
      stepWrap.classList.toggle('boost-active', staged > 0);
      minusBtn.disabled = !bolideSpendState.canSpend || staged <= 0;
      plusBtn.disabled = !bolideSpendState.canSpend || staged >= maxSpend;
    }
    const prof = computeBolideProfile(h);
    panel.dataset.heatTier = String(prof.tier);
    panel.style.setProperty('--flame-scale-x', prof.scaleX.toFixed(3));
    panel.style.setProperty('--flame-scale-y', prof.scaleY.toFixed(3));
    panel.style.setProperty('--flame-glow', `${prof.glow}px`);
    panel.style.setProperty('--flame-wave-dur', `${prof.waveDur.toFixed(2)}s`);
    if (stageEl) {
      const curSparks = stageEl.querySelectorAll('.bolide-meter-spark');
      if (curSparks.length !== prof.sparks) {
        curSparks.forEach(s => s.remove());
        for (let i = 0; i < prof.sparks; i++) {
          const sp = document.createElement('span');
          const isFlameEmber = (i % 3 === 0);
          sp.className = `bolide-meter-spark ${isFlameEmber ? 'ember-flame' : ''}`;
          const spread = ((i % 7) - 3) / 3;
          const sz = isFlameEmber ? (5 + (i % 3) * 1.5) : (3 + (i % 3) * 1.1);
          sp.style.width = `${sz.toFixed(1)}px`;
          sp.style.height = `${(isFlameEmber ? sz * 1.45 : sz).toFixed(1)}px`;
          sp.style.left = `${14 + ((i * 29) % 72)}%`;
          sp.style.setProperty('--drift-x', `${Math.round(spread * prof.driftMax)}px`);
          sp.style.setProperty('--rise-y', `${-Math.round(prof.riseMax * (0.68 + (i % 4) * 0.12))}px`);
          sp.style.setProperty('--spin-deg', `${(i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 8)}deg`);
          const baseDur = prof.tier === 4 ? 0.56 : (prof.tier === 3 ? 0.82 : 1.28);
          sp.style.animationDuration = `${(baseDur + (i % 4) * 0.16).toFixed(2)}s`;
          sp.style.animationDelay = `${(-((i * 0.17) % 1.2)).toFixed(2)}s`;
          stageEl.appendChild(sp);
        }
      }
    }
    syncSidebarVisibility();
  }

  /* ---- 2. SCHOOL PERNICIOUS: TRIANGULAR CURVE (2 - 5 - 9 - 14) ---- */
  const TRIANGULAR_THRESHOLDS = [0, 2, 5, 9, 14];

  function computeTriangularAgitation(madness) {
    const m = Math.max(0, Number(madness) || 0);
    if (m >= 14) return 4;
    if (m >= 9) return 3;
    if (m >= 5) return 2;
    if (m >= 2) return 1;
    return 0;
  }

  function spawnMadnessWisp(sourceLaneId = null, count = 1) {
    const reliquary = $('pernicious-vial-tube') || $('pernicious-reliquary');
    if (!reliquary) return;
    const dstRect = reliquary.getBoundingClientRect();
    const dstX = dstRect.left + dstRect.width / 2, dstY = dstRect.top + dstRect.height * 0.55;
    let srcX = dstX, srcY = dstRect.bottom + 24;
    const tomeEl = $('pernicious-tome-origin');
    if (sourceLaneId !== null && sourceLaneId !== undefined) {
      const laneEl = document.querySelector(`[data-lane-id="${sourceLaneId}"]`);
      if (laneEl) { const lr = laneEl.getBoundingClientRect(); srcX = lr.left + lr.width / 2; srcY = lr.top + lr.height * 0.62; }
    } else if (tomeEl) { const tr = tomeEl.getBoundingClientRect(); srcX = tr.left + tr.width / 2; srcY = tr.top + tr.height / 2; }
    const total = Math.max(1, Math.min(5, Number(count) || 1));
    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        const wisp = document.createElement('div'); wisp.className = 'pernicious-hover-wisp';
        const sx = srcX + (Math.random() - 0.5) * 26, sy = srcY + (Math.random() - 0.5) * 16;
        const swayDir = (i % 2 === 0 ? 1 : -1) * (26 + Math.random() * 22);
        const dx = dstX - sx, dy = dstY - sy;
        wisp.style.left = `${sx}px`; wisp.style.top = `${sy}px`; document.body.appendChild(wisp);
        const anim = wisp.animate([
          { transform: 'translate(-50%, -50%) scale(0.45)', opacity: 0, offset: 0 },
          { transform: `translate(calc(${dx * 0.14 + swayDir * 0.7}px - 50%), calc(${dy * 0.12 - 22}px - 50%)) scale(1.05)`, opacity: 0.92, offset: 0.18 },
          { transform: `translate(calc(${dx * 0.36 - swayDir * 0.85}px - 50%), calc(${dy * 0.34 - 34}px - 50%)) scale(1.18)`, opacity: 1, offset: 0.42 },
          { transform: `translate(calc(${dx * 0.64 + swayDir * 0.65}px - 50%), calc(${dy * 0.62 - 26}px - 50%)) scale(1.08)`, opacity: 0.96, offset: 0.68 },
          { transform: `translate(calc(${dx * 0.88 - swayDir * 0.25}px - 50%), calc(${dy * 0.86 - 10}px - 50%)) scale(0.88)`, opacity: 0.85, offset: 0.88 },
          { transform: `translate(calc(${dx}px - 50%), calc(${dy}px - 50%)) scale(0.4)`, opacity: 0, offset: 1 }
        ], { duration: 2350, easing: 'ease-in-out' });
        anim.onfinish = () => {
          wisp.remove(); const wrap = $('pernicious-reliquary');
          if (wrap) { wrap.classList.remove('reliquary-absorb'); void wrap.offsetWidth; wrap.classList.add('reliquary-absorb'); }
        };
      }, i * 320);
    }
  }

  function updatePernicious({ visible = false, madness = 0, agitation = null, sourceLaneId = null } = {}) {
    ensureLaneAlignmentObserver();
    const panel = $('meter-panel-pernicious');
    if (!panel) return;
    panel.classList.toggle('hidden', !visible);
    if (!visible) { prevMadness = 0; syncSidebarVisibility(); return; }
    const m = Math.max(0, Number(madness) || 0);
    const agit = agitation !== null && agitation !== undefined ? Math.max(0, Math.min(4, Number(agitation) || 0)) : computeTriangularAgitation(m);
    if (m > prevMadness) spawnMadnessWisp(sourceLaneId, m - prevMadness);
    prevMadness = m;
    panel.dataset.agitTier = String(agit);
    const bubblesLayer = $('pernicious-bubbles-layer');
    if (bubblesLayer) {
      const bubbleConfigs = {
        0: { count: 0,  minDur: 2.6, maxDur: 3.2 },
        1: { count: 5,  minDur: 2.3, maxDur: 3.0 },
        2: { count: 11, minDur: 1.6, maxDur: 2.2 },
        3: { count: 19, minDur: 1.0, maxDur: 1.45 },
        4: { count: 25, minDur: 0.78, maxDur: 1.15 }
      };
      const cfg = bubbleConfigs[agit] || bubbleConfigs[0];
      const prevTier = Number(bubblesLayer.dataset.renderedTier || -1);
      if (prevTier !== agit || bubblesLayer.children.length !== cfg.count) {
        bubblesLayer.dataset.renderedTier = String(agit);
        bubblesLayer.innerHTML = '';
        for (let i = 0; i < cfg.count; i++) {
          const b = document.createElement('span');
          b.className = 'pernicious-vial-bubble';
          const sz = (3.2 + ((i * 1.7) % 4.4)).toFixed(1);
          const leftPct = 10 + ((i * 23) % 80);
          const wobblePx = ((i % 2 === 0 ? 1 : -1) * (2.5 + (i % 4) * 1.3)).toFixed(1);
          const dur = (cfg.minDur + ((i * 0.13) % Math.max(0.15, cfg.maxDur - cfg.minDur))).toFixed(2);
          const delay = (-((i * 0.29) % 2.4)).toFixed(2);
          b.style.width = `${sz}px`;
          b.style.height = `${sz}px`;
          b.style.left = `${leftPct}%`;
          b.style.setProperty('--wobble-x', `${wobblePx}px`);
          b.style.animationDuration = `${dur}s`;
          b.style.animationDelay = `${delay}s`;
          bubblesLayer.appendChild(b);
        }
      }
    }
    const agitEl = $('pernicious-meter-agit'), maxTagEl = $('pernicious-agit-max'), madEl = $('pernicious-meter-madness');
    if (agitEl) agitEl.textContent = `+${agit}`;
    if (maxTagEl) maxTagEl.classList.toggle('hidden', agit < 4);
    if (madEl) madEl.textContent = String(m);
    panel.querySelectorAll('.pernicious-rect-chamber').forEach(chamber => {
      const idx = Number(chamber.dataset.chamber);
      const startMad = TRIANGULAR_THRESHOLDS[idx - 1] || 0;
      const endMad = TRIANGULAR_THRESHOLDS[idx] || 14;
      const span = Math.max(1, endMad - startMad);
      const pct = Math.max(0, Math.min(100, ((m - startMad) / span) * 100));
      chamber.classList.toggle('lit', pct >= 100);
      chamber.classList.toggle('charging', pct > 0 && pct < 100);
      const fill = chamber.querySelector('.pernicious-rect-fill');
      if (fill) fill.style.height = `${pct}%`;
    });
    syncSidebarVisibility();
  }

  /* ---- 3. SCHOOL CADENCE: LAUNCH RIBBON, BOTTOM LANE GLOW + 60BPM ORDERED NOTE ARCS & FINALE POP ---- */
  let lastCadenceAuraSnapshot = null;

  function clearLaneAuraOverlays() {
    document.querySelectorAll('.cadence-lane-aura').forEach(el => el.remove());
  }

  // Stage 1: Launch Arc Ribbon from Cadence Sidebar -> Target Lane or Sweeping Across All Lanes
  function triggerMelodyLaunchArc(melodyKey, targetLaneId = null) {
    const panel = $('meter-panel-cadence');
    const grid = $('lane-grid');
    if (!panel || !grid) return;
    const lanes = Array.from(grid.querySelectorAll('[data-lane-id]'));
    if (!lanes.length) return;

    const theme = MELODY_STYLES[melodyKey] || MELODY_STYLES.fanfare;
    const isSymphony = melodyKey === 'symphony';
    const isBridge = melodyKey === 'echoes' || melodyKey === 'rest';
    const notes = theme.glyphs;

    const pRect = panel.getBoundingClientRect();
    if (!pRect.width || !pRect.height) return;
    const startX = pRect.left + pRect.width / 2;
    const startY = pRect.top + pRect.height * 0.28;

    let destPoints = [];
    if (isBridge && targetLaneId !== null && targetLaneId !== undefined) {
      const targetLane = grid.querySelector(`[data-lane-id="${targetLaneId}"]`);
      if (targetLane) {
        const lr = targetLane.getBoundingClientRect();
        destPoints.push({ x: lr.left + lr.width / 2, y: lr.bottom - 24 });
      }
    }
    if (destPoints.length === 0) {
      const gRect = grid.getBoundingClientRect();
      const fromLeft = startX < (gRect.left + gRect.width / 2);
      const orderedLanes = fromLeft ? lanes : [...lanes].reverse();
      destPoints = orderedLanes.map(l => {
        const lr = l.getBoundingClientRect();
        return { x: lr.left + lr.width / 2, y: lr.bottom - 24 };
      });
    }

    const totalNotes = isBridge ? notes.length : Math.max(notes.length, destPoints.length + 2);
    for (let i = 0; i < totalNotes; i++) {
      const glyph = notes[i % notes.length];
      const clr = isSymphony ? SYMPHONY_CYCLE_COLORS[i % SYMPHONY_CYCLE_COLORS.length] : theme.hex;
      const dest = destPoints[Math.min(destPoints.length - 1, Math.floor((i / totalNotes) * destPoints.length))];

      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'cadence-launch-note';
        el.textContent = glyph;
        el.style.left = `${startX}px`;
        el.style.top = `${startY}px`;
        el.style.color = clr;
        el.style.textShadow = `0 0 12px ${clr}, 0 0 24px ${clr}`;
        document.body.appendChild(el);

        const dx = dest.x - startX;
        const dy = dest.y - startY;
        const steps = 6;
        const frames = [];
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const waveY = Math.sin(t * Math.PI * 2.5) * 36 * (1 - t * 0.45);
          const sc = 0.85 + Math.sin(t * Math.PI) * 0.45;
          const op = t < 0.12 ? (t / 0.12) : (t > 0.85 ? (1 - t) / 0.15 : 1);
          frames.push({
            transform: `translate(calc(${(dx * t).toFixed(1)}px - 50%), calc(${(dy * t + waveY).toFixed(1)}px - 50%)) scale(${sc.toFixed(2)})`,
            opacity: Math.max(0, Math.min(1, op))
          });
        }
        const anim = el.animate(frames, {
          duration: isBridge ? 660 : 820,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
        });
        anim.onfinish = () => el.remove();
      }, i * 85);
    }
  }

  // Stage 3: Aura Expiration Finale — Large Note Arcs Upward from Lane Bottom & Pops
  function triggerAuraExpirationPop(melodyKey, laneIds = null) {
    const grid = $('lane-grid');
    if (!grid) return;
    const theme = MELODY_STYLES[melodyKey] || MELODY_STYLES.fanfare;
    const isSymphony = melodyKey === 'symphony';
    const bigGlyph = theme.glyphs[theme.glyphs.length - 1] || '♫';

    const targetLanes = Array.isArray(laneIds) && laneIds.length
      ? laneIds.map(id => grid.querySelector(`[data-lane-id="${id}"]`)).filter(Boolean)
      : Array.from(grid.querySelectorAll('[data-lane-id]'));

    targetLanes.forEach((laneEl, idx) => {
      const lr = laneEl.getBoundingClientRect();
      if (!lr.width || !lr.height) return;
      const sx = lr.left + lr.width / 2;
      const sy = lr.bottom - 22;
      const clr = isSymphony ? SYMPHONY_CYCLE_COLORS[idx % SYMPHONY_CYCLE_COLORS.length] : theme.hex;
      const arcDir = (idx % 2 === 0 ? 1 : -1) * 18;

      setTimeout(() => {
        const note = document.createElement('div');
        note.className = 'cadence-expire-note';
        note.textContent = bigGlyph;
        note.style.left = `${sx}px`;
        note.style.top = `${sy}px`;
        note.style.color = clr;
        note.style.textShadow = `0 0 16px ${clr}, 0 0 32px ${clr}`;
        document.body.appendChild(note);

        const peakX = sx + arcDir;
        const peakY = sy - Math.min(115, lr.height * 0.34);

        const anim = note.animate([
          { transform: 'translate(-50%, -50%) scale(0.55)', opacity: 0, offset: 0 },
          { transform: `translate(calc(${arcDir * 0.55}px - 50%), calc(${(peakY - sy) * 0.55}px - 50%)) scale(1.15)`, opacity: 1, offset: 0.35 },
          { transform: `translate(calc(${arcDir}px - 50%), calc(${peakY - sy}px - 50%)) scale(1.38)`, opacity: 1, offset: 0.78 },
          { transform: `translate(calc(${arcDir}px - 50%), calc(${peakY - sy}px - 50%)) scale(1.95)`, opacity: 0, offset: 1 }
        ], {
          duration: 840,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
        });

        setTimeout(() => {
          const ring = document.createElement('div');
          ring.className = 'cadence-expire-ring';
          ring.style.left = `${peakX}px`;
          ring.style.top = `${peakY}px`;
          ring.style.borderColor = clr;
          ring.style.boxShadow = `0 0 18px ${clr}, inset 0 0 12px ${clr}`;
          document.body.appendChild(ring);
          setTimeout(() => ring.remove(), 460);

          for (let s = 0; s < 6; s++) {
            const sp = document.createElement('span');
            sp.className = 'cadence-expire-spark';
            const ang = (s / 6) * Math.PI * 2;
            sp.style.left = `${peakX}px`;
            sp.style.top = `${peakY}px`;
            sp.style.background = clr;
            sp.style.boxShadow = `0 0 9px ${clr}`;
            sp.style.setProperty('--sx', `${Math.round(Math.cos(ang) * 26)}px`);
            sp.style.setProperty('--sy', `${Math.round(Math.sin(ang) * 26)}px`);
            document.body.appendChild(sp);
            setTimeout(() => sp.remove(), 440);
          }
        }, 620);

        anim.onfinish = () => note.remove();
      }, idx * 55);
    });
  }

  // Stage 2: Bright Bottom Lane Glow + Continuous 60 BPM (1 note / 1.0s) Ordered Note Arcs
  let auraAnimEpochMs = performance.now();
  let currentAuraSig = '';

  function getContinuousAnimDelay(periodSec, slotOffsetSec = 0) {
    const elapsedSec = Math.max(0, (performance.now() - auraAnimEpochMs) / 1000);
    const phaseSec = ((elapsedSec + slotOffsetSec) % periodSec + periodSec) % periodSec;
    return (-phaseSec).toFixed(3);
  }

  function buildLaneAuraHtml(theme, isSymphony) {
    const seq = theme.glyphs;
    const bpmIntervalSec = 1.0; // 60 BPM = 1 note per second
    const riseDurSec = 1.65;
    const totalNotes = seq.length * 2;
    const loopDurSec = (totalNotes * bpmIntervalSec).toFixed(2);
    const loopNum = Number(loopDurSec);

    const notesHtml = Array.from({ length: totalNotes }, (_, i) => {
      const glyph = seq[i % seq.length];
      const dir = i % 2 === 0 ? -1 : 1;
      const startLeft = 50 + dir * (5 + (i % 3) * 5);
      const arcMidX = dir * (11 + (i % 2) * 6);
      const arcEndX = dir * (18 + (i % 3) * 5);
      const delay = getContinuousAnimDelay(loopNum, i * bpmIntervalSec);
      const colorStyle = '';
      return `<span class="cadence-arc-note" style="left:${startLeft}%; --arc-mid-x:${arcMidX}px; --arc-end-x:${arcEndX}px; --note-rise-dur:${riseDurSec}s; animation-duration:${loopDurSec}s; animation-delay:${delay}s; ${colorStyle}">${glyph}</span>`;
    }).join('');

    const motesHtml = Array.from({ length: 10 }, (_, idx) => {
      const mLeft = 22 + ((idx * 17 + 7) % 56);
      const mBottom = 14 + ((idx * 13) % 34);
      const mSize = (2.5 + (idx % 3) * 1.1).toFixed(1);
      const mDrift = ((idx % 2 === 0 ? 1 : -1) * (6 + (idx % 3) * 4)).toFixed(0);
      const mRise = -(24 + (idx % 4) * 12).toFixed(0);
      const mDur = (2.2 + (idx % 3) * 0.6).toFixed(2);
      const mDelay = getContinuousAnimDelay(Number(mDur), idx * 0.37);
      return `<span class="cadence-aura-mote" style="left:${mLeft}%; bottom:${mBottom}px; width:${mSize}px; height:${mSize}px; --mx:${mDrift}px; --my:${mRise}px; animation-duration:${mDur}s; animation-delay:${mDelay}s;"></span>`;
    }).join('');
    const auraConeHtml = `<div class="cadence-aura-cone"></div><div class="cadence-aura-ring"></div>${motesHtml}`;
    return `<div class="cadence-bottom-glow"></div>${auraConeHtml}${notesHtml}`;
  }

  function applyAuraThemeVars(overlay, theme, isSymphony, extraClass = '') {
    overlay.className = `cadence-lane-aura ${isSymphony ? 'is-symphony' : ''} ${extraClass}`.trim();
    overlay.style.setProperty('--aura-color', theme.hex);
    overlay.style.setProperty('--aura-rgb', theme.rgb);
  }

  function syncCadenceLaneAura(activeBridges = {}, activeAuras = {}, playedLaneId = null) {
    const grid = $('lane-grid');
    if (!grid) {
      clearLaneAuraOverlays();
      currentAuraSig = '';
      return;
    }

    const ariaOn = (activeAuras.aria || 0) > 0;
    const fanfareOn = (activeAuras.fanfare || 0) > 0;
    const fugueOn = (activeAuras.fugue || 0) > 0;
    const isSymphony = ariaOn && fanfareOn && fugueOn;

    const auraKeys = ['aria', 'fanfare', 'fugue'].filter(k => (activeAuras[k] || 0) > 0);
    const bridgeKeys = ['echoes', 'rest'].filter(k => (activeBridges[k] || 0) > 0);

    let mode = 'none';
    let primaryKey = null;
    let targetLaneIds = [];

    const allLanes = Array.from(grid.querySelectorAll('[data-lane-id]'));
    if (isSymphony || auraKeys.length > 0) {
      mode = isSymphony ? 'symphony' : 'aura';
      primaryKey = isSymphony ? 'symphony' : auraKeys[auraKeys.length - 1];
      targetLaneIds = allLanes.map(el => el.getAttribute('data-lane-id'));
    } else if (bridgeKeys.length > 0) {
      mode = 'bridge';
      primaryKey = bridgeKeys[bridgeKeys.length - 1];
      const targetLaneEl = (playedLaneId !== null && playedLaneId !== undefined)
        ? grid.querySelector(`[data-lane-id="${playedLaneId}"]`)
        : allLanes[0];
      if (targetLaneEl) targetLaneIds = [targetLaneEl.getAttribute('data-lane-id')];
    }

    if (mode === 'none' || !primaryKey || !MELODY_STYLES[primaryKey]) {
      clearLaneAuraOverlays();
      currentAuraSig = '';
      return;
    }

    const theme = MELODY_STYLES[primaryKey];
    const nextSig = `${mode}:${primaryKey}:${targetLaneIds.join(',')}`;
    const signatureChanged = nextSig !== currentAuraSig;
    if (signatureChanged) {
      auraAnimEpochMs = performance.now();
      currentAuraSig = nextSig;
    }

    grid.querySelectorAll('.cadence-lane-aura').forEach(el => {
      const parentLane = el.closest('[data-lane-id]');
      const lid = parentLane ? parentLane.getAttribute('data-lane-id') : null;
      if (!lid || !targetLaneIds.includes(lid)) {
        el.remove();
      }
    });

    const extraCls = mode === 'bridge' ? 'is-bridge' : '';
    targetLaneIds.forEach(lid => {
      const laneEl = grid.querySelector(`[data-lane-id="${lid}"]`);
      if (!laneEl) return;
      let overlay = laneEl.querySelector('.cadence-lane-aura');
      if (!overlay) {
        overlay = document.createElement('div');
        applyAuraThemeVars(overlay, theme, isSymphony, extraCls);
        overlay.innerHTML = buildLaneAuraHtml(theme, isSymphony);
        laneEl.appendChild(overlay);
      } else if (signatureChanged) {
        applyAuraThemeVars(overlay, theme, isSymphony, extraCls);
        overlay.innerHTML = buildLaneAuraHtml(theme, isSymphony);
      } else {
        applyAuraThemeVars(overlay, theme, isSymphony, extraCls);
      }
    });
  }

  function refreshCadenceLaneAura() {
    if (!lastCadenceAuraSnapshot || !lastCadenceAuraSnapshot.visible) {
      clearLaneAuraOverlays();
      return;
    }
    syncCadenceLaneAura(
      lastCadenceAuraSnapshot.bridges,
      lastCadenceAuraSnapshot.auras,
      lastCadenceAuraSnapshot.playedLaneId
    );
  }

    function getSuffixOverlapLength(notesArr, targetSeq) {
    const seqChars = Array.from(targetSeq), maxCheck = Math.min(notesArr.length, seqChars.length - 1);
    for (let len = maxCheck; len >= 1; len--) if (notesArr.slice(-len).join('') === seqChars.slice(0, len).join('')) return len;
    return 0;
  }

  function updateCadence({ visible = false, notes = [], auras = {}, bridges = {}, playedLaneId = null, recipes = null } = {}) {
    ensureLaneAlignmentObserver();
    const panel = $('meter-panel-cadence'); if (!panel) return;
    panel.classList.toggle('hidden', !visible);
    if (!visible) {
      lastCadenceAuraSnapshot = null;
      clearLaneAuraOverlays();
      cadenceStateCache = { echoes: 0, rest: 0, aria: 0, fanfare: 0, fugue: 0, bridgeLaneId: null };
    currentAuraSig = '';
      syncSidebarVisibility();
      return;
    }

    // Detect newly completed melodies/bridges -> trigger Stage 1 Launch Arc!
    const prev = cadenceStateCache;
    const curEchoes = bridges.echoes || 0;
    const curRest = bridges.rest || 0;
    const curAria = auras.aria || 0;
    const curFanfare = auras.fanfare || 0;
    const curFugue = auras.fugue || 0;

    const wasSymphony = prev.aria > 0 && prev.fanfare > 0 && prev.fugue > 0;
    const isSymphonyNow = curAria > 0 && curFanfare > 0 && curFugue > 0;

    // Only trigger launch ribbons for 1-turn bridges; Auras & Grand Symphony use the soft lane aura directly.
    if (false && isSymphonyNow && !wasSymphony) {
      triggerMelodyLaunchArc('symphony', null);
    }
    if (curEchoes > prev.echoes) triggerMelodyLaunchArc('echoes', playedLaneId);
    if (curRest > prev.rest) triggerMelodyLaunchArc('rest', playedLaneId);

    cadenceStateCache = {
      echoes: curEchoes,
      rest: curRest,
      aria: curAria,
      fanfare: curFanfare,
      fugue: curFugue,
      bridgeLaneId: playedLaneId
    };

    const arr = Array.isArray(notes) ? notes.slice(-4) : [];
    const list = Array.isArray(recipes) && recipes.length ? recipes : (typeof CADENCE_RECIPES !== 'undefined' ? CADENCE_RECIPES : []);

    const bridgeRecipes = list.filter(r => r.tier === 'bridge' || Array.from(r.seq).length === 3);
    const fourNoteRecipes = list.filter(r => r.tier === 'aura' || Array.from(r.seq).length === 4);

    panel.classList.toggle('meter-symphony-cycle', isSymphonyNow);

    let highlightTheme = null;
    const activeAura = fourNoteRecipes.find(r => (auras[r.key] || 0) > 0);
    const activeBridge = bridgeRecipes.find(r => (bridges[r.key] || 0) > 0);
    if (isSymphonyNow) highlightTheme = MELODY_STYLES.symphony;
    else if (activeAura && MELODY_STYLES[activeAura.key]) highlightTheme = MELODY_STYLES[activeAura.key];
    else if (activeBridge && MELODY_STYLES[activeBridge.key]) highlightTheme = MELODY_STYLES[activeBridge.key];
    else {
      let bestOverlap = 1;
      list.forEach(r => { const ov = getSuffixOverlapLength(arr, r.seq); if (ov > bestOverlap && MELODY_STYLES[r.key]) { bestOverlap = ov; highlightTheme = MELODY_STYLES[r.key]; } });
    }

    const slotsEl = $('cadence-bar-slots');
    if (slotsEl) slotsEl.innerHTML = [0, 1, 2, 3].map(i => {
      const n = arr[i] || '—', filled = Boolean(arr[i]), isLatest = filled && i === arr.length - 1;
      const slotColor = isSymphonyNow ? SYMPHONY_CYCLE_COLORS[i % SYMPHONY_CYCLE_COLORS.length] : (highlightTheme ? highlightTheme.hex : null);
      const styleAttr = filled && slotColor
        ? (isSymphonyNow
          ? `style="border-color:${slotColor}; color:#ffffff; box-shadow:0 0 11px ${slotColor}; background:rgba(232,121,249,0.22);"`
          : `style="border-color:${highlightTheme.hex}; color:#ffffff; box-shadow:0 0 11px rgba(${highlightTheme.rgb}, 0.65); background:rgba(${highlightTheme.rgb}, 0.22);"`)
        : '';
      return `<div class="cadence-v-slot ${filled ? 'filled' : ''} ${isLatest ? 'latest' : ''}" ${styleAttr}>${n}</div>`;
    }).join('');

    const cbOn = document.body.classList.contains('colorblind-mode-active');
    const cbTag = { echoes: '[E] ', rest: '[R] ', aria: '[A] ', fanfare: '[F] ', fugue: '[M] ' };
    const aurasEl = $('cadence-bar-auras');
    if (aurasEl) {
      const active = [];
      if (curEchoes > 0) active.push(`<span class="cadence-v-aura aura-echoes">${cbOn ? cbTag.echoes : ''}Echoes +1P (${curEchoes}t)</span>`);
      if (curRest > 0) active.push(`<span class="cadence-v-aura aura-rest">${cbOn ? cbTag.rest : ''}Rest -1Swp (${curRest}t)</span>`);
      if (curAria > 0) active.push(`<span class="cadence-v-aura aura-aria">${cbOn ? cbTag.aria : ''}Aria +2 Hand (${curAria}t)</span>`);
      if (curFanfare > 0) active.push(`<span class="cadence-v-aura aura-fanfare">${cbOn ? cbTag.fanfare : ''}Fanfare +1P (${curFanfare}t)</span>`);
      if (curFugue > 0) active.push(`<span class="cadence-v-aura aura-fugue">${cbOn ? cbTag.fugue : ''}Fugue -1R (${curFugue}t)</span>`);
      aurasEl.innerHTML = active.length ? active.join('') : `<span class="text-[9.5px] font-mono text-parchment/50 italic">No Active Aura</span>`;
    }

    const renderMelodyBoxes = (targetId, subset) => {
      const box = $(targetId);
      if (!box) return;
      box.innerHTML = subset.map(r => {
        const seqLen = Array.from(r.seq).length;
        const isBridge = r.tier === 'bridge' || seqLen === 3;
        const isLive = isBridge ? ((bridges[r.key] || 0) > 0) : ((auras[r.key] || 0) > 0);
        const tailSlice = arr.slice(-seqLen);
        const isCompleteTail = tailSlice.length === seqLen && tailSlice.join('') === r.seq;
        const overlap = getSuffixOverlapLength(arr, r.seq);
        const isPrimed = !isLive && (isCompleteTail || overlap >= 2);
        const tagPrefix = cbOn && cbTag[r.key] ? cbTag[r.key] : '';
        return `<div class="cadence-v-recipe ${isLive ? 'active' : (isPrimed ? 'primed' : '')}" data-melody="${r.key}" title="${r.desc}"><div class="cadence-v-recipe-name">${tagPrefix}${r.name}${!isLive && isPrimed ? ` (${overlap || seqLen}/${seqLen})` : ''}</div><div class="cadence-v-recipe-seq">${r.seq}</div></div>`;
      }).join('');
    };

    lastCadenceAuraSnapshot = { visible: true, bridges: { ...bridges }, auras: { ...auras }, playedLaneId };
    renderMelodyBoxes('cadence-bar-bridges', bridgeRecipes);
    renderMelodyBoxes('cadence-bar-recipes', fourNoteRecipes);
    syncCadenceLaneAura(bridges, auras, playedLaneId);
    syncSidebarVisibility();
  }

  function hideAll() {
    clearLaneAuraOverlays();
    cadenceStateCache = { echoes: 0, rest: 0, aria: 0, fanfare: 0, fugue: 0, bridgeLaneId: null };
    updateBolide({ visible: false });
    updatePernicious({ visible: false });
    updateCadence({ visible: false });
  }
  return {
    updateBolide,
    updatePernicious,
    spawnMadnessWisp,
    updateCadence,
    triggerMelodyLaunchArc,
    triggerAuraExpirationPop,
    refreshCadenceLaneAura,
    syncLaneRowAlignment,
    hideAll
  };
})();
