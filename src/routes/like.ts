import { FastifyInstance } from 'fastify';
import { LikeController } from '../controllers/like';

export async function likeRoutes(fastify: FastifyInstance) {
  const likeController = new LikeController();
  // Rota pública
  fastify.get('/:id', likeController.findById.bind(likeController));

  // Rotas protegidas (requerem autenticação)
  fastify.register(async function (fastify) {
    fastify.addHook('onRequest', async (request, reply) => {
      try {
        await request.jwtVerify();
      } catch (err) {
        reply.send(err);
      }
    });

    fastify.post('/', likeController.create.bind(likeController));
    fastify.delete('/:id', likeController.delete.bind(likeController));
  });
}