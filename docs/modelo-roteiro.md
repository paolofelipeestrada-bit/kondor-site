# Modelo de roteiro

Para cadastrar um roteiro manualmente, crie um arquivo em `src/content/roteiros/`,
por exemplo `tour-encantado-2027-03.md`, com este conteúdo:

```md
---
titulo: Tour por Encantado e Cristo Protetor
resumo: Uma tarde no Vale com a maior estátua de Jesus do Brasil, Lagoa da Garibaldi e chocolates.
data: 2027-03-20            # dia da saída (AAAA-MM-DD)
# dataFim: 2027-03-23       # só para viagens de mais de um dia
horario: "12h30"
saida: Santa Clara do Sul, com passagem por Lajeado
preco: 60
precoAPartirDe: false       # true mostra "A partir de"
categoria: passeio          # passeio | caminhada | excursao | viagem
inclui: ["Transporte turístico", "Serviço de bordo", "Guia Cadastur", "Ingressos"]
imagem: /fotos/encantado.jpg  # foto em public/fotos/
situacao: abertas           # abertas | ultimas | esgotado
destaque: true
---
Texto livre descrevendo o passeio.
```

O roteiro some sozinho do site depois que a data passa. Para isso o site precisa
ser reconstruído uma vez por dia (vamos configurar na hospedagem).
