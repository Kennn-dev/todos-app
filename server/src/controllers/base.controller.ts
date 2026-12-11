import type { RouteOptions } from "fastify";
import type { TaskDto } from "../dtos/task/task.dto.ts";

export interface BaseController {
  readonly prefix: string;
  routes(): RouteOptions[];
  createTask(): Promise<TaskDto>;
}
