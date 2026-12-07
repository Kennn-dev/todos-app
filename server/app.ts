import Fastify, { type FastifyError, type FastifyInstance } from "fastify";
import type { BaseController } from "./src/controllers/app.controller.ts";
import { type Db, createPool } from "./src/database/connection.ts";
import { AppError } from "./src/errors/app.error.ts";

export class App {
  private static instance: App | null = null;

  readonly db: Db;
  readonly fastify: FastifyInstance;

  private constructor() {
    this.fastify = Fastify({ logger: true });
    this.db = createPool(process.env.DATABASE_URL as string);
    this.initErrorHandler();
  }

  static get(): App {
    if (!App.instance) App.instance = new App();
    return App.instance;
  }

  initRoutes(controllers: BaseController[], prefix = "/api") {
    for (const controller of controllers) {
      for (const route of controller.getRoutes()) {
        this.fastify.route({
          ...route,
          url: `${prefix}/${controller.key}${route.url}`,
        });
      }
    }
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

  pingDatabase() {
    return this.db.query("SELECT 1");
  }

  async close() {
    await this.fastify.close();
    await this.db.end();
  }

  async start(port = Number(process.env.PORT ?? 8000)) {
    await this.pingDatabase(); // verify DB is reachable
    this.fastify.log.info("DB is now connected ✅");

    const address = await this.fastify.listen({ port });
    this.fastify.log.info(`Server is now listening on ${address} 🚀`);
  }
}
