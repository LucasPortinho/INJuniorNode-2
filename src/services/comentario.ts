import { ComentarioRepository } from '../repositories/comentarios';
import { PostRepository } from '../repositories/post';
import { UserRepository } from '../repositories/user';
import { CreateComentarioDto, UpdateComentarioDto } from '../@types/comentario';

export class ComentarioService {
  private comentarioRepository: ComentarioRepository;
  private postRepository: PostRepository;
  private userRepository: UserRepository;

  constructor() {
    this.comentarioRepository = new ComentarioRepository();
    this.postRepository = new PostRepository();
    this.userRepository = new UserRepository();
  }

  async create(data: CreateComentarioDto, userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    const post = await this.postRepository.findById(data.postId);
    if (!post) {
      throw new Error('Post não encontrado');
    }

    return await this.comentarioRepository.create({
      ...data,
      userId,
    });
  }

  async findAll() {
    return await this.comentarioRepository.findAll();
  }

  async findById(id: string) {
    const comentario = await this.comentarioRepository.findById(id);
    if (!comentario) {
      throw new Error('Comentário não encontrado');
    }
    return comentario;
  }

  async update(id: string, data: UpdateComentarioDto, currentUserId: string) {
    const existingComentario = await this.comentarioRepository.findById(id);
    if (!existingComentario) {
      throw new Error('Comentário não encontrado');
    }

    if (existingComentario.userId !== currentUserId) {
      throw new Error('Não autorizado');
    }

    return await this.comentarioRepository.update(id, data);
  }

  async delete(id: string, currentUserId: string) {
    const existingComentario = await this.comentarioRepository.findById(id);
    if (!existingComentario) {
      throw new Error('Comentário não encontrado');
    }

    if (existingComentario.userId !== currentUserId) {
      throw new Error('Não autorizado');
    }

    return await this.comentarioRepository.delete(id);
  }

  async findLikesByComentarioId(comentarioId: string) {
    const comentario = await this.comentarioRepository.findById(comentarioId);
    if (!comentario) {
      throw new Error('Comentário não encontrado');
    }

    return await this.comentarioRepository.findLikesByComentarioId(comentarioId);
  }
}