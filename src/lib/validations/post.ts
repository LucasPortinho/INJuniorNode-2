import { z } from "zod";

export const createPostSchema = z.object({
  titulo: z.string().min(1, 'Título é obrigatório').max(200, 'Título deve ter no máximo 200 caracteres'),
  conteudo: z.string().min(1, 'Conteúdo é obrigatório').max(5000, 'Conteúdo deve ter no máximo 5000 caracteres')
});

export const updatePostSchema = z.object({
  titulo: z.string().min(1, 'Título é obrigatório').max(200, 'Título deve ter no máximo 200 caracteres').optional(),
  conteudo: z.string().min(1, 'Conteúdo é obrigatório').max(5000, 'Conteúdo deve ter no máximo 5000 caracteres').optional()
});
