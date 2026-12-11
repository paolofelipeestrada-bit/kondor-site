import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Cada roteiro é um arquivo .md em src/content/roteiros/
const roteiros = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/roteiros' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    dataFim: z.coerce.date().optional(),
    saida: z.string().optional(),
    duracao: z.string().optional(),      // ex.: "3 noites", "bate-volta"
    pagamento: z.string().optional(),    // ex.: "Em até 4x sem juros no cartão"
    horario: z.string().optional(),
    preco: z.number().optional(),
    precoAPartirDe: z.boolean().default(false),
    categoria: z.enum(['passeio', 'caminhada', 'excursao', 'viagem']),
    inclui: z.array(z.string()).default([]),
    imagem: z.string().optional(),
    fotos: z.array(z.string()).optional(), // mais fotos, mostradas na galeria da página do roteiro
    situacao: z.enum(['abertas', 'ultimas', 'esgotado']).default('abertas'),
    destaque: z.boolean().default(false),
  }),
});

export const collections = { roteiros };
