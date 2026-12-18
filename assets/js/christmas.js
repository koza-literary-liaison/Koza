
/* KOZA LITERARY LIAISON — PREMIUM CHRISTMAS ANIMATION */

(() => {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  if (reducedMotion.matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'koza-christmas-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  document.body.appendChild(canvas);

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId;

  const particleCount = Math.min(
    150,
    Math.max(75, Math.floor(window.innerWidth / 9))
  );

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticle(randomY = false) {
    const golden = Math.random() > 0.84;

    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -15,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 1.1 + 0.35,
      drift: Math.random() * 0.8 - 0.4,
      opacity: Math.random() * 0.55 + 0.3,
      phase: Math.random() * Math.PI * 2,
      golden
    };
  }

  function init() {
    resize();
    particles = Array.from(
      { length: particleCount },
      () => createParticle(true)
    );
  }

  function animate() {
    if (document.hidden) {
      animationId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.y += p.speed;
      p.x += p.drift + Math.sin(p.phase) * 0.18;
      p.phase += 0.018;

      if (p.y > height + 15) {
        Object.assign(p, createParticle());
      }

      if (p.x < -15) p.x = width + 15;
      if (p.x > width + 15) p.x = -15;

      const glow = p.opacity * (
        0.65 + Math.sin(p.phase) * 0.35
      );

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

      ctx.fillStyle = p.golden
        ? `rgba(230, 185, 95, ${glow})`
        : `rgba(255, 255, 255, ${glow})`;

      ctx.shadowBlur = p.golden ? 14 : 5;
      ctx.shadowColor = p.golden
        ? 'rgba(217, 169, 79, 0.9)'
        : 'rgba(255, 255, 255, 0.7)';

      ctx.fill();
    });

    ctx.shadowBlur = 0;
    animationId = requestAnimationFrame(animate);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !animationId) {
      animationId = requestAnimationFrame(animate);
    }
  });

  window.addEventListener('resize', resize);

  init();
  animate();

  /* TWINKLING CHRISTMAS LIGHTS */

  const lights = document.createElement('div');
  lights.className = 'koza-xmas-lights';
  lights.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < 24; i++) {
    const bulb = document.createElement('span');
    bulb.className = 'koza-xmas-bulb';
    bulb.style.setProperty('--delay', `${Math.random() * 3}s`);
    bulb.style.setProperty('--hue', i % 3 === 0 ? '#d9a94f' :
      i % 3 === 1 ? '#a9232d' : '#dcebdc');
    lights.appendChild(bulb);
  }

  document.body.appendChild(lights);
})();
