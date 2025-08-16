import bcrypt from 'bcryptjs';
import { UserRepository } from '../repositories/user';
import { UpdateUserDto } from '../@types/user';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async findAll() {
    return await this.userRepository.findAll();
  }

  async findById(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('Usuário não encontrado');
    }
    return user;
  }

  async update(id: string, data: UpdateUserDto, currentUserId: string) {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new Error('Usuário não encontrado');
    }

    if (id !== currentUserId) {
      throw new Error('Não autorizado');
    }

    if (data.email && data.email !== existingUser.email) {
      const userWithEmail = await this.userRepository.findByEmail(data.email);
      if (userWithEmail) {
        throw new Error('Email já está em uso');
      }
    }

    if (data.senha) {
      data.senha = await bcrypt.hash(data.senha, 10);
    }

    return await this.userRepository.update(id, data);
  }

  async delete(id: string, currentUserId: string) {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new Error('Usuário não encontrado');
    }

    if (id !== currentUserId) {
      throw new Error('Não autorizado');
    }

    return await this.userRepository.delete(id);
  }

  async findPostsByUserId(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    return await this.userRepository.findPostsByUserId(userId);
  }

  async findLikesByUserId(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    return await this.userRepository.findLikesByUserId(userId);
  }

  async findComentariosByUserId(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    return await this.userRepository.findComentariosByUserId(userId);
  }
}