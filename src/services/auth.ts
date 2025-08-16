import bcrypt from 'bcryptjs';
import { FastifyInstance } from 'fastify';
import { UserRepository } from '../repositories/user';
import { LoginDto } from '../@types/auth';
import { CreateUserDto } from '../@types/user'

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(data: CreateUserDto) {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('Usuário já existe com este email');
    }

    const hashedPassword = await bcrypt.hash(data.senha, 10);

    const user = await this.userRepository.create({
      ...data,
      senha: hashedPassword,
    });

    return user;
  }

  async login(data: LoginDto, fastify: FastifyInstance) {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new Error('Credenciais inválidas');
    }

    const isValidPassword = await bcrypt.compare(data.senha, user.senha);
    if (!isValidPassword) {
      throw new Error('Credenciais inválidas');
    }

    const token = fastify.jwt.sign({
      id: user.id,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        foto: user.foto,
      },
      token,
    };
  }
}