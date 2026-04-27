// ===== ANIMATED BACKGROUND: Prolog resolution tree =====
const bgCanvas = document.getElementById('bg');
const bgCtx = bgCanvas.getContext('2d');
let W, H;
function resize() { W = bgCanvas.width = window.innerWidth; H = bgCanvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

// Nodes: represent terms in a resolution proof tree
const nodes = Array.from({length: 60}, () => ({
  x: Math.random() * W, y: Math.random() * H,
  vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.2,
  r: Math.random() * 2 + 0.8,
  phase: Math.random() * Math.PI * 2,
  type: Math.floor(Math.random() * 4), // 0=prolog(blue), 1=maude(gold), 2=limbo(purple), 3=dis(green)
  unified: false, unifyTimer: 0
}));

const colors = ['rgba(80,160,255,', 'rgba(224,192,80,', 'rgba(192,128,255,', 'rgba(80,220,120,'];

// Simulate unification events
setInterval(() => {
  const n = nodes[Math.floor(Math.random() * nodes.length)];
  n.unified = true; n.unifyTimer = 50;
}, 600);

function drawBg() {
  bgCtx.clearRect(0, 0, W, H);
  const t = Date.now() * 0.001;
  nodes.forEach(n => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
    if (n.unifyTimer > 0) n.unifyTimer--;
    else n.unified = false;
  });
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx*dx+dy*dy);
      if (dist < 130) {
        const alpha = (1 - dist/130) * 0.1;
        bgCtx.beginPath();
        bgCtx.moveTo(nodes[i].x, nodes[i].y);
        bgCtx.lineTo(nodes[j].x, nodes[j].y);
        bgCtx.strokeStyle = colors[0] + alpha + ')';
        bgCtx.lineWidth = 0.5;
        bgCtx.stroke();
      }
    }
  }
  nodes.forEach(n => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.5 + n.phase);
    const alpha = n.unified ? 0.85 : 0.2 + 0.25 * pulse;
    const radius = n.unified ? n.r * 3.5 : n.r * (0.8 + 0.4 * pulse);
    if (n.unified) {
      bgCtx.beginPath();
      bgCtx.arc(n.x, n.y, radius * 2, 0, Math.PI * 2);
      bgCtx.strokeStyle = colors[n.type] + '0.35)';
      bgCtx.lineWidth = 1;
      bgCtx.stroke();
    }
    bgCtx.beginPath();
    bgCtx.arc(n.x, n.y, radius, 0, Math.PI * 2);
    bgCtx.fillStyle = colors[n.type] + alpha + ')';
    bgCtx.fill();
  });
  requestAnimationFrame(drawBg);
}
drawBg();

// ===== PROLOG QUERY ANIMATION =====
const queries = [
  '?- valid_morphogenesis(avatar, add_cortex(X)).',
  'X = receptor_site(p7, dopamine_bus).',
  'true.',
  '',
  '?- conserves_symmetry(su3, su3).',
  'true.',
  '',
  '?- prime_power_chain(p(2)^3 * p(3)^2).',
  'true.',
  '',
  '?- polynomial_remainder(x^2 + 3*x + 2).',
  'true.  % REJECTED — Maude will not fire',
  '',
];
let qi = 0, ci = 0;
const pqText = document.getElementById('pqText');
function typeQuery() {
  if (!pqText) return;
  const q = queries[qi % queries.length];
  if (ci < q.length) {
    pqText.textContent = q.slice(0, ++ci);
    setTimeout(typeQuery, ci === q.length ? 1200 : 45);
  } else {
    ci = 0; qi++;
    pqText.textContent = '';
    setTimeout(typeQuery, 300);
  }
}
setTimeout(typeQuery, 1200);

// ===== PHASE RING CANVAS =====
const phaseCanvas = document.getElementById('phaseRing');
if (phaseCanvas) {
  const pc = phaseCanvas.getContext('2d');
  const cx = 210, cy = 210, R = 140, nodeR = 22;
  const langs = [
    { angle: -Math.PI/2, color: '#50a0ff', label: 'Prolog', phase: '0°' },
    { angle: -Math.PI/2 + 2*Math.PI/3, color: '#e0c050', label: 'Maude', phase: '120°' },
    { angle: -Math.PI/2 + 4*Math.PI/3, color: '#c080ff', label: 'Limbo', phase: '240°' },
  ];
  function drawPhaseRing() {
    pc.clearRect(0, 0, 420, 420);
    const t = Date.now() * 0.001;
    // Outer ring
    pc.beginPath();
    pc.arc(cx, cy, R, 0, Math.PI*2);
    pc.strokeStyle = 'rgba(80,160,255,0.1)';
    pc.lineWidth = 1;
    pc.stroke();
    // Connecting lines
    for (let i = 0; i < langs.length; i++) {
      for (let j = i+1; j < langs.length; j++) {
        const ax = cx + R * Math.cos(langs[i].angle), ay = cy + R * Math.sin(langs[i].angle);
        const bx = cx + R * Math.cos(langs[j].angle), by = cy + R * Math.sin(langs[j].angle);
        const pulse = 0.3 + 0.2 * Math.sin(t * 1.2 + i);
        pc.beginPath();
        pc.moveTo(ax, ay); pc.lineTo(bx, by);
        pc.strokeStyle = `rgba(80,160,255,${pulse})`;
        pc.lineWidth = 1;
        pc.stroke();
      }
    }
    // Orbiting signal particle
    const orbitAngle = t * 0.8;
    const px = cx + R * Math.cos(orbitAngle);
    const py = cy + R * Math.sin(orbitAngle);
    pc.beginPath();
    pc.arc(px, py, 4, 0, Math.PI*2);
    pc.fillStyle = 'rgba(80,160,255,0.7)';
    pc.fill();
    // Nodes
    langs.forEach((l, i) => {
      const nx = cx + R * Math.cos(l.angle);
      const ny = cy + R * Math.sin(l.angle);
      const pulse = 0.7 + 0.3 * Math.sin(t * 1.5 + i * 2.1);
      // Glow
      const grad = pc.createRadialGradient(nx, ny, 0, nx, ny, nodeR * 2);
      grad.addColorStop(0, l.color + '40');
      grad.addColorStop(1, l.color + '00');
      pc.beginPath(); pc.arc(nx, ny, nodeR * 2, 0, Math.PI*2);
      pc.fillStyle = grad; pc.fill();
      // Node
      pc.beginPath(); pc.arc(nx, ny, nodeR * pulse, 0, Math.PI*2);
      pc.fillStyle = l.color + '22';
      pc.strokeStyle = l.color;
      pc.lineWidth = 1.5;
      pc.fill(); pc.stroke();
      // Phase label
      pc.fillStyle = l.color;
      pc.font = 'bold 11px JetBrains Mono, monospace';
      pc.textAlign = 'center';
      pc.fillText(l.phase, nx, ny - 4);
      pc.font = '10px Inter, sans-serif';
      pc.fillText(l.label, nx, ny + 8);
    });
    // Center: DTE
    pc.beginPath(); pc.arc(cx, cy, 18, 0, Math.PI*2);
    pc.fillStyle = 'rgba(255,128,96,0.15)';
    pc.strokeStyle = 'rgba(255,128,96,0.5)';
    pc.lineWidth = 1.5;
    pc.fill(); pc.stroke();
    pc.fillStyle = '#ff8060';
    pc.font = 'bold 9px Inter, sans-serif';
    pc.textAlign = 'center';
    pc.fillText('Echo', cx, cy + 3);
    requestAnimationFrame(drawPhaseRing);
  }
  drawPhaseRing();
}

// ===== UNIFICATION ANIMATION =====
const unifResult = document.getElementById('unifResult');
const unifStates = [
  'searching for unifier...',
  'trying X = dopamine-bus...',
  'checking lie_group constraint...',
  'checking prime_power_chain...',
  '✓ σ = {X→dopamine-bus, Y→serotonin-ch}',
];
let us = 0;
setInterval(() => {
  if (unifResult) {
    unifResult.textContent = unifStates[us % unifStates.length];
    if (us % unifStates.length === unifStates.length - 1) {
      unifResult.style.color = '#50dc78';
    } else {
      unifResult.style.color = '';
    }
    us++;
  }
}, 1100);

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.07 });
document.querySelectorAll('.section,.tg-card,.prl,.pf-step,.ss-card,.ref-item,.lie-table,.unif-diagram,.stack-diagram').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
