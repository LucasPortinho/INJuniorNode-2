import { prisma } from '../lib/prisma';
import { CreateUserDto, UpdateUserDto } from '../@types/user';

export class UserRepository {
  async create(data: CreateUserDto) {
    return await prisma.user.create({
      data,
      select: {
        id: true,
        nome: true,
        email: true,
        foto: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findAll() {
    return await prisma.user.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        foto: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findById(id: string) {
    return await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        nome: true,
        email: true,
        foto: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findByEmail(email: string) {
    return await prisma.user.findUnique({
      where: { email },
    });
  }

  async update(id: string, data: UpdateUserDto) {
    return await prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        nome: true,
        email: true,
        foto: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async delete(id: string) {
    return await prisma.user.delete({
      where: { id },
    });
  }

  async findPostsByUserId(userId: string) {
    return await prisma.post.findMany({
      where: { userId },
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

  async findLikesByUserId(userId: string) {
    return await prisma.like.findMany({
      where: { userId },
      include: {
        post: {
          select: {
            id: true,
            titulo: true,
            conteudo: true,
            createdAt: true,
          },
        },
        comentario: {
          select: {
            id: true,
            conteudo: true,
            createdAt: true,
          },
        },
      },
    });
  }

  async findComentariosByUserId(userId: string) {
    return await prisma.comentario.findMany({
      where: { userId },
      include: {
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
}