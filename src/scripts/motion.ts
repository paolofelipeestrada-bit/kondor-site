// Movimento do site: revelar ao rolar, parallax, contadores, menu e barra do celular.
// Roda de novo a cada troca de página (transições do Astro).
const reduz = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let controle: AbortController | null = null;

function iniciar() {
  controle?.abort();
  controle = new AbortController();
  const { signal } = controle;

  // Revelar ao rolar
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
  signal.addEventListener('abort', () => io.disconnect());

  // Contadores
  const fmt = new Intl.NumberFormat('pt-BR');
  const contadores = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      contadores.unobserve(el);
      const alvo = Number(el.dataset.contar); const suf = el.dataset.sufixo ?? '';
      if (reduz()) { el.textContent = fmt.format(alvo) + suf; continue; }
      const t0 = performance.now(), dur = 1600;
      const passo = (t: number) => {
        const k = Math.min(1, (t - t0) / dur); const v = Math.round(alvo * (1 - Math.pow(1 - k, 3)));
        el.textContent = fmt.format(v) + suf; if (k < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    }
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-contar]').forEach((el) => contadores.observe(el));
  signal.addEventListener('abort', () => contadores.disconnect());

  // Parallax + menu + barra do celular, num único listener de rolagem
  const camadas = reduz() ? [] : [...document.querySelectorAll<SVGGElement>('[data-depth]')];
  const topo = document.getElementById('topo');
  const flutuante = document.getElementById('whats-flutuante');
  let ultimo = window.scrollY, pedido = false;
  const quadro = () => {
    pedido = false;
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) for (const c of camadas) c.style.transform = `translateY(${y * Number(c.dataset.depth) * 0.9}px)`;
    if (topo) {
      topo.toggleAttribute('data-solido', y > 40);
      const descendo = y > ultimo && y > 300;
      if (!topo.hasAttribute('data-menu-aberto')) topo.toggleAttribute('data-escondido', descendo);
    }
    flutuante?.toggleAttribute('data-visivel', y > window.innerHeight * 0.6);
    ultimo = y;
  };
  quadro();
  window.addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }, { passive: true, signal });
}

document.addEventListener('astro:page-load', iniciar);
