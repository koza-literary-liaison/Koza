
/* KOZA LITERARY LIAISON — FESTIVE GOLDEN SNOW */

(() => {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  if (reducedMotion.matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'koza-christmas-canvas';

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  document.body.appendChild(canvas);

  let width = 0;
  let height = 0;
  let particles = [];

  const particleCount = Math.min(
    65,
    Math.floor(window.innerWidth / 20)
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
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      size: Math.random() * 2 + 0.7,
      speed: Math.random() * 0.55 + 0.2,
      drift: Math.random() * 0.35 - 0.175,
      opacity: Math.random() * 0.55 + 0.25,
      phase: Math.random() * Math.PI * 2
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
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.y += p.speed;
      p.x += p.drift;
      p.phase += 0.025;

      if (p.y > height + 10) {
        Object.assign(p, createParticle());
      }

      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const glow = p.opacity * (
        0.75 + Math.sin(p.phase) * 0.25
      );

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(225, 185, 105, ${glow})`;
      ctx.shadowBlur = 7;
      ctx.shadowColor = 'rgba(217, 169, 79, 0.6)';
      ctx.fill();
    });

    ctx.shadowBlur = 0;
    requestAnimationFrame(animate);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      ctx.clearRect(0, 0, width, height);
    }
  });

  window.addEventListener('resize', resize);

  init();
  animate();
})();
