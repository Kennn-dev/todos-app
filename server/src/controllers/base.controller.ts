import type { RouteOptions } from "fastify";

export interface BaseController {
  readonly prefix: string;
  routes(): RouteOptions[];
}
