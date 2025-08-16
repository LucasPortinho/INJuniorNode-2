import { FastifyRequest, FastifyReply } from 'fastify';
import { ComentarioService } from '../services/comentario';
import { CreateComentarioDto, UpdateComentarioDto } from '../@types/comentario';
import { idParamSchema, comentarioIdParamSchema } from '../lib/validations/params'
import { createComentarioSchema, updateComentarioSchema } from '../lib/validations/comentarios';

export class ComentarioController {
  private comentarioService: ComentarioService;

  constructor() {
    this.comentarioService = new ComentarioService();
  }

  async create(request: FastifyRequest, reply: FastifyReply) {
    try {
      const validationResult = createComentarioSchema.safeParse(request.body);
      
      if (!validationResult.success) {
        return reply.code(400).send({
          error: 'Dados inválidos',
          details: validationResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const data = validationResult.data as CreateComentarioDto;
      const userId = (request as any).user.id;

      const comentario = await this.comentarioService.create(data, userId);

      return reply.code(201).send({
        message: 'Comentário criado com sucesso',
        comentario,
      });
    } catch (error: any) {
      return reply.code(400).send({
        error: error.message,
      });
    }
  }

  async findAll(request: FastifyRequest, reply: FastifyReply) {
    try {
      const comentarios = await this.comentarioService.findAll();

      return reply.send({
        comentarios,
      });
    } catch (error: any) {
      return reply.code(500).send({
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
      const comentario = await this.comentarioService.findById(id);

      return reply.send({
        comentario,
      });
    } catch (error: any) {
      return reply.code(404).send({
        error: error.message,
      });
    }
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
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

      const bodyResult = updateComentarioSchema.safeParse(request.body);
      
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
      const data = bodyResult.data as UpdateComentarioDto;
      const currentUserId = (request as any).user.id;

      const comentario = await this.comentarioService.update(id, data, currentUserId);

      return reply.send({
        message: 'Comentário atualizado com sucesso',
        comentario,
      });
    } catch (error: any) {
      const statusCode = error.message === 'Não autorizado' ? 403 : 
                        error.message === 'Comentário não encontrado' ? 404 : 400;
      return reply.code(statusCode).send({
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

      await this.comentarioService.delete(id, currentUserId);

      return reply.send({
        message: 'Comentário deletado com sucesso',
      });
    } catch (error: any) {
      const statusCode = error.message === 'Não autorizado' ? 403 : 
                        error.message === 'Comentário não encontrado' ? 404 : 400;
      return reply.code(statusCode).send({
        error: error.message,
      });
    }
  }

  async findLikesByComentarioId(request: FastifyRequest, reply: FastifyReply) {
    try {
      const paramsResult = comentarioIdParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { comentarioId } = paramsResult.data;
      const likes = await this.comentarioService.findLikesByComentarioId(comentarioId);

      return reply.send({
        likes,
      });
    } catch (error: any) {
      return reply.code(404).send({
        error: error.message,
      });
    }
  }
}