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
    saida: z.string().default('Santa Clara do Sul, com passagem por Lajeado'),
    horario: z.string().optional(),
    preco: z.number().optional(),
    precoAPartirDe: z.boolean().default(false),
    categoria: z.enum(['passeio', 'caminhada', 'excursao', 'viagem']),
    inclui: z.array(z.string()).default([]),
    imagem: z.string().optional(),
    situacao: z.enum(['abertas', 'ultimas', 'esgotado']).default('abertas'),
    destaque: z.boolean().default(false),
  }),
});

export const collections = { roteiros };
