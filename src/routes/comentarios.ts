import { FastifyInstance } from 'fastify';
import { ComentarioController } from '../controllers/comentarios';

export async function comentarioRoutes(fastify: FastifyInstance) {
  const comentarioController = new ComentarioController();
  // Rotas públicas
  fastify.get('/', comentarioController.findAll.bind(comentarioController));
  fastify.get('/:id', comentarioController.findById.bind(comentarioController));
  fastify.get('/:comentarioId/likes', comentarioController.findLikesByComentarioId.bind(comentarioController));

  // Rotas protegidas (requerem autenticação)
  fastify.register(async function (fastify) {
    fastify.addHook('onRequest', async (request, reply) => {
      try {
        await request.jwtVerify();
      } catch (err) {
        reply.send(err);
      }
    });

    fastify.post('/', comentarioController.create.bind(comentarioController));
    fastify.put('/:id', comentarioController.update.bind(comentarioController));
    fastify.delete('/:id', comentarioController.delete.bind(comentarioController));
  });
}