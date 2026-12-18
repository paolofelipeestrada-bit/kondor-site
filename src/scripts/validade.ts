// Esconde na hora as viagens que já saíram, sem esperar o site ser publicado de novo.
// A data de "hoje" é a do horário de Brasília; a viagem some no dia seguinte ao da ida.
function conferir() {
  const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  const passou = (el: HTMLElement) => (el.dataset.ida ?? '9999') < hoje;

  // Cards nas listas
  document.querySelectorAll<HTMLElement>('[data-ida]:not(article)').forEach((c) => c.classList.toggle('ja-foi', passou(c)));
  // Listas com limite (página inicial mostra só as 3 próximas que ainda valem)
  document.querySelectorAll<HTMLElement>('[data-limite]').forEach((lista) => {
    let n = Number(lista.dataset.limite);
    lista.querySelectorAll<HTMLElement>(':scope > [data-ida]').forEach((c) => { c.hidden = c.classList.contains('ja-foi') || n-- <= 0; });
    const vazio = lista.parentElement?.querySelector<HTMLElement>('[data-vazio]');
    if (vazio) vazio.hidden = n < Number(lista.dataset.limite);
  });
  // Página de um roteiro que já aconteceu: troca o botão de reserva por um aviso
  const pagina = document.querySelector<HTMLElement>('article[data-ida]');
  if (pagina && passou(pagina)) {
    pagina.querySelectorAll<HTMLElement>('[data-so-futuro]').forEach((e) => (e.hidden = true));
    pagina.querySelectorAll<HTMLElement>('[data-so-passado]').forEach((e) => (e.hidden = false));
  }
}
document.addEventListener('astro:page-load', conferir);
