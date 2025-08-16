import { z } from "zod";

export const createComentarioSchema = z.object({
  conteudo: z.string().min(1, 'Conteúdo é obrigatório').max(1000, 'Conteúdo deve ter no máximo 1000 caracteres'),
  postId: z.string().min(1, 'PostId é obrigatório')
});

export const updateComentarioSchema = z.object({
  conteudo: z.string().min(1, 'Conteúdo é obrigatório').max(1000, 'Conteúdo deve ter no máximo 1000 caracteres').optional()
});