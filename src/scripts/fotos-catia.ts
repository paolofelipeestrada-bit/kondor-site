// Quadro da Cátia na página inicial: as fotos do ensaio vão se alternando (troca suave),
// só enquanto o quadro está na tela. Quem pediu menos movimento vê só a primeira.
let parar: (() => void) | null = null;

function iniciar() {
  parar?.();
  parar = null;
  const quadro = document.querySelector<HTMLElement>('[data-fotos-catia]');
  if (!quadro || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fotos = [...quadro.querySelectorAll<HTMLImageElement>('img')];
  if (fotos.length < 2) return;
  let atual = 0;
  let timer = 0;
  const trocar = () => {
    fotos[atual].classList.add('opacity-0');
    atual = (atual + 1) % fotos.length;
    fotos[atual].classList.remove('opacity-0');
  };
  const obs = new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (e.isIntersecting) timer = window.setInterval(trocar, 3500);
  });
  obs.observe(quadro);
  parar = () => { clearInterval(timer); obs.disconnect(); };
}
document.addEventListener('astro:page-load', iniciar);
document.addEventListener('astro:before-swap', () => { parar?.(); parar = null; });
