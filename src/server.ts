import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';

import { authRoutes } from './routes/auth';
import { userRoutes } from './routes/user';
import { postRoutes } from './routes/post';
import { comentarioRoutes } from './routes/comentarios';
import { likeRoutes } from './routes/like';

const fastify = Fastify();

async function startServer() {
  try {
    await fastify.register(cors, {
      origin: true,
    });

    await fastify.register(jwt, {
      secret: process.env.JWT_SECRET || 'jwt-secret',
    });

    await fastify.register(authRoutes, { prefix: '/auth' });
    await fastify.register(userRoutes, { prefix: '/users' });
    await fastify.register(postRoutes, { prefix: '/posts' });
    await fastify.register(comentarioRoutes, { prefix: '/comentarios' });
    await fastify.register(likeRoutes, { prefix: '/likes' });

    // Middleware de tratamento de erros
    fastify.setErrorHandler((error, request, reply) => {
      fastify.log.error(error);
      
      if (error.statusCode) {
        reply.status(error.statusCode).send({
          error: error.message,
        });
      } else {
        reply.status(500).send({
          error: 'Erro interno do servidor',
        });
      }
    });

    const port = Number(process.env.PORT) || 3000;

    await fastify.listen({ port });
    
    console.log(`Servidor rodando na porta ${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

startServer();