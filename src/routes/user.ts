import { FastifyInstance } from 'fastify';
import { UserController } from '../controllers/user';

export async function userRoutes(fastify: FastifyInstance) {
  const userController = new UserController();
  // Rotas públicas
  fastify.get('/', userController.findAll.bind(userController));
  fastify.get('/:id', userController.findById.bind(userController));
  fastify.get('/:userId/posts', userController.findPostsByUserId.bind(userController));
  fastify.get('/:userId/likes', userController.findLikesByUserId.bind(userController));
  fastify.get('/:userId/comentarios', userController.findComentariosByUserId.bind(userController));
  
  // Rotas protegidas (requerem autenticação)
  fastify.register(async function (fastify) {
    fastify.addHook('onRequest', async (request, reply) => {
      try {
        await request.jwtVerify();
      } catch (err) {
        reply.send(err);
      }
    });

    fastify.put('/:id', userController.update.bind(userController));
    fastify.delete('/:id', userController.delete.bind(userController));
  });
}