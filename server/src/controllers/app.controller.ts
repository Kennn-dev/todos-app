import type { RouteOptions } from "fastify";

export interface BaseController {
  key: string;
  getRoutes(): RouteOptions[];
}
