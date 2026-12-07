// Dados da empresa: edite aqui e o site inteiro atualiza.
export const site = {
  nome: 'Kondor Turismo',
  slogan: 'O amor por viajar virou Kondor.',
  descricao:
    'Agência de viagens em Santa Clara do Sul (RS). Passeios no Vale do Taquari, caminhadas, excursões em grupo e viagens nacionais e internacionais com guia Cadastur.',
  // TODO: confirmar com a Cátia qual é o WhatsApp principal
  whatsapp: '5551998403734',
  telefoneExibicao: '(51) 99840-3734',
  telefones: ['(51) 99840-3734', '(51) 99181-0260'],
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
  mapsQuery: 'Rua Coronel José Diel, 485, Santa Clara do Sul - RS, 95915-000',
  cnpj: '39.577.413/0001-79',
  razaoSocial: 'Catia Kolling e Serviços Ltda',
  cadastur: '', // TODO: número do Cadastur da agência
  desde: 2018,
};

export function whatsappLink(mensagem = 'Olá, Kondor Turismo! Vim pelo site e gostaria de mais informações.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
