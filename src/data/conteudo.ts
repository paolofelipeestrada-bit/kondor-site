export const experiencias = [
  { icone: 'onibus', titulo: 'Passeios e bate-voltas', texto: 'Um dia inteiro de passeio, perto de casa: Vale do Taquari, Serra Gaúcha, Natal Luz, parques, vinícolas e cidades históricas.', categoria: 'passeio' },
  { icone: 'bota', titulo: 'Caminhadas e natureza', texto: 'Trilhas em meio à natureza, entre rios, cascatas e mirantes.', categoria: 'caminhada' },
  { icone: 'grupo', titulo: 'Excursões em grupo', texto: 'Praia, serra e destinos especiais de ônibus, com a turma toda junta e muita história para contar na volta.', categoria: 'excursao' },
  { icone: 'aviao', titulo: 'Nacionais e internacionais', texto: 'Viagens sob medida para o Brasil e o mundo, planejadas junto com você.', categoria: 'viagem' },
] as const;

export const diferenciais = [
  { icone: 'escudo', titulo: 'Registro no Cadastur', texto: 'Agências e guia de turismo registrados no Ministério do Turismo.' },
  { icone: 'coracao', titulo: 'Atendimento de perto', texto: 'Você fala direto com a equipe da Kondor, na loja ou no WhatsApp. Nada de call center.' },
  { icone: 'pin', titulo: 'Duas lojas no Vale', texto: 'Em Santa Clara do Sul e em Encantado. Passe para conversar com a gente.' },
  { icone: 'check', titulo: 'Tudo organizado', texto: 'Do primeiro contato até a volta para casa, cada detalhe fica com a gente.' },
];

export const inclusos = [
  { icone: 'onibus', texto: 'Transporte turístico' },
  { icone: 'bandeja', texto: 'Serviço de bordo' },
  { icone: 'ingresso', texto: 'Ingressos' },
  { icone: 'talheres', texto: 'Refeições' },
  { icone: 'cama', texto: 'Hospedagem' },
];

// Lugares que a Kondor já levou grupos (fontes: imprensa regional 2024–2025 e fotos das viagens no Drive)
export const lugares = [
  { nome: 'Caminhos de Pedra', local: 'Bento Gonçalves · RS', foto: '/fotos/lugares/caminhos-de-pedra.webp' },
  { nome: 'Parque Witeck', local: 'Novo Cabrais · RS', foto: '/fotos/roteiros/parque-witeck.webp' },
  { nome: 'Aqueduto de Candelária', local: 'Candelária · RS', foto: '/fotos/lugares/aqueduto-candelaria.webp' },
  { nome: 'Recanto Três Arroios', local: 'Santa Clara do Sul · RS', foto: '/fotos/lugares/recanto-tres-arroios.webp' },
  { nome: 'Igreja Matriz São Pedro', local: 'Encantado · RS', foto: '/fotos/lugares/igreja-matriz-encantado.webp' },
  { nome: 'Canasvieiras', local: 'Florianópolis · SC', foto: '/fotos/roteiros/canasvieiras.webp' },
  { nome: 'Divine Chocolates', local: 'Encantado · RS', foto: '/fotos/lugares/divine-chocolates.webp' },
];

export const passos = [
  { n: '01', titulo: 'Escolha', texto: 'Veja os próximos roteiros ou conte o que você sonha.' },
  { n: '02', titulo: 'Chame no WhatsApp', texto: 'Tire suas dúvidas e escolha a data.' },
  { n: '03', titulo: 'Garanta sua vaga', texto: 'Confirme a reserva e receba todas as informações da viagem.' },
  { n: '04', titulo: 'Viaje tranquilo', texto: 'Agora é só arrumar a mala e aproveitar.' },
];

export const categoriasNome: Record<string, string> = {
  passeio: 'Bate-volta',
  caminhada: 'Caminhada',
  excursao: 'Excursão',
  viagem: 'Nacionais e internacionais',
};

// Fotos reais das viagens da Kondor (pasta de fotos do Google Drive, dez/2026)
export const galeria = [
  { foto: '/fotos/galeria/cambara.webp', legenda: 'Cânions de Cambará do Sul', classe: 'sm:col-span-2 sm:row-span-2' },
  { foto: '/fotos/galeria/cristo-protetor.webp', legenda: 'Cristo Protetor, Encantado', classe: 'sm:col-span-2' },
  { foto: '/fotos/galeria/maria-fumaca.webp', legenda: 'Maria Fumaça, Serra Gaúcha', classe: '' },
  { foto: '/fotos/galeria/peru.webp', legenda: 'Machu Picchu, Peru', classe: '' },
  { foto: '/fotos/galeria/rio-do-boi.webp', legenda: 'Trilha do Rio do Boi', classe: 'sm:row-span-2' },
  { foto: '/fotos/galeria/urubici.webp', legenda: 'Urubici, Serra Catarinense', classe: 'sm:row-span-2' },
  { foto: '/fotos/galeria/foz.webp', legenda: 'Foz do Iguaçu', classe: '' },
  { foto: '/fotos/galeria/caminhada.webp', legenda: 'Caminhada no interior', classe: '' },
  { foto: '/fotos/galeria/loja-encantado.webp', legenda: 'Loja nova em Encantado', classe: 'sm:col-span-2' },
];
