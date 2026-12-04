import fastifyPostgres from "@fastify/postgres";
import Fastify, { RouteOptions } from "fastify";
import { FastifyInstance } from "fastify/types/instance";
import { Db, createPool } from "./src/database/connection";
// Init  , no controllers here.
export class App {
  private static instance: App | null = null;

  readonly db: Db;
  readonly fastify: FastifyInstance;
  private constructor() {
    this.fastify = Fastify({
      logger: true,
    });
    this.db = createPool(process.env.DATABASE_URL as string);
  }

  static get(): App {
    if (!App.instance) App.instance = new App();
    return App.instance;
  }

  initRoutes(appControllers: RouteOptions[]) {
    // read all appControllers -> map routes
    this.fastify.route;
  }

  initDatabase() {
    return this.fastify.register(fastifyPostgres, {
      connectionString: process.env.DATABASE_URL,
    });
  }

  pingDatabase() {
    return this.fastify.pg.query("SELECT 1");
  }

  close() {
    this.fastify.close();
  }

  async start() {
    // await this.initDatabase();
    await this.fastify.after(); // wait for plugin to load
    await this.pingDatabase(); // verify DB is reachable
    console.log(`DB is now connected ✅`);

    const address = await this.fastify.listen({ port: 8000 });
    console.log(`Server is now listening on ${address}🚀`);
  }
}

App.get().db;
