export const experiencias = [
  { icone: 'onibus', titulo: 'Passeios e bate-voltas', texto: 'Um dia inteiro de passeio, perto de casa: Vale do Taquari, Serra Gaúcha, Natal Luz, parques, vinícolas e cidades históricas.', categoria: 'passeio' },
  { icone: 'bota', titulo: 'Caminhadas e natureza', texto: 'Trilhas guiadas pelo interior, entre figueiras centenárias, cascatas e mirantes, com café colonial no final.', categoria: 'caminhada' },
  { icone: 'grupo', titulo: 'Excursões em grupo', texto: 'Praia, serra e destinos especiais de ônibus, com a turma toda junta e muita história para contar na volta.', categoria: 'excursao' },
  { icone: 'aviao', titulo: 'Nacionais e internacionais', texto: 'Viagens sob medida para o Brasil e o mundo, com o cuidado de quem planeja cada detalhe junto com você.', categoria: 'viagem' },
] as const;

export const diferenciais = [
  { icone: 'escudo', titulo: 'Guia Cadastur', texto: 'Guiamento profissional, com registro no Ministério do Turismo.' },
  { icone: 'coracao', titulo: 'Atendimento de perto', texto: 'Quem planeja a viagem é quem viaja com você. Nada de call center.' },
  { icone: 'pin', titulo: 'Duas lojas no Vale', texto: 'Em Santa Clara do Sul e em Encantado. Passe para um café e um dedo de prosa.' },
  { icone: 'check', titulo: 'Tudo organizado', texto: 'Do primeiro contato até a volta para casa, cada detalhe fica com a gente.' },
];

export const inclusos = [
  { icone: 'onibus', texto: 'Transporte turístico' },
  { icone: 'bandeja', texto: 'Serviço de bordo' },
  { icone: 'ingresso', texto: 'Ingressos' },
  { icone: 'talheres', texto: 'Refeições' },
  { icone: 'cama', texto: 'Hospedagem' },
];

// Lugares que a Kondor já levou grupos (fonte: imprensa regional 2024–2025)
export const lugares = [
  { nome: 'Cristo Protetor', local: 'Encantado · RS', detalhe: 'A maior estátua de Jesus do Brasil, com 43,5 m', foto: '/fotos/galeria/cristo-protetor.webp' },
  { nome: 'Caminhos de Pedra', local: 'Bento Gonçalves · RS', detalhe: 'Casarões de pedra dos imigrantes italianos', foto: '/fotos/lugares/caminhos-de-pedra.webp' },
  { nome: 'Parque Witeck', local: 'Novo Cabrais · RS', detalhe: '70 hectares com plantas dos cinco continentes', foto: '/fotos/roteiros/parque-witeck.webp' },
  { nome: 'Aqueduto de Candelária', local: 'Candelária · RS', detalhe: '79 arcos de pedra do século XIX', foto: '/fotos/lugares/aqueduto-candelaria.webp' },
  { nome: 'Recanto Três Arroios', local: 'Santa Clara do Sul · RS', detalhe: 'Cascata, fazendinha e passeio de carroça', foto: '/fotos/lugares/recanto-tres-arroios.webp' },
  { nome: 'Igreja Matriz São Pedro', local: 'Encantado · RS', detalhe: 'Onde fica o Memorial do Santo Sudário', foto: '/fotos/lugares/igreja-matriz-encantado.webp' },
  { nome: 'Canasvieiras', local: 'Florianópolis · SC', detalhe: 'Mar calmo e areia clara no norte da ilha', foto: '/fotos/roteiros/canasvieiras.webp' },
  { nome: 'Divine Chocolates', local: 'Encantado · RS', detalhe: 'Um final de passeio doce', foto: '/fotos/lugares/divine-chocolates.webp' },
];

export const passos = [
  { n: '01', titulo: 'Escolha', texto: 'Veja os próximos roteiros ou conte o que você sonha.' },
  { n: '02', titulo: 'Chame no WhatsApp', texto: 'Tire dúvidas direto com a gente, sem robô.' },
  { n: '03', titulo: 'Garanta sua vaga', texto: 'Confirme a reserva e receba todas as informações da viagem.' },
  { n: '04', titulo: 'Viaje tranquilo', texto: 'Agora é só arrumar a mala e aproveitar.' },
];

export const categoriasNome: Record<string, string> = {
  passeio: 'Bate-volta',
  caminhada: 'Caminhada',
  excursao: 'Excursão',
  viagem: 'Aéreos e internacionais',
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
