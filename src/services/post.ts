import { PostRepository } from '../repositories/post';
import { UserRepository } from '../repositories/user';
import { CreatePostDto, UpdatePostDto } from '../@types/post';

export class PostService {
  private postRepository: PostRepository;
  private userRepository: UserRepository;

  constructor() {
    this.postRepository = new PostRepository();
    this.userRepository = new UserRepository();
  }

  async create(data: CreatePostDto, userId: string) {
    // Verificar se o usuário existe
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    return await this.postRepository.create({
      ...data,
      userId,
    });
  }

  async findAll() {
    return await this.postRepository.findAll();
  }

  async findById(id: string) {
    const post = await this.postRepository.findById(id);
    if (!post) {
      throw new Error('Post não encontrado');
    }
    return post;
  }

  async update(id: string, data: UpdatePostDto, currentUserId: string) {
    const existingPost = await this.postRepository.findById(id);
    if (!existingPost) {
      throw new Error('Post não encontrado');
    }

    if (existingPost.userId !== currentUserId) {
      throw new Error('Não autorizado');
    }

    return await this.postRepository.update(id, data);
  }

  async delete(id: string, currentUserId: string) {
    const existingPost = await this.postRepository.findById(id);
    if (!existingPost) {
      throw new Error('Post não encontrado');
    }

    if (existingPost.userId !== currentUserId) {
      throw new Error('Não autorizado');
    }

    return await this.postRepository.delete(id);
  }

  async findLikesByPostId(postId: string) {
    const post = await this.postRepository.findById(postId);
    if (!post) {
      throw new Error('Post não encontrado');
    }

    return await this.postRepository.findLikesByPostId(postId);
  }

  async findComentariosByPostId(postId: string) {
    const post = await this.postRepository.findById(postId);
    if (!post) {
      throw new Error('Post não encontrado');
    }

    return await this.postRepository.findComentariosByPostId(postId);
  }
}