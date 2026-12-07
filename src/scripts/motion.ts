// Movimento do site: revelar ao rolar, parallax, contadores, menu e barra do celular.
// Roda de novo a cada troca de página (transições do Astro).
const reduz = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let controle: AbortController | null = null;

function iniciar() {
  controle?.abort();
  controle = new AbortController();
  const { signal } = controle;

  // Títulos: quebra em palavras que sobem de dentro de uma máscara
  document.querySelectorAll<HTMLElement>('main > section:not(:first-child) h2, main article h1').forEach((h) => {
    if (h.dataset.split) return;
    h.dataset.split = '1';
    let w = 0;
    const embrulhar = (conteudo: Node) => {
      const m = document.createElement('span'); m.className = 't-mask';
      const pal = document.createElement('span'); pal.className = 't-pal'; pal.style.setProperty('--w', String(w++));
      pal.append(conteudo); m.append(pal); return m;
    };
    [...h.childNodes].forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (n.textContent ?? '').split(/(\s+)/).forEach((parte) => {
          if (!parte) return;
          frag.append(/^\s+$/.test(parte) ? document.createTextNode(' ') : embrulhar(document.createTextNode(parte)));
        });
        n.replaceWith(frag);
      } else if (n instanceof HTMLElement && n.tagName !== 'BR') {
        n.replaceWith(embrulhar(n.cloneNode(true)));
      }
    });
    h.classList.add('reveal-titulo');
  });

  // Marca automaticamente títulos, textos, listas e cartões para aparecerem ao rolar,
  // em sequência (um depois do outro) dentro de cada seção.
  const alvos = 'h2, h3, p, li, article, blockquote, dl, iframe, .eyebrow, .btn, .btn-whats, .btn-outline, .btn-ghost, .btn-primary';
  document.querySelectorAll<HTMLElement>('main > section:not(:first-child), main article, footer').forEach((sec) => {
    let i = 0;
    sec.querySelectorAll<HTMLElement>(alvos).forEach((el) => {
      if (el.closest('.reveal, .reveal-titulo, .surgir, .marquee, nav, [data-sem-revelar]')) return;
      el.classList.add('reveal');
      if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', `${Math.min(i, 6) * 90}ms`);
      i++;
    });
  });

  // Revelar ao rolar
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  document.querySelectorAll('.reveal:not(.is-visible), .reveal-titulo:not(.is-visible)').forEach((el) => io.observe(el));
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
  const progresso = document.getElementById('progresso');
  const animar = reduz() ? [] : [...document.querySelectorAll<HTMLElement>('[data-expandir], [data-desenhar], [data-parallax], [data-faixa]')];

  // Inclinação 3D que segue o mouse (só em computador)
  if (window.matchMedia('(hover: hover)').matches && !reduz()) {
    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', `${x * 14}deg`); el.style.setProperty('--rx', `${-y * 14}deg`);
      }, { signal });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); }, { signal });
    });
  }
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
    const vh = window.innerHeight;
    for (const el of animar) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      if (el.dataset.expandir !== undefined || el.dataset.desenhar !== undefined) {
        const sp = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
        el.style.setProperty('--sp', sp.toFixed(3));
      }
      if (el.dataset.parallax) {
        const centro = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translateY(${(-centro * Number(el.dataset.parallax)).toFixed(1)}px)`;
      }
      if (el.dataset.faixa) {
        el.style.transform = `translateX(${((r.top - vh) * Number(el.dataset.faixa)).toFixed(1)}px)`;
      }
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progresso?.style.setProperty('--p', String(max > 0 ? y / max : 0));
    ultimo = y;
  };
  quadro();
  window.addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }, { passive: true, signal });
}

document.addEventListener('astro:page-load', iniciar);
