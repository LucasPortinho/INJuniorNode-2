import { prisma } from '../lib/prisma';
import { CreatePostDto, UpdatePostDto } from '../@types/post';

export class PostRepository {
  async create(data: CreatePostDto & { userId: string }) {
    return await prisma.post.create({
      data,
      include: {
        user: {
          select: {
            id: true,
            nome: true,
            email: true,
            foto: true,
          },
        },
        _count: {
          select: {
            comentarios: true,
            likes: true,
          },
        },
      },
    });
  }

  async findAll() {
    return await prisma.post.findMany({
      include: {
        user: {
          select: {
            id: true,
            nome: true,
            email: true,
            foto: true,
          },
        },
        _count: {
          select: {
            comentarios: true,
            likes: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: string) {
    return await prisma.post.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            nome: true,
            email: true,
            foto: true,
          },
        },
        _count: {
          select: {
            comentarios: true,
            likes: true,
          },
        },
      },
    });
  }

  async update(id: string, data: UpdatePostDto) {
    return await prisma.post.update({
      where: { id },
      data,
      include: {
        user: {
          select: {
            id: true,
            nome: true,
            email: true,
            foto: true,
          },
        },
        _count: {
          select: {
            comentarios: true,
            likes: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    return await prisma.post.delete({
      where: { id },
    });
  }

  async findLikesByPostId(postId: string) {
    return await prisma.like.findMany({
      where: { postId },
      include: {
        user: {
          select: {
            id: true,
            nome: true,
            email: true,
            foto: true,
          },
        },
      },
    });
  }

  async findComentariosByPostId(postId: string) {
    return await prisma.comentario.findMany({
      where: { postId },
      include: {
        user: {
          select: {
            id: true,
            nome: true,
            email: true,
            foto: true,
          },
        },
        _count: {
          select: {
            likes: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }
}