{
  const r = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .2 });
  document.querySelectorAll('.reveal').forEach(s => io.observe(s));
  const w = document.querySelector('.capwrap'), t = document.querySelector('.tilt');
  if (w && t && !r) {
    w.addEventListener('mousemove', e => { const b = w.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; t.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.03)`; });
    w.addEventListener('mouseleave', () => { t.style.transform = ''; });
  }
  const spiel = document.getElementById('spiel');
  if (spiel && !r) addEventListener('scroll', () => { spiel.style.setProperty('--py', (scrollY * .3) + 'px'); }, { passive: true });
  const cv = document.getElementById('dust');
  if (cv && !r) {
    const cx = cv.getContext('2d'); let W, H, P = [];
    const size = () => { const b = cv.parentElement.getBoundingClientRect(); W = cv.width = b.width; H = cv.height = b.height; };
    size(); addEventListener('resize', size);
    for (let i = 0; i < 70; i++) P.push({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 2.2, s: .02 + Math.random() * .06, a: Math.random() * 6.28, o: .25 + Math.random() * .5 });
    const tick = () => {
      cx.clearRect(0, 0, W, H);
      for (const p of P) {
        p.a += .01; p.y -= p.s / H * 6; p.x += Math.sin(p.a) * .0004;
        if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
        cx.beginPath(); cx.arc(p.x * W, p.y * H, p.r, 0, 6.283);
        cx.fillStyle = `rgba(255,248,220,${p.o * (.6 + .4 * Math.sin(p.a * 2))})`; cx.fill();
      }
      requestAnimationFrame(tick);
    };
    tick();
  }
}
