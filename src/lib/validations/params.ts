import { z } from "zod";

export const idParamSchema = z.object({
  id: z.string().min(1, 'ID é obrigatório')
});

export const userIdParamSchema = z.object({
  userId: z.string().min(1, 'User ID é obrigatório')
});

export const postIdParamSchema = z.object({
  postId: z.string().min(1, 'Post ID é obrigatório')
});

export const comentarioIdParamSchema = z.object({
  comentarioId: z.string().min(1, 'Comentário ID é obrigatório')
});