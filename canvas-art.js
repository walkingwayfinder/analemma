(function initStarfield() {
      const canvas = document.getElementById('starfield');
      const ctx = canvas.getContext('2d');
      const YGG_RUNES = ['ᛉ', 'ᚦ', 'ᛒ', 'ᛊ', 'ᛚ', 'ᚻ', 'ᚨ'];
      let stars = [];
      let arcaneMotes = [];
      let shootingStars = [];
      let startGoldStars = [];
      let startGoldComets = [];
      let startGoldDust = [];
      let vortexMotes = [];
      let yggParticles = [];
      let mapParticles = [];
      let auroralTime = 0;
      let auroralStars = [];
      let auroralClouds = [];
      let auroralMotes = [];
      let auroralRipples = [];

      function initAuroralSkyAssets(w, h) {
        auroralStars = Array.from({ length: 64 }, (_, i) => ({
          x: ((i * 197 + 37) % 100) / 100 * w,
          y: ((i * 131 + 19) % 72) / 100 * h,
          r: 0.7 + (i % 3) * 0.5,
          phase: i * 1.13,
          speed: 0.9 + (i % 4) * 0.35,
          tint: i % 4 === 0 ? '251, 113, 133' : (i % 3 === 0 ? '186, 230, 253' : '243, 229, 171')
        }));
        auroralClouds = Array.from({ length: 11 }, (_, i) => ({
          x: (i / 11) * (w + 260) - 130,
          y: h * (0.66 + (i % 4) * 0.085),
          rx: 95 + (i % 4) * 34,
          ry: 24 + (i % 3) * 10,
          vx: 0.14 + (i % 3) * 0.07,
          alpha: 0.065 + (i % 3) * 0.028
        }));
        auroralMotes = Array.from({ length: 34 }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vy: -(0.18 + Math.random() * 0.34),
          sway: Math.random() * Math.PI * 2,
          size: 1.0 + Math.random() * 1.8,
          alpha: 0.25 + Math.random() * 0.55,
          isRose: Math.random() < 0.48
        }));
      }

      window.triggerAuroralFlipRipples = function(targets) {
        if (document.body.classList.contains('basic-mode-active')) return;
        if (!Array.isArray(targets)) return;
        targets.forEach((tg, idx) => {
          auroralRipples.push({
            xPct: tg.x,
            yPct: tg.y,
            color: tg.color || '#fb7185',
            prog: -idx * 0.14
          });
        });
      };

      function hexToRgbTuple(hex) {
        const clean = (hex || '#f3e5ab').replace('#', '');
        const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        if (Number.isNaN(num)) return '243, 229, 171';
        return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
      }

      function drawAuroralArchipelagoSky(aCtx, w, h) {
        const isBasic = document.body.classList.contains('basic-mode-active');
        if (!isBasic) auroralTime += 0.016;
        const t = auroralTime;

        aCtx.clearRect(0, 0, w, h);

        // 1. Twinkling Polar Sky Stars
        for (let i = 0; i < auroralStars.length; i++) {
          const st = auroralStars[i];
          const tw = isBasic ? 0.5 : (0.24 + 0.62 * (0.5 + 0.5 * Math.sin(t * st.speed + st.phase)));
          aCtx.fillStyle = `rgba(${st.tint}, ${tw})`;
          aCtx.beginPath();
          aCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          aCtx.fill();
        }

        // 2. Swaying Polar Aurora Curtains (3 layered undulating bands across the upper sky)
        const curtains = [
          { yBase: h * 0.15, amp: 18, freq: 0.0055, speed: 0.42, phase: 0.0,  drop: h * 0.25, rgb: '251, 113, 133', alpha: 0.24 },
          { yBase: h * 0.22, amp: 22, freq: 0.0046, speed: -0.34, phase: 1.9, drop: h * 0.24, rgb: '96, 165, 250',  alpha: 0.19 },
          { yBase: h * 0.29, amp: 16, freq: 0.0062, speed: 0.28, phase: 3.6,  drop: h * 0.21, rgb: '74, 222, 128',  alpha: 0.15 }
        ];
        curtains.forEach(cur => {
          aCtx.save();
          const pts = [];
          const step = Math.max(18, Math.floor(w / 28));
          for (let x = -step; x <= w + step; x += step) {
            const wave = Math.sin(x * cur.freq + t * cur.speed + cur.phase) * cur.amp
              + Math.cos(x * (cur.freq * 1.7) - t * (cur.speed * 0.65)) * (cur.amp * 0.42);
            pts.push({ x, y: cur.yBase + wave });
          }

          // Translucent vertical light curtain falling softly from the ribbon
          const grad = aCtx.createLinearGradient(0, cur.yBase - cur.amp, 0, cur.yBase + cur.drop);
          grad.addColorStop(0, `rgba(${cur.rgb}, 0)`);
          grad.addColorStop(0.22, `rgba(${cur.rgb}, ${cur.alpha})`);
          grad.addColorStop(0.62, `rgba(${cur.rgb}, ${cur.alpha * 0.35})`);
          grad.addColorStop(1, `rgba(${cur.rgb}, 0)`);

          aCtx.beginPath();
          aCtx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) aCtx.lineTo(pts[k].x, pts[k].y);
          aCtx.lineTo(pts[pts.length - 1].x, cur.yBase + cur.drop);
          aCtx.lineTo(pts[0].x, cur.yBase + cur.drop);
          aCtx.closePath();
          aCtx.fillStyle = grad;
          aCtx.fill();

          // Luminous top crest filament
          aCtx.beginPath();
          aCtx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) aCtx.lineTo(pts[k].x, pts[k].y);
          aCtx.strokeStyle = `rgba(${cur.rgb}, ${cur.alpha * 1.45})`;
          aCtx.lineWidth = 1.6;
          aCtx.stroke();
          aCtx.restore();
        });

        // 3. Dynamic Nascence of Source Halo (adopts current Crown holder's banner tint)
        let nascColor = '#f3e5ab';
        if (typeof auroralState !== 'undefined' && auroralState && auroralState.tiles && auroralState.tiles.nascence) {
          const nOwner = auroralState.tiles.nascence.owner;
          if (typeof AURORAL_FACTIONS !== 'undefined' && AURORAL_FACTIONS[nOwner]) {
            nascColor = AURORAL_FACTIONS[nOwner].color;
          }
        }
        const nRgb = hexToRgbTuple(nascColor);
        const nx = w * 0.50;
        const ny = h * 0.47;
        const nPulse = isBasic ? 1 : (0.92 + 0.08 * Math.sin(t * 1.5));
        const nRad = Math.min(w, h) * 0.24 * nPulse;
        const nGrad = aCtx.createRadialGradient(nx, ny, 8, nx, ny, nRad);
        nGrad.addColorStop(0, `rgba(${nRgb}, 0.28)`);
        nGrad.addColorStop(0.45, `rgba(${nRgb}, 0.11)`);
        nGrad.addColorStop(1, `rgba(${nRgb}, 0)`);
        aCtx.fillStyle = nGrad;
        aCtx.beginPath();
        aCtx.arc(nx, ny, nRad, 0, Math.PI * 2);
        aCtx.fill();

        // 4. Drifting Cloud Banks beneath the lower archipelago
        for (let i = 0; i < auroralClouds.length; i++) {
          const cl = auroralClouds[i];
          if (!isBasic) {
            cl.x += cl.vx;
            if (cl.x - cl.rx > w + 30) cl.x = -cl.rx - 30;
          }
          const cg = aCtx.createRadialGradient(cl.x, cl.y - cl.ry * 0.2, cl.ry * 0.15, cl.x, cl.y, cl.rx);
          cg.addColorStop(0, `rgba(226, 232, 240, ${cl.alpha})`);
          cg.addColorStop(0.55, `rgba(148, 163, 184, ${cl.alpha * 0.48})`);
          cg.addColorStop(1, 'rgba(15, 23, 42, 0)');
          aCtx.fillStyle = cg;
          aCtx.beginPath();
          aCtx.ellipse(cl.x, cl.y, cl.rx, cl.ry, 0, 0, Math.PI * 2);
          aCtx.fill();
        }

        // 5. Rising Primordial Source Motes
        if (!isBasic) {
          for (let i = 0; i < auroralMotes.length; i++) {
            const m = auroralMotes[i];
            m.sway += 0.015;
            m.x += Math.sin(m.sway) * 0.24;
            m.y += m.vy;
            if (m.y < -12) {
              m.y = h + 10;
              m.x = Math.random() * w;
            }
            const rgb = m.isRose ? '251, 113, 133' : '243, 229, 171';
            const mg = aCtx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.size * 3.2);
            mg.addColorStop(0, `rgba(${rgb}, ${m.alpha})`);
            mg.addColorStop(1, `rgba(${rgb}, 0)`);
            aCtx.fillStyle = mg;
            aCtx.beginPath();
            aCtx.arc(m.x, m.y, m.size * 3.2, 0, Math.PI * 2);
            aCtx.fill();
          }
        }

        // 6. Flowing Source Pulses along Player's Active Frontline Sky-Bridges
        if (!isBasic && typeof auroralState !== 'undefined' && auroralState && auroralState.playerFaction && typeof AURORAL_TERRITORIES !== 'undefined') {
          const myFacId = auroralState.playerFaction;
          const myFac = AURORAL_FACTIONS[myFacId];
          if (myFac) {
            const fRgb = hexToRgbTuple(myFac.color);
            const seenEdges = new Set();
            let edgeIdx = 0;
            AURORAL_TERRITORIES.forEach(src => {
              src.adj.forEach(dstId => {
                const key = src.id < dstId ? `${src.id}|${dstId}` : `${dstId}|${src.id}`;
                if (seenEdges.has(key)) return;
                seenEdges.add(key);
                const o1 = auroralState.tiles[src.id]?.owner || 'neutral';
                const o2 = auroralState.tiles[dstId]?.owner || 'neutral';
                if (o1 === o2 || (o1 !== myFacId && o2 !== myFacId)) return;
                const dst = AURORAL_TERRITORIES.find(x => x.id === dstId);
                if (!dst) return;
                const from = (o1 === myFacId) ? src : dst;
                const to = (o1 === myFacId) ? dst : src;
                const phase = ((t * 0.42 + edgeIdx * 0.29) % 1);
                const px = (from.x + (to.x - from.x) * phase) / 100 * w;
                const py = (from.y + (to.y - from.y) * phase) / 100 * h;
                const fade = Math.sin(phase * Math.PI);
                const pg = aCtx.createRadialGradient(px, py, 0, px, py, 9);
                pg.addColorStop(0, `rgba(255, 255, 255, ${0.92 * fade})`);
                pg.addColorStop(0.4, `rgba(${fRgb}, ${0.78 * fade})`);
                pg.addColorStop(1, `rgba(${fRgb}, 0)`);
                aCtx.fillStyle = pg;
                aCtx.beginPath();
                aCtx.arc(px, py, 9, 0, Math.PI * 2);
                aCtx.fill();
                edgeIdx++;
              });
            });
          }
        }

        // 7. Clockwork Tick Flip Ripples (expanding rings on newly captured islands)
        for (let i = auroralRipples.length - 1; i >= 0; i--) {
          const rp = auroralRipples[i];
          rp.prog += 0.018;
          if (rp.prog < 0) continue;
          if (rp.prog >= 1) {
            auroralRipples.splice(i, 1);
            continue;
          }
          const rx = (rp.xPct / 100) * w;
          const ry = (rp.yPct / 100) * h;
          const rad = 14 + rp.prog * 62;
          const alpha = (1 - rp.prog) * 0.92;
          const rRgb = hexToRgbTuple(rp.color);
          aCtx.save();
          aCtx.strokeStyle = `rgba(${rRgb}, ${alpha})`;
          aCtx.lineWidth = 2.6 * (1 - rp.prog * 0.5);
          aCtx.shadowColor = rp.color;
          aCtx.shadowBlur = 14;
          aCtx.beginPath();
          aCtx.arc(rx, ry, rad, 0, Math.PI * 2);
          aCtx.stroke();
          aCtx.restore();
        }
      }

      let tibetanLanterns = [];
      let tibetanLanternTime = 0;
      function spawnTibetanLantern(w, h, randomY = false) {
        const size = 12 + Math.random() * 14;
        return {
          x: Math.random() * w,
          y: randomY ? Math.random() * h : h + 30 + Math.random() * 70,
          vy: -(0.22 + Math.random() * 0.34),
          swayAmp: 0.25 + Math.random() * 0.45,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.008 + Math.random() * 0.012,
          size,
          alpha: 0.55 + Math.random() * 0.35,
          isCrimson: Math.random() < 0.55
        };
      }
      function drawTibetanLanterns(targetCtx, w, h) {
        tibetanLanternTime += 0.016;
        if (tibetanLanterns.length === 0) {
          tibetanLanterns = Array.from({ length: 28 }, () => spawnTibetanLantern(w, h, true));
        }
        targetCtx.clearRect(0, 0, w, h);

        // 1. Twinkling high-altitude observatory stars
        for (let s = 0; s < 54; s++) {
          const sx = ((s * 193 + 29) % 100) / 100 * w;
          const sy = ((s * 137 + 17) % 100) / 100 * h;
          const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(tibetanLanternTime * 1.6 + s * 1.3));
          targetCtx.fillStyle = s % 3 === 0 ? `rgba(254, 240, 138, ${tw})` : `rgba(224, 242, 254, ${tw})`;
          targetCtx.beginPath();
          targetCtx.arc(sx, sy, 0.9 + (s % 3) * 0.55, 0, Math.PI * 2);
          targetCtx.fill();
        }

        // 2. Faint rotating brass & starlight astrolabe rings behind the Dzongkha
        const cx = w / 2;
        const cy = h / 2;
        const baseR = Math.min(w, h) * 0.44;
        targetCtx.save();
        targetCtx.translate(cx, cy);
        targetCtx.rotate(tibetanLanternTime * 0.035);
        targetCtx.strokeStyle = 'rgba(250, 204, 21, 0.13)';
        targetCtx.lineWidth = 1.1;
        targetCtx.setLineDash([6, 9]);
        targetCtx.beginPath(); targetCtx.arc(0, 0, baseR, 0, Math.PI * 2); targetCtx.stroke();
        targetCtx.setLineDash([]);
        targetCtx.strokeStyle = 'rgba(255, 253, 247, 0.10)';
        targetCtx.beginPath(); targetCtx.arc(0, 0, baseR * 0.78, 0, Math.PI * 2); targetCtx.stroke();
        for (let t = 0; t < 12; t++) {
          const a = (t / 12) * Math.PI * 2;
          targetCtx.beginPath();
          targetCtx.moveTo(Math.cos(a) * baseR * 0.74, Math.sin(a) * baseR * 0.74);
          targetCtx.lineTo(Math.cos(a) * baseR * 0.82, Math.sin(a) * baseR * 0.82);
          targetCtx.stroke();
        }
        targetCtx.restore();
        for (let i = 0; i < tibetanLanterns.length; i++) {
          const lt = tibetanLanterns[i];
          lt.swayPhase += lt.swaySpeed;
          lt.x += Math.sin(lt.swayPhase) * lt.swayAmp;
          lt.y += lt.vy;
          if (lt.y < -60 || lt.x < -50 || lt.x > w + 50) {
            tibetanLanterns[i] = spawnTibetanLantern(w, h, false);
            continue;
          }
          const flicker = 0.88 + 0.12 * Math.sin(tibetanLanternTime * 3.8 + lt.swayPhase * 2);
          const lx = lt.x;
          const ly = lt.y;
          const r = lt.size;

          // Warm golden-amber candlelight halo
          const halo = targetCtx.createRadialGradient(lx, ly, 2, lx, ly, r * 4.4);
          halo.addColorStop(0, `rgba(255, 248, 220, ${0.42 * lt.alpha * flicker})`);
          halo.addColorStop(0.32, lt.isCrimson
            ? `rgba(234, 88, 56, ${0.26 * lt.alpha * flicker})`
            : `rgba(250, 204, 21, ${0.24 * lt.alpha * flicker})`);
          halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
          targetCtx.fillStyle = halo;
          targetCtx.beginPath();
          targetCtx.arc(lx, ly, r * 4.4, 0, Math.PI * 2);
          targetCtx.fill();

          // Cylindrical/tapered Tibetan paper lantern body
          targetCtx.save();
          targetCtx.globalAlpha = lt.alpha * flicker;
          const bodyGrad = targetCtx.createRadialGradient(lx, ly, 1, lx, ly, r * 1.15);
          bodyGrad.addColorStop(0, '#fffbeb');
          bodyGrad.addColorStop(0.55, lt.isCrimson ? '#f59e0b' : '#fde047');
          bodyGrad.addColorStop(1, lt.isCrimson ? '#991b1b' : '#b45309');
          targetCtx.fillStyle = bodyGrad;
          targetCtx.strokeStyle = '#facc15';
          targetCtx.lineWidth = 1.1;
          targetCtx.beginPath();
          targetCtx.roundRect(lx - r * 0.56, ly - r * 0.78, r * 1.12, r * 1.56, r * 0.34);
          targetCtx.fill();
          targetCtx.stroke();

          // Decorative crimson & ivory top/bottom wooden caps + gold tassel
          targetCtx.fillStyle = '#7f1d1d';
          targetCtx.fillRect(lx - r * 0.42, ly - r * 0.88, r * 0.84, r * 0.16);
          targetCtx.fillRect(lx - r * 0.38, ly + r * 0.72, r * 0.76, r * 0.14);
          targetCtx.strokeStyle = 'rgba(254, 240, 138, 0.75)';
          targetCtx.lineWidth = 1;
          targetCtx.beginPath();
          targetCtx.moveTo(lx, ly + r * 0.86);
          targetCtx.lineTo(lx + Math.sin(lt.swayPhase) * 2.5, ly + r * 1.38);
          targetCtx.stroke();
          targetCtx.restore();
        }
      }
      let irisWarpGlyphs = [];
      const IRIS_WARP_SYMBOLS = ['𑩄', '𑨫', '𑩅', '𑨭', '𑨛', '𑨱'];
      function spawnIrisWarpGlyph(w, h, randomDist = false) {
        const ang = Math.random() * Math.PI * 2;
        const maxR = Math.hypot(w / 2, h / 2) + 40;
        const dist = randomDist ? (26 + Math.random() * (maxR - 26)) : (18 + Math.random() * 24);
        const speed = 0.28 + Math.random() * 0.48;
        return {
          ang,
          dist,
          maxR,
          speed,
          len: 22 + speed * 58,
          size: 11 + Math.random() * 9,
          alpha: 0.24 + Math.random() * 0.40,
          breathPhase: Math.random() * Math.PI * 2,
          breathSpeed: 0.018 + Math.random() * 0.018,
          gold: Math.random() < 0.44,
          glyph: IRIS_WARP_SYMBOLS[Math.floor(Math.random() * IRIS_WARP_SYMBOLS.length)]
        };
      }
      let irisBattleGlyphs = [];
      function drawIrisMandalaScene(c, w, h, glyphs, opts = {}) {
        if (!c || !w || !h) return;
        const cx = w / 2, cy = h / 2;
        const now = performance.now() * 0.00045;
        const warpBoost = Math.max(0, opts.warpBoost || 0);
        const alphaBoost = Math.max(0, opts.alphaBoost || 0);
        const ultimate = Boolean(opts.ultimate);
        const baseRad = opts.baseRad || Math.min(w * 0.36, h * 0.44);
        const breath = 1 + 0.035 * Math.sin(now * 2.2);
        const drawPoly = (sides, radius, rotation, stroke, width, dash = []) => {
          c.save(); c.translate(cx, cy); c.rotate(rotation); c.beginPath();
          for (let p = 0; p <= sides; p++) {
            const a = p / sides * Math.PI * 2, x = Math.cos(a) * radius, y = Math.sin(a) * radius;
            if (!p) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.closePath(); c.setLineDash(dash); c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); c.restore();
        };
        const drawStar = (points, outerR, innerR, rotation, stroke, width) => {
          c.save(); c.translate(cx, cy); c.rotate(rotation); c.beginPath();
          for (let p = 0; p <= points * 2; p++) {
            const radius = p % 2 === 0 ? outerR : innerR;
            const a = p / (points * 2) * Math.PI * 2, x = Math.cos(a) * radius, y = Math.sin(a) * radius;
            if (!p) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.closePath(); c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); c.restore();
        };
        // Counter-rotating outer squares, star polygons, triangles and inner diamonds.
        drawPoly(4, baseRad * .98 * breath, now * .28, `rgba(220,38,38,${.30 + alphaBoost})`, 1.6);
        drawPoly(4, baseRad * .98 * breath, -now * .28 + Math.PI / 4, `rgba(250,204,21,${.28 + alphaBoost})`, 1.5);
        drawStar(12, baseRad * .86, baseRad * .64, now * .20, `rgba(250,204,21,${.26 + alphaBoost})`, 1.3);
        drawStar(8, baseRad * .74, baseRad * .48, -now * .34, `rgba(239,68,68,${.28 + alphaBoost})`, 1.3);
        drawPoly(3, baseRad * .68, now * .42, `rgba(255,253,247,${.26 + alphaBoost})`, 1.4);
        drawPoly(3, baseRad * .68, -now * .42 + Math.PI, `rgba(250,204,21,${.30 + alphaBoost})`, 1.4);
        drawPoly(4, baseRad * .46, now * .55, `rgba(255,253,247,${.30 + alphaBoost})`, 1.2, [4, 4]);
        drawStar(8, baseRad * .38, baseRad * .23, -now * .48, `rgba(250,204,21,${.38 + alphaBoost})`, 1.3);
        const halo = c.createRadialGradient(cx, cy, 8, cx, cy, baseRad * .44);
        halo.addColorStop(0, `rgba(185,28,28,${.34 + alphaBoost})`);
        halo.addColorStop(.55, `rgba(234,179,8,${.12 + alphaBoost * .5})`);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = halo; c.beginPath(); c.arc(cx, cy, baseRad * .44, 0, Math.PI * 2); c.fill();

        // Outward-radiating Soyombo glyphs; warpBoost adds the map's hyperspace streaks.
        for (let i = 0; i < glyphs.length; i++) {
          const g = glyphs[i];
          g.dist += g.speed * (1 + warpBoost * 9.5) * (ultimate ? 1.18 : 1);
          if (g.dist > g.maxR) { glyphs[i] = spawnIrisWarpGlyph(w, h, false); continue; }
          const x = cx + Math.cos(g.ang) * g.dist, y = cy + Math.sin(g.ang) * g.dist;
          const rgb = g.gold ? '250,204,21' : '255,245,225';
          const streakLen = g.len * (.32 + warpBoost * 1.9);
          if (streakLen > 5) {
            const tx = x - Math.cos(g.ang) * streakLen, ty = y - Math.sin(g.ang) * streakLen;
            const grad = c.createLinearGradient(x, y, tx, ty);
            grad.addColorStop(0, `rgba(${rgb},${g.alpha * (.35 + .6 * warpBoost)})`); grad.addColorStop(1, `rgba(${rgb},0)`);
            c.strokeStyle = grad; c.lineWidth = Math.max(1.2, g.size * .12); c.lineCap = 'round';
            c.beginPath(); c.moveTo(x, y); c.lineTo(tx, ty); c.stroke();
          }
          g.breathPhase += g.breathSpeed;
          const pulse = .52 + .48 * Math.sin(g.breathPhase);
          const edgeFade = Math.min(1, g.dist / 55) * Math.min(1, (g.maxR - g.dist) / 60);
          const alpha = Math.min(.95, g.alpha * (.55 + pulse * .75 + warpBoost * .45 + alphaBoost) * edgeFade);
          const scale = .85 + Math.min(.35, g.dist / g.maxR * .35) + pulse * .08;
          c.save(); c.font = `600 ${Math.round(g.size * scale)}px "Noto Sans Soyombo", sans-serif`;
          c.fillStyle = `rgba(${rgb},${alpha})`; c.shadowColor = `rgba(${rgb},${.42 + pulse * .35 + warpBoost * .35 + alphaBoost})`;
          c.shadowBlur = 5 + pulse * 8 + warpBoost * 10 + alphaBoost * 12;
          c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(g.glyph, x, y); c.restore();
        }

        if (opts.showSpheres) {
          const orbitRadius = baseRad * .91;
          const orbitSpeed = ultimate ? 0.00135 : 0.00042;
          const colors = ['#f5c56b', '#e87979', '#9b9af5', '#e9e2cf'];
          for (let i = 0; i < 4; i++) {
            const angle = now * (orbitSpeed / .00045) + i * Math.PI / 2;
            const x = cx + Math.cos(angle) * orbitRadius, y = cy + Math.sin(angle) * orbitRadius;
            const radius = Math.max(8, Math.min(15, baseRad * .055));
            const glow = c.createRadialGradient(x, y, 1, x, y, radius * (ultimate ? 3.2 : 2.5));
            glow.addColorStop(0, ultimate ? 'rgba(255,253,235,.96)' : 'rgba(255,248,220,.55)');
            glow.addColorStop(.34, colors[i] + '99'); glow.addColorStop(1, 'rgba(0,0,0,0)');
            c.fillStyle = glow; c.beginPath(); c.arc(x, y, radius * (ultimate ? 3.2 : 2.5), 0, Math.PI * 2); c.fill();
            c.save(); c.globalAlpha = ultimate ? 1 : .68; c.fillStyle = colors[i]; c.shadowColor = colors[i]; c.shadowBlur = ultimate ? 22 : 8;
            c.beginPath(); c.arc(x, y, radius, 0, Math.PI * 2); c.fill(); c.shadowBlur = 0;
            c.strokeStyle = ultimate ? 'rgba(255,255,235,.95)' : 'rgba(255,248,220,.55)'; c.lineWidth = 1.4; c.stroke(); c.restore();
          }
        }
      }
      let mpParticles = [];
      let mpBolideMeteors = [];
      let mpBolideLargeMeteors = [];
      let mpNimbusClouds = [];
      let mpNimbusBolts = [];
      let mpLightningFlash = 0;
      function spawnBolideMeteor(w, h, randomY = false, sizeTier = null) {
        const tier = sizeTier || (Math.random() < 0.34 ? 'med' : 'small');
        const speed = tier === 'large' ? (4.6 + Math.random() * 1.4) : (tier === 'med' ? (4.2 + Math.random() * 2.4) : (2.8 + Math.random() * 2.2));
        return {
          tier,
          x: Math.random() * w,
          y: randomY ? Math.random() * h : -(25 + Math.random() * 120),
          vx: (Math.random() - 0.35) * (tier === 'large' ? 1.4 : 0.9),
          vy: speed,
          len: tier === 'large' ? 210 : (tier === 'med' ? 78 + Math.random() * 38 : 34 + Math.random() * 26),
          radius: tier === 'large' ? 14 : (tier === 'med' ? 4.2 : 2.1),
          alpha: tier === 'large' ? 0.98 : (tier === 'med' ? 0.85 : 0.65)
        };
      }
      function spawnNimbusBolt(w, h, cloudTopY) {
        const startX = w * (0.1 + Math.random() * 0.8);
        let cx = startX;
        let cy = Math.max(20, cloudTopY + Math.random() * (h * 0.22));
        const pts = [{ x: cx, y: cy }];
        const segs = 6 + Math.floor(Math.random() * 4);
        const stepY = (h * (0.28 + Math.random() * 0.25)) / segs;
        const branch = [];
        for (let s = 0; s < segs; s++) {
          cx += (Math.random() - 0.5) * 64;
          cy += stepY;
          pts.push({ x: cx, y: cy });
          if (s === 2 && Math.random() < 0.7) {
            let bx = cx, by = cy;
            branch.push({ x: bx, y: by });
            for (let k = 0; k < 3; k++) {
              bx += (Math.random() - 0.5) * 58 + (Math.random() < 0.5 ? 24 : -24);
              by += stepY * 0.75;
              branch.push({ x: bx, y: by });
            }
          }
        }
        return { pts, branch, life: 1.0, decay: 0.055 + Math.random() * 0.03 };
      }
      let mpTime = 0;
      let mpHorologyClock = 0;
      let mpHorologySpeed = 1.0;
      let mpOrreryGlowMix = 0;
      let mpPeriBlueMix = 0;
      let mpCrescentPhaseFloat = 2;
      let mpUmbraCollapseMix = 0;
      let irisWarpBoost = 0;
      let yggArenaTime = 0;
      let mpStudyLanternMix = 0;
      let mpStudyEclipseMix = 0;
      let mpPerniciousDeityMix = 0;
      let mpBibuWalkers = [];
      let mpBibuPaws = [];
      let mpBibuBeamProps = [];
      let harmonicMapNotes = [];
      let harmonicNoteTimer = 0;
      function drawCanvasPawPrint(c, x, y, size, ang, color, alpha) {
        c.save();
        c.translate(x, y);
        c.rotate(ang);
        c.globalAlpha = alpha;
        c.fillStyle = color;
        const s = size / 14;
        c.beginPath();
        c.ellipse(0, 3 * s, 4.4 * s, 3.6 * s, 0, 0, Math.PI * 2);
        c.fill();
        [[-4.2, -2.0, -0.35], [-1.5, -4.4, -0.12], [1.6, -4.4, 0.12], [4.2, -2.0, 0.35]].forEach(([tx, ty, rot]) => {
          c.save();
          c.translate(tx * s, ty * s);
          c.rotate(rot);
          c.beginPath();
          c.ellipse(0, 0, 1.65 * s, 2.3 * s, 0, 0, Math.PI * 2);
          c.fill();
          c.restore();
        });
        c.restore();
      }
      function drawCanvasDogBone(c, x, y, size, rot, color, alpha) {
        c.save();
        c.translate(x, y);
        c.rotate(rot);
        c.globalAlpha = alpha;
        c.fillStyle = color;
        const l = size * 0.52;
        const r = size * 0.22;
        c.fillRect(-l, -r * 0.55, l * 2, r * 1.1);
        [[-l, -r * 0.55], [-l, r * 0.55], [l, -r * 0.55], [l, r * 0.55]].forEach(([bx, by]) => {
          c.beginPath();
          c.arc(bx, by, r, 0, Math.PI * 2);
          c.fill();
        });
        c.restore();
      }
      const PERNICIOUS_WATCHERS = ['𓁳', '𓁨', '𓀒', '𓃕', '𓅓', '𓆣'];
      let mpPerniciousEmbers = [];
      function spawnPerniciousEmber(cx, baseY) {
        return {
          x: cx + (Math.random() - 0.5) * 44,
          y: baseY - Math.random() * 18,
          vx: (Math.random() - 0.5) * 0.55,
          vy: -(0.75 + Math.random() * 1.45),
          size: 1.4 + Math.random() * 2.8,
          life: 1.0,
          decay: 0.008 + Math.random() * 0.011
        };
      }
      const ARCHITECT_POEM_LINES = [
        'Hemos perdido aun este crepúsculo.',
        'Nadie nos vio esta tarde con las manos unidas',
        'mientras la noche azul caía sobre el mundo.',
        'He visto desde mi ventana',
        'la fiesta del poniente en los cerros lejanos.',
        'A veces como una moneda',
        'se encendía un pedazo de sol entre mis manos.',
        'Yo te recordaba con el alma apretada',
        'de esa tristeza que tú me conoces.',
        'Entonces, dónde estabas?',
        'Entre qué gentes?',
        'Diciendo qué palabras?',
        'Por qué se me vendrá todo el amor de golpe',
        'cuando me siento triste, y te siento lejana?',
        'Cayó el libro que siempre se toma en el crepúsculo,',
        'y como un perro herido rodó a mis pies mi capa.',
        'Siempre, siempre te alejas en las tardes',
        'hacia donde el crepúsculo corre borrando estatuas.'
      ];
      let studyLineCursor = 0;
      let studyBooks = [];
      let studyTextTrails = [];
      let bargeMapWords = [];
      let bargeWordTimer = 0;
      function spawnStudyBook(w, h, randomProg = false) {
        const leftToRight = Math.random() < 0.5;
        const startX = leftToRight ? (w * 0.07) : (w * 0.93);
        const endX = leftToRight ? (w * 0.93) : (w * 0.07);
        const startY = h * (0.16 + Math.random() * 0.54);
        const endY = h * (0.16 + Math.random() * 0.54);
        const ctrlY = Math.min(startY, endY) - (45 + Math.random() * 85);
        const line = ARCHITECT_POEM_LINES[(studyLineCursor++) % ARCHITECT_POEM_LINES.length];
        const covers = ['#7f1d1d', '#14532d', '#1e3a5f', '#581c87', '#78350f'];
        return {
          startX, endX, startY, endY, ctrlY,
          prog: randomProg ? Math.random() : 0,
          speed: 0.0014 + Math.random() * 0.0011,
          flapPhase: Math.random() * Math.PI * 2,
          cover: covers[Math.floor(Math.random() * covers.length)],
          words: line.split(' '),
          wordIdx: 0,
          lastEmitProg: randomProg ? Math.random() * 0.6 : -0.08
        };
      }
      let celTime = 0;
      let celStaticCanvas = null;
      let celShards = [];
      let celSystems = [];
      let mpUmbraStars = [];
      let mpUmbraDuneEmbers = [];
      let mpUmbraShadowMix = 0;
      function drawClockworkGear(targetCtx, x, y, outerR, teeth, rot, strokeColor, fillColor) {
        const innerR = outerR * 0.80;
        const holeR = outerR * 0.34;
        targetCtx.save();
        targetCtx.translate(x, y);
        targetCtx.rotate(rot);
        targetCtx.beginPath();
        for (let i = 0; i < teeth; i++) {
          const a0 = (i / teeth) * Math.PI * 2;
          const a1 = ((i + 0.35) / teeth) * Math.PI * 2;
          const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
          const a3 = ((i + 0.85) / teeth) * Math.PI * 2;
          if (i === 0) targetCtx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
          else targetCtx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
          targetCtx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
          targetCtx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
          targetCtx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
        }
        targetCtx.closePath();
        targetCtx.fillStyle = fillColor;
        targetCtx.fill();
        targetCtx.strokeStyle = strokeColor;
        targetCtx.lineWidth = 1.4;
        targetCtx.stroke();
        // Spokes & center hub
        targetCtx.beginPath();
        targetCtx.arc(0, 0, holeR, 0, Math.PI * 2);
        targetCtx.stroke();
        for (let s = 0; s < 4; s++) {
          const sa = (s / 4) * Math.PI * 2;
          targetCtx.beginPath();
          targetCtx.moveTo(Math.cos(sa) * holeR, Math.sin(sa) * holeR);
          targetCtx.lineTo(Math.cos(sa) * innerR, Math.sin(sa) * innerR);
          targetCtx.stroke();
        }
        targetCtx.restore();
      }
      let mpSolarSparks = [];
      let mpLunarMotes = [];
      const LUMINARY_CONSTELLATION_STARS = [
        { x: 0.50, y: 0.14, r: 3.4 }, // 0 Crown Apex
        { x: 0.36, y: 0.22, r: 2.6 }, // 1 Left Brow
        { x: 0.64, y: 0.22, r: 2.6 }, // 2 Right Brow
        { x: 0.22, y: 0.30, r: 2.8 }, // 3 Far Left Wing
        { x: 0.78, y: 0.30, r: 2.8 }, // 4 Far Right Wing
        { x: 0.41, y: 0.36, r: 3.0 }, // 5 Upper Left Heart
        { x: 0.59, y: 0.36, r: 3.0 }, // 6 Upper Right Heart
        { x: 0.50, y: 0.46, r: 4.0 }, // 7 Core Star
        { x: 0.28, y: 0.50, r: 2.5 }, // 8 Mid Left
        { x: 0.72, y: 0.50, r: 2.5 }, // 9 Mid Right
        { x: 0.16, y: 0.62, r: 2.4 }, // 10 Outer Left Tail
        { x: 0.84, y: 0.62, r: 2.4 }, // 11 Outer Right Tail
        { x: 0.39, y: 0.64, r: 2.9 }, // 12 Lower Left
        { x: 0.61, y: 0.64, r: 2.9 }, // 13 Lower Right
        { x: 0.50, y: 0.76, r: 3.3 }, // 14 Nadir Nexus
        { x: 0.50, y: 0.89, r: 2.7 }  // 15 Base Anchor
      ];
      const LUMINARY_CONSTELLATION_EDGES = [
        [0, 1], [0, 2], [1, 5], [2, 6], [5, 7], [6, 7],
        [1, 3], [2, 4], [3, 8], [4, 9], [8, 5], [9, 6],
        [7, 12], [7, 13], [8, 10], [9, 11], [10, 12], [11, 13],
        [12, 14], [13, 14], [14, 15], [5, 6], [12, 13]
      ];
      function spawnSolarSpark() {
        const ang = -Math.PI * (0.04 + Math.random() * 0.92);
        return {
          ang,
          dist: 0.1 + Math.random() * 0.9,
          speed: 0.0028 + Math.random() * 0.0052,
          size: 1.4 + Math.random() * 2.8,
          wobble: Math.random() * Math.PI * 2,
          bright: Math.random() < 0.38
        };
      }
      function spawnLunarMote() {
        return {
          ang: Math.random() * Math.PI * 2,
          dist: 0.12 + Math.random() * 0.88,
          speed: 0.0008 + Math.random() * 0.0016,
          size: 1.0 + Math.random() * 2.1,
          phase: Math.random() * Math.PI * 2
        };
      }

      function spawnStartGoldComet(burst = false) {
        const fromTop = Math.random() < 0.65;
        const x = fromTop ? (Math.random() * canvas.width * 0.9) : -40;
        const y = fromTop ? -30 : (Math.random() * canvas.height * 0.45);
        const speed = burst ? (6.2 + Math.random() * 4.4) : (2.6 + Math.random() * 2.2);
        const angle = (Math.PI / 6) + (Math.random() * 0.22);
        return {
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          len: burst ? (145 + Math.random() * 115) : (95 + Math.random() * 90),
          life: 1.0,
          decay: burst ? (0.008 + Math.random() * 0.004) : (0.0055 + Math.random() * 0.004),
          size: burst ? (2.6 + Math.random() * 1.7) : (2.2 + Math.random() * 1.4)
        };
      }

      window.triggerOpeningCometRush = function() {
        if (document.body.classList.contains('basic-mode-active')) return;
        for (let i = 0; i < 9; i++) {
          setTimeout(() => {
            startGoldComets.push(spawnStartGoldComet(true));
          }, i * 75);
        }
      };

      function spawnStartGoldDust(randomY = false) {
        return {
          x: Math.random() * canvas.width,
          y: randomY ? Math.random() * canvas.height : canvas.height + 12,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -(0.15 + Math.random() * 0.38),
          size: 0.9 + Math.random() * 1.9,
          alpha: 0.25 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2
        };
      }

      function spawnArcaneMote(randomY = false) {
        const isGold = Math.random() < 0.62;
        return {
          x: Math.random() * canvas.width,
          y: randomY ? Math.random() * canvas.height : canvas.height + 15 + Math.random() * 40,
          vy: -(0.18 + Math.random() * 0.42),
          swayAmp: 0.25 + Math.random() * 0.65,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.01 + Math.random() * 0.016,
          size: 1.2 + Math.random() * 2.1,
          alpha: 0.22 + Math.random() * 0.48,
          tint: isGold ? '243, 229, 171' : '125, 211, 252'
        };
      }

      function spawnShootingStar() {
        const startX = Math.random() * canvas.width * 0.85;
        const startY = Math.random() * canvas.height * 0.4;
        const speed = 7 + Math.random() * 6;
        const angle = (Math.PI / 5) + (Math.random() * 0.22);
        return {
          x: startX,
          y: startY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          len: 55 + Math.random() * 65,
          life: 1.0,
          decay: 0.018 + Math.random() * 0.014,
          tint: Math.random() < 0.6 ? '243, 229, 171' : '186, 230, 253'
        };
      }

      function spawnVortexMote(randomDist = false) {
        const maxR = Math.hypot(canvas.width, canvas.height) * 0.56;
        const r = randomDist ? (95 + Math.random() * (maxR - 95)) : (maxR * (0.78 + Math.random() * 0.25));
        return {
          angle: Math.random() * Math.PI * 2,
          r,
          angularSpeed: 0.003 + Math.random() * 0.005,
          inwardSpeed: 0.45 + Math.random() * 0.75,
          size: 0.8 + Math.random() * 1.6,
          tint: Math.random() < 0.55 ? '165, 180, 252' : '224, 231, 255'
        };
      }

      function spawnYggParticle(w, h, randomY = false) {
        const isRune = Math.random() < 0.34;
        return {
          x: Math.random() * w,
          y: randomY ? Math.random() * h : -24 - Math.random() * 60,
          vy: 0.45 + Math.random() * 0.85,
          swayAmp: 0.4 + Math.random() * 1.1,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.012 + Math.random() * 0.018,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.025,
          size: isRune ? (13 + Math.random() * 9) : (5 + Math.random() * 5),
          alpha: 0.35 + Math.random() * 0.45,
          isRune,
          rune: YGG_RUNES[Math.floor(Math.random() * YGG_RUNES.length)]
        };
      }

      function drawYggdrasilArenaBackdrop(targetCtx, w, h, bossTheme, stageTier, yggFX) {
        yggArenaTime += 0.016;
        const cx = w / 2;
        const sapBoost = yggFX && yggFX.sapPulse > 0 ? yggFX.sapPulse : 0;

        // ---- SUMMIT ARENA 1: THE FIELDS (DVALINN) ----
        if (bossTheme === 'dvalinn') {
          const horGrad = targetCtx.createLinearGradient(0, h * 0.25, 0, h);
          horGrad.addColorStop(0, 'rgba(248, 198, 98, 0)');
          horGrad.addColorStop(0.58, 'rgba(234, 154, 48, 0.18)');
          horGrad.addColorStop(0.88, 'rgba(248, 198, 98, 0.30)');
          horGrad.addColorStop(1, 'rgba(28, 16, 6, 0.72)');
          targetCtx.fillStyle = horGrad;
          targetCtx.fillRect(0, 0, w, h);

          for (let r = 0; r < 3; r++) {
            targetCtx.save();
            targetCtx.beginPath();
            const baseY = h * (0.16 + r * 0.08);
            targetCtx.moveTo(-20, baseY);
            for (let x = 0; x <= w + 20; x += 60) {
              const wy = baseY + Math.sin(x * 0.004 + yggArenaTime * (0.45 + r * 0.15) + r * 2) * 26;
              targetCtx.lineTo(x, wy);
            }
            targetCtx.strokeStyle = `rgba(253, 224, 71, ${0.10 + 0.04 * Math.sin(yggArenaTime + r) + sapBoost * 0.12})`;
            targetCtx.lineWidth = 26 - r * 5;
            targetCtx.lineCap = 'round';
            targetCtx.stroke();
            targetCtx.restore();
          }

          targetCtx.save();
          targetCtx.translate(cx, h * 0.72);
          const antScale = Math.min(w, h) * 0.00145;
          targetCtx.scale(antScale, antScale);
          const antGlow = 0.22 + 0.08 * Math.sin(yggArenaTime * 1.1) + sapBoost * 0.35;
          targetCtx.strokeStyle = `rgba(248, 198, 98, ${antGlow})`;
          targetCtx.shadowColor = '#F8C662';
          targetCtx.shadowBlur = 22;
          targetCtx.lineCap = 'round';
          targetCtx.lineJoin = 'round';
          [-1, 1].forEach(side => {
            targetCtx.save();
            targetCtx.scale(side, 1);
            targetCtx.lineWidth = 14;
            targetCtx.beginPath();
            targetCtx.moveTo(24, 0);
            targetCtx.bezierCurveTo(95, -90, 210, -170, 320, -340);
            targetCtx.stroke();
            targetCtx.lineWidth = 9;
            [
              [[85, -75], [65, -180]],
              [[150, -130], [135, -265]],
              [[225, -205], [225, -345]],
              [[275, -270], [345, -395]]
            ].forEach(([p0, p1]) => {
              targetCtx.beginPath();
              targetCtx.moveTo(p0[0], p0[1]);
              targetCtx.quadraticCurveTo((p0[0] + p1[0]) / 2 - 14, (p0[1] + p1[1]) / 2, p1[0], p1[1]);
              targetCtx.stroke();
            });
            targetCtx.restore();
          });
          targetCtx.restore();

          targetCtx.save();
          const bladeCount = Math.max(36, Math.floor(w / 24));
          for (let i = 0; i < bladeCount; i++) {
            const bx = (i / (bladeCount - 1)) * w;
            const bh = 44 + ((i * 37) % 58);
            const sway = Math.sin(yggArenaTime * 1.6 + i * 0.55) * 14;
            targetCtx.strokeStyle = i % 3 === 0 ? 'rgba(248, 198, 98, 0.34)' : 'rgba(180, 128, 42, 0.28)';
            targetCtx.lineWidth = 2.2;
            targetCtx.beginPath();
            targetCtx.moveTo(bx, h + 6);
            targetCtx.quadraticCurveTo(bx + sway * 0.4, h - bh * 0.5, bx + sway, h - bh);
            targetCtx.stroke();
          }
          targetCtx.restore();
          if (yggFX && yggFX.sapPulse > 0) yggFX.sapPulse = Math.max(0, yggFX.sapPulse - 0.016);
          if (yggFX && yggFX.bifrostShimmer > 0) yggFX.bifrostShimmer = Math.max(0, yggFX.bifrostShimmer - 0.014);
          return;
        }

        // ---- SUMMIT ARENA 2: THE SEAS (NÍÐHÖGGR) ----
        if (bossTheme === 'nidhoggr') {
          targetCtx.save();
          for (let b = 0; b < 5; b++) {
            const topX = w * (0.14 + b * 0.18) + Math.sin(yggArenaTime * 0.4 + b) * 24;
            const bg = targetCtx.createLinearGradient(topX, 0, topX + 60, h * 0.85);
            bg.addColorStop(0, `rgba(125, 211, 252, ${0.12 + sapBoost * 0.12})`);
            bg.addColorStop(0.55, 'rgba(56, 189, 248, 0.04)');
            bg.addColorStop(1, 'rgba(2, 8, 16, 0)');
            targetCtx.fillStyle = bg;
            targetCtx.beginPath();
            targetCtx.moveTo(topX - 36, 0);
            targetCtx.lineTo(topX + 36, 0);
            targetCtx.lineTo(topX + 115, h * 0.88);
            targetCtx.lineTo(topX - 10, h * 0.88);
            targetCtx.closePath();
            targetCtx.fill();
          }
          targetCtx.restore();

          for (let layer = 0; layer < 4; layer++) {
            targetCtx.save();
            targetCtx.beginPath();
            const baseY = h * (0.32 + layer * 0.18);
            targetCtx.moveTo(0, h);
            for (let x = 0; x <= w + 40; x += 50) {
              const wy = baseY + Math.sin(x * 0.005 + yggArenaTime * (0.55 + layer * 0.15) + layer * 1.4) * (16 + layer * 4);
              targetCtx.lineTo(x, wy);
            }
            targetCtx.lineTo(w, h);
            targetCtx.closePath();
            targetCtx.fillStyle = `rgba(14, 116, 144, ${0.06 + layer * 0.025})`;
            targetCtx.fill();
            targetCtx.strokeStyle = `rgba(56, 189, 248, ${0.14 + layer * 0.03})`;
            targetCtx.lineWidth = 1.4;
            targetCtx.stroke();
            targetCtx.restore();
          }

          targetCtx.save();
          targetCtx.beginPath();
          for (let x = -40; x <= w + 40; x += 28) {
            const sy = h * 0.50 + Math.sin(x * 0.0045 - yggArenaTime * 0.65) * (h * 0.15) + Math.cos(x * 0.009 + yggArenaTime * 0.35) * 18;
            if (x === -40) targetCtx.moveTo(x, sy); else targetCtx.lineTo(x, sy);
          }
          targetCtx.strokeStyle = `rgba(56, 189, 248, ${0.16 + sapBoost * 0.25})`;
          targetCtx.shadowColor = '#38bdf8';
          targetCtx.shadowBlur = 24;
          targetCtx.lineWidth = 22;
          targetCtx.lineCap = 'round';
          targetCtx.stroke();
          targetCtx.strokeStyle = `rgba(186, 230, 253, ${0.20 + sapBoost * 0.25})`;
          targetCtx.lineWidth = 4;
          targetCtx.stroke();
          targetCtx.restore();

          targetCtx.save();
          for (let i = 0; i < 28; i++) {
            const bx = ((i * 173 + 29) % 100) / 100 * w + Math.sin(yggArenaTime * 1.2 + i) * 12;
            const by = h - (((yggArenaTime * (26 + (i % 5) * 9) + i * 67) % (h + 40)) - 20);
            const br = 2.5 + (i % 4) * 2.1;
            targetCtx.strokeStyle = 'rgba(186, 230, 253, 0.38)';
            targetCtx.fillStyle = 'rgba(56, 189, 248, 0.12)';
            targetCtx.lineWidth = 1.1;
            targetCtx.beginPath();
            targetCtx.arc(bx, by, br, 0, Math.PI * 2);
            targetCtx.fill();
            targetCtx.stroke();
          }
          targetCtx.restore();
          if (yggFX && yggFX.sapPulse > 0) yggFX.sapPulse = Math.max(0, yggFX.sapPulse - 0.016);
          if (yggFX && yggFX.bifrostShimmer > 0) yggFX.bifrostShimmer = Math.max(0, yggFX.bifrostShimmer - 0.014);
          return;
        }

        // ---- SUMMIT ARENA 3: THE FORESTS (RATATOSKR) ----
        if (bossTheme === 'ratatoskr') {
          targetCtx.save();
          for (let b = 0; b < 6; b++) {
            const topX = w * (0.10 + b * 0.16) + Math.sin(yggArenaTime * 0.28 + b) * 18;
            const bg = targetCtx.createLinearGradient(topX, 0, topX + w * 0.08, h * 0.9);
            bg.addColorStop(0, `rgba(251, 191, 36, ${0.11 + sapBoost * 0.10})`);
            bg.addColorStop(0.55, 'rgba(74, 222, 128, 0.05)');
            bg.addColorStop(1, 'rgba(4, 8, 5, 0)');
            targetCtx.fillStyle = bg;
            targetCtx.beginPath();
            targetCtx.moveTo(topX - 28, 0);
            targetCtx.lineTo(topX + 28, 0);
            targetCtx.lineTo(topX + w * 0.08 + 54, h * 0.92);
            targetCtx.lineTo(topX + w * 0.08 - 32, h * 0.92);
            targetCtx.closePath();
            targetCtx.fill();
          }

          const drawGroveBough = (pts, width) => {
            targetCtx.beginPath();
            targetCtx.moveTo(pts[0][0], pts[0][1]);
            for (let k = 1; k < pts.length; k++) targetCtx.lineTo(pts[k][0], pts[k][1]);
            targetCtx.lineCap = 'round';
            targetCtx.lineJoin = 'round';
            targetCtx.strokeStyle = '#09120a';
            targetCtx.lineWidth = width;
            targetCtx.stroke();
            targetCtx.strokeStyle = 'rgba(134, 239, 172, 0.24)';
            targetCtx.lineWidth = 1.6;
            targetCtx.stroke();
          };
          drawGroveBough([[-20, h * 0.24], [w * 0.11, h * 0.12], [w * 0.28, h * 0.06], [w * 0.45, -10]], 32);
          drawGroveBough([[-10, h * 0.08], [w * 0.18, h * 0.19], [w * 0.30, h * 0.22]], 15);
          drawGroveBough([[w + 20, h * 0.24], [w * 0.89, h * 0.12], [w * 0.72, h * 0.06], [w * 0.55, -10]], 32);
          drawGroveBough([[w + 10, h * 0.08], [w * 0.82, h * 0.19], [w * 0.70, h * 0.22]], 15);
          drawGroveBough([[-20, h * 0.76], [w * 0.09, h * 0.88], [w * 0.26, h + 16]], 28);
          drawGroveBough([[w + 20, h * 0.76], [w * 0.91, h * 0.88], [w * 0.74, h + 16]], 28);

          for (let i = 0; i < 34; i++) {
            const fx = ((i * 139 + 19) % 100) / 100 * w + Math.sin(yggArenaTime * (0.7 + (i % 4) * 0.25) + i) * 28;
            const fy = ((i * 97 + 11) % 100) / 100 * h + Math.cos(yggArenaTime * (0.6 + (i % 3) * 0.3) + i * 1.3) * 22;
            const pulse = 0.30 + 0.70 * Math.pow(0.5 + 0.5 * Math.sin(yggArenaTime * 2.6 + i * 1.7), 2);
            const fg = targetCtx.createRadialGradient(fx, fy, 0, fx, fy, 11);
            fg.addColorStop(0, `rgba(254, 240, 138, ${pulse * 0.95})`);
            fg.addColorStop(0.4, `rgba(245, 158, 11, ${pulse * 0.45})`);
            fg.addColorStop(1, 'rgba(245, 158, 11, 0)');
            targetCtx.fillStyle = fg;
            targetCtx.beginPath();
            targetCtx.arc(fx, fy, 11, 0, Math.PI * 2);
            targetCtx.fill();
          }
          targetCtx.restore();
          if (yggFX && yggFX.sapPulse > 0) yggFX.sapPulse = Math.max(0, yggFX.sapPulse - 0.016);
          if (yggFX && yggFX.bifrostShimmer > 0) yggFX.bifrostShimmer = Math.max(0, yggFX.bifrostShimmer - 0.014);
          return;
        }

        // ---- SUMMIT ARENA 4: THE SKIES (VEÐRFÖLNIR — ICY MOUNTAIN TOP: BLUE, WHITE CLOUDS & WIND SWIRLS) ----
        if (bossTheme === 'vedrfolnir') {
          // Crisp glacial alpine zenith glow
          const zenith = targetCtx.createRadialGradient(cx, h * 0.06, 12, cx, h * 0.12, w * 0.62);
          zenith.addColorStop(0, `rgba(240, 249, 255, ${0.42 + sapBoost * 0.24})`);
          zenith.addColorStop(0.42, 'rgba(125, 211, 252, 0.18)');
          zenith.addColorStop(1, 'rgba(11, 36, 71, 0)');
          targetCtx.fillStyle = zenith;
          targetCtx.fillRect(0, 0, w, h);

          // Distant snow-capped alpine mountain range along the lower half
          targetCtx.save();
          // Back glacial range (pale ice-blue)
          targetCtx.beginPath();
          targetCtx.moveTo(0, h);
          const backPeaks = [[0, 0.72], [0.11, 0.56], [0.22, 0.66], [0.35, 0.48], [0.47, 0.64], [0.58, 0.45], [0.71, 0.62], [0.85, 0.50], [1.0, 0.68]];
          backPeaks.forEach(([px, py]) => targetCtx.lineTo(px * w, py * h));
          targetCtx.lineTo(w, h);
          targetCtx.closePath();
          const backGrad = targetCtx.createLinearGradient(0, h * 0.45, 0, h);
          backGrad.addColorStop(0, 'rgba(224, 242, 254, 0.72)');
          backGrad.addColorStop(0.42, 'rgba(125, 211, 252, 0.42)');
          backGrad.addColorStop(1, 'rgba(25, 74, 122, 0.48)');
          targetCtx.fillStyle = backGrad;
          targetCtx.fill();

          // Front jagged icy peaks with bright snow-lit ridges
          targetCtx.beginPath();
          targetCtx.moveTo(0, h);
          const frontPeaks = [[0, 0.80], [0.08, 0.64], [0.19, 0.76], [0.31, 0.58], [0.44, 0.78], [0.64, 0.60], [0.78, 0.75], [0.91, 0.56], [1.0, 0.74]];
          frontPeaks.forEach(([px, py]) => targetCtx.lineTo(px * w, py * h));
          targetCtx.lineTo(w, h);
          targetCtx.closePath();
          const frontGrad = targetCtx.createLinearGradient(0, h * 0.56, 0, h);
          frontGrad.addColorStop(0, 'rgba(255, 255, 255, 0.88)');
          frontGrad.addColorStop(0.32, 'rgba(186, 230, 253, 0.64)');
          frontGrad.addColorStop(1, 'rgba(15, 52, 96, 0.72)');
          targetCtx.fillStyle = frontGrad;
          targetCtx.fill();
          targetCtx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
          targetCtx.lineWidth = 1.6;
          targetCtx.stroke();
          targetCtx.restore();

          // Distant soaring hawk silhouette circling above the icy peaks
          const hawkX = cx + Math.cos(yggArenaTime * 0.36) * (w * 0.28);
          const hawkY = h * 0.17 + Math.sin(yggArenaTime * 0.72) * 22;
          const flap = Math.sin(yggArenaTime * 3.4) * 5.5;
          targetCtx.save();
          targetCtx.translate(hawkX, hawkY);
          targetCtx.strokeStyle = 'rgba(240, 249, 255, 0.72)';
          targetCtx.lineWidth = 2.6;
          targetCtx.lineCap = 'round';
          targetCtx.beginPath();
          targetCtx.moveTo(-26, flap);
          targetCtx.quadraticCurveTo(-12, -10 - flap * 0.4, 0, 2);
          targetCtx.quadraticCurveTo(12, -10 - flap * 0.4, 26, flap);
          targetCtx.stroke();
          targetCtx.restore();

          // Curving icy white & sky-blue wind swirls curling across the mountain air
          targetCtx.save();
          for (let s = 0; s < 10; s++) {
            const prog = ((yggArenaTime * (0.20 + (s % 3) * 0.06) + s * 0.17) % 1);
            const sx = prog * (w + 340) - 170;
            const sy = h * (0.14 + (s % 5) * 0.15) + Math.sin(yggArenaTime * 1.4 + s) * 18;
            const fade = Math.sin(prog * Math.PI);
            targetCtx.strokeStyle = s % 2 === 0
              ? `rgba(255, 255, 255, ${0.42 * fade})`
              : `rgba(186, 230, 253, ${0.38 * fade})`;
            targetCtx.lineWidth = 1.8 + (s % 2) * 0.8;
            targetCtx.lineCap = 'round';
            targetCtx.beginPath();
            targetCtx.moveTo(sx - 120, sy + 10);
            targetCtx.bezierCurveTo(sx - 65, sy - 22, sx - 18, sy + 18, sx + 18, sy - 6);
            // Delicate curling wind spiral at the tip
            targetCtx.arc(sx + 20, sy - 14, 9, Math.PI * 0.5, Math.PI * 2.15, true);
            targetCtx.stroke();
          }
          targetCtx.restore();

          // Billowing bright white mountain clouds drifting across the lower peaks
          targetCtx.save();
          for (let c = 0; c < 10; c++) {
            const cloudX = (((c * 195) + yggArenaTime * (14 + (c % 3) * 7)) % (w + 360)) - 180;
            const cloudY = h * (0.76 + (c % 3) * 0.08);
            const rx = 140 + (c % 3) * 48;
            const ry = 48 + (c % 2) * 20;
            const cg = targetCtx.createRadialGradient(cloudX, cloudY - ry * 0.3, ry * 0.15, cloudX, cloudY, rx);
            cg.addColorStop(0, 'rgba(255, 255, 255, 0.56)');
            cg.addColorStop(0.45, 'rgba(224, 242, 254, 0.34)');
            cg.addColorStop(1, 'rgba(186, 230, 253, 0)');
            targetCtx.fillStyle = cg;
            targetCtx.beginPath();
            targetCtx.ellipse(cloudX, cloudY, rx, ry, 0, 0, Math.PI * 2);
            targetCtx.fill();
          }
          targetCtx.restore();
          if (yggFX && yggFX.sapPulse > 0) yggFX.sapPulse = Math.max(0, yggFX.sapPulse - 0.016);
          if (yggFX && yggFX.bifrostShimmer > 0) yggFX.bifrostShimmer = Math.max(0, yggFX.bifrostShimmer - 0.014);
          return;
        }

        // Boss & Altitude palette tuning for sunbeams & canopy glow
        let beamRGB = '248, 198, 98';
        let runeRGB = '248, 198, 98';
        let woodCore = '#0a140c';
        let woodEdge = 'rgba(84, 126, 88, 0.34)';
        if (bossTheme === 'dvalinn') {
          beamRGB = '253, 224, 71'; runeRGB = '250, 204, 21'; woodEdge = 'rgba(248, 198, 98, 0.36)';
        } else if (bossTheme === 'nidhoggr') {
          beamRGB = '125, 211, 252'; runeRGB = '56, 189, 248'; woodCore = '#07111a'; woodEdge = 'rgba(125, 211, 252, 0.30)';
        } else if (bossTheme === 'ratatoskr') {
          beamRGB = '251, 146, 60'; runeRGB = '245, 158, 11'; woodCore = '#140e08'; woodEdge = 'rgba(245, 158, 11, 0.32)';
        } else if (bossTheme === 'vedrfolnir') {
          beamRGB = '250, 204, 21'; runeRGB = '253, 224, 71'; woodCore = '#0d101c'; woodEdge = 'rgba(250, 204, 21, 0.34)';
        } else if (stageTier === 'canopy') {
          beamRGB = '196, 181, 253'; runeRGB = '248, 198, 98'; woodCore = '#0c0b16'; woodEdge = 'rgba(167, 139, 250, 0.28)';
        } else if (stageTier === 'roots') {
          beamRGB = '134, 239, 172'; runeRGB = '248, 198, 98'; woodCore = '#071209'; woodEdge = 'rgba(110, 178, 122, 0.30)';
        }

        // 1. Subtle Starlit Canopy Glow in Stages 6-8
        if (stageTier === 'canopy') {
          for (let i = 0; i < 24; i++) {
            const sx = ((i * 197 + 41) % 100) / 100 * w;
            const sy = ((i * 83 + 17) % 45) / 100 * h;
            const tw = 0.28 + 0.45 * Math.sin(yggArenaTime * 1.6 + i);
            targetCtx.fillStyle = `rgba(243, 229, 171, ${tw})`;
            targetCtx.beginPath();
            targetCtx.arc(sx, sy, 1.1 + (i % 2) * 0.8, 0, Math.PI * 2);
            targetCtx.fill();
          }
        }

        // 2. Massive World-Tree Trunk Silhouette rising behind center lane
        const trunkW = Math.min(240, w * 0.16);
        targetCtx.save();
        targetCtx.beginPath();
        targetCtx.moveTo(cx - trunkW * 1.15, h + 10);
        targetCtx.quadraticCurveTo(cx - trunkW * 0.52, h * 0.65, cx - trunkW * 0.44, h * 0.22);
        targetCtx.quadraticCurveTo(cx - trunkW * 0.65, h * 0.08, cx - trunkW * 1.25, -10);
        targetCtx.lineTo(cx + trunkW * 1.25, -10);
        targetCtx.quadraticCurveTo(cx + trunkW * 0.65, h * 0.08, cx + trunkW * 0.44, h * 0.22);
        targetCtx.quadraticCurveTo(cx + trunkW * 0.52, h * 0.65, cx + trunkW * 1.15, h + 10);
        targetCtx.closePath();
        const tGrad = targetCtx.createLinearGradient(cx - trunkW, 0, cx + trunkW, 0);
        tGrad.addColorStop(0, 'rgba(6, 12, 8, 0.15)');
        tGrad.addColorStop(0.5, 'rgba(9, 17, 11, 0.64)');
        tGrad.addColorStop(1, 'rgba(6, 12, 8, 0.15)');
        targetCtx.fillStyle = tGrad;
        targetCtx.fill();
        targetCtx.strokeStyle = woodEdge;
        targetCtx.lineWidth = 1.4;
        targetCtx.stroke();

        // 3. Framing Gnarled Bottom Roots & Overarching Top Boughs
        const drawBranch = (pts, width) => {
          targetCtx.beginPath();
          targetCtx.moveTo(pts[0][0], pts[0][1]);
          for (let k = 1; k < pts.length; k++) targetCtx.lineTo(pts[k][0], pts[k][1]);
          targetCtx.lineCap = 'round';
          targetCtx.lineJoin = 'round';
          targetCtx.strokeStyle = woodCore;
          targetCtx.lineWidth = width;
          targetCtx.stroke();
          targetCtx.strokeStyle = woodEdge;
          targetCtx.lineWidth = 1.4;
          targetCtx.stroke();
        };
        // Top-left & Top-right overarching canopy boughs
        drawBranch([[-20, h * 0.16], [w * 0.12, h * 0.09], [w * 0.26, h * 0.04], [w * 0.38, -8]], 26);
        drawBranch([[-10, h * 0.04], [w * 0.16, h * 0.14], [w * 0.28, h * 0.18]], 13);
        drawBranch([[w + 20, h * 0.16], [w * 0.88, h * 0.09], [w * 0.74, h * 0.04], [w * 0.62, -8]], 26);
        drawBranch([[w + 10, h * 0.04], [w * 0.84, h * 0.14], [w * 0.72, h * 0.18]], 13);
        // Bottom-left & Bottom-right gnarled roots framing Your Hand box
        drawBranch([[-20, h * 0.82], [w * 0.10, h * 0.91], [w * 0.24, h + 14]], 24);
        drawBranch([[w * 0.06, h + 10], [w * 0.17, h * 0.88], [w * 0.29, h * 0.94]], 12);
        drawBranch([[w + 20, h * 0.82], [w * 0.90, h * 0.91], [w * 0.76, h + 14]], 24);
        drawBranch([[w * 0.94, h + 10], [w * 0.83, h * 0.88], [w * 0.71, h * 0.94]], 12);
        targetCtx.restore();

        // 4. Softly Breathing Elder Futhark Bark Runes along trunk & roots
        const barkRunes = [
          { x: cx - 18, y: h * 0.28, r: 'ᛉ' },
          { x: cx + 16, y: h * 0.44, r: 'ᚨ' },
          { x: cx - 14, y: h * 0.60, r: 'ᛟ' },
          { x: cx + 18, y: h * 0.74, r: 'ᛝ' },
          { x: w * 0.09, y: h * 0.90, r: 'ᚦ' },
          { x: w * 0.91, y: h * 0.90, r: 'ᛊ' }
        ];
        targetCtx.save();
        targetCtx.textAlign = 'center';
        targetCtx.textBaseline = 'middle';
        barkRunes.forEach((br, idx) => {
          const breath = 0.22 + 0.18 * Math.sin(yggArenaTime * 1.4 + idx * 1.1) + sapBoost * 0.55;
          targetCtx.font = `700 20px serif`;
          targetCtx.fillStyle = `rgba(${runeRGB}, ${Math.min(0.95, breath)})`;
          targetCtx.shadowColor = `rgba(${runeRGB}, ${Math.min(1, breath + 0.2)})`;
          targetCtx.shadowBlur = 10 + sapBoost * 16;
          targetCtx.fillText(br.r, br.x, br.y);
        });
        targetCtx.restore();

        // 5. Swaying Diagonal Twilight Sunbeams filtering through canopy gaps
        const beamCount = 5;
        targetCtx.save();
        for (let b = 0; b < beamCount; b++) {
          const topX = w * (0.14 + b * 0.18) + Math.sin(yggArenaTime * 0.32 + b * 1.3) * 26;
          const beamW = 54 + (b % 2) * 26;
          const slant = w * 0.11;
          const alpha = (0.055 + 0.025 * Math.sin(yggArenaTime * 0.7 + b)) + sapBoost * 0.05;
          const bg = targetCtx.createLinearGradient(topX, 0, topX + slant, h * 0.92);
          bg.addColorStop(0, `rgba(${beamRGB}, ${alpha * 1.4})`);
          bg.addColorStop(0.55, `rgba(${beamRGB}, ${alpha * 0.55})`);
          bg.addColorStop(1, `rgba(${beamRGB}, 0)`);
          targetCtx.fillStyle = bg;
          targetCtx.beginPath();
          targetCtx.moveTo(topX - beamW * 0.45, -10);
          targetCtx.lineTo(topX + beamW * 0.45, -10);
          targetCtx.lineTo(topX + slant + beamW * 1.15, h * 0.95);
          targetCtx.lineTo(topX + slant - beamW * 0.55, h * 0.95);
          targetCtx.closePath();
          targetCtx.fill();
        }
        targetCtx.restore();

        // 6. Reactive Golden Sap-Pulse surging up the trunk on Lane Capture
        if (yggFX && yggFX.sapPulse > 0) {
          const prog = 1 - yggFX.sapPulse;
          const surgeY = h * (1.0 - prog * 1.05);
          targetCtx.save();
          const sGrad = targetCtx.createLinearGradient(cx, h, cx, Math.max(0, surgeY - 120));
          sGrad.addColorStop(0, 'rgba(248, 198, 98, 0)');
          sGrad.addColorStop(0.5, `rgba(248, 198, 98, ${yggFX.sapPulse * 0.72})`);
          sGrad.addColorStop(1, `rgba(255, 250, 220, ${yggFX.sapPulse * 0.95})`);
          targetCtx.strokeStyle = sGrad;
          targetCtx.shadowColor = '#F8C662';
          targetCtx.shadowBlur = 22;
          targetCtx.lineWidth = 4 + yggFX.sapPulse * 5;
          targetCtx.beginPath();
          targetCtx.moveTo(cx, h);
          targetCtx.quadraticCurveTo(cx - 18, h * 0.65, cx + 10, Math.max(0, surgeY));
          targetCtx.stroke();

          // Canopy illumination bloom as sap reaches top
          if (prog > 0.45) {
            const bloomA = Math.sin(((prog - 0.45) / 0.55) * Math.PI) * 0.35;
            const cBloom = targetCtx.createRadialGradient(cx, h * 0.08, 10, cx, h * 0.08, w * 0.45);
            cBloom.addColorStop(0, `rgba(255, 248, 214, ${bloomA})`);
            cBloom.addColorStop(0.5, `rgba(248, 198, 98, ${bloomA * 0.55})`);
            cBloom.addColorStop(1, 'rgba(248, 198, 98, 0)');
            targetCtx.fillStyle = cBloom;
            targetCtx.fillRect(0, 0, w, h * 0.5);
          }
          targetCtx.restore();
          yggFX.sapPulse = Math.max(0, yggFX.sapPulse - 0.016);
        }

        // 7. Reactive Iridescent Bifröst Arc Shimmer on Yggdrasil Relic Play
        if (yggFX && yggFX.bifrostShimmer > 0) {
          const bf = yggFX.bifrostShimmer;
          const colors = ['#f43f5e', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#a78bfa'];
          targetCtx.save();
          targetCtx.globalAlpha = Math.sin(bf * Math.PI) * 0.52;
          colors.forEach((clr, idx) => {
            const r = Math.min(w, h) * (0.48 + idx * 0.022);
            targetCtx.strokeStyle = clr;
            targetCtx.lineWidth = 4.5;
            targetCtx.shadowColor = clr;
            targetCtx.shadowBlur = 12;
            targetCtx.beginPath();
            targetCtx.arc(cx, h * 0.78, r, Math.PI * 1.12, Math.PI * 1.88);
            targetCtx.stroke();
          });
          targetCtx.restore();
          yggFX.bifrostShimmer = Math.max(0, yggFX.bifrostShimmer - 0.014);
        }
      }

      function drawYggParticles(targetCtx, list, w, h, bossTheme = '', windGust = 0) {
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          p.swayPhase += p.swaySpeed;
          p.x += Math.sin(p.swayPhase) * p.swayAmp + windGust * (4.5 + p.vy * 2.5);
          p.y += p.vy * (bossTheme === 'ratatoskr' ? 1.25 : 1);
          p.rot += p.rotSpeed + windGust * 0.14;
          if (p.y > h + 28 || p.x < -40 || p.x > w + 40) {
            list[i] = spawnYggParticle(w, h, false);
            if (windGust > 0.2 && p.x > w + 40) {
              list[i].x = -20;
              list[i].y = Math.random() * h;
            }
            continue;
          }
          targetCtx.save();
          targetCtx.translate(p.x, p.y);
          targetCtx.rotate(p.rot);
          if (p.isRune) {
            let runeColor = `rgba(248, 198, 98, ${p.alpha})`;
            if (bossTheme === 'nidhoggr') runeColor = `rgba(125, 211, 252, ${p.alpha})`;
            else if (bossTheme === 'ratatoskr') runeColor = `rgba(134, 239, 172, ${p.alpha})`;
            targetCtx.font = `600 ${Math.round(p.size)}px serif`;
            targetCtx.fillStyle = runeColor;
            targetCtx.shadowColor = runeColor;
            targetCtx.shadowBlur = 8;
            targetCtx.fillText(p.rune, -p.size * 0.3, p.size * 0.3);
          } else if (bossTheme === 'dvalinn') {
            targetCtx.fillStyle = `rgba(248, 198, 98, ${p.alpha})`;
            targetCtx.beginPath();
            targetCtx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            targetCtx.fill();
          } else if (bossTheme === 'nidhoggr') {
            targetCtx.fillStyle = `rgba(186, 230, 253, ${p.alpha * 0.85})`;
            targetCtx.beginPath();
            targetCtx.ellipse(0, 0, p.size * 0.9, p.size * 0.35, 0, 0, Math.PI * 2);
            targetCtx.fill();
          } else if (bossTheme === 'vedrfolnir') {
            targetCtx.fillStyle = `rgba(240, 249, 255, ${Math.min(1, p.alpha * 1.15)})`;
            targetCtx.strokeStyle = `rgba(125, 211, 252, ${p.alpha * 0.8})`;
            targetCtx.lineWidth = 0.8;
            targetCtx.beginPath();
            targetCtx.ellipse(0, 0, p.size * 1.45, p.size * 0.32, 0.3, 0, Math.PI * 2);
            targetCtx.fill();
            targetCtx.stroke();
          } else {
            const leafColor = bossTheme === 'ratatoskr'
              ? `rgba(245, 158, 11, ${p.alpha * 0.85})`
              : `rgba(134, 189, 145, ${p.alpha * 0.85})`;
            targetCtx.fillStyle = leafColor;
            targetCtx.beginPath();
            targetCtx.ellipse(0, 0, p.size, p.size * 0.46, 0, 0, Math.PI * 2);
            targetCtx.fill();
          }
          targetCtx.restore();
        }
      }

      function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        stars = Array.from({ length: 145 }, () => ({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.4,
          alpha: Math.random(),
          speed: Math.random() * 0.016 + 0.004,
          sparkle: Math.random() < 0.16,
          tint: Math.random() < 0.25 ? '186, 230, 253' : (Math.random() < 0.35 ? '243, 229, 171' : '240, 230, 210')
        }));
        arcaneMotes = Array.from({ length: 42 }, () => spawnArcaneMote(true));
        startGoldStars = Array.from({ length: 28 }, () => ({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: 2.4 + Math.random() * 3.8,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.025
        }));
        startGoldDust = Array.from({ length: 58 }, () => spawnStartGoldDust(true));
        vortexMotes = Array.from({ length: 135 }, () => spawnVortexMote(true));
        yggParticles = Array.from({ length: 78 }, () => spawnYggParticle(canvas.width, canvas.height, true));
        irisBattleGlyphs = Array.from({ length: 42 }, () => spawnIrisWarpGlyph(canvas.width, canvas.height, true));
        mpSolarSparks = Array.from({ length: 76 }, () => spawnSolarSpark());
        studyBooks = Array.from({ length: 6 }, () => spawnStudyBook(canvas.width, canvas.height, true));
        mpPerniciousEmbers = Array.from({ length: 44 }, () => spawnPerniciousEmber(canvas.width / 2, canvas.height * 0.66));
        celShards = Array.from({ length: 18 }, (_, i) => ({
          ang: (i / 18) * Math.PI * 2,
          baseR: 52 + (i % 4) * 18,
          w: 14 + (i % 5) * 9,
          h: 8 + (i % 3) * 8,
          driftSpd: 0.9 + (i % 4) * 0.45,
          phase: Math.random() * Math.PI * 2
        }));
        celSystems = [
          { rx: 0.14, ry: 0.24, r: 44, spd: 0.55, moons: 2 },
          { rx: 0.86, ry: 0.22, r: 52, spd: -0.44, moons: 3 },
          { rx: 0.11, ry: 0.68, r: 58, spd: -0.38, moons: 3 },
          { rx: 0.89, ry: 0.70, r: 48, spd: 0.48, moons: 2 },
          { rx: 0.27, ry: 0.14, r: 34, spd: 0.72, moons: 2 },
          { rx: 0.74, ry: 0.85, r: 40, spd: -0.62, moons: 2 }
        ];
        mpLunarMotes = Array.from({ length: 52 }, () => spawnLunarMote());
        mpBolideMeteors = Array.from({ length: 24 }, () => spawnBolideMeteor(canvas.width, canvas.height, true));
        mpUmbraStars = Array.from({ length: 78 }, () => ({
          x: Math.random(),
          y: Math.random() * 0.66,
          size: 0.65 + Math.random() * 1.35,
          phase: Math.random() * Math.PI * 2,
          speed: 0.7 + Math.random() * 1.4,
          rose: Math.random() < 0.52
        }));
        mpUmbraDuneEmbers = Array.from({ length: 56 }, (_, i) => ({
          x: Math.random(),
          yOff: Math.random() * 140,
          vy: 0.55 + Math.random() * 1.25,
          vx: (Math.random() - 0.35) * 0.55,
          size: 1.2 + Math.random() * 2.4,
          phase: Math.random() * Math.PI * 2,
          gold: i % 3 === 0,
          layer: i % 3
        }));
        mpNimbusClouds = Array.from({ length: 34 }, (_, idx) => ({
          x: Math.random() * (canvas.width + 320) - 160,
          baseYFrac: 0.16 + (idx % 6) * 0.14 + Math.random() * 0.06,
          rx: 110 + Math.random() * 145,
          ry: 58 + Math.random() * 64,
          vx: (0.18 + Math.random() * 0.35) * (idx % 2 === 0 ? 1 : 0.7),
          phase: Math.random() * Math.PI * 2,
          dark: idx % 3 === 0
        }));
        mpParticles = Array.from({ length: 56 }, (_, idx) => ({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -(0.35 + Math.random() * 0.95),
          r: 1.5 + Math.random() * 3.2,
          angle: Math.random() * Math.PI * 2,
          dist: 85 + Math.random() * Math.min(canvas.width, canvas.height) * 0.48,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.016,
          idx
        }));
      }
      window.addEventListener('resize', resize);
      resize();

      function frame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (document.body.classList.contains('celestial-arena-active')) {
          // THE PRISON OF STATIC: White field, black static interference, shimmering fragmenting white mass w/ black glow, spinning planetary systems
          celTime += 0.016;
          const cx = canvas.width / 2;
          const cy = canvas.height / 2;

          // 1. Crisp animated black static noise grain (lightweight tiled offscreen canvas)
          if (!celStaticCanvas) {
            celStaticCanvas = document.createElement('canvas');
            celStaticCanvas.width = 160;
            celStaticCanvas.height = 160;
          }
          const sCtx = celStaticCanvas.getContext('2d');
          const img = sCtx.createImageData(160, 160);
          const d = img.data;
          for (let i = 0; i < d.length; i += 4) {
            const rnd = Math.random();
            if (rnd < 0.085) {
              d[i] = 8; d[i + 1] = 10; d[i + 2] = 15; d[i + 3] = Math.floor(42 + Math.random() * 75);
            } else {
              d[i + 3] = 0;
            }
          }
          sCtx.putImageData(img, 0, 0);
          const pat = ctx.createPattern(celStaticCanvas, 'repeat');
          if (pat) {
            ctx.fillStyle = pat;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }

          // 2. Horizontal black static interference scanlines & glitch bars
          ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
          for (let y = (Math.floor(celTime * 40) % 6); y < canvas.height; y += 6) {
            ctx.fillRect(0, y, canvas.width, 1);
          }
          for (let b = 0; b < 4; b++) {
            const by = ((celTime * (55 + b * 23) + b * 210) % (canvas.height + 60)) - 30;
            const bh = 1.5 + (b % 2) * 2.5;
            ctx.fillStyle = `rgba(0, 0, 0, ${0.10 + 0.08 * Math.sin(celTime * 7 + b)})`;
            ctx.fillRect(0, by, canvas.width, bh);
          }

          // 3. Little Spinning Planetary Systems orbiting around the edges
          celSystems.forEach((sys, sIdx) => {
            const sx = sys.rx * canvas.width + Math.sin(celTime * 0.4 + sIdx) * 10;
            const sy = sys.ry * canvas.height + Math.cos(celTime * 0.35 + sIdx) * 8;
            ctx.save();
            ctx.translate(sx, sy);
            // System center core (black glow + white core)
            const cg = ctx.createRadialGradient(0, 0, 2, 0, 0, 18);
            cg.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
            cg.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
            cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            for (let m = 0; m < sys.moons; m++) {
              const orad = sys.r * (0.52 + m * 0.36);
              const ang = celTime * sys.spd * (m % 2 === 0 ? 1 : -1.35) + m * 2.2 + sIdx;
              ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
              ctx.lineWidth = 1.1;
              ctx.setLineDash([4, 5]);
              ctx.beginPath(); ctx.arc(0, 0, orad, 0, Math.PI * 2); ctx.stroke();
              ctx.setLineDash([]);
              const mx = Math.cos(ang) * orad;
              const my = Math.sin(ang) * orad;
              ctx.fillStyle = m % 2 === 0 ? '#000000' : '#ffffff';
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = 1.3;
              ctx.beginPath(); ctx.arc(mx, my, 3.2 + (m % 2), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
            ctx.restore();
          });

          // 4. Central Shimmering & Fragmenting White Mass surrounded by a heavy Black Glow
          const massR = Math.min(canvas.width, canvas.height) * 0.19;
          const blackAura = ctx.createRadialGradient(cx, cy, massR * 0.45, cx, cy, massR * 2.35);
          blackAura.addColorStop(0, 'rgba(0, 0, 0, 0.92)');
          blackAura.addColorStop(0.42, 'rgba(0, 0, 0, 0.56)');
          blackAura.addColorStop(0.75, 'rgba(0, 0, 0, 0.18)');
          blackAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = blackAura;
          ctx.beginPath();
          ctx.arc(cx, cy, massR * 2.35, 0, Math.PI * 2);
          ctx.fill();

          // Concentric black interference rings around the mass
          ctx.save();
          ctx.translate(cx, cy);
          [1.25, 1.65].forEach((mult, idx) => {
            ctx.save();
            ctx.rotate(celTime * (idx === 0 ? 0.18 : -0.12));
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.42)';
            ctx.lineWidth = 1.4;
            ctx.setLineDash(idx === 0 ? [10, 8] : [3, 9]);
            ctx.beginPath(); ctx.arc(0, 0, massR * mult, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          });
          ctx.setLineDash([]);

          // Fragmenting white shards detaching & shimmering around the core
          celShards.forEach((sh, idx) => {
            const pulse = 0.5 + 0.5 * Math.sin(celTime * sh.driftSpd + sh.phase);
            const dist = massR * 0.62 + pulse * (massR * 0.55);
            const ang = sh.ang + celTime * (idx % 2 === 0 ? 0.22 : -0.16);
            const sx = Math.cos(ang) * dist;
            const sy = Math.sin(ang) * dist;
            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(ang + celTime * 0.8);
            ctx.fillStyle = `rgba(255, 255, 255, ${0.55 + 0.45 * pulse})`;
            ctx.strokeStyle = `rgba(0, 0, 0, ${0.65 - 0.25 * pulse})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(-sh.w / 2, 0);
            ctx.lineTo(0, -sh.h / 2);
            ctx.lineTo(sh.w / 2, 0);
            ctx.lineTo(0, sh.h / 2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          });

          // Core shimmering white mass polygon (organic jittering vertices)
          ctx.beginPath();
          const verts = 28;
          for (let v = 0; v <= verts; v++) {
            const a = (v / verts) * Math.PI * 2;
            const jitterR = massR * (0.78 + 0.12 * Math.sin(a * 5 + celTime * 3.4) + 0.06 * Math.cos(a * 9 - celTime * 5.1));
            const vx = Math.cos(a) * jitterR;
            const vy = Math.sin(a) * jitterR;
            if (v === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
          }
          ctx.closePath();
          ctx.shadowColor = '#000000';
          ctx.shadowBlur = 32;
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.78)';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        } else if (document.body.classList.contains('quasar-boss-active')) {
          const cx = canvas.width / 2;
          const cy = canvas.height / 2;
          for (let i = 0; i < vortexMotes.length; i++) {
            const m = vortexMotes[i];
            const pullBoost = Math.max(1, 240 / Math.max(60, m.r));
            m.angle += m.angularSpeed * pullBoost;
            m.r -= m.inwardSpeed * pullBoost;
            if (m.r < 78) {
              vortexMotes[i] = spawnVortexMote(false);
              continue;
            }
            const x = cx + Math.cos(m.angle) * m.r;
            const y = cy + Math.sin(m.angle) * m.r;
            const alpha = Math.min(0.85, (m.r - 78) / 140);
            ctx.fillStyle = `rgba(${m.tint}, ${alpha})`;
            ctx.beginPath();
            ctx.arc(x, y, m.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (document.body.classList.contains('yggdrasil-mode-active')) {
          const bossTheme = document.body.dataset.yggBoss || '';
          const stageTier = document.body.dataset.yggStage || 'roots';
          const yggFX = (G && G.yggFX) ? G.yggFX : null;
          const windGust = yggFX && yggFX.windGust > 0 ? yggFX.windGust : 0;
          drawYggdrasilArenaBackdrop(ctx, canvas.width, canvas.height, bossTheme, stageTier, yggFX);
          drawYggParticles(ctx, yggParticles, canvas.width, canvas.height, bossTheme, windGust);
          if (yggFX && yggFX.windGust > 0) {
            yggFX.windGust = Math.max(0, yggFX.windGust - 0.018);
          }
        } else if (document.body.classList.contains('iris-mandala-arena-active') && !document.body.classList.contains('start-screen-active')) {
          const irisBattleCanvas = document.getElementById('iris-mandala-battle-canvas');
          drawIrisMandalaScene(ctx, canvas.width, canvas.height, irisBattleGlyphs, {
            baseRad: Math.min(canvas.width, canvas.height) * 0.54,
            alphaBoost: 0.12,
            showSpheres: true,
            ultimate: Boolean(irisBattleCanvas && irisBattleCanvas.classList.contains('ultimate-active'))
          });
        } else {
          const activeMP = document.body.dataset.mindPalace || '';
          const startHidden = !document.getElementById('start-screen') || document.getElementById('start-screen').classList.contains('hidden');
          const useCustomMindPalace = Boolean(activeMP && startHidden);

          if (!useCustomMindPalace) {
            // 1. Twinkling Stars with occasional 4-point celestial glints (Courtyard & Start Screen only)
            for (const s of stars) {
              s.alpha += s.speed;
              if (s.alpha > 1 || s.alpha < 0.12) s.speed = -s.speed;
              const a = Math.max(0.12, Math.min(1, s.alpha));
              ctx.fillStyle = `rgba(${s.tint}, ${a})`;
              ctx.beginPath();
              ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
              ctx.fill();
              if (s.sparkle && a > 0.72) {
                const arm = s.size * 3.4;
                ctx.strokeStyle = `rgba(${s.tint}, ${a * 0.55})`;
                ctx.lineWidth = 0.7;
                ctx.beginPath();
                ctx.moveTo(s.x - arm, s.y);
                ctx.lineTo(s.x + arm, s.y);
                ctx.moveTo(s.x, s.y - arm);
                ctx.lineTo(s.x, s.y + arm);
                ctx.stroke();
              }
            }

            // 2. Drifting Golden & Cyan Arcane Aether Motes
            for (let i = 0; i < arcaneMotes.length; i++) {
              const m = arcaneMotes[i];
              m.swayPhase += m.swaySpeed;
              m.x += Math.sin(m.swayPhase) * m.swayAmp;
              m.y += m.vy;
              if (m.y < -20 || m.x < -30 || m.x > canvas.width + 30) {
                arcaneMotes[i] = spawnArcaneMote(false);
                continue;
              }
              const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.size * 3.2);
              g.addColorStop(0, `rgba(${m.tint}, ${m.alpha})`);
              g.addColorStop(1, `rgba(${m.tint}, 0)`);
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(m.x, m.y, m.size * 3.2, 0, Math.PI * 2);
              ctx.fill();
            }

            // 3. Occasional Delicate Shooting Stars
            if (shootingStars.length < 2 && Math.random() < 0.0055) {
              shootingStars.push(spawnShootingStar());
            }
            for (let i = shootingStars.length - 1; i >= 0; i--) {
              const st = shootingStars[i];
              st.x += st.vx;
              st.y += st.vy;
              st.life -= st.decay;
              if (st.life <= 0) {
                shootingStars.splice(i, 1);
                continue;
              }
              const mag = Math.hypot(st.vx, st.vy) || 1;
              const tx = st.x - (st.vx / mag) * st.len;
              const ty = st.y - (st.vy / mag) * st.len;
              const grad = ctx.createLinearGradient(st.x, st.y, tx, ty);
              grad.addColorStop(0, `rgba(${st.tint}, ${st.life * 0.9})`);
              grad.addColorStop(1, `rgba(${st.tint}, 0)`);
              ctx.strokeStyle = grad;
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(st.x, st.y);
              ctx.lineTo(tx, ty);
              ctx.stroke();
            }
          }

          // 3b. Active Mind Palace Bespoke Worlds (9 Schools)
          if (useCustomMindPalace) {
            mpTime += 0.016;
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            const mpFX = (G && G.mindPalaceFX) ? G.mindPalaceFX : null;

            if (activeMP === 'perihelion') {
              // School Perihelion: Blazing sun anchored at bottom-center with radiating rays & outward fire particles
              // Turns vivid Eclipse Blue while an Eclipse card is locked on the board, reverting to gold once swept
              const eclipseOnBoard = isAnyEclipseActiveOnBoard();
              const targetBlue = eclipseOnBoard ? 1 : 0;
              mpPeriBlueMix += (targetBlue - mpPeriBlueMix) * 0.08;
              const bm = mpPeriBlueMix;

              const sunX = cx;
              const sunR = Math.min(canvas.width, canvas.height) * 0.21;
              const sunY = canvas.height + sunR * 0.22;
              const maxRayLen = Math.hypot(canvas.width * 0.65, canvas.height * 1.05);

              // Color interpolation: Gold/Orange (0) -> Vivid Eclipse Blue (1)
              const cCore = bm > 0.5 ? `rgba(224, 242, 254, 0.96)` : `rgba(255, 248, 214, 0.96)`;
              const r1 = Math.round(255 + (56 - 255) * bm);
              const g1 = Math.round(168 + (189 - 168) * bm);
              const b1 = Math.round(52 + (248 - 52) * bm);
              const r2 = Math.round(234 + (37 - 234) * bm);
              const g2 = Math.round(88 + (99 - 88) * bm);
              const b2 = Math.round(12 + (235 - 12) * bm);

              // Atmospheric halo radiating from bottom sun into darkness
              const atm = ctx.createRadialGradient(sunX, sunY, sunR * 0.6, sunX, sunY, maxRayLen * 0.78);
              atm.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${0.42 + 0.06 * Math.sin(mpTime * 1.8)})`);
              atm.addColorStop(0.32, `rgba(${r2}, ${g2}, ${b2}, 0.20)`);
              atm.addColorStop(0.68, `rgba(${r2}, ${g2}, ${b2}, 0.04)`);
              atm.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = atm;
              ctx.fillRect(0, 0, canvas.width, canvas.height);

              // Radiating solar rays slowly rotating counterclockwise into darkness
              const rayCount = 44;
              const ccwSpin = -mpTime * 0.0425;
              ctx.save();
              ctx.translate(sunX, sunY);
              for (let i = 0; i < rayCount; i++) {
                const ang = ((i / rayCount) * Math.PI * 2) + ccwSpin;
                if (Math.sin(ang) > 0.25) continue; // Only draw rays visible above bottom horizon
                const isMajor = i % 2 === 0;
                const rayLen = maxRayLen * (isMajor ? 0.94 : 0.64) * (0.92 + 0.08 * Math.sin(mpTime * 1.4 + i));
                const grad = ctx.createLinearGradient(0, 0, Math.cos(ang) * rayLen, Math.sin(ang) * rayLen);
                grad.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${isMajor ? 0.42 : 0.22})`);
                grad.addColorStop(0.45, `rgba(${r2}, ${g2}, ${b2}, ${isMajor ? 0.16 : 0.07})`);
                grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.strokeStyle = grad;
                ctx.lineWidth = isMajor ? 2.6 : 1.2;
                ctx.beginPath();
                ctx.moveTo(Math.cos(ang) * (sunR * 0.85), Math.sin(ang) * (sunR * 0.85));
                ctx.lineTo(Math.cos(ang) * rayLen, Math.sin(ang) * rayLen);
                ctx.stroke();
              }
              ctx.restore();

              // Outward-streaming fire particles radiating from the bottom sun
              for (let i = 0; i < mpSolarSparks.length; i++) {
                const sp = mpSolarSparks[i];
                sp.dist += sp.speed * (1 + (mpFX && mpFX.perihelionBurst > 0 ? mpFX.perihelionBurst * 2.5 : 0));
                if (sp.dist > 1.05) {
                  mpSolarSparks[i] = spawnSolarSpark();
                  mpSolarSparks[i].dist = 0.02;
                  continue;
                }
                const rad = sunR * 0.85 + sp.dist * maxRayLen * 0.86;
                const ang = sp.ang + Math.sin(mpTime * 2.1 + sp.wobble) * 0.03;
                const px = sunX + Math.cos(ang) * rad;
                const py = sunY + Math.sin(ang) * rad;
                const fade = Math.sin(Math.min(1, sp.dist) * Math.PI);
                const g = ctx.createRadialGradient(px, py, 0, px, py, sp.size * 3.4);
                g.addColorStop(0, sp.bright ? `rgba(255, 255, 255, ${fade * 0.9})` : `rgba(${r1}, ${g1}, ${b1}, ${fade * 0.85})`);
                g.addColorStop(0.45, `rgba(${r2}, ${g2}, ${b2}, ${fade * 0.42})`);
                g.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(px, py, sp.size * 3.4, 0, Math.PI * 2);
                ctx.fill();
              }

              // Blazing bottom sun disc
              const discGrad = ctx.createRadialGradient(sunX, sunY, sunR * 0.1, sunX, sunY, sunR * 1.15);
              discGrad.addColorStop(0, cCore);
              discGrad.addColorStop(0.55, `rgba(${r1}, ${g1}, ${b1}, 0.92)`);
              discGrad.addColorStop(0.85, `rgba(${r2}, ${g2}, ${b2}, 0.55)`);
              discGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = discGrad;
              ctx.beginPath();
              ctx.arc(sunX, sunY, sunR * 1.15, 0, Math.PI * 2);
              ctx.fill();

              // Eclipse outward blue burst shockwave
              if (mpFX && mpFX.perihelionBurst > 0) {
                const prog = 1 - mpFX.perihelionBurst;
                const burstR = sunR + prog * maxRayLen * 0.95;
                ctx.save();
                ctx.strokeStyle = `rgba(56, 189, 248, ${mpFX.perihelionBurst * 0.95})`;
                ctx.shadowColor = '#38bdf8';
                ctx.shadowBlur = 24;
                ctx.lineWidth = 3 + mpFX.perihelionBurst * 9;
                ctx.beginPath();
                ctx.arc(sunX, sunY, burstR, Math.PI, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
                mpFX.perihelionBurst = Math.max(0, mpFX.perihelionBurst - 0.022);
              }
            } else if (activeMP === 'crescent') {
              // School Crescent: Dark sky, central moon changing phase on every card played, slow outward particles,
              // Blood Moon Reversal ripples red and turns the moon blood red until your next turn
              const moonX = cx;
              const moonY = cy - canvas.height * 0.03;
              const moonR = Math.min(canvas.width, canvas.height) * 0.145;
              const isBlood = Boolean(mpFX && mpFX.bloodMoonTurns > 0);
              const targetPhase = mpFX ? (mpFX.crescentPhase || 0) : 2;
              if (Math.abs(targetPhase - mpCrescentPhaseFloat) > 4) mpCrescentPhaseFloat = targetPhase;
              mpCrescentPhaseFloat += (targetPhase - mpCrescentPhaseFloat) * 0.075;
              const phaseFloat = ((mpCrescentPhaseFloat % 8) + 8) % 8;

              // Outer lunar glow
              const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.7, moonX, moonY, moonR * 3.6);
              if (isBlood) {
                halo.addColorStop(0, `rgba(239, 68, 68, ${0.34 + 0.06 * Math.sin(mpTime * 2)})`);
                halo.addColorStop(0.45, 'rgba(185, 28, 28, 0.14)');
                halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
              } else {
                halo.addColorStop(0, `rgba(56, 217, 255, ${0.24 + 0.05 * Math.sin(mpTime * 1.4)})`);
                halo.addColorStop(0.45, 'rgba(14, 116, 144, 0.10)');
                halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
              }
              ctx.fillStyle = halo;
              ctx.fillRect(0, 0, canvas.width, canvas.height);

              // Slow-moving particles radiating outward from central moon
              const maxDrift = Math.hypot(canvas.width, canvas.height) * 0.52;
              for (let i = 0; i < mpLunarMotes.length; i++) {
                const lm = mpLunarMotes[i];
                lm.dist += lm.speed;
                if (lm.dist > 1.0) {
                  mpLunarMotes[i] = spawnLunarMote();
                  mpLunarMotes[i].dist = 0.02;
                  continue;
                }
                const rad = moonR * 1.02 + lm.dist * maxDrift;
                const ang = lm.ang + Math.sin(mpTime * 0.4 + lm.phase) * 0.05;
                const px = moonX + Math.cos(ang) * rad;
                const py = moonY + Math.sin(ang) * rad;
                const alpha = Math.sin(lm.dist * Math.PI) * 0.65;
                ctx.fillStyle = isBlood ? `rgba(252, 165, 165, ${alpha})` : `rgba(186, 230, 253, ${alpha})`;
                ctx.beginPath();
                ctx.arc(px, py, lm.size, 0, Math.PI * 2);
                ctx.fill();
              }

              // Central Moon Disc with 8 Lunar Phases
              ctx.save();
              ctx.beginPath();
              ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
              ctx.clip();

              // Unlit dark face of moon
              ctx.fillStyle = isBlood ? '#1c0609' : '#080e1c';
              ctx.fillRect(moonX - moonR, moonY - moonR, moonR * 2, moonR * 2);

              // Lit lunar surface gradient
              const litGrad = ctx.createRadialGradient(moonX - moonR * 0.25, moonY - moonR * 0.25, moonR * 0.1, moonX, moonY, moonR * 1.1);
              if (isBlood) {
                litGrad.addColorStop(0, '#fecaca');
                litGrad.addColorStop(0.45, '#ef4444');
                litGrad.addColorStop(1, '#7f1d1d');
              } else {
                litGrad.addColorStop(0, '#f8fafc');
                litGrad.addColorStop(0.55, '#bae6fd');
                litGrad.addColorStop(1, '#38bdf8');
              }

              // Continuous smooth lunar phase terminator (0=New -> 2=FirstQ -> 4=Full -> 6=LastQ -> 8=New)
              const unlitColor = isBlood ? '#1c0609' : '#080e1c';
              const cycleFrac = phaseFloat / 8; // 0..1
              const kTerm = Math.cos(cycleFrac * Math.PI * 2); // +1 at New, 0 at Quarter, -1 at Full
              const waxing = cycleFrac <= 0.5;
              // Step 1: Light the waxing (right) or waning (left) semicircle
              ctx.fillStyle = litGrad;
              ctx.beginPath();
              if (waxing) ctx.arc(moonX, moonY, moonR, -Math.PI / 2, Math.PI / 2, false);
              else ctx.arc(moonX, moonY, moonR, Math.PI / 2, -Math.PI / 2, false);
              ctx.closePath();
              ctx.fill();
              // Step 2: Smoothly sliding terminator ellipse
              const termRx = Math.abs(kTerm) * moonR;
              if (termRx > 0.5) {
                ctx.fillStyle = kTerm > 0 ? unlitColor : litGrad;
                ctx.beginPath();
                ctx.ellipse(moonX, moonY, termRx, moonR, 0, 0, Math.PI * 2);
                ctx.fill();
              }

              // Subtle lunar craters
              ctx.fillStyle = isBlood ? 'rgba(127, 29, 29, 0.22)' : 'rgba(15, 23, 42, 0.16)';
              [
                [-0.32, -0.25, 0.18], [0.22, -0.35, 0.12], [0.35, 0.18, 0.20],
                [-0.18, 0.34, 0.15], [0.05, 0.02, 0.11]
              ].forEach(([ox, oy, or]) => {
                ctx.beginPath();
                ctx.arc(moonX + ox * moonR, moonY + oy * moonR, or * moonR, 0, Math.PI * 2);
                ctx.fill();
              });
              ctx.restore();

              // Crisp lunar rim ring
              ctx.strokeStyle = isBlood ? 'rgba(252, 165, 165, 0.55)' : 'rgba(186, 230, 253, 0.35)';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
              ctx.stroke();

              // Blood Moon slow, weighty expanding crimson ripples
              if (mpFX && mpFX.bloodMoonRipple > 0) {
                const prog = 1 - mpFX.bloodMoonRipple;
                [0, 0.18].forEach(delay => {
                  const p = Math.max(0, prog - delay);
                  if (p <= 0) return;
                  const rr = moonR + p * maxDrift * 1.18;
                  const a = Math.max(0, (1 - p) * 0.88);
                  ctx.save();
                  ctx.strokeStyle = `rgba(239, 68, 68, ${a})`;
                  ctx.shadowColor = '#ef4444';
                  ctx.shadowBlur = 20;
                  ctx.lineWidth = 2.8 + (1 - p) * 5.2;
                  ctx.beginPath();
                  ctx.arc(moonX, moonY, rr, 0, Math.PI * 2);
                  ctx.stroke();
                  ctx.restore();
                });
                mpFX.bloodMoonRipple = Math.max(0, mpFX.bloodMoonRipple - 0.0075);
              }
            } else if (activeMP === 'luminary') {
              // School Luminary: Shimmering purple grand constellation; each turn you play a card draws a new line
              const drawnCount = mpFX ? Math.min(LUMINARY_CONSTELLATION_EDGES.length, mpFX.luminaryLines || 0) : 6;
              const syzygyLit = Boolean(mpFX && mpFX.syzygyTurns > 0);

              // Subtle purple nebula heart behind constellation
              const neb = ctx.createRadialGradient(cx, cy, 30, cx, cy, Math.max(canvas.width, canvas.height) * 0.52);
              neb.addColorStop(0, syzygyLit ? 'rgba(139, 92, 246, 0.28)' : 'rgba(101, 31, 255, 0.18)');
              neb.addColorStop(0.55, 'rgba(76, 29, 149, 0.07)');
              neb.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = neb;
              ctx.fillRect(0, 0, canvas.width, canvas.height);

              // Faint unlinked guide edges
              ctx.strokeStyle = 'rgba(167, 139, 250, 0.08)';
              ctx.lineWidth = 1;
              ctx.setLineDash([3, 7]);
              for (let e = drawnCount; e < LUMINARY_CONSTELLATION_EDGES.length; e++) {
                const [aIdx, bIdx] = LUMINARY_CONSTELLATION_EDGES[e];
                const sa = LUMINARY_CONSTELLATION_STARS[aIdx];
                const sb = LUMINARY_CONSTELLATION_STARS[bIdx];
                ctx.beginPath();
                ctx.moveTo(sa.x * canvas.width, sa.y * canvas.height);
                ctx.lineTo(sb.x * canvas.width, sb.y * canvas.height);
                ctx.stroke();
              }
              ctx.setLineDash([]);

              // Illuminated constellation lines (1 new line drawn each turn you play a card)
              for (let e = 0; e < drawnCount; e++) {
                const [aIdx, bIdx] = LUMINARY_CONSTELLATION_EDGES[e];
                const sa = LUMINARY_CONSTELLATION_STARS[aIdx];
                const sb = LUMINARY_CONSTELLATION_STARS[bIdx];
                const isNewest = (e === drawnCount - 1) && Boolean(mpFX);
                const shimmer = 0.62 + 0.38 * Math.sin(mpTime * (isNewest ? 4.2 : 1.8) + e * 0.7);
                ctx.save();
                ctx.strokeStyle = isNewest
                  ? `rgba(233, 213, 255, ${0.88 * shimmer})`
                  : (syzygyLit ? `rgba(216, 180, 254, ${0.72 * shimmer})` : `rgba(167, 139, 250, ${0.58 * shimmer})`);
                ctx.shadowColor = '#a78bfa';
                ctx.shadowBlur = isNewest ? 16 : 9;
                ctx.lineWidth = isNewest ? 2.6 : 1.7;
                ctx.beginPath();
                ctx.moveTo(sa.x * canvas.width, sa.y * canvas.height);
                ctx.lineTo(sb.x * canvas.width, sb.y * canvas.height);
                ctx.stroke();
                ctx.restore();
              }

              // Shimmering purple constellation stars
              LUMINARY_CONSTELLATION_STARS.forEach((st, idx) => {
                const sx = st.x * canvas.width;
                const sy = st.y * canvas.height;
                const pulse = 0.58 + 0.42 * Math.sin(mpTime * 2.2 + idx * 0.9);
                const rad = st.r * (syzygyLit ? 1.25 : 1.0);
                const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, rad * 5.2);
                halo.addColorStop(0, `rgba(243, 232, 255, ${0.85 * pulse})`);
                halo.addColorStop(0.4, `rgba(139, 92, 246, ${0.42 * pulse})`);
                halo.addColorStop(1, 'rgba(101, 31, 255, 0)');
                ctx.fillStyle = halo;
                ctx.beginPath();
                ctx.arc(sx, sy, rad * 5.2, 0, Math.PI * 2);
                ctx.fill();

                // 4-point star glint
                const arm = rad * (2.2 + pulse * 1.1);
                ctx.fillStyle = `rgba(255, 255, 255, ${0.75 + 0.25 * pulse})`;
                ctx.beginPath();
                ctx.moveTo(sx, sy - arm); ctx.lineTo(sx + rad * 0.38, sy - rad * 0.38);
                ctx.lineTo(sx + arm, sy); ctx.lineTo(sx + rad * 0.38, sy + rad * 0.38);
                ctx.lineTo(sx, sy + arm); ctx.lineTo(sx - rad * 0.38, sy + rad * 0.38);
                ctx.lineTo(sx - arm, sy); ctx.lineTo(sx - rad * 0.38, sy - rad * 0.38);
                ctx.closePath();
                ctx.fill();
              });
            } else if (activeMP === 'bolide') {
              // School Bolide: Mostly black background with small & medium meteors falling downward;
              // each claimed lane spawns a massive descending meteor and ramps up meteor volume
              const claimedTotal = G ? ((G.score.player || 0) + (G.score.rival || 0)) : 0;
              const targetSmallMed = Math.min(72, 22 + claimedTotal * 12);
              while (mpBolideMeteors.length < targetSmallMed) {
                mpBolideMeteors.push(spawnBolideMeteor(canvas.width, canvas.height, false));
              }
              if (mpFX && mpFX.bolideLargeMeteorQueue > 0) {
                mpFX.bolideLargeMeteorQueue--;
                mpBolideLargeMeteors.push(spawnBolideMeteor(canvas.width, canvas.height, false, 'large'));
              }

              // Small & Medium downward-falling meteors
              for (let i = 0; i < mpBolideMeteors.length; i++) {
                const bm = mpBolideMeteors[i];
                bm.x += bm.vx;
                bm.y += bm.vy * (1 + claimedTotal * 0.12);
                if (bm.y > canvas.height + bm.len + 40) {
                  mpBolideMeteors[i] = spawnBolideMeteor(canvas.width, canvas.height, false);
                  continue;
                }
                const mag = Math.hypot(bm.vx, bm.vy) || 1;
                const tx = bm.x - (bm.vx / mag) * bm.len;
                const ty = bm.y - (bm.vy / mag) * bm.len;
                const grad = ctx.createLinearGradient(bm.x, bm.y, tx, ty);
                grad.addColorStop(0, `rgba(255, 236, 196, ${bm.alpha})`);
                grad.addColorStop(0.28, `rgba(255, 108, 64, ${bm.alpha * 0.78})`);
                grad.addColorStop(0.65, `rgba(220, 38, 38, ${bm.alpha * 0.35})`);
                grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.strokeStyle = grad;
                ctx.lineWidth = bm.radius * 1.45;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(bm.x, bm.y);
                ctx.lineTo(tx, ty);
                ctx.stroke();

                ctx.fillStyle = `rgba(255, 245, 220, ${bm.alpha})`;
                ctx.beginPath();
                ctx.arc(bm.x, bm.y, bm.radius, 0, Math.PI * 2);
                ctx.fill();
              }

              // Large descending meteors triggered on each lane capture
              for (let i = mpBolideLargeMeteors.length - 1; i >= 0; i--) {
                const lm = mpBolideLargeMeteors[i];
                lm.x += lm.vx;
                lm.y += lm.vy;
                if (lm.y > canvas.height + lm.len + 120) {
                  mpBolideLargeMeteors.splice(i, 1);
                  continue;
                }
                const mag = Math.hypot(lm.vx, lm.vy) || 1;
                const tx = lm.x - (lm.vx / mag) * lm.len;
                const ty = lm.y - (lm.vy / mag) * lm.len;
                const grad = ctx.createLinearGradient(lm.x, lm.y, tx, ty);
                grad.addColorStop(0, 'rgba(255, 252, 232, 0.98)');
                grad.addColorStop(0.22, 'rgba(251, 146, 60, 0.92)');
                grad.addColorStop(0.6, 'rgba(255, 71, 87, 0.55)');
                grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.save();
                ctx.strokeStyle = grad;
                ctx.lineWidth = lm.radius * 2.1;
                ctx.lineCap = 'round';
                ctx.shadowColor = '#ff4757';
                ctx.shadowBlur = 24;
                ctx.beginPath();
                ctx.moveTo(lm.x, lm.y);
                ctx.lineTo(tx, ty);
                ctx.stroke();

                // Molten meteor core
                const coreG = ctx.createRadialGradient(lm.x, lm.y, 2, lm.x, lm.y, lm.radius * 2.2);
                coreG.addColorStop(0, '#ffffff');
                coreG.addColorStop(0.4, '#fbbf24');
                coreG.addColorStop(0.75, 'rgba(255, 71, 87, 0.75)');
                coreG.addColorStop(1, 'rgba(255, 71, 87, 0)');
                ctx.fillStyle = coreG;
                ctx.beginPath();
                ctx.arc(lm.x, lm.y, lm.radius * 2.2, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }
            } else if (activeMP === 'nimbus') {
              // School Nimbus: Mostly black background with towering emerald storm clouds that grow taller & denser with Storm
              // plus jagged Supercell-style lightning lines (no screen flash)
              let totalStorm = 0;
              if (G && G.lanes) {
                G.lanes.forEach(l => {
                  if (!l.claimed) totalStorm += calculateNimbusX(l.id, 'player');
                });
              }
              const stormFactor = Math.min(1, totalStorm / 18); // 0 -> baseline moody clouds, 1 -> towering dense storm
              const activeClouds = Math.min(mpNimbusClouds.length, 14 + Math.round(stormFactor * 20));
              const cloudTopY = canvas.height * (0.48 - stormFactor * 0.36);

              for (let i = 0; i < activeClouds; i++) {
                const cl = mpNimbusClouds[i];
                cl.x += cl.vx * (1 + stormFactor * 0.75);
                if (cl.x > canvas.width + cl.rx + 40) cl.x = -cl.rx - 40;
                const cyCloud = canvas.height * (0.94 - (1 - cl.baseYFrac) * (0.46 + stormFactor * 0.48)) + Math.sin(mpTime * 0.6 + cl.phase) * 8;
                const rx = cl.rx * (0.95 + stormFactor * 0.48);
                const ry = cl.ry * (0.95 + stormFactor * 0.65);
                const alpha = (cl.dark ? 0.24 : 0.16) + stormFactor * 0.18;

                ctx.save();
                ctx.translate(cl.x, cyCloud);
                ctx.scale(1, ry / rx);
                const g = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
                if (cl.dark) {
                  g.addColorStop(0, `rgba(10, 58, 36, ${alpha * 1.2})`);
                  g.addColorStop(0.55, `rgba(16, 120, 68, ${alpha * 0.7})`);
                  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
                } else {
                  g.addColorStop(0, `rgba(46, 213, 115, ${alpha})`);
                  g.addColorStop(0.5, `rgba(16, 185, 129, ${alpha * 0.45})`);
                  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
                }
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(0, 0, rx, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }

              // Jagged lightning lines crackling through the clouds (never a screen flash)
              const boltChance = 0.012 + stormFactor * 0.035 + (mpFX && mpFX.supercellHandTurns > 0 ? 0.03 : 0);
              if (mpNimbusBolts.length < 3 && Math.random() < boltChance) {
                mpNimbusBolts.push(spawnNimbusBolt(canvas.width, canvas.height, cloudTopY));
              }
              for (let i = mpNimbusBolts.length - 1; i >= 0; i--) {
                const b = mpNimbusBolts[i];
                b.life -= b.decay;
                if (b.life <= 0) { mpNimbusBolts.splice(i, 1); continue; }
                const drawBolt = (pts, width, color) => {
                  if (pts.length < 2) return;
                  ctx.beginPath();
                  ctx.moveTo(pts[0].x, pts[0].y);
                  for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
                  ctx.strokeStyle = color;
                  ctx.lineWidth = width;
                  ctx.stroke();
                };
                ctx.save();
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.shadowColor = '#2ed573';
                ctx.shadowBlur = 16;
                drawBolt(b.pts, 4.2, `rgba(46, 213, 115, ${b.life * 0.8})`);
                drawBolt(b.pts, 1.8, `rgba(236, 253, 245, ${b.life})`);
                if (b.branch.length >= 2) {
                  drawBolt(b.branch, 2.2, `rgba(46, 213, 115, ${b.life * 0.65})`);
                  drawBolt(b.branch, 1.0, `rgba(236, 253, 245, ${b.life * 0.85})`);
                }
                ctx.restore();
              }
            } else if (activeMP === 'entropy') {
              // School Entropy: Spiraling golden dust motes + central void ring framed by a deep dark vignette around the sides
              ctx.strokeStyle = 'rgba(236, 204, 104, 0.28)';
              ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.arc(cx, cy, 88 + Math.sin(mpTime) * 6, 0, Math.PI * 2); ctx.stroke();
              for (const p of mpParticles) {
                p.angle += 0.005 + (80 / Math.max(80, p.dist)) * 0.006;
                p.dist -= 0.45;
                if (p.dist < 52) p.dist = Math.min(canvas.width, canvas.height) * 0.54;
                const px = cx + Math.cos(p.angle) * p.dist;
                const py = cy + Math.sin(p.angle) * p.dist;
                ctx.fillStyle = `rgba(236, 204, 104, ${Math.min(0.82, (p.dist - 52) / 140)})`;
                ctx.beginPath(); ctx.arc(px, py, p.r * 0.8, 0, Math.PI * 2); ctx.fill();
              }
              // Deep dark edge vignette
              const vig = ctx.createRadialGradient(cx, cy, Math.min(canvas.width, canvas.height) * 0.20, cx, cy, Math.hypot(cx, cy) * 1.02);
              vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
              vig.addColorStop(0.55, 'rgba(2, 2, 1, 0.42)');
              vig.addColorStop(0.82, 'rgba(0, 0, 0, 0.82)');
              vig.addColorStop(1, 'rgba(0, 0, 0, 0.96)');
              ctx.fillStyle = vig;
              ctx.fillRect(0, 0, canvas.width, canvas.height);
            } else if (activeMP === 'umbra') {
              // School Umbra — Dunes Under the Rose Eclipse (Minimalist & Atmospheric):
              // Layered dark-plum & rose-charcoal desert dunes rolling across the lower third,
              // beneath a giant rose-rimmed half-eclipsed sun hanging low on the horizon casting long moving shadows.
              // Reactivity: Each claimed lane deepens the shadow stretching across the dunes;
              // Umbral Collapse turns the horizon ring blood-rose and sends a sweeping wave of rose-gold embers rising off the dune crests.
              const w = canvas.width;
              const h = canvas.height;
              const isCollapse = Boolean(mpFX && mpFX.umbraCollapseTurns > 0);
              mpUmbraCollapseMix += ((isCollapse ? 1 : 0) - mpUmbraCollapseMix) * 0.055;
              const cm = mpUmbraCollapseMix;

              const claimedTotal = G ? ((G.score.player || 0) + (G.score.rival || 0)) : 0;
              const targetShadow = Math.min(1, claimedTotal / 4);
              mpUmbraShadowMix += (targetShadow - mpUmbraShadowMix) * 0.04;
              const sm = mpUmbraShadowMix;

              // Helper for smooth rolling desert dune crest elevation
              const duneY = (layer, xFrac) => {
                const t = mpTime * (0.045 + layer * 0.015);
                if (layer === 0) {
                  // Distant back ridge
                  return h * 0.675
                    + Math.sin(xFrac * Math.PI * 2.1 + 0.6 + t * 0.4) * (h * 0.028)
                    + Math.cos(xFrac * Math.PI * 4.3 + 1.1) * (h * 0.010);
                } else if (layer === 1) {
                  // Mid sweeping dune
                  return h * 0.765
                    + Math.sin(xFrac * Math.PI * 2.4 + 2.5 - t * 0.5) * (h * 0.036)
                    + Math.cos(xFrac * Math.PI * 5.0 + 0.4) * (h * 0.012);
                }
                // Foreground dark dune
                return h * 0.865
                  + Math.sin(xFrac * Math.PI * 1.9 + 4.4 + t * 0.3) * (h * 0.042)
                  + Math.cos(xFrac * Math.PI * 3.7 + 1.8) * (h * 0.013);
              };

              // 1. Sparse High-Desert Night Stars in the Upper Two-Thirds
              for (const st of mpUmbraStars) {
                const tw = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(mpTime * st.speed + st.phase));
                const alpha = tw * (0.58 - cm * 0.22);
                if (alpha <= 0.02) continue;
                ctx.fillStyle = st.rose ? `rgba(253, 205, 218, ${alpha})` : `rgba(241, 232, 245, ${alpha * 0.85})`;
                ctx.beginPath();
                ctx.arc(st.x * w, st.y * h, st.size, 0, Math.PI * 2);
                ctx.fill();
              }

              // 2. Giant Rose-Rimmed Half-Eclipsed Sun Hanging Low on the Horizon
              const sunX = cx + Math.sin(mpTime * 0.08) * (w * 0.012);
              const sunR = Math.min(w * 0.25, h * 0.30);
              const sunY = h * 0.665;

              // Color interpolation: Rose-blush horizon -> Blood-rose during Umbral Collapse
              const haloR = Math.round(226 + (235 - 226) * cm);
              const haloG = Math.round(125 + (32 - 125) * cm);
              const haloB = Math.round(142 + (68 - 142) * cm);

              // Wide atmospheric horizon wash
              const horizonGlow = ctx.createRadialGradient(sunX, sunY, sunR * 0.55, sunX, sunY, sunR * 2.85);
              horizonGlow.addColorStop(0, `rgba(${haloR}, ${haloG}, ${haloB}, ${(0.40 + cm * 0.24) * (1 - sm * 0.16)})`);
              horizonGlow.addColorStop(0.35, `rgba(${Math.round(168 + 40 * cm)}, ${Math.round(58 - 32 * cm)}, ${Math.round(92 - 42 * cm)}, ${0.22 + cm * 0.14})`);
              horizonGlow.addColorStop(0.72, `rgba(54, 18, 42, ${0.10 + cm * 0.08})`);
              horizonGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = horizonGlow;
              ctx.fillRect(0, 0, w, h);

              // Subtle corona rays radiating from the eclipse rim
              ctx.save();
              ctx.translate(sunX, sunY);
              const coronaPulse = 1 + 0.035 * Math.sin(mpTime * (isCollapse ? 3.2 : 1.3));

              // Luminous rose-rimmed solar corona ring (turns vivid blood-rose on Umbral Collapse)
              const ringR = sunR * coronaPulse;
              const ringGlow = ctx.createRadialGradient(0, 0, ringR * 0.86, 0, 0, ringR * 1.28);
              ringGlow.addColorStop(0, `rgba(255, ${Math.round(228 - 140 * cm)}, ${Math.round(236 - 150 * cm)}, 0)`);
              ringGlow.addColorStop(0.36, `rgba(255, ${Math.round(212 - 145 * cm)}, ${Math.round(224 - 150 * cm)}, ${0.86 + cm * 0.12})`);
              ringGlow.addColorStop(0.56, `rgba(${haloR}, ${haloG}, ${haloB}, ${0.58 + cm * 0.30})`);
              ringGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = ringGlow;
              ctx.beginPath();
              ctx.arc(0, 0, ringR * 1.28, Math.PI, Math.PI * 2);
              ctx.fill();

              // Crisp bright eclipse ring edge
              ctx.strokeStyle = cm > 0.15
                ? `rgba(255, ${Math.round(180 - 115 * cm)}, ${Math.round(196 - 120 * cm)}, ${0.92})`
                : 'rgba(255, 220, 230, 0.88)';
              ctx.lineWidth = 2.6 + cm * 2.2;
              ctx.shadowColor = cm > 0.2 ? '#ff1e4d' : '#e27d8e';
              ctx.shadowBlur = 22 + cm * 26;
              ctx.beginPath();
              ctx.arc(0, 0, ringR, Math.PI * 0.96, Math.PI * 2.04);
              ctx.stroke();

              // Dark eclipsing core disc (deepens slightly as lanes are claimed)
              const eclipseShiftY = -sunR * (0.04 + sm * 0.06);
              ctx.shadowBlur = 0;
              const coreGrad = ctx.createRadialGradient(0, eclipseShiftY, ringR * 0.1, 0, eclipseShiftY, ringR * 0.99);
              coreGrad.addColorStop(0, '#070309');
              coreGrad.addColorStop(0.78, '#10050e');
              coreGrad.addColorStop(1, `rgba(${Math.round(52 + 40 * cm)}, ${Math.round(14 - 8 * cm)}, ${Math.round(30 - 12 * cm)}, 0.96)`);
              ctx.fillStyle = coreGrad;
              ctx.beginPath();
              ctx.arc(0, eclipseShiftY, ringR * 0.965, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();

              // 3. Layered Dark-Plum & Rose-Charcoal Desert Dunes Rolling Across the Lower Third
              const duneConfigs = [
                {
                  layer: 0,
                  topColor: `rgba(${Math.round(58 - sm * 18 + cm * 14)}, ${Math.round(28 - sm * 10 - cm * 10)}, ${Math.round(46 - sm * 14 - cm * 10)}, 0.96)`,
                  botColor: '#170a14',
                  crestColor: `rgba(${Math.round(238 + 14 * cm)}, ${Math.round(148 - 88 * cm)}, ${Math.round(166 - 92 * cm)}, ${0.42 - sm * 0.14 + cm * 0.30})`
                },
                {
                  layer: 1,
                  topColor: `rgba(${Math.round(42 - sm * 14 + cm * 10)}, ${Math.round(20 - sm * 8 - cm * 8)}, ${Math.round(34 - sm * 12 - cm * 8)}, 0.98)`,
                  botColor: '#10060e',
                  crestColor: `rgba(${Math.round(226 + 22 * cm)}, ${Math.round(125 - 78 * cm)}, ${Math.round(142 - 80 * cm)}, ${0.34 - sm * 0.12 + cm * 0.28})`
                },
                {
                  layer: 2,
                  topColor: `rgba(${Math.round(27 - sm * 10 + cm * 6)}, ${Math.round(13 - sm * 6 - cm * 5)}, ${Math.round(22 - sm * 8 - cm * 5)}, 1.0)`,
                  botColor: '#070308',
                  crestColor: `rgba(${Math.round(212 + 30 * cm)}, ${Math.round(112 - 70 * cm)}, ${Math.round(132 - 74 * cm)}, ${0.28 - sm * 0.10 + cm * 0.26})`
                }
              ];

              const shadowSweep = Math.sin(mpTime * 0.22) * (w * 0.08);
              const shadowSpan = w * (0.26 + sm * 0.36);

              duneConfigs.forEach(dc => {
                ctx.save();
                ctx.beginPath();
                ctx.moveTo(0, h);
                const steps = 44;
                for (let s = 0; s <= steps; s++) {
                  const xf = s / steps;
                  ctx.lineTo(xf * w, duneY(dc.layer, xf));
                }
                ctx.lineTo(w, h);
                ctx.closePath();

                const dGrad = ctx.createLinearGradient(0, h * (0.64 + dc.layer * 0.09), 0, h);
                dGrad.addColorStop(0, dc.topColor);
                dGrad.addColorStop(1, dc.botColor);
                ctx.fillStyle = dGrad;
                ctx.fill();

                // Clip inside dune to cast long moving eclipse shadows across its slopes (deepening with claimed lanes)
                ctx.save();
                ctx.clip();
                const shCenter = cx + shadowSweep * (1 + dc.layer * 0.35);
                const shGrad = ctx.createLinearGradient(shCenter - shadowSpan, h * 0.65, shCenter + shadowSpan, h);
                const shAlpha = 0.26 + sm * 0.42 + cm * 0.14;
                shGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
                shGrad.addColorStop(0.32, `rgba(4, 1, 6, ${shAlpha * 0.72})`);
                shGrad.addColorStop(0.55, `rgba(2, 0, 4, ${shAlpha})`);
                shGrad.addColorStop(0.82, `rgba(4, 1, 6, ${shAlpha * 0.65})`);
                shGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = shGrad;
                ctx.fillRect(0, h * 0.60, w, h * 0.42);
                ctx.restore();

                // Delicate rose / blood-rose rim light along each rolling dune crest
                ctx.beginPath();
                for (let s = 0; s <= steps; s++) {
                  const xf = s / steps;
                  const px = xf * w;
                  const py = duneY(dc.layer, xf);
                  if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                }
                ctx.strokeStyle = dc.crestColor;
                ctx.lineWidth = 1.6 + cm * 0.9;
                ctx.stroke();
                ctx.restore();
              });

              // 4. Sweeping Wave of Rose-Gold Embers Rising Off the Dune Crests (Gentle Ambient Drift -> Intense Wave on Umbral Collapse)
              const activeEmberCount = Math.round(12 + cm * (mpUmbraDuneEmbers.length - 12));
              const waveFront = ((mpTime * 0.55) % 1.4) - 0.2;
              for (let i = 0; i < activeEmberCount; i++) {
                const em = mpUmbraDuneEmbers[i];
                const waveBoost = cm > 0.05 ? Math.max(0.25, 1.5 - Math.abs(em.x - waveFront) * 2.8) : 0.45;
                em.yOff += em.vy * (0.45 + cm * 1.85) * waveBoost;
                em.x += (em.vx * 0.00055) + Math.sin(mpTime * 1.7 + em.phase) * 0.00035;
                if (em.x < 0) em.x += 1;
                if (em.x > 1) em.x -= 1;
                const maxRise = h * (0.24 + cm * 0.34);
                if (em.yOff > maxRise) {
                  em.yOff = 0;
                  em.x = Math.random();
                }
                const crestBaseY = duneY(em.layer, em.x);
                const ex = em.x * w;
                const ey = crestBaseY - em.yOff;
                const lifeFrac = 1 - (em.yOff / maxRise);
                const fade = Math.sin(Math.min(1, lifeFrac) * Math.PI);
                const alpha = fade * (0.22 + cm * 0.74);
                if (alpha <= 0.02) continue;

                const r = em.size * (0.8 + cm * 0.55);
                const eg = ctx.createRadialGradient(ex, ey, 0, ex, ey, r * 3.0);
                if (em.gold) {
                  eg.addColorStop(0, `rgba(255, 241, 206, ${alpha})`);
                  eg.addColorStop(0.45, `rgba(251, 191, 128, ${alpha * 0.65})`);
                } else {
                  eg.addColorStop(0, `rgba(255, 220, 232, ${alpha})`);
                  eg.addColorStop(0.45, `rgba(244, 63, 94, ${alpha * 0.72})`);
                }
                eg.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = eg;
                ctx.beginPath();
                ctx.arc(ex, ey, r * 3.0, 0, Math.PI * 2);
                ctx.fill();
              }
            } else if (activeMP === 'horology') {
              // School Horology: 3 pendulums (large right, mid left, medium center) + edge clockwork gears
              // Temporal Rewind spins everything up to an unnerving frantic pace until end of your next turn
              const isRewindFrantic = Boolean(mpFX && mpFX.rewindSpinTurns > 0);
              const targetSpd = isRewindFrantic ? 7.8 : 1.0;
              mpHorologySpeed += (targetSpd - mpHorologySpeed) * 0.07;
              mpHorologyClock += 0.016 * mpHorologySpeed;
              const ht = mpHorologyClock;

              // Edge clockwork gears along left, right, top & bottom borders
              const gStroke = isRewindFrantic ? 'rgba(248, 250, 252, 0.34)' : 'rgba(226, 232, 240, 0.20)';
              const gFill = isRewindFrantic ? 'rgba(148, 163, 184, 0.14)' : 'rgba(100, 116, 139, 0.08)';
              const edgeGears = [
                { x: 24, y: 80, r: 74, teeth: 14, spd: 0.35 },
                { x: 10, y: canvas.height * 0.45, r: 92, teeth: 16, spd: -0.26 },
                { x: 34, y: canvas.height - 65, r: 68, teeth: 12, spd: 0.42 },
                { x: canvas.width - 24, y: 85, r: 82, teeth: 15, spd: -0.32 },
                { x: canvas.width - 12, y: canvas.height * 0.52, r: 104, teeth: 18, spd: 0.24 },
                { x: canvas.width - 36, y: canvas.height - 70, r: 72, teeth: 13, spd: -0.38 },
                { x: canvas.width * 0.28, y: 8, r: 58, teeth: 12, spd: 0.30 },
                { x: canvas.width * 0.72, y: 8, r: 64, teeth: 14, spd: -0.28 },
                { x: canvas.width * 0.32, y: canvas.height - 6, r: 62, teeth: 12, spd: -0.34 },
                { x: canvas.width * 0.68, y: canvas.height - 6, r: 68, teeth: 14, spd: 0.29 }
              ];
              edgeGears.forEach(gr => {
                drawClockworkGear(ctx, gr.x, gr.y, gr.r, gr.teeth, ht * gr.spd, gStroke, gFill);
              });

              // Additional interlocking silver and bronze gear trains, kept to the outer frame
              // so the lanes, Epoch Stones and card text remain clear.
              const detailGears = [
                { x: 76, y: canvas.height * 0.25, r: 39, teeth: 12, spd: -0.56, metal: 'silver' },
                { x: 132, y: canvas.height * 0.25 + 5, r: 29, teeth: 10, spd: 0.75, metal: 'bronze' },
                { x: canvas.width - 78, y: canvas.height * 0.30, r: 42, teeth: 13, spd: 0.48, metal: 'bronze' },
                { x: canvas.width - 137, y: canvas.height * 0.30 + 8, r: 30, teeth: 10, spd: -0.67, metal: 'silver' },
                { x: 72, y: canvas.height * 0.72, r: 34, teeth: 11, spd: 0.62, metal: 'bronze' },
                { x: 122, y: canvas.height * 0.72 - 7, r: 25, teeth: 9, spd: -0.82, metal: 'silver' },
                { x: canvas.width - 74, y: canvas.height * 0.70, r: 37, teeth: 12, spd: -0.52, metal: 'silver' },
                { x: canvas.width - 128, y: canvas.height * 0.70 + 6, r: 27, teeth: 10, spd: 0.78, metal: 'bronze' },
                { x: canvas.width * 0.22, y: 54, r: 27, teeth: 10, spd: -0.72, metal: 'silver' },
                { x: canvas.width * 0.25 + 43, y: 58, r: 21, teeth: 9, spd: 0.91, metal: 'bronze' },
                { x: canvas.width * 0.76, y: canvas.height - 52, r: 29, teeth: 10, spd: 0.68, metal: 'bronze' },
                { x: canvas.width * 0.76 - 45, y: canvas.height - 58, r: 22, teeth: 9, spd: -0.88, metal: 'silver' }
              ];
              detailGears.forEach((gr, idx) => {
                const silver = gr.metal === 'silver';
                const stroke = silver
                  ? (isRewindFrantic ? 'rgba(248, 250, 252, 0.72)' : 'rgba(226, 235, 246, 0.43)')
                  : (isRewindFrantic ? 'rgba(253, 186, 116, 0.78)' : 'rgba(217, 153, 91, 0.48)');
                const fill = silver
                  ? (isRewindFrantic ? 'rgba(203, 213, 225, 0.20)' : 'rgba(148, 163, 184, 0.095)')
                  : (isRewindFrantic ? 'rgba(180, 105, 49, 0.23)' : 'rgba(146, 82, 39, 0.12)');
                ctx.save();
                ctx.shadowColor = silver ? 'rgba(226, 240, 255, 0.72)' : 'rgba(245, 174, 104, 0.68)';
                ctx.shadowBlur = isRewindFrantic ? 13 : 4;
                drawClockworkGear(ctx, gr.x, gr.y, gr.r, gr.teeth, ht * gr.spd * (isRewindFrantic ? 1.85 : 1), stroke, fill);
                ctx.restore();

                // Short, bright metal sparks flick from selected teeth only during Temporal Rewind.
                if (isRewindFrantic && idx % 2 === 0) {
                  const burst = (ht * 2.6 + idx * 1.73) % (Math.PI * 2);
                  for (let k = 0; k < 3; k++) {
                    const a = burst + k * 0.42;
                    const reach = gr.r * (0.92 + 0.34 * ((k + idx) % 3));
                    const sx = gr.x + Math.cos(a) * reach;
                    const sy = gr.y + Math.sin(a) * reach;
                    const ex = sx + Math.cos(a + 0.32) * (5 + k * 2);
                    const ey = sy + Math.sin(a + 0.32) * (5 + k * 2);
                    const flicker = 0.42 + 0.48 * Math.abs(Math.sin(ht * 8 + idx * 2 + k));
                    ctx.save();
                    ctx.strokeStyle = silver
                      ? `rgba(255, 255, 255, ${flicker})`
                      : `rgba(255, 204, 142, ${flicker})`;
                    ctx.shadowColor = silver ? '#ffffff' : '#f6bd7d';
                    ctx.shadowBlur = 9;
                    ctx.lineWidth = 1.1 + (k % 2) * 0.5;
                    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
                    ctx.restore();
                  }
                }
              });

              // Central translucent silver clockwork rings
              ctx.save();
              ctx.translate(cx, cy);
              ctx.strokeStyle = isRewindFrantic ? 'rgba(248, 250, 252, 0.28)' : 'rgba(248, 250, 252, 0.14)';
              [145, 235, 325].forEach((rad, idx) => {
                ctx.save();
                ctx.rotate(ht * (idx % 2 === 0 ? 0.14 : -0.11));
                ctx.setLineDash(idx === 1 ? [8, 10] : [3, 9]);
                ctx.lineWidth = idx === 1 ? 1.8 : 1.1;
                ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
                ctx.restore();
              });
              ctx.setLineDash([]);
              ctx.restore();

              // 3 Sweeping Pendulums with proportionally scaled stems & weighted bobs:
              // Medium on Left, Slender Standard in Middle, Heavy Oversized on Right
              const pendulums = [
                { ax: canvas.width * 0.19, len: canvas.height * 0.54, rodW: 2.8, bobR: 16, freq: 1.18, amp: 0.35, phase: 1.1 },
                { ax: cx,                  len: canvas.height * 0.40, rodW: 1.3, bobR: 8,  freq: 1.32, amp: 0.42, phase: 0.0 },
                { ax: canvas.width * 0.81, len: canvas.height * 0.74, rodW: 4.8, bobR: 27, freq: 0.82, amp: 0.30, phase: 2.4 }
              ];
              pendulums.forEach(pd => {
                const swing = Math.sin(ht * pd.freq + pd.phase) * pd.amp;
                const bx = pd.ax + Math.sin(swing) * pd.len;
                const by = Math.cos(swing) * pd.len;

                // Subtle sweep arc guide
                ctx.save();
                ctx.strokeStyle = isRewindFrantic ? 'rgba(248, 250, 252, 0.16)' : 'rgba(248, 250, 252, 0.08)';
                ctx.lineWidth = 1;
                ctx.setLineDash([4, 6]);
                ctx.beginPath();
                ctx.arc(pd.ax, 0, pd.len, Math.PI / 2 - pd.amp, Math.PI / 2 + pd.amp);
                ctx.stroke();
                ctx.setLineDash([]);

                // Proportionally scaled pendulum stem
                ctx.strokeStyle = isRewindFrantic ? 'rgba(248, 250, 252, 0.48)' : 'rgba(248, 250, 252, 0.26)';
                ctx.lineWidth = pd.rodW;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(pd.ax, 0);
                ctx.lineTo(bx, by);
                ctx.stroke();

                // Proportionally scaled weighted pendulum bob
                const bobGrad = ctx.createRadialGradient(bx - pd.bobR * 0.25, by - pd.bobR * 0.25, pd.bobR * 0.1, bx, by, pd.bobR);
                bobGrad.addColorStop(0, isRewindFrantic ? 'rgba(255, 255, 255, 0.88)' : 'rgba(248, 250, 252, 0.58)');
                bobGrad.addColorStop(1, isRewindFrantic ? 'rgba(203, 213, 225, 0.55)' : 'rgba(148, 163, 184, 0.28)');
                ctx.fillStyle = bobGrad;
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.68)';
                ctx.lineWidth = Math.max(1.2, pd.rodW * 0.55);
                if (isRewindFrantic) { ctx.shadowColor = '#f8fafc'; ctx.shadowBlur = 16; }
                ctx.beginPath();
                ctx.arc(bx, by, pd.bobR, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                // Concentric weight inlay ring on medium & large bobs
                if (pd.bobR >= 14) {
                  ctx.strokeStyle = 'rgba(248, 250, 252, 0.35)';
                  ctx.lineWidth = 1.1;
                  ctx.beginPath();
                  ctx.arc(bx, by, pd.bobR * 0.58, 0, Math.PI * 2);
                  ctx.stroke();
                }
                ctx.restore();
              });
            } else if (activeMP === 'apsis') {
              // School Apsis (Orrery): Spinning planet at bottom-center with moons orbiting in different directions & radii;
              // each claimed lane adds another orbit at a greater radius; Grand Orrery makes planet & all moons glow fiercely
              const claimedTotal = G ? ((G.score.player || 0) + (G.score.rival || 0)) : 0;
              const isOrreryGlow = Boolean(mpFX && mpFX.orreryGlowTurns > 0);
              mpOrreryGlowMix += ((isOrreryGlow ? 1 : 0) - mpOrreryGlowMix) * 0.08;
              const gm = mpOrreryGlowMix;

              const planX = cx;
              const planR = Math.min(canvas.width, canvas.height) * 0.16;
              const planY = canvas.height + planR * 0.18;

              // Planet outer atmosphere glow (flares fiercely during Grand Orrery)
              const pHalo = ctx.createRadialGradient(planX, planY, planR * 0.7, planX, planY, planR * (2.6 + gm * 1.8));
              pHalo.addColorStop(0, `rgba(${Math.round(186 + 69 * gm)}, ${Math.round(204 + 44 * gm)}, ${Math.round(226 + 10 * gm)}, ${0.28 + gm * 0.45})`);
              pHalo.addColorStop(0.45, `rgba(139, 155, 180, ${0.12 + gm * 0.25})`);
              pHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = pHalo;
              ctx.fillRect(0, 0, canvas.width, canvas.height);

              // Orbiting moons: 3 base orbits + 1 new outer orbit per captured lane (up to 8 total)
              const orbitCount = Math.min(8, 3 + claimedTotal);
              const baseStep = Math.min(canvas.width, canvas.height) * 0.115;
              const moonPalette = ['#e2e8f0', '#cbd5e1', '#94a3b8', '#fde68a', '#bae6fd', '#c4b5fd', '#f1f5f9', '#f8fafc'];
              for (let k = 0; k < orbitCount; k++) {
                const rad = planR * 1.48 + k * baseStep;
                const dir = k % 2 === 0 ? 1 : -1;
                const spd = (0.34 / (1 + k * 0.24)) * dir * (1 + gm * 0.65);
                const ang = mpTime * spd + k * 1.75;
                const mx = planX + Math.cos(ang) * rad;
                const my = planY + Math.sin(ang) * rad;
                const moonSize = 5.5 + (k % 3) * 2.2;

                // Orbital ring track
                ctx.save();
                ctx.strokeStyle = gm > 0.1
                  ? `rgba(243, 229, 171, ${0.22 + gm * 0.45})`
                  : `rgba(139, 155, 180, ${Math.max(0.12, 0.28 - k * 0.02)})`;
                ctx.lineWidth = 1.2 + gm * 1.1;
                ctx.setLineDash([6, 8]);
                ctx.beginPath();
                ctx.arc(planX, planY, rad, Math.PI, Math.PI * 2);
                ctx.stroke();
                ctx.setLineDash([]);

                // Moon body + fierce glow on Grand Orrery
                if (my < canvas.height + 30) {
                  const mGlowR = moonSize * (2.2 + gm * 3.8);
                  const mg = ctx.createRadialGradient(mx, my, 0, mx, my, mGlowR);
                  mg.addColorStop(0, gm > 0.25 ? '#ffffff' : moonPalette[k % moonPalette.length]);
                  mg.addColorStop(0.45, gm > 0.25 ? `rgba(248, 226, 154, ${0.75 * gm + 0.2})` : 'rgba(203, 213, 225, 0.35)');
                  mg.addColorStop(1, 'rgba(0, 0, 0, 0)');
                  ctx.fillStyle = mg;
                  ctx.beginPath();
                  ctx.arc(mx, my, mGlowR, 0, Math.PI * 2);
                  ctx.fill();

                  ctx.fillStyle = gm > 0.35 ? '#fffbeb' : moonPalette[k % moonPalette.length];
                  ctx.beginPath();
                  ctx.arc(mx, my, moonSize, 0, Math.PI * 2);
                  ctx.fill();
                }
                ctx.restore();
              }

              // Spinning planet disc at bottom-center with rotating basalt/steel latitude & longitude lines
              ctx.save();
              ctx.beginPath();
              ctx.arc(planX, planY, planR, 0, Math.PI * 2);
              ctx.clip();

              const planGrad = ctx.createRadialGradient(planX - planR * 0.25, planY - planR * 0.45, planR * 0.1, planX, planY, planR * 1.05);
              if (gm > 0.35) {
                planGrad.addColorStop(0, '#fffbeb');
                planGrad.addColorStop(0.45, '#cbd5e1');
                planGrad.addColorStop(1, '#475569');
              } else {
                planGrad.addColorStop(0, '#475569');
                planGrad.addColorStop(0.55, '#1e2533');
                planGrad.addColorStop(1, '#090c14');
              }
              ctx.fillStyle = planGrad;
              ctx.fillRect(planX - planR, planY - planR, planR * 2, planR * 2);

              // Spinning meridian arcs to make planet rotation unmistakable
              ctx.strokeStyle = gm > 0.25 ? `rgba(255, 248, 220, ${0.35 + gm * 0.45})` : 'rgba(203, 213, 225, 0.24)';
              ctx.lineWidth = 1.3;
              for (let m = 0; m < 6; m++) {
                const phase = ((mpTime * 0.22 + m / 6) % 1) * 2 - 1; // -1 to 1 across planet face
                const rx = Math.abs(phase) * planR;
                ctx.beginPath();
                ctx.ellipse(planX, planY, Math.max(2, rx), planR, 0, 0, Math.PI * 2);
                ctx.stroke();
              }
              // Latitude bands
              [-0.55, -0.25, 0.05].forEach(lat => {
                ctx.beginPath();
                ctx.ellipse(planX, planY + lat * planR, planR * 0.96, planR * 0.14, 0, 0, Math.PI * 2);
                ctx.stroke();
              });
              ctx.restore();

              // Planet rim highlight
              ctx.save();
              ctx.strokeStyle = gm > 0.2 ? `rgba(254, 243, 199, ${0.55 + gm * 0.45})` : 'rgba(203, 213, 225, 0.45)';
              ctx.lineWidth = 2 + gm * 2;
              if (gm > 0.15) { ctx.shadowColor = '#fde68a'; ctx.shadowBlur = 24 * gm; }
              ctx.beginPath();
              ctx.arc(planX, planY, planR, Math.PI, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            } else if (activeMP === 'pernicious') {
              // School Pernicious — The Sunken Sanctum:
              // Dark chamber lit by a single burning #a3e635 eldritch fire;
              // as cards are played, more large glowing menacing figures (𓁳 𓁨 𓀒 𓃕 𓅓 𓆣) loom around it;
              // playing Deity's Plaything summons a giant brightly glowing 𓋇 until the end of your next turn!
              const w = canvas.width;
              const h = canvas.height;
              const fireX = cx;
              const fireY = h * 0.66;
              const isDeity = Boolean(mpFX && mpFX.perniciousDeityTurns > 0);
              mpPerniciousDeityMix += ((isDeity ? 1 : 0) - mpPerniciousDeityMix) * 0.065;
              const dm = mpPerniciousDeityMix;

              // 1. Pitch-dark chamber vignette & pulsing #a3e635 hearth glow on the stone floor
              const flick = 0.88 + 0.12 * Math.sin(mpTime * 7.4) + 0.06 * Math.cos(mpTime * 13.1);
              const hearthR = Math.min(w, h) * (0.44 + dm * 0.24) * flick;
              const hearth = ctx.createRadialGradient(fireX, fireY - 20, 8, fireX, fireY - 20, hearthR);
              hearth.addColorStop(0, `rgba(190, 242, 100, ${(0.34 + dm * 0.28) * flick})`);
              hearth.addColorStop(0.28, `rgba(163, 230, 53, ${(0.20 + dm * 0.22) * flick})`);
              hearth.addColorStop(0.65, `rgba(54, 83, 20, ${0.09 + dm * 0.10})`);
              hearth.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = hearth;
              ctx.fillRect(0, 0, w, h);

              // Subtle dark ritual stone basin under the flame
              ctx.save();
              ctx.fillStyle = 'rgba(8, 12, 5, 0.92)';
              ctx.strokeStyle = `rgba(163, 230, 53, ${0.28 + dm * 0.35})`;
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.ellipse(fireX, fireY + 14, 56, 15, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
              ctx.restore();

              // 2. Looming, large glowing menacing figures (𓁳 𓁨 𓀒 𓃕 𓅓 𓆣) appearing around the fire as cards are played
              const figCount = Math.min(16, (mpFX ? (mpFX.perniciousFigures || 0) : 4) + 2);
              const ringRx = Math.min(w * 0.42, 480);
              const ringRy = Math.min(h * 0.36, 260);
              ctx.save();
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              for (let f = 0; f < figCount; f++) {
                const slotAng = ((f * 2.39996) % (Math.PI * 2));
                const distMult = 0.56 + ((f % 3) * 0.20);
                const fx = fireX + Math.cos(slotAng) * ringRx * distMult;
                const fy = (h * 0.49) + Math.sin(slotAng) * ringRy * distMult;
                const glyph = PERNICIOUS_WATCHERS[f % PERNICIOUS_WATCHERS.length];
                const loom = 0.72 + 0.28 * Math.sin(mpTime * 1.45 + f * 1.15);
                const fontSize = Math.round((56 + (f % 4) * 16) * (0.94 + loom * 0.08));
                const alpha = (0.28 + loom * 0.34 + dm * 0.24);

                ctx.font = `700 ${fontSize}px "Segoe UI Historic", "Noto Sans Egyptian Hieroglyphs", serif`;
                ctx.shadowColor = '#a3e635';
                ctx.shadowBlur = 18 + loom * 14 + dm * 18;
                ctx.fillStyle = `rgba(163, 230, 53, ${Math.min(0.92, alpha)})`;
                ctx.fillText(glyph, fx, fy + Math.sin(mpTime * 0.9 + f) * 5);
              }
              ctx.restore();

              // 3. Single Burning #a3e635 Eldritch Fire in the center
              ctx.save();
              ctx.translate(fireX, fireY + 8);
              const flames = [
                { ox: -16, w: 22, h: 66, spd: 5.4, ph: 0.4, clr: 'rgba(101, 163, 13, 0.78)' },
                { ox: 15,  w: 22, h: 62, spd: 6.1, ph: 2.1, clr: 'rgba(101, 163, 13, 0.78)' },
                { ox: 0,   w: 32, h: 98, spd: 4.8, ph: 1.1, clr: 'rgba(163, 230, 53, 0.92)' },
                { ox: -6,  w: 18, h: 74, spd: 7.2, ph: 3.5, clr: 'rgba(217, 249, 157, 0.88)' },
                { ox: 4,   w: 14, h: 52, spd: 8.1, ph: 4.8, clr: 'rgba(247, 254, 231, 0.94)' }
              ];
              flames.forEach(fl => {
                const sway = Math.sin(mpTime * fl.spd + fl.ph) * 8;
                const fh = fl.h * (0.88 + 0.16 * Math.sin(mpTime * (fl.spd * 1.2) + fl.ph)) * (1 + dm * 0.35);
                ctx.fillStyle = fl.clr;
                ctx.shadowColor = '#a3e635';
                ctx.shadowBlur = 22 + dm * 18;
                ctx.beginPath();
                ctx.moveTo(fl.ox - fl.w, 0);
                ctx.quadraticCurveTo(fl.ox - fl.w * 0.85, -fh * 0.48, fl.ox + sway, -fh);
                ctx.quadraticCurveTo(fl.ox + fl.w * 0.85, -fh * 0.48, fl.ox + fl.w, 0);
                ctx.closePath();
                ctx.fill();
              });
              ctx.restore();

              // Rising #a3e635 eldritch embers
              for (let i = 0; i < mpPerniciousEmbers.length; i++) {
                const eb = mpPerniciousEmbers[i];
                eb.x += eb.vx + Math.sin(mpTime * 2.5 + i) * 0.25;
                eb.y += eb.vy * (1 + dm * 0.8);
                eb.life -= eb.decay;
                if (eb.life <= 0) {
                  mpPerniciousEmbers[i] = spawnPerniciousEmber(fireX, fireY);
                  continue;
                }
                ctx.fillStyle = `rgba(190, 242, 100, ${eb.life * 0.88})`;
                ctx.beginPath();
                ctx.arc(eb.x, eb.y, eb.size * eb.life, 0, Math.PI * 2);
                ctx.fill();
              }

              // 4. Ultimate Reactivity: Deity's Plaything summons a GIANT intensely glowing 𓋇 across the screen!
              if (dm > 0.01) {
                const pulse = 0.88 + 0.12 * Math.sin(mpTime * 4.5);
                const burstR = Math.min(w, h) * 0.48 * (0.92 + 0.08 * pulse);
                const dg = ctx.createRadialGradient(cx, cy, 12, cx, cy, burstR);
                dg.addColorStop(0, `rgba(247, 254, 231, ${0.52 * dm * pulse})`);
                dg.addColorStop(0.32, `rgba(163, 230, 53, ${0.42 * dm * pulse})`);
                dg.addColorStop(0.72, `rgba(77, 124, 15, ${0.14 * dm})`);
                dg.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = dg;
                ctx.fillRect(0, 0, w, h);

                ctx.save();
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                const giantSize = Math.round(Math.min(w, h) * 0.62);
                ctx.font = `700 ${giantSize}px "Segoe UI Historic", "Noto Sans Egyptian Hieroglyphs", serif`;
                ctx.shadowColor = '#a3e635';
                ctx.shadowBlur = 55 * dm;
                ctx.fillStyle = `rgba(236, 252, 203, ${0.88 * dm * pulse})`;
                ctx.fillText('𓋇', cx, cy);
                ctx.strokeStyle = `rgba(163, 230, 53, ${0.95 * dm})`;
                ctx.lineWidth = 3;
                ctx.strokeText('𓋇', cx, cy);
                ctx.restore();
              }
            } else if (activeMP === 'insignia') {
              // BIBU'S LAIR: Reference palette (#F2C230, #F2921D, #F24F13, #8082A6, #46334F)
              // Two club-style swinging searchlights on left & right, meandering paw prints;
              // after MEGA MIKMIK! (bibuUltTurns > 0), paw prints speed up & searchlights fire white stars + dog bones!
              const w = canvas.width;
              const h = canvas.height;
              const isUlt = Boolean(mpFX && mpFX.bibuUltTurns > 0);
              const speedMul = isUlt ? 2.85 : 1.0;

              const haze = ctx.createRadialGradient(cx, h * 0.92, 20, cx, h * 0.85, Math.max(w, h) * 0.72);
              haze.addColorStop(0, isUlt ? 'rgba(242, 146, 29, 0.34)' : 'rgba(242, 79, 19, 0.22)');
              haze.addColorStop(0.45, 'rgba(128, 130, 166, 0.14)');
              haze.addColorStop(1, 'rgba(70, 51, 79, 0)');
              ctx.fillStyle = haze;
              ctx.fillRect(0, 0, w, h);

              const leftBase = { x: w * 0.11, y: h + 18 };
              const rightBase = { x: w * 0.89, y: h + 18 };
              const swingL = -Math.PI / 2 + Math.sin(mpTime * (isUlt ? 1.7 : 0.72)) * 0.34 + 0.12;
              const swingR = -Math.PI / 2 + Math.sin(mpTime * (isUlt ? 1.85 : 0.78) + 2.1) * 0.34 - 0.12;
              const beamLen = Math.hypot(w, h) * 1.05;
              const beamHalfSpread = 0.14;

              [
                { base: leftBase, ang: swingL, c1: 'rgba(242, 194, 48, 0.26)', c2: 'rgba(242, 146, 29, 0.08)' },
                { base: rightBase, ang: swingR, c1: 'rgba(242, 146, 29, 0.25)', c2: 'rgba(242, 79, 19, 0.08)' }
              ].forEach(sl => {
                ctx.save();
                const ex = sl.base.x + Math.cos(sl.ang) * beamLen;
                const ey = sl.base.y + Math.sin(sl.ang) * beamLen;
                const grad = ctx.createLinearGradient(sl.base.x, sl.base.y, ex, ey);
                grad.addColorStop(0, isUlt ? 'rgba(255, 245, 200, 0.42)' : sl.c1);
                grad.addColorStop(0.48, sl.c2);
                grad.addColorStop(1, 'rgba(70, 51, 79, 0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(sl.base.x, sl.base.y);
                ctx.lineTo(sl.base.x + Math.cos(sl.ang - beamHalfSpread) * beamLen, sl.base.y + Math.sin(sl.ang - beamHalfSpread) * beamLen);
                ctx.lineTo(sl.base.x + Math.cos(sl.ang + beamHalfSpread) * beamLen, sl.base.y + Math.sin(sl.ang + beamHalfSpread) * beamLen);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
              });

              if (isUlt && mpBibuBeamProps.length < 34 && Math.random() < 0.35) {
                const useLeft = Math.random() < 0.5;
                const base = useLeft ? leftBase : rightBase;
                const baseAng = (useLeft ? swingL : swingR) + (Math.random() - 0.5) * 0.20;
                const spd = 3.4 + Math.random() * 3.8;
                mpBibuBeamProps.push({
                  x: base.x + Math.cos(baseAng) * 24,
                  y: base.y + Math.sin(baseAng) * 24,
                  vx: Math.cos(baseAng) * spd,
                  vy: Math.sin(baseAng) * spd,
                  isBone: Math.random() < 0.48,
                  size: 10 + Math.random() * 10,
                  rot: Math.random() * Math.PI * 2,
                  rotSpd: (Math.random() - 0.5) * 0.08,
                  life: 1.0,
                  decay: 0.0085
                });
              }
              for (let i = mpBibuBeamProps.length - 1; i >= 0; i--) {
                const bp = mpBibuBeamProps[i];
                bp.x += bp.vx;
                bp.y += bp.vy;
                bp.rot += bp.rotSpd;
                bp.life -= bp.decay;
                if (bp.life <= 0 || bp.y < -40) { mpBibuBeamProps.splice(i, 1); continue; }
                if (bp.isBone) {
                  drawCanvasDogBone(ctx, bp.x, bp.y, bp.size * 1.4, bp.rot, '#F2C230', bp.life * 0.92);
                } else {
                  ctx.save();
                  ctx.translate(bp.x, bp.y);
                  ctx.rotate(bp.rot);
                  ctx.fillStyle = `rgba(255, 255, 255, ${bp.life * 0.95})`;
                  ctx.shadowColor = '#F2C230';
                  ctx.shadowBlur = 10;
                  ctx.font = `700 ${Math.round(bp.size * 1.35)}px serif`;
                  ctx.textAlign = 'center';
                  ctx.textBaseline = 'middle';
                  ctx.fillText('★', 0, 0);
                  ctx.restore();
                }
              }

              if (mpBibuWalkers.length === 0) {
                mpBibuWalkers = Array.from({ length: 3 }, (_, idx) => ({
                  x: w * (0.2 + idx * 0.3),
                  y: h * (0.25 + idx * 0.22),
                  ang: Math.random() * Math.PI * 2,
                  turnRate: (Math.random() - 0.5) * 0.03,
                  stepDist: 0,
                  stepSide: 1,
                  color: ['#F2C230', '#F2921D', '#8082A6'][idx % 3]
                }));
              }
              mpBibuWalkers.forEach(wk => {
                wk.turnRate += (Math.random() - 0.5) * 0.008;
                wk.turnRate = Math.max(-0.045, Math.min(0.045, wk.turnRate));
                wk.ang += wk.turnRate * (isUlt ? 1.5 : 1);
                const step = 1.35 * speedMul;
                wk.x += Math.cos(wk.ang) * step;
                wk.y += Math.sin(wk.ang) * step;
                if (wk.x < 30) { wk.x = 30; wk.ang = Math.PI - wk.ang; }
                if (wk.x > w - 30) { wk.x = w - 30; wk.ang = Math.PI - wk.ang; }
                if (wk.y < 30) { wk.y = 30; wk.ang = -wk.ang; }
                if (wk.y > h - 30) { wk.y = h - 30; wk.ang = -wk.ang; }
                wk.stepDist += step;
                if (wk.stepDist >= 34) {
                  wk.stepDist = 0;
                  wk.stepSide *= -1;
                  const perp = wk.ang + Math.PI / 2;
                  mpBibuPaws.push({
                    x: wk.x + Math.cos(perp) * 8 * wk.stepSide,
                    y: wk.y + Math.sin(perp) * 8 * wk.stepSide,
                    ang: wk.ang + Math.PI / 2,
                    size: 16 + Math.random() * 6,
                    color: isUlt ? '#F2C230' : wk.color,
                    life: 1.0,
                    decay: isUlt ? 0.009 : 0.0048
                  });
                }
              });
              for (let i = mpBibuPaws.length - 1; i >= 0; i--) {
                const pw = mpBibuPaws[i];
                pw.life -= pw.decay;
                if (pw.life <= 0) { mpBibuPaws.splice(i, 1); continue; }
                drawCanvasPawPrint(ctx, pw.x, pw.y, pw.size, pw.ang, pw.color, Math.min(0.75, pw.life * 0.85));
              }
            } else if (activeMP === 'cadence') {
              // CADENCE CONSERVATORY: Central swinging metronome + 3 sound waves (Cyan = Virgil's Aria, Magenta = Dante's Fanfare, Yellow = Fugue & Misery)
              const w = canvas.width;
              const h = canvas.height;
              const pl = G && G.players ? G.players.player : null;
              const bufStr = pl && Array.isArray(pl.cadenceNotes) ? pl.cadenceNotes.join('') : '';
              const auras = (pl && pl.cadenceAuras) ? pl.cadenceAuras : {};
              const isAllUlt = Boolean(mpFX && mpFX.cadenceUltTurns > 0);

              const isWaveCharged = (key, seq) => {
                if (isAllUlt || (auras[key] || 0) > 0) return true;
                if (bufStr.length >= 3 && seq.startsWith(bufStr)) return true;
                return false;
              };

              const waves = [
                { key: 'aria',    seq: '♪♩♪𝅝', yFrac: 0.30, rgb: '34, 211, 238',  hex: '#22d3ee', phaseOff: 0.0 },
                { key: 'fanfare', seq: '♩♪♩♩', yFrac: 0.50, rgb: '232, 121, 249', hex: '#e879f9', phaseOff: 2.1 },
                { key: 'fugue',   seq: '𝅝♩♩♪', yFrac: 0.70, rgb: '250, 204, 21',  hex: '#facc15', phaseOff: 4.2 }
              ];

              waves.forEach(wv => {
                const hot = isWaveCharged(wv.key, wv.seq);
                const freq = hot ? 0.0155 : 0.0085;
                const speed = hot ? 5.6 : 1.55;
                const amp = hot ? 34 : 14;
                const baseY = h * wv.yFrac;

                ctx.save();
                ctx.beginPath();
                for (let x = 0; x <= w; x += 10) {
                  const env = 0.45 + 0.55 * Math.sin((x / w) * Math.PI);
                  const y = baseY
                    + Math.sin(x * freq + mpTime * speed + wv.phaseOff) * amp * env
                    + Math.sin(x * (freq * 2.1) - mpTime * (speed * 0.7)) * (amp * 0.28) * env;
                  if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                }
                ctx.strokeStyle = `rgba(${wv.rgb}, ${hot ? 0.88 : 0.34})`;
                ctx.lineWidth = hot ? 3.8 : 1.8;
                ctx.shadowColor = wv.hex;
                ctx.shadowBlur = hot ? 22 : 6;
                ctx.stroke();

                if (hot) {
                  ctx.strokeStyle = `rgba(255, 255, 255, 0.58)`;
                  ctx.lineWidth = 1.2;
                  ctx.stroke();
                }
                ctx.restore();
              });

              const metX = cx;
              const metBaseY = h * 0.74;
              const metH = Math.min(260, h * 0.36);
              const metTopW = metH * 0.16;
              const metBotW = metH * 0.42;
              ctx.save();
              ctx.beginPath();
              ctx.moveTo(metX - metTopW, metBaseY - metH);
              ctx.lineTo(metX + metTopW, metBaseY - metH);
              ctx.lineTo(metX + metBotW, metBaseY);
              ctx.lineTo(metX - metBotW, metBaseY);
              ctx.closePath();
              const bodyG = ctx.createLinearGradient(metX, metBaseY - metH, metX, metBaseY);
              bodyG.addColorStop(0, 'rgba(64, 24, 78, 0.55)');
              bodyG.addColorStop(1, 'rgba(18, 8, 28, 0.78)');
              ctx.fillStyle = bodyG;
              ctx.strokeStyle = isAllUlt ? 'rgba(250, 204, 21, 0.85)' : 'rgba(232, 121, 249, 0.48)';
              ctx.lineWidth = 2;
              ctx.fill();
              ctx.stroke();

              ctx.strokeStyle = 'rgba(250, 232, 255, 0.28)';
              ctx.lineWidth = 1;
              for (let t = 1; t <= 6; t++) {
                const ty = metBaseY - metH * (0.22 + t * 0.105);
                ctx.beginPath();
                ctx.moveTo(metX - 10, ty);
                ctx.lineTo(metX + 10, ty);
                ctx.stroke();
              }

              const pivotY = metBaseY - metH * 0.14;
              const armLen = metH * 0.96;
              const tickFreq = isAllUlt ? 3.8 : 2.1;
              const swingAng = Math.sin(mpTime * tickFreq) * 0.52;
              const tipX = metX + Math.sin(swingAng) * armLen;
              const tipY = pivotY - Math.cos(swingAng) * armLen;
              ctx.strokeStyle = isAllUlt ? '#fef08a' : '#fae8ff';
              ctx.lineWidth = 3;
              ctx.lineCap = 'round';
              ctx.shadowColor = isAllUlt ? '#facc15' : '#e879f9';
              ctx.shadowBlur = isAllUlt ? 18 : 10;
              ctx.beginPath();
              ctx.moveTo(metX, pivotY);
              ctx.lineTo(tipX, tipY);
              ctx.stroke();

              const wx = metX + Math.sin(swingAng) * (armLen * 0.66);
              const wy = pivotY - Math.cos(swingAng) * (armLen * 0.66);
              ctx.save();
              ctx.translate(wx, wy);
              ctx.rotate(swingAng);
              ctx.fillStyle = isAllUlt ? '#facc15' : '#e879f9';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(-9, -7); ctx.lineTo(9, -7); ctx.lineTo(6, 7); ctx.lineTo(-6, 7);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
              ctx.restore();
            } else if (activeMP === 'architects_study') {
              // SECRET MIND PALACE: THE ARCHITECT'S STUDY
              // Deeper twilight sky (plunges very dark when Eclipse is active), horizontal carved stone arches
              // crossing midway above the emerald velvet chair, towering shelves, glowing lanterns, and closed flying books.
              const isLanternFlare = Boolean(mpFX && mpFX.studyLanternTurns > 0);
              const isEclipseDark = isAnyEclipseActiveOnBoard();
              mpStudyLanternMix += ((isLanternFlare ? 1 : 0) - mpStudyLanternMix) * 0.06;
              mpStudyEclipseMix += ((isEclipseDark ? 1 : 0) - mpStudyEclipseMix) * 0.05;
              const lm = mpStudyLanternMix;
              const em = mpStudyEclipseMix;
              const w = canvas.width;
              const h = canvas.height;

              // 1. Deeper twilight sky overhead (fades to near-pitch darkness during Eclipse)
              const skyAlpha = Math.max(0.05, 1 - em * 0.90);
              const skyGlow = ctx.createRadialGradient(cx, h * 0.14, 16, cx, h * 0.24, Math.max(w, h) * 0.58);
              skyGlow.addColorStop(0, `rgba(218, 152, 138, ${(0.17 + lm * 0.08) * skyAlpha})`);
              skyGlow.addColorStop(0.38, `rgba(104, 62, 114, ${0.14 * skyAlpha})`);
              skyGlow.addColorStop(0.75, `rgba(28, 20, 48, ${0.10 * skyAlpha})`);
              skyGlow.addColorStop(1, 'rgba(6, 5, 12, 0)');
              ctx.fillStyle = skyGlow;
              ctx.fillRect(0, 0, w, h * 0.72);

              // Eclipse deep shadow veil plunging the library sky into stark darkness
              if (em > 0.01) {
                ctx.fillStyle = `rgba(2, 2, 7, ${em * 0.80})`;
                ctx.fillRect(0, 0, w, h);
              }

              // Evening stars in the upper skylight (shine brighter during Eclipse!)
              for (let s = 0; s < 30; s++) {
                const sx = ((s * 179 + 31) % 80 + 10) / 100 * w;
                const sy = ((s * 53 + 11) % 34 + 3) / 100 * h;
                const tw = (0.28 + 0.42 * Math.sin(mpTime * 1.4 + s)) * (1 + em * 0.45);
                ctx.fillStyle = `rgba(255, 241, 214, ${Math.min(1, tw)})`;
                ctx.beginPath();
                ctx.arc(sx, sy, 1.0 + (s % 2) * 0.65, 0, Math.PI * 2);
                ctx.fill();
              }
              for (let c = 0; c < 4; c++) {
                const clx = (((c * 310) + mpTime * (6 + c * 2)) % (w + 320)) - 160;
                const cly = h * (0.10 + c * 0.055);
                const cg = ctx.createRadialGradient(clx, cly, 10, clx, cly, 160);
                cg.addColorStop(0, `rgba(198, 146, 138, ${0.09 * skyAlpha})`);
                cg.addColorStop(0.6, `rgba(98, 66, 116, ${0.05 * skyAlpha})`);
                cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = cg;
                ctx.beginPath();
                ctx.ellipse(clx, cly, 175, 42, 0, 0, Math.PI * 2);
                ctx.fill();
              }

              // 2. Horizontal Row of Carved Stone Arches Crossing Midway Above the Chair & Sky + Towering Bookshelves
              const shelfW = Math.min(132, w * 0.115);
              ctx.save();
              const spanStart = shelfW - 4;
              const spanW = w - (shelfW - 4) * 2;
              const archCount = 5;
              const bayW = spanW / archCount;
              const archTopY = h * 0.36;
              const archSpringY = h * 0.47;
              const pillarBaseY = h * 0.96;

              // Stone arcade spandrel wall & horizontal stone beam crossing midway
              ctx.fillStyle = `rgba(${Math.round(30 - em * 16)}, ${Math.round(25 - em * 14)}, ${Math.round(34 - em * 14)}, 0.72)`;
              ctx.beginPath();
              ctx.rect(spanStart, archTopY, spanW, archSpringY - archTopY + 8);
              for (let a = 0; a < archCount; a++) {
                const acx = spanStart + (a + 0.5) * bayW;
                const aRx = bayW * 0.41;
                const aRy = (archSpringY - archTopY) * 0.88;
                ctx.moveTo(acx + aRx, archSpringY + 8);
                ctx.ellipse(acx, archSpringY + 8, aRx, aRy, 0, 0, Math.PI, true);
              }
              ctx.fill('evenodd');

              // Horizontal stone cornice molding & carved arch rims
              ctx.strokeStyle = `rgba(186, 168, 146, ${0.34 - em * 0.14 + lm * 0.18})`;
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.moveTo(spanStart, archTopY);
              ctx.lineTo(spanStart + spanW, archTopY);
              ctx.moveTo(spanStart, archTopY + 6);
              ctx.lineTo(spanStart + spanW, archTopY + 6);
              ctx.stroke();

              // Vertical stone piers descending behind the study + semicircular arch rings
              for (let a = 0; a <= archCount; a++) {
                const px = spanStart + a * bayW;
                if (a > 0 && a < archCount) {
                  ctx.fillStyle = `rgba(${Math.round(28 - em * 14)}, ${Math.round(23 - em * 12)}, ${Math.round(32 - em * 12)}, 0.58)`;
                  ctx.fillRect(px - 7, archSpringY + 4, 14, pillarBaseY - archSpringY);
                  ctx.strokeStyle = `rgba(186, 168, 146, ${0.22 - em * 0.08 + lm * 0.14})`;
                  ctx.lineWidth = 1.2;
                  ctx.strokeRect(px - 7, archSpringY + 4, 14, pillarBaseY - archSpringY);
                }
                if (a < archCount) {
                  const acx = spanStart + (a + 0.5) * bayW;
                  const aRx = bayW * 0.41;
                  const aRy = (archSpringY - archTopY) * 0.88;
                  ctx.strokeStyle = `rgba(212, 192, 160, ${0.36 - em * 0.14 + lm * 0.20})`;
                  ctx.lineWidth = 2.0;
                  ctx.beginPath();
                  ctx.ellipse(acx, archSpringY + 8, aRx, aRy, 0, Math.PI, Math.PI * 2);
                  ctx.stroke();
                }
              }

              // Left & Right towering wooden bookcases with warm book spines
              const spineColors = ['#6b2121', '#214d33', '#233b5c', '#5b3920', '#4c2b59', '#7a521f'];
              [0, w - shelfW].forEach((sx, sideIdx) => {
                ctx.fillStyle = 'rgba(20, 12, 10, 0.84)';
                ctx.fillRect(sx, 0, shelfW, h);
                ctx.strokeStyle = `rgba(180, 134, 78, ${0.32 + lm * 0.18})`;
                ctx.lineWidth = 2;
                ctx.strokeRect(sx, 0, shelfW, h);
                const rows = 9;
                const rowH = h / rows;
                for (let r = 0; r < rows; r++) {
                  const ry = r * rowH;
                  // Shelf plank
                  ctx.fillStyle = 'rgba(62, 37, 22, 0.9)';
                  ctx.fillRect(sx + 2, ry + rowH - 6, shelfW - 4, 5);
                  // Books on shelf
                  let bx = sx + 7;
                  let bIdx = 0;
                  while (bx < sx + shelfW - 14) {
                    const bw = 7 + ((r * 7 + bIdx * 5 + sideIdx * 3) % 7);
                    const bh = rowH * (0.58 + ((r * 3 + bIdx * 11) % 24) / 100);
                    ctx.fillStyle = spineColors[(r + bIdx + sideIdx * 2) % spineColors.length];
                    ctx.globalAlpha = 0.65;
                    ctx.fillRect(bx, ry + rowH - 6 - bh, bw, bh);
                    ctx.globalAlpha = 1;
                    // Subtle gilt spine line
                    ctx.fillStyle = 'rgba(243, 210, 130, 0.25)';
                    ctx.fillRect(bx + 1, ry + rowH - 6 - bh + 5, bw - 2, 1.2);
                    bx += bw + 2;
                    bIdx++;
                  }
                }
              });
              ctx.restore();

              // 3. Soft Emerald-Green Velvet Armchair in the Center of the Study
              const chairX = cx;
              const chairY = h * 0.72;
              const cs = Math.min(w, h) * 0.00115;
              ctx.save();
              ctx.translate(chairX, chairY);
              ctx.scale(cs, cs);
              // Soft warm floor halo beneath the velvet chair
              const rugGlow = ctx.createRadialGradient(0, 65, 12, 0, 65, 195);
              rugGlow.addColorStop(0, `rgba(250, 204, 107, ${0.18 + lm * 0.22})`);
              rugGlow.addColorStop(0.55, 'rgba(20, 83, 45, 0.12)');
              rugGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.fillStyle = rugGlow;
              ctx.beginPath();
              ctx.ellipse(0, 72, 190, 56, 0, 0, Math.PI * 2);
              ctx.fill();

              // Carved mahogany legs
              ctx.fillStyle = '#3b2114';
              ctx.fillRect(-72, 48, 12, 34);
              ctx.fillRect(60, 48, 12, 34);

              // High winged emerald-green velvet backrest
              const backGrad = ctx.createLinearGradient(0, -125, 0, 35);
              backGrad.addColorStop(0, '#276749');
              backGrad.addColorStop(0.55, '#194d36');
              backGrad.addColorStop(1, '#0e3022');
              ctx.fillStyle = backGrad;
              ctx.strokeStyle = `rgba(234, 179, 8, ${0.38 + lm * 0.35})`;
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(-64, 24);
              ctx.quadraticCurveTo(-84, -45, -72, -104);
              ctx.quadraticCurveTo(0, -138, 72, -104);
              ctx.quadraticCurveTo(84, -45, 64, 24);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // Subtle tufted velvet diamond dimples on backrest
              ctx.fillStyle = 'rgba(7, 24, 17, 0.45)';
              [[-28, -68], [28, -68], [0, -44], [-28, -20], [28, -20]].forEach(([tx, ty]) => {
                ctx.beginPath();
                ctx.arc(tx, ty, 3.2, 0, Math.PI * 2);
                ctx.fill();
              });

              // Plush seat cushion
              const seatGrad = ctx.createLinearGradient(0, 4, 0, 52);
              seatGrad.addColorStop(0, '#2f855a');
              seatGrad.addColorStop(1, '#143d2b');
              ctx.fillStyle = seatGrad;
              ctx.beginPath();
              ctx.roundRect(-78, 8, 156, 44, 16);
              ctx.fill();
              ctx.stroke();

              // Rolled velvet armrests (left & right)
              [-76, 76].forEach(ax => {
                ctx.fillStyle = '#1f5c40';
                ctx.beginPath();
                ctx.ellipse(ax, 12, 22, 34, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
              });
              ctx.restore();

              // 4. Warm Floating / Hanging Lanterns (Glow Brighter on Ultimate until end of next turn!)
              const lanterns = [
                { x: w * 0.20, y: h * 0.16, chain: h * 0.16, phase: 0.2, r: 10 },
                { x: w * 0.35, y: h * 0.12, chain: h * 0.12, phase: 1.5, r: 11 },
                { x: w * 0.50, y: h * 0.10, chain: h * 0.10, phase: 2.8, r: 12 },
                { x: w * 0.65, y: h * 0.12, chain: h * 0.12, phase: 4.0, r: 11 },
                { x: w * 0.80, y: h * 0.16, chain: h * 0.16, phase: 5.1, r: 10 },
                { x: w * 0.24, y: h * 0.44, chain: 0,        phase: 0.9, r: 8.5 },
                { x: w * 0.76, y: h * 0.44, chain: 0,        phase: 3.3, r: 8.5 }
              ];
              lanterns.forEach(lt => {
                const swayX = Math.sin(mpTime * 0.85 + lt.phase) * 7;
                const bobY = Math.cos(mpTime * 1.15 + lt.phase) * 4;
                const lx = lt.x + swayX;
                const ly = lt.y + bobY;
                const flicker = 0.9 + 0.1 * Math.sin(mpTime * 5.2 + lt.phase * 3);
                const glowRad = lt.r * (6.2 + lm * 7.5) * flicker;
                const halo = ctx.createRadialGradient(lx, ly, 2, lx, ly, glowRad);
                halo.addColorStop(0, `rgba(255, 250, 224, ${(0.88 + lm * 0.12) * flicker})`);
                halo.addColorStop(0.28, `rgba(251, 191, 36, ${(0.42 + lm * 0.44) * flicker})`);
                halo.addColorStop(0.62, `rgba(217, 119, 6, ${(0.14 + lm * 0.24) * flicker})`);
                halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = halo;
                ctx.beginPath();
                ctx.arc(lx, ly, glowRad, 0, Math.PI * 2);
                ctx.fill();

                if (lt.chain > 0) {
                  ctx.strokeStyle = 'rgba(201, 162, 82, 0.35)';
                  ctx.lineWidth = 1.2;
                  ctx.beginPath();
                  ctx.moveTo(lt.x, 0);
                  ctx.lineTo(lx, ly - lt.r);
                  ctx.stroke();
                }

                // Brass lantern frame + glowing glass core
                ctx.fillStyle = isLanternFlare ? '#fffbeb' : '#fde68a';
                ctx.strokeStyle = '#d97706';
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.roundRect(lx - lt.r * 0.62, ly - lt.r * 0.85, lt.r * 1.24, lt.r * 1.7, 4);
                ctx.fill();
                ctx.stroke();
              });

              // 5. Flying Books gliding from shelf to shelf, trailing luminous lines of the poem
              for (let i = 0; i < studyBooks.length; i++) {
                const bk = studyBooks[i];
                bk.prog += bk.speed;
                if (bk.prog >= 1) {
                  studyBooks[i] = spawnStudyBook(w, h, false);
                  continue;
                }
                const t = bk.prog;
                const inv = 1 - t;
                const midX = (bk.startX + bk.endX) / 2;
                const bx = inv * inv * bk.startX + 2 * inv * t * midX + t * t * bk.endX;
                const by = inv * inv * bk.startY + 2 * inv * t * bk.ctrlY + t * t * bk.endY;

                // Emit next word from the book's poem line as a floating fading trace
                const wordStep = 0.82 / Math.max(1, bk.words.length);
                if (bk.wordIdx < bk.words.length && t - bk.lastEmitProg >= wordStep && t > 0.06 && t < 0.92) {
                  bk.lastEmitProg = t;
                  studyTextTrails.push({
                    text: bk.words[bk.wordIdx++],
                    x: bx,
                    y: by + (Math.random() - 0.5) * 8,
                    vy: -0.14 - Math.random() * 0.10,
                    life: 1.0,
                    decay: 0.0038
                  });
                }

                // Draw sleek closed leather-bound book gliding from shelf to shelf
                const dir = bk.endX > bk.startX ? 1 : -1;
                const bob = Math.sin(mpTime * 2.4 + bk.flapPhase) * 2.2;
                ctx.save();
                ctx.translate(bx, by + bob);
                ctx.rotate(dir * (0.14 - t * 0.28));
                // Cream page edges along bottom/fore-edge
                ctx.fillStyle = 'rgba(254, 243, 199, 0.90)';
                ctx.beginPath();
                ctx.roundRect(-13, -4, 26, 11, 2);
                ctx.fill();
                // Closed leather cover
                ctx.fillStyle = bk.cover;
                ctx.strokeStyle = 'rgba(234, 179, 8, 0.72)';
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.roundRect(-14, -7, 27, 11, 2.5);
                ctx.fill();
                ctx.stroke();
                // Gilt spine rib markings
                ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
                ctx.lineWidth = 1.1;
                ctx.beginPath();
                ctx.moveTo(-9, -7); ctx.lineTo(-9, 4);
                ctx.moveTo(-5, -7); ctx.lineTo(-5, 4);
                ctx.restore();
              }

              // Render luminous fading cursive poem traces left behind by the flying books
              ctx.save();
              ctx.font = 'italic 600 15px "Cormorant Garamond", Georgia, serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              for (let i = studyTextTrails.length - 1; i >= 0; i--) {
                const tr = studyTextTrails[i];
                tr.y += tr.vy;
                tr.life -= tr.decay;
                if (tr.life <= 0) { studyTextTrails.splice(i, 1); continue; }
                const alpha = Math.sin(Math.min(1, tr.life) * Math.PI * 0.85) * (0.76 + lm * 0.22);
                ctx.fillStyle = `rgba(254, 240, 199, ${alpha})`;
                ctx.shadowColor = isLanternFlare ? '#facc15' : 'rgba(248, 198, 98, 0.85)';
                ctx.shadowBlur = isLanternFlare ? 12 : 7;
                ctx.fillText(tr.text, tr.x, tr.y);
              }
              ctx.restore();
            }
          }

          // 4. Luminous Start Screen Layer: Glowing Gold 4-Point Stars, Diagonal Gold Comets & Warm Dust
          const startEl = document.getElementById('start-screen');
          if (startEl && !startEl.classList.contains('hidden')) {
            // Warm celestial gold dust
            for (let i = 0; i < startGoldDust.length; i++) {
              const d = startGoldDust[i];
              d.phase += 0.02;
              d.x += d.vx + Math.sin(d.phase) * 0.18;
              d.y += d.vy;
              if (d.y < -16 || d.x < -20 || d.x > canvas.width + 20) {
                startGoldDust[i] = spawnStartGoldDust(false);
                continue;
              }
              ctx.fillStyle = `rgba(248, 198, 98, ${d.alpha * (0.65 + 0.35 * Math.sin(d.phase))})`;
              ctx.beginPath();
              ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
              ctx.fill();
            }

            // Glowing Gold 4-Point Stars
            for (const gs of startGoldStars) {
              gs.phase += gs.speed;
              const pulse = 0.55 + 0.45 * Math.sin(gs.phase);
              const arm = gs.r * (2.6 + pulse * 1.4);
              const halo = ctx.createRadialGradient(gs.x, gs.y, 0, gs.x, gs.y, arm * 1.15);
              halo.addColorStop(0, `rgba(255, 248, 220, ${0.42 * pulse})`);
              halo.addColorStop(0.45, `rgba(248, 198, 98, ${0.20 * pulse})`);
              halo.addColorStop(1, 'rgba(248, 198, 98, 0)');
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(gs.x, gs.y, arm * 1.15, 0, Math.PI * 2);
              ctx.fill();

              ctx.save();
              ctx.translate(gs.x, gs.y);
              ctx.fillStyle = `rgba(255, 244, 196, ${0.72 + 0.28 * pulse})`;
              ctx.beginPath();
              ctx.moveTo(0, -arm); ctx.lineTo(gs.r * 0.32, -gs.r * 0.32);
              ctx.lineTo(arm, 0); ctx.lineTo(gs.r * 0.32, gs.r * 0.32);
              ctx.lineTo(0, arm); ctx.lineTo(-gs.r * 0.32, gs.r * 0.32);
              ctx.lineTo(-arm, 0); ctx.lineTo(-gs.r * 0.32, -gs.r * 0.32);
              ctx.closePath();
              ctx.fill();
              ctx.restore();
            }

            // Slow Diagonal Gold-Tailed Comets
            if (startGoldComets.length < 3 && Math.random() < 0.014) {
              startGoldComets.push(spawnStartGoldComet());
            }
            for (let i = startGoldComets.length - 1; i >= 0; i--) {
              const cm = startGoldComets[i];
              cm.x += cm.vx;
              cm.y += cm.vy;
              cm.life -= cm.decay;
              if (cm.life <= 0 || cm.x > canvas.width + 160 || cm.y > canvas.height + 160) {
                startGoldComets.splice(i, 1);
                continue;
              }
              const mag = Math.hypot(cm.vx, cm.vy) || 1;
              const tx = cm.x - (cm.vx / mag) * cm.len;
              const ty = cm.y - (cm.vy / mag) * cm.len;
              const fade = Math.min(1, cm.life * 2.2);
              const grad = ctx.createLinearGradient(cm.x, cm.y, tx, ty);
              grad.addColorStop(0, `rgba(255, 248, 214, ${0.92 * fade})`);
              grad.addColorStop(0.3, `rgba(248, 198, 98, ${0.58 * fade})`);
              grad.addColorStop(1, 'rgba(201, 162, 82, 0)');
              ctx.strokeStyle = grad;
              ctx.lineWidth = cm.size * 1.15;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(cm.x, cm.y);
              ctx.lineTo(tx, ty);
              ctx.stroke();

              const headGlow = ctx.createRadialGradient(cm.x, cm.y, 0, cm.x, cm.y, cm.size * 4.5);
              headGlow.addColorStop(0, `rgba(255, 252, 232, ${0.95 * fade})`);
              headGlow.addColorStop(0.45, `rgba(248, 198, 98, ${0.42 * fade})`);
              headGlow.addColorStop(1, 'rgba(248, 198, 98, 0)');
              ctx.fillStyle = headGlow;
              ctx.beginPath();
              ctx.arc(cm.x, cm.y, cm.size * 4.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Animate Falling Leaves & Runes inside Yggdrasil Tree Constellation Map when visible
        const mapScreen = document.getElementById('yggdrasil-map-screen');
        const mapCanvas = document.getElementById('ygg-map-canvas');
        if (mapScreen && !mapScreen.classList.contains('hidden') && mapCanvas) {
          const rect = mapCanvas.parentElement.getBoundingClientRect();
          const mw = Math.max(300, Math.floor(rect.width));
          const mh = Math.max(300, Math.floor(rect.height));
          if (mapCanvas.width !== mw || mapCanvas.height !== mh) {
            mapCanvas.width = mw;
            mapCanvas.height = mh;
            mapParticles = Array.from({ length: 42 }, () => spawnYggParticle(mw, mh, true));
          }
          const mCtx = mapCanvas.getContext('2d');
          mCtx.clearRect(0, 0, mw, mh);
          drawYggParticles(mCtx, mapParticles, mw, mh, '');
        }

        // Animate Hyperspace Soyombo Speed Trails inside Gaze into the Iris Star Map when visible
        const irisMapScreen = document.getElementById('iris-map-screen');
        const irisMapCanvas = document.getElementById('iris-map-canvas');
        if (irisMapScreen && !irisMapScreen.classList.contains('hidden') && irisMapCanvas) {
          const rect = irisMapCanvas.parentElement.getBoundingClientRect();
          const iw = Math.max(300, Math.floor(rect.width));
          const ih = Math.max(260, Math.floor(rect.height));
          if (irisMapCanvas.width !== iw || irisMapCanvas.height !== ih) {
            irisMapCanvas.width = iw;
            irisMapCanvas.height = ih;
            irisWarpGlyphs = Array.from({ length: 34 }, () => spawnIrisWarpGlyph(iw, ih, true));
          }
          const targetWarp = irisMapGliding ? 1.0 : 0.0;
          irisWarpBoost += (targetWarp - irisWarpBoost) * (irisMapGliding ? 0.22 : 0.12);
          const iCtx = irisMapCanvas.getContext('2d');
          iCtx.clearRect(0, 0, iw, ih);
          drawIrisMandalaScene(iCtx, iw, ih, irisWarpGlyphs, {
            baseRad: Math.min(iw * 0.36, ih * 0.44),
            warpBoost: irisWarpBoost
          });

          // Harmonic Vessel: trails glowing musical notes behind the starship on the Star Map
          if ((apprenticeState.irisEquippedShip || 'astrolabe_skiff') === 'harmonic_vessel') {
            const shipEl = document.getElementById('iris-ship-marker');
            if (shipEl) {
              const sLeft = parseFloat(shipEl.style.left || '6') / 100 * iw;
              const sTop = parseFloat(shipEl.style.top || '50') / 100 * ih;
              harmonicNoteTimer++;
              if (harmonicNoteTimer % (irisMapGliding ? 5 : 16) === 0) {
                const nColors = ['#22d3ee', '#e879f9', '#facc15'];
                const nKind = Math.floor(Math.random() * 3);
                harmonicMapNotes.push({
                  kind: nKind,
                  color: nColors[nKind],
                  x: sLeft - 14,
                  y: sTop + (Math.random() - 0.5) * 18,
                  vx: -(0.75 + Math.random() * 0.75) * (irisMapGliding ? 2.4 : 1),
                  vy: (Math.random() - 0.5) * 0.4,
                  life: 1.0,
                  decay: 0.015
                });
              }
              for (let k = harmonicMapNotes.length - 1; k >= 0; k--) {
                const hn = harmonicMapNotes[k];
                hn.x += hn.vx;
                hn.y += hn.vy;
                hn.life -= hn.decay;
                if (hn.life <= 0) { harmonicMapNotes.splice(k, 1); continue; }
                iCtx.save();
                iCtx.globalAlpha = hn.life * 0.92;
                iCtx.fillStyle = hn.color;
                iCtx.strokeStyle = hn.color;
                iCtx.shadowColor = hn.color;
                iCtx.shadowBlur = 8;
                iCtx.translate(hn.x, hn.y);
                if (hn.kind === 2) {
                  iCtx.lineWidth = 1.6;
                  iCtx.beginPath(); iCtx.ellipse(0, 0, 4.2, 2.8, -0.25, 0, Math.PI * 2); iCtx.stroke();
                } else {
                  iCtx.beginPath(); iCtx.ellipse(-1.5, 3, 3.2, 2.2, -0.35, 0, Math.PI * 2); iCtx.fill();
                  iCtx.lineWidth = 1.6;
                  iCtx.beginPath(); iCtx.moveTo(1.2, 2.5); iCtx.lineTo(1.2, -6.5);
                  if (hn.kind === 0) { iCtx.quadraticCurveTo(5.2, -5.2, 4.8, -1.2); }
                  iCtx.stroke();
                }
                iCtx.restore();
              }
            }
          }

          // Secret Vessel: The Architect's Barge trails poetic Spanish words behind its magic carpet
          if ((apprenticeState.irisEquippedShip || 'astrolabe_skiff') === 'architects_barge') {
            const shipEl = document.getElementById('iris-ship-marker');
            if (shipEl) {
              const sLeft = parseFloat(shipEl.style.left || '6') / 100 * iw;
              const sTop = parseFloat(shipEl.style.top || '50') / 100 * ih;
              bargeWordTimer++;
              if (bargeWordTimer % (irisMapGliding ? 8 : 26) === 0) {
                const phrase = ARCHITECT_POEM_LINES[Math.floor(Math.random() * ARCHITECT_POEM_LINES.length)].split(' ');
                const word = phrase[Math.floor(Math.random() * phrase.length)];
                bargeMapWords.push({
                  text: word,
                  x: sLeft - 18,
                  y: sTop + (Math.random() - 0.5) * 16,
                  vx: -(0.55 + Math.random() * 0.65) * (irisMapGliding ? 2.4 : 1),
                  vy: (Math.random() - 0.5) * 0.25,
                  life: 1.0,
                  decay: 0.011
                });
              }
              iCtx.save();
              iCtx.font = 'italic 600 12px "Cormorant Garamond", Georgia, serif';
              iCtx.textAlign = 'right';
              iCtx.textBaseline = 'middle';
              for (let k = bargeMapWords.length - 1; k >= 0; k--) {
                const bw = bargeMapWords[k];
                bw.x += bw.vx;
                bw.y += bw.vy;
                bw.life -= bw.decay;
                if (bw.life <= 0) { bargeMapWords.splice(k, 1); continue; }
                iCtx.fillStyle = `rgba(254, 240, 199, ${bw.life * 0.85})`;
                iCtx.shadowColor = '#facc15';
                iCtx.shadowBlur = 7;
                iCtx.fillText(bw.text, bw.x, bw.y);
              }
              iCtx.restore();
            }
          }
        }

        // Animate softly glowing floating Tibetan lanterns behind Dzongkha & Observatory Draft (Booster Packs)
        [
          { screenId: 'iris-dzongkha-screen', canvasId: 'dzongkha-lantern-canvas' },
          { screenId: 'iris-draft-screen', canvasId: 'iris-draft-lantern-canvas' }
        ].forEach(({ screenId, canvasId }) => {
          const scr = document.getElementById(screenId);
          const lCan = document.getElementById(canvasId);
          if (scr && !scr.classList.contains('hidden') && lCan) {
            const lw = window.innerWidth;
            const lh = window.innerHeight;
            if (lCan.width !== lw || lCan.height !== lh) {
              lCan.width = lw;
              lCan.height = lh;
              tibetanLanterns = Array.from({ length: 28 }, () => spawnTibetanLantern(lw, lh, true));
            }
            const lCtx = lCan.getContext('2d');
            drawTibetanLanterns(lCtx, lw, lh);
          }
        });

        // Animate the Iris Arena Shifting Mandala background inside the Meditation Area (zero new art)
        const medScreen = document.getElementById('iris-meditation-screen');
        const medCanvas = document.getElementById('dzongkha-meditation-canvas');
        if (medScreen && !medScreen.classList.contains('hidden') && medCanvas) {
          const mw = window.innerWidth;
          const mh = window.innerHeight;
          if (medCanvas.width !== mw || medCanvas.height !== mh) {
            medCanvas.width = mw;
            medCanvas.height = mh;
          }
          const mCtx = medCanvas.getContext('2d');
          mCtx.clearRect(0, 0, mw, mh);
          drawIrisMandalaScene(mCtx, mw, mh, irisBattleGlyphs, {
            baseRad: Math.min(mw, mh) * 0.50,
            alphaBoost: 0.10,
            showSpheres: true,
            ultimate: false
          });
        }

        // Animate Polar Aurora Curtains, Drifting Clouds, Source Motes & Frontline Pulses in The Auroral Crown
        const aurScreen = document.getElementById('auroral-map-screen');
        const aurCanvas = document.getElementById('auroral-map-canvas');
        if (aurScreen && !aurScreen.classList.contains('hidden') && aurCanvas) {
          const rect = aurCanvas.parentElement.getBoundingClientRect();
          const aw = Math.max(300, Math.floor(rect.width));
          const ah = Math.max(260, Math.floor(rect.height));
          if (aurCanvas.width !== aw || aurCanvas.height !== ah) {
            aurCanvas.width = aw;
            aurCanvas.height = ah;
            initAuroralSkyAssets(aw, ah);
          }
          const aCtx = aurCanvas.getContext('2d');
          drawAuroralArchipelagoSky(aCtx, aw, ah);
        }

        requestAnimationFrame(frame);
      }
      frame();
    })();
