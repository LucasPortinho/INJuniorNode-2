import { FastifyRequest, FastifyReply } from 'fastify';
import { PostService } from '../services/post';
import { CreatePostDto, UpdatePostDto } from '../@types/post';
import { createPostSchema, updatePostSchema } from '../lib/validations/post';
import { idParamSchema, postIdParamSchema } from '../lib/validations/params' 

export class PostController {
  private postService: PostService;

  constructor() {
    this.postService = new PostService();
  }

  async create(request: FastifyRequest, reply: FastifyReply) {
    try {
      const validationResult = createPostSchema.safeParse(request.body);
      
      if (!validationResult.success) {
        return reply.code(400).send({
          error: 'Dados inválidos',
          details: validationResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const data = validationResult.data as CreatePostDto;
      const userId = (request as any).user.id;

      const post = await this.postService.create(data, userId);

      return reply.code(201).send({
        message: 'Post criado com sucesso',
        post,
      });
    } catch (error: any) {
      return reply.code(400).send({
        error: error.message,
      });
    }
  }

  async findAll(request: FastifyRequest, reply: FastifyReply) {
    try {
      const posts = await this.postService.findAll();

      return reply.send({
        posts,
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
      const post = await this.postService.findById(id);

      return reply.send({
        post,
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

      const bodyResult = updatePostSchema.safeParse(request.body);
      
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
      const data = bodyResult.data as UpdatePostDto;
      const currentUserId = (request as any).user.id;

      const post = await this.postService.update(id, data, currentUserId);

      return reply.send({
        message: 'Post atualizado com sucesso',
        post,
      });
    } catch (error: any) {
      const statusCode = error.message === 'Não autorizado' ? 403 : 
                        error.message === 'Post não encontrado' ? 404 : 400;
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

      await this.postService.delete(id, currentUserId);

      return reply.send({
        message: 'Post deletado com sucesso',
      });
    } catch (error: any) {
      const statusCode = error.message === 'Não autorizado' ? 403 : 
                        error.message === 'Post não encontrado' ? 404 : 400;
      return reply.code(statusCode).send({
        error: error.message,
      });
    }
  }

  async findLikesByPostId(request: FastifyRequest, reply: FastifyReply) {
    try {
      const paramsResult = postIdParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { postId } = paramsResult.data;
      const likes = await this.postService.findLikesByPostId(postId);

      return reply.send({
        likes,
      });
    } catch (error: any) {
      return reply.code(404).send({
        error: error.message,
      });
    }
  }

  async findComentariosByPostId(request: FastifyRequest, reply: FastifyReply) {
    try {
      const paramsResult = postIdParamSchema.safeParse(request.params);
      
      if (!paramsResult.success) {
        return reply.code(400).send({
          error: 'Parâmetros inválidos',
          details: paramsResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const { postId } = paramsResult.data;
      const comentarios = await this.postService.findComentariosByPostId(postId);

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