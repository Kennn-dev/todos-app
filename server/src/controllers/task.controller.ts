import type { FastifyReply, FastifyRequest, RouteOptions } from "fastify";
import type { TaskBodyDto } from "../dtos/task/task-body.dto.ts";
import { toTaskInput } from "../dtos/task/task.dto.ts";
import { taskBodySchema } from "../schemas/task/task.body.schema.ts";
import type TaskService from "../services/task.service.ts";
import { defineRoute } from "../common/define-route.ts";
import type { BaseController } from "./base.controller.ts";

export default class TaskController implements BaseController {
  readonly prefix = "tasks";
  private readonly taskService: TaskService;

  constructor(taskService: TaskService) {
    this.taskService = taskService;
  }

  routes(): RouteOptions[] {
    return [
      defineRoute<{ Body: TaskBodyDto }>({
        url: "",
        method: "POST",
        schema: {
          body: taskBodySchema,
        },
        handler: this.createTask,
      }),
    ];
  }

  createTask = async (
    req: FastifyRequest<{ Body: TaskBodyDto }>,
    reply: FastifyReply,
  ) => {
    const task = await this.taskService.createTask(toTaskInput(req.body));
    return reply.code(201).send(task);
  };
}
