import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthService } from '../services/auth';
import { LoginDto } from '../@types/auth';
import { createUserSchema, loginSchema } from '../lib/validations/user';
import { CreateUserDto } from '../@types/user';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async register(request: FastifyRequest, reply: FastifyReply) {
    try {
      const validationResult = createUserSchema.safeParse(request.body);
      
      if (!validationResult.success) {
        return reply.code(400).send({
          error: 'Dados inválidos',
          details: validationResult.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const data = validationResult.data as CreateUserDto;
      const user = await this.authService.register(data);

      return reply.code(201).send({
        message: 'Usuário criado com sucesso',
        user,
      });
    } catch (error: any) {
      return reply.code(400).send({
        error: error.message,
      });
    }
  }

  async login(request: FastifyRequest, reply: FastifyReply) {
    try {
      const validationResult = loginSchema.safeParse(request.body);
      
      if (!validationResult.success) {
        return reply.code(400).send({
          error: 'Dados inválidos',
          details: validationResult.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const data = validationResult.data as LoginDto;
      const result = await this.authService.login(data, request.server);

      return reply.send({
        message: 'Login realizado com sucesso',
        ...result,
      });
    } catch (error: any) {
      return reply.code(401).send({
        error: error.message,
      });
    }
  }
}