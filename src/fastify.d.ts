import "@fastify/jwt";
import "fastify";

declare module "fastify" {
  interface FastifyInstance {
    jwt: {
      sign: (payload: object, options?: any) => string;
      verify: <T = any>(token: string, options?: any) => T;
      decode: (token: string, options?: any) => object | null;
    };
  }

  interface FastifyRequest {
    user?: {
      id: string;
      email: string;
    };
  }
}
