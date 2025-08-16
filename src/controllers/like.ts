import { FastifyRequest, FastifyReply } from 'fastify';
import { LikeService } from '../services/like';
import { CreateLikeDto } from '../@types/like';
import { createLikeSchema } from '../lib/validations/like';
import { idParamSchema } from '../lib/validations/params';

export class LikeController {
  private likeService: LikeService;

  constructor() {
    this.likeService = new LikeService();
  }

  async create(request: FastifyRequest, reply: FastifyReply) {
    try {
      const validationResult = createLikeSchema.safeParse(request.body);
      
      if (!validationResult.success) {
        return reply.code(400).send({
          error: 'Dados inválidos',
          details: validationResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const data = validationResult.data as CreateLikeDto;
      const userId = (request as any).user.id;

      const like = await this.likeService.create(data, userId);

      return reply.code(201).send({
        message: 'Like criado com sucesso',
        like,
      });
    } catch (error: any) {
      return reply.code(400).send({
        error: error.message,
      });
    }
  }

  async findById(request: FastifyRequest, reply: FastifyReply) {
    try {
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
      const like = await this.likeService.findById(id);

      return reply.send({
        like,
      });
    } catch (error: any) {
      return reply.code(404).send({
        error: error.message,
      });
    }
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    try {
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

      await this.likeService.delete(id, currentUserId);

      return reply.send({
        message: 'Like removido com sucesso',
      });
    } catch (error: any) {
      const statusCode = error.message === 'Não autorizado' ? 403 : 
                        error.message === 'Like não encontrado' ? 404 : 400;
      return reply.code(statusCode).send({
        error: error.message,
      });
    }
  }
}