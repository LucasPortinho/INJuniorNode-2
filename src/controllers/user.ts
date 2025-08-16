import { FastifyRequest, FastifyReply } from 'fastify';
import { UserService } from '../services/user';
import { UpdateUserDto } from '../@types/user';
import { idParamSchema, userIdParamSchema } from '../lib/validations/params';
import { updateUserSchema } from '../lib/validations/user';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async findAll(request: FastifyRequest, reply: FastifyReply) {
    try {
      const users = await this.userService.findAll();

      return reply.send({
        users,
      });
    } catch (error: any) {
      return reply.code(500).send({
        error: error.message,
      });
    }
  }

  async findById(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Validar parâmetros
      const paramsResult = idParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { id } = paramsResult.data;
      const user = await this.userService.findById(id);

      return reply.send({
        user,
      });
    } catch (error: any) {
      return reply.code(404).send({
        error: error.message,
      });
    }
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Validar parâmetros
      const paramsResult = idParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      // Validar dados da requisição
      const bodyResult = updateUserSchema.safeParse(request.body);
      
      if (!bodyResult.success) {
        return reply.code(400).send({
          error: 'Dados inválidos',
          details: bodyResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { id } = paramsResult.data;
      const data = bodyResult.data as UpdateUserDto;
      const currentUserId = (request as any).user.id;

      const user = await this.userService.update(id, data, currentUserId);

      return reply.send({
        message: 'Usuário atualizado com sucesso',
        user,
      });
    } catch (error: any) {
      const statusCode = error.message === 'Não autorizado' ? 403 : 
                        error.message === 'Usuário não encontrado' ? 404 : 400;
      return reply.code(statusCode).send({
        error: error.message,
      });
    }
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Validar parâmetros
      const paramsResult = idParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { id } = paramsResult.data;
      const currentUserId = (request as any).user.id;

      await this.userService.delete(id, currentUserId);

      return reply.send({
        message: 'Usuário deletado com sucesso',
      });
    } catch (error: any) {
      const statusCode = error.message === 'Não autorizado' ? 403 : 
                        error.message === 'Usuário não encontrado' ? 404 : 400;
      return reply.code(statusCode).send({
        error: error.message,
      });
    }
  }

  async findPostsByUserId(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Validar parâmetros
      const paramsResult = userIdParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { userId } = paramsResult.data;
      const posts = await this.userService.findPostsByUserId(userId);

      return reply.send({
        posts,
      });
    } catch (error: any) {
      return reply.code(404).send({
        error: error.message,
      });
    }
  }

  async findLikesByUserId(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Validar parâmetros
      const paramsResult = userIdParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { userId } = paramsResult.data;
      const likes = await this.userService.findLikesByUserId(userId);

      return reply.send({
        likes,
      });
    } catch (error: any) {
      return reply.code(404).send({
        error: error.message,
      });
    }
  }

  async findComentariosByUserId(request: FastifyRequest, reply: FastifyReply) {
    try {
      // Validar parâmetros
      const paramsResult = userIdParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { userId } = paramsResult.data;
      const comentarios = await this.userService.findComentariosByUserId(userId);

      return reply.send({
        comentarios,
      });
    } catch (error: any) {
      return reply.code(404).send({
        error: error.message,
      });
    }
  }
}