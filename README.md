# Kondor Turismo · Site

Repositório do futuro site da **Kondor Turismo**, agência de viagens de **Santa Clara do Sul/RS (Vale do Taquari)**.

> No ar em https://kondorturismo.vercel.app/ (Astro + Tailwind). Roteiros cadastrados a partir do folheto "Viagens mensais 2026 e 2027".

## Como rodar o site

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site final em dist/
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Telefone, WhatsApp, endereço, CNPJ, Cadastur | `src/data/site.ts` |
| Textos das seções (experiências, diferenciais, lugares) | `src/data/conteudo.ts` |
| Roteiros (um arquivo por roteiro) | `src/content/roteiros/` (veja `docs/modelo-roteiro.md`) |
| Logo oficial | coloque `logo.svg`/`logo.png` (e `logo-branco.*`) em `src/assets/brand/`: o site troca sozinho |
| Cores e fontes | `src/styles/global.css` |

## Pendências do site
- [x] Logo oficial em arquivo
- [x] Fotos reais: pasta do Google Drive da Kondor (uma por destino). Fotos em `public/fotos/` (em `.webp`). Depois de adicionar fotos, rode `python3 scripts/otimizar-fotos.py` para gerar as versões menores
- [x] WhatsApp principal confirmado: (51) 9 9840-3734
- [x] Cadastur: agências 39.577.413/0001-79 e 61.050.272/0001-90 (o número é o CNPJ) · guia Cátia Kolling 21.785635.49-4
- [x] Loja de Encantado: Rua Padre Anchieta, 1327, Sala 1, Centro (Kondor Viagens Ltda)
- [ ] Renovar os Cadastur antes de vencer: agência Santa Clara 15/04/2027 · Kondor Viagens 31/07/2027 · guia 10/10/2027
- [ ] Fotos maiores para os roteiros que ainda usam a imagem do folheto (Bonito, Buenos Aires, Pinheira, Caldas Novas, China, Europa, Porto de Galinhas, Machadinho, Escandinávia, Curitiba, Caminhos da Imigração)
- [ ] Fotos da Figueira Centenária (Santa Clara do Sul) e da Lagoa da Garibaldi (Encantado): sem foto no Drive, saíram do carrossel "Por onde já passamos" até chegarem
- [ ] Hospedagem (Vercel) + domínio kondorturismo.com.br (com o Ivan)
- [x] Roteiros vencidos somem sozinhos: o navegador de quem visita esconde a viagem no dia seguinte à ida (`src/scripts/validade.ts`), e a página dela vira um aviso "Essa viagem já aconteceu"
- [ ] Reconstrução diária do site (opcional: só deixa o HTML em dia para o Google)
- [ ] Atualização automática dos roteiros (Instagram ou painel), a decidir com a Cátia

## Resumo da empresa

- **Nome:** Kondor Turismo (razão social: Catia Kolling e Serviços Ltda · CNPJ 39.577.413/0001-79, ativa)
- **Fundadora, diretora e guia:** Cátia Kolling. Professora, técnica em Guia de Turismo pelo Senac, com registro no Cadastur e mais de 15 anos no turismo.
- **História:** nasceu em Lajeado em 2018. Em 17/08/2022 inaugurou a sede em Santa Clara do Sul, onde é a **primeira agência de viagens da cidade**.
- **Endereço:** Rua Coronel José Diel, 485, Sala 01, Centro, Santa Clara do Sul/RS, CEP 95915-000
- **Contatos:** (51) 9 9840-3734 (Cátia) · (51) 9 9181-0260 (Kathieli) · (51) 9 8916-7180 (Marciane) · (51) 9 9343-1581 (loja de Encantado) · kondorturismo@gmail.com · Instagram [@kondorturismo](https://www.instagram.com/kondorturismo/)
- **O que faz:** viagens regionais, nacionais e internacionais; excursões em grupo; bate-voltas no Vale do Taquari (Encantado e o Cristo Protetor, por exemplo); caminhadas turísticas; turismo receptivo.
- **Frase da dona:** "As pessoas estão procurando o Vale. Cabe a nós, guias, transformar a visita em uma vivência."

## Arquivos da pesquisa

| Arquivo | Conteúdo |
|---|---|
| [pesquisa/01-dados-oficiais.md](pesquisa/01-dados-oficiais.md) | CNPJ, CNAEs, endereço, porte (Receita Federal) |
| [pesquisa/02-historia-e-equipe.md](pesquisa/02-historia-e-equipe.md) | Linha do tempo, Cátia Kolling, posicionamento |
| [pesquisa/03-servicos-e-roteiros.md](pesquisa/03-servicos-e-roteiros.md) | Serviços, roteiros já feitos, preços e inclusos |
| [pesquisa/04-contatos-e-redes.md](pesquisa/04-contatos-e-redes.md) | Telefones, redes sociais, domínio, tom de voz |
| [pesquisa/05-regiao-e-mercado.md](pesquisa/05-regiao-e-mercado.md) | Santa Clara do Sul, Vale do Taquari, público, concorrência |
| [pesquisa/06-homonimos.md](pesquisa/06-homonimos.md) | Empresas com nome parecido que não são a cliente |
| [pesquisa/07-lacunas-e-perguntas.md](pesquisa/07-lacunas-e-perguntas.md) | O que falta e perguntas para a cliente |
| [pesquisa/fontes.md](pesquisa/fontes.md) | Todas as fontes consultadas |
| [pesquisa/dados/](pesquisa/dados/) | Dados brutos (JSON do CNPJ) |
