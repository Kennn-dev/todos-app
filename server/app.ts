import Postgres from "@fastify/postgres";
import Swagger from "@fastify/swagger";
import SwaggerUI from "@fastify/swagger-ui";
import Fastify, { type FastifyError, type FastifyInstance } from "fastify";
import { AppError } from "./src/errors/app.error.ts";
const DEFAULT_PORT = 8000;
export class App {
  private static instance: App | null = null;
  readonly fastify: FastifyInstance;

  private constructor() {
    this.fastify = Fastify({ logger: true });
    this.initErrorHandler();
  }

  static get(): App {
    if (!App.instance) App.instance = new App();
    return App.instance;
  }

  async initPlugins() {
    await this.fastify.register(Swagger);
    await this.fastify.register(SwaggerUI, {
      routePrefix: "/documentation",
      uiConfig: {
        docExpansion: "full",
        deepLinking: false,
      },
    });
  }

  async initDatabase() {
    await this.fastify.register(Postgres, {
      connectionString: process.env.DATABASE_URL,
      max: 10,
    });
  }

  private initErrorHandler() {
    this.fastify.setErrorHandler(
      (error: FastifyError | AppError, request, reply) => {
        if (error instanceof AppError) {
          return reply
            .code(error.statusCode)
            .send({ code: error.code, message: error.message });
        }
        if ("validation" in error && error.validation) {
          return reply
            .code(400)
            .send({ code: "VALIDATION_ERROR", message: error.message });
        }
        request.log.error(error);
        return reply
          .code(500)
          .send({ code: "INTERNAL_ERROR", message: "Internal server error" });
      },
    );
  }

  async close() {
    await this.fastify.close();
  }

  async start(port = Number(process.env.PORT ?? DEFAULT_PORT)) {
    // await this.pingDatabase(); // verify DB is reachable

    const address = await this.fastify.listen({ port });
    this.fastify.log.info(`Server is now listening on ${address} 🚀`);
    await this.fastify.ready();
  }
}
