import { FastifyRequest } from 'fastify'

export interface LoginDto {
  email: string;
  senha: string;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
}

export interface JwtPayload {
  id: string;
  email: string;
}

export interface FastifyJWT {
  payload: JwtPayload;
  user: AuthenticatedUser;
}
