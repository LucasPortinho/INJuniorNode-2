import { prisma } from '../lib/prisma';
import { CreateComentarioDto, UpdateComentarioDto } from '../@types/comentario';

export class ComentarioRepository {
  async create(data: CreateComentarioDto & { userId: string }) {
    return await prisma.comentario.create({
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
        _count: {
          select: {
            likes: true,
          },
        },
      },
    });
  }

  async findAll() {
    return await prisma.comentario.findMany({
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
        _count: {
          select: {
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
    return await prisma.comentario.findUnique({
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
        _count: {
          select: {
            likes: true,
          },
        },
      },
    });
  }

  async update(id: string, data: UpdateComentarioDto) {
    return await prisma.comentario.update({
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
        post: {
          select: {
            id: true,
            titulo: true,
          },
        },
        _count: {
          select: {
            likes: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    return await prisma.comentario.delete({
      where: { id },
    });
  }

  async findLikesByComentarioId(comentarioId: string) {
    return await prisma.like.findMany({
      where: { comentarioId },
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
}