import { prisma } from '../lib/prisma';
import { CreateLikeDto } from '../@types/like';

export class LikeRepository {
  async create(data: CreateLikeDto & { userId: string }) {
    return await prisma.like.create({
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
        post: {
          select: {
            id: true,
            titulo: true,
          },
        },
        comentario: {
          select: {
            id: true,
            conteudo: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return await prisma.like.findUnique({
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
        post: {
          select: {
            id: true,
            titulo: true,
          },
        },
        comentario: {
          select: {
            id: true,
            conteudo: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    return await prisma.like.delete({
      where: { id },
    });
  }

  async findExistingLike(userId: string, postId?: string, comentarioId?: string) {
    return await prisma.like.findFirst({
      where: {
        userId,
        ...(postId && { postId }),
        ...(comentarioId && { comentarioId }),
      },
    });
  }
}