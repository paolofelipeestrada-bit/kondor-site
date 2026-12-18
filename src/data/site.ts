// Dados da empresa: edite aqui e o site inteiro atualiza.
export const site = {
  nome: 'Kondor Turismo',
  slogan: 'O amor por viajar virou Kondor.',
  descricao:
    'Agência de viagens com registro no Cadastur, em Santa Clara do Sul e Encantado (RS). Passeios no Vale do Taquari, caminhadas, excursões em grupo e viagens nacionais e internacionais.',
  // WhatsApp principal (confirmado com a família em 08/12/2026)
  whatsapp: '5551998403734',
  telefoneExibicao: '(51) 99840-3734',
  // Telefones da equipe (confirmados com a Cátia em 08/12/2026).
  // (51) 99276-1066 fica de fora até a nova pessoa ser contratada.
  telefones: [
    { numero: '(51) 99840-3734', nome: 'Cátia' },
    { numero: '(51) 99181-0260', nome: 'Kathieli' },
    { numero: '(51) 98916-7180', nome: 'Marciane' },
    { numero: '(51) 99343-1581', nome: 'Loja de Encantado' },
  ],
  // Vitrine da Kondor na operadora parceira (Cativa): pacotes com aéreo, resorts e cruzeiros, atualizados por eles
  vitrine: 'https://viajandocomdesconto.com/kondor-turismo/',
  email: 'kondorturismo@gmail.com',
  instagram: 'https://www.instagram.com/kondorturismo/',
  instagramUser: '@kondorturismo',
  facebook: 'https://www.facebook.com/KondorTurismo/',
  endereco: {
    rua: 'Rua Coronel José Diel, 485 · Sala 01',
    bairro: 'Centro',
    cidade: 'Santa Clara do Sul',
    uf: 'RS',
    cep: '95915-000',
  },
  cnpj: '39.577.413/0001-79',
  razaoSocial: 'Catia Kolling e Serviços Ltda',
  // Cadastur: o número de agência é o próprio CNPJ (certificados válidos até 2027)
  cadastur: '39.577.413/0001-79',
  guia: { nome: 'Cátia Kolling', cadastur: '21.785635.49-4' }, // Cadastur de guia, válido até 10/10/2027
  desde: 2018,
};

// Lojas físicas. Lojas sem rua preenchida ficam escondidas do site.
export const todasLojas = [
  {
    nome: 'Santa Clara do Sul',
    rua: 'Rua Coronel José Diel, 485 · Sala 01',
    bairro: 'Centro',
    cidade: 'Santa Clara do Sul',
    uf: 'RS',
    cep: '95915-000',
    telefone: '',
    razaoSocial: 'Catia Kolling e Serviços Ltda',
    cnpj: '39.577.413/0001-79', // também é o número do Cadastur (válido até 15/04/2027)
    principal: true,
  },
  {
    nome: 'Encantado',
    rua: 'Rua Padre Anchieta, 1327 · Sala 1',
    bairro: 'Centro',
    cidade: 'Encantado',
    uf: 'RS',
    cep: '95960-000',
    telefone: '(51) 99343-1581',
    razaoSocial: 'Kondor Viagens Ltda',
    cnpj: '61.050.272/0001-90', // também é o número do Cadastur (válido até 31/07/2027)
    principal: false,
  },
];
export const lojas = todasLojas.filter((l) => l.rua);
export const enderecoMaps = (l: (typeof todasLojas)[number]) =>
  `${l.rua.replace(' · ', ', ')}, ${l.bairro ? l.bairro + ', ' : ''}${l.cidade} - ${l.uf}${l.cep ? ', ' + l.cep : ''}`;

export function whatsappLink(mensagem = 'Olá, Kondor Turismo! Vim pelo site e gostaria de mais informações.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
