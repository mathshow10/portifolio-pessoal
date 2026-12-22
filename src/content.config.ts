import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    // 'principal' = cartão grande em "Projetos"; 'outro' = cartão pequeno em "Outros projetos"
    categoria: z.enum(['principal', 'outro']).default('outro'),
    // Ordem de exibição (menor primeiro)
    ordem: z.number().default(99),
    // Texto curto do canto do cartão. Ex.: 'FEPI · Labs de Ferramentas Web'
    contexto: z.string().optional(),
    // Uma ou duas frases sobre o resultado (aparece em destaque)
    frase: z.string(),
    // O que foi feito, em tópicos (só nos cartões principais)
    destaques: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    repositorio: z.url().optional(),
    demo: z.url().optional(),
    // Texto do link de `demo`, para quando ele é o site de verdade
    textoDemo: z.string().default('Abrir a demonstração'),
    // Demonstração dentro do cartão: 'leitura-de-tela' (LeituraDeTela.astro) ou 'celular' (abre o link de `demo`)
    experimente: z.enum(['leitura-de-tela', 'celular']).optional(),
    // Capturas de tela (arquivos em public/). Só aparecem nos cartões principais.
    imagens: z
      .array(z.object({ src: z.string(), legenda: z.string(), largura: z.number(), altura: z.number() }))
      .default([]),
  }),
});

export const collections = { projetos };
