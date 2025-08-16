import { LikeRepository } from '../repositories/like';
import { PostRepository } from '../repositories/post';
import { ComentarioRepository } from '../repositories/comentarios';
import { UserRepository } from '../repositories/user';
import { CreateLikeDto } from '../@types/like';

export class LikeService {
  private likeRepository: LikeRepository;
  private postRepository: PostRepository;
  private comentarioRepository: ComentarioRepository;
  private userRepository: UserRepository;

  constructor() {
    this.likeRepository = new LikeRepository();
    this.postRepository = new PostRepository();
    this.comentarioRepository = new ComentarioRepository();
    this.userRepository = new UserRepository();
  }

  async create(data: CreateLikeDto, userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    if ((!data.postId && !data.comentarioId) || (data.postId && data.comentarioId)) {
      throw new Error('Like deve ser para um post OU um comentário');
    }

    if (data.postId) {
      const post = await this.postRepository.findById(data.postId);
      if (!post) {
        throw new Error('Post não encontrado');
      }

      const existingLike = await this.likeRepository.findExistingLike(
        userId, 
        data.postId
      );
      if (existingLike) {
        throw new Error('Usuário já deu like neste post');
      }
    }

    if (data.comentarioId) {
      const comentario = await this.comentarioRepository.findById(data.comentarioId);
      if (!comentario) {
        throw new Error('Comentário não encontrado');
      }

      const existingLike = await this.likeRepository.findExistingLike(
        userId, 
        undefined, 
        data.comentarioId
      );
      if (existingLike) {
        throw new Error('Usuário já deu like neste comentário');
      }
    }

    return await this.likeRepository.create({
      ...data,
      userId,
    });
  }

  async findById(id: string) {
    const like = await this.likeRepository.findById(id);
    if (!like) {
      throw new Error('Like não encontrado');
    }
    return like;
  }

  async delete(id: string, currentUserId: string) {
    const existingLike = await this.likeRepository.findById(id);
    if (!existingLike) {
      throw new Error('Like não encontrado');
    }

    if (existingLike.userId !== currentUserId) {
      throw new Error('Não autorizado');
    }

    return await this.likeRepository.delete(id);
  }
}