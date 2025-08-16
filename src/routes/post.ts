import { FastifyInstance } from 'fastify';
import { PostController } from '../controllers/post';

export async function postRoutes(fastify: FastifyInstance) {
  const postController = new PostController();
  // Rotas públicas
  fastify.get('/', postController.findAll.bind(postController));
  fastify.get('/:id', postController.findById.bind(postController));
  fastify.get('/:postId/likes', postController.findLikesByPostId.bind(postController));
  fastify.get('/:postId/comentarios', postController.findComentariosByPostId.bind(postController));

  // Rotas protegidas (requerem autenticação)
  fastify.register(async function (fastify) {
    fastify.addHook('onRequest', async (request, reply) => {
      try {
        await request.jwtVerify();
      } catch (err) {
        reply.send(err);
      }
    });

    fastify.post('/', postController.create.bind(postController));
    fastify.put('/:id', postController.update.bind(postController));
    fastify.delete('/:id', postController.delete.bind(postController));
  });
}