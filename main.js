/* =============================================
   UNIVERSO EDUCATIVO — JAVASCRIPT
   ============================================= */

// ---- STARFIELD CANVAS ----
(function () {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');

  let W, H, stars = [], nebulae = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function initStars() {
    stars = [];
    nebulae = [];

    // Stars
    const count = Math.floor((W * H) / 3500);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.2,
        a: Math.random(),
        speed: Math.random() * 0.0008 + 0.0003,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Nebula blobs
    const nebulaColors = [
      'rgba(74,158,255,',
      'rgba(155,93,229,',
      'rgba(0,229,255,',
      'rgba(199,125,255,'
    ];
    for (let i = 0; i < 6; i++) {
      nebulae.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 200 + 100,
        color: nebulaColors[Math.floor(Math.random() * nebulaColors.length)],
        a: Math.random() * 0.04 + 0.015
      });
    }
  }

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Nebulae
    nebulae.forEach(n => {
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
      g.addColorStop(0, n.color + n.a + ')');
      g.addColorStop(1, n.color + '0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Stars
    t += 0.016;
    stars.forEach(s => {
      const alpha = s.a * (0.5 + 0.5 * Math.sin(t * s.speed * 300 + s.phase));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); initStars(); });
  resize();
  initStars();
  draw();
})();


// ---- REVEAL ON SCROLL ----
(function () {
  const items = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Staggered delay based on sibling index
          const siblings = [...entry.target.parentElement.children];
          const idx = siblings.indexOf(entry.target);
          const delay = Math.min(idx * 80, 400);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach(el => observer.observe(el));
})();


// ---- SMOOTH ACTIVE SECTION HIGHLIGHT ----
(function () {
  const sections = document.querySelectorAll('.section');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Could be used for nav highlighting if added later
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach(s => observer.observe(s));
})();


// ---- PLANET DOT PARALLAX ON HOVER ----
(function () {
  const strip = document.querySelector('.planets-strip__row');
  if (!strip) return;

  strip.addEventListener('mousemove', (e) => {
    const rect = strip.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const dx = (e.clientX - cx) / rect.width;

    document.querySelectorAll('.planet-dot').forEach((dot, i) => {
      const factor = (i - 3.5) * 0.5;
      dot.style.transform = `translateX(${dx * factor * 6}px)`;
    });
  });

  strip.addEventListener('mouseleave', () => {
    document.querySelectorAll('.planet-dot').forEach(dot => {
      dot.style.transform = 'translateX(0)';
    });
  });
})();
