import { z } from "zod";

export const createLikeSchema = z.object({
  postId: z.string().optional(),
  comentarioId: z.string().optional()
}).refine((data) => {
  return (data.postId && !data.comentarioId) || (!data.postId && data.comentarioId);
}, {
  message: 'Like deve ser para um post OU um comentário, não ambos'
});