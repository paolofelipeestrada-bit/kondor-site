# Modelo de roteiro

Para cadastrar um roteiro manualmente, crie um arquivo em `src/content/roteiros/`,
por exemplo `tour-encantado-2027-03.md`, com este conteúdo:

```md
---
titulo: Tour por Encantado e Cristo Protetor
resumo: Uma tarde no Vale com a maior estátua de Jesus do Brasil, Lagoa da Garibaldi e chocolates.
data: 2027-03-20            # dia da saída (AAAA-MM-DD)
# dataFim: 2027-03-23       # só para viagens de mais de um dia
horario: "12h30"            # opcional
duracao: "Bate-volta"       # ex.: "3 noites", "5 dias"
saida: Santa Clara do Sul, com passagem por Lajeado   # opcional (deixe fora em viagens aéreas)
preco: 60
precoAPartirDe: false       # true mostra "A partir de". Sem preço, o site mostra "Consulte valores"
pagamento: "Em até 4x sem juros no cartão"   # opcional
categoria: passeio          # passeio | caminhada | excursao | viagem
inclui: ["Transporte turístico", "Serviço de bordo", "Guia Cadastur", "Ingressos"]
imagem: /fotos/roteiros/encantado.webp  # foto em public/fotos/roteiros/; depois rode python3 scripts/otimizar-fotos.py
situacao: abertas           # abertas | ultimas | esgotado
destaque: true
---
Texto livre descrevendo o passeio.
```

O roteiro some sozinho do site depois que a data passa. Para isso o site precisa
ser reconstruído uma vez por dia (vamos configurar na hospedagem).
