import type { FastifyReply, FastifyRequest, RouteOptions } from "fastify";
import type { TaskBodyDto } from "../dtos/task/task-body.dto.ts";
import type { TaskQueryDto } from "../dtos/task/task-query.dto.ts";
import {
  toTaskDto,
  toTaskFilter,
  toTaskInput,
  type TaskParamsDto,
} from "../dtos/task/task.dto.ts";
import { taskParamsSchema } from "../schemas/task/task-params.schema.ts";
import { taskQuerySchema } from "../schemas/task/task-query.schema.ts";
import { taskBodySchema } from "../schemas/task/task.body.schema.ts";
import type TaskService from "../services/task.service.ts";
import type { BaseController } from "./app.controller.ts";

export default class TaskController implements BaseController {
  readonly key = "tasks";
  private readonly taskService: TaskService;

  constructor(taskService: TaskService) {
    this.taskService = taskService;
  }

  getRoutes(): RouteOptions[] {
    return [
      {
        method: "GET",
        url: "",
        schema: { querystring: taskQuerySchema },
        handler: this.getAllTasks,
      },
      {
        method: "GET",
        url: "/:id",
        schema: { params: taskParamsSchema },
        handler: this.getTaskById,
      },
      {
        method: "POST",
        url: "",
        schema: { body: taskBodySchema },
        handler: this.createTask,
      },
      {
        method: "PUT",
        url: "/:id",
        schema: { params: taskParamsSchema, body: taskBodySchema },
        handler: this.updateTask,
      },
      {
        method: "PATCH",
        url: "/:id/toggle",
        schema: { params: taskParamsSchema },
        handler: this.toggleTask,
      },
      {
        method: "DELETE",
        url: "/:id",
        schema: { params: taskParamsSchema },
        handler: this.deleteTask,
      },
    ];
  }

  private getAllTasks = async (req: FastifyRequest) => {
    const tasks = await this.taskService.getAllTasks(
      toTaskFilter(req.query as TaskQueryDto),
    );
    return tasks.map(toTaskDto);
  };

  private getTaskById = async (req: FastifyRequest) => {
    const { id } = req.params as TaskParamsDto;
    return toTaskDto(await this.taskService.getTaskById(id));
  };

  private createTask = async (req: FastifyRequest, reply: FastifyReply) => {
    const task = await this.taskService.createTask(
      toTaskInput(req.body as TaskBodyDto),
    );
    return reply.code(201).send(toTaskDto(task));
  };

  private updateTask = async (req: FastifyRequest) => {
    const { id } = req.params as TaskParamsDto;
    const task = await this.taskService.updateTaskById(
      id,
      toTaskInput(req.body as TaskBodyDto),
    );
    return toTaskDto(task);
  };

  private toggleTask = async (req: FastifyRequest) => {
    const { id } = req.params as TaskParamsDto;
    return toTaskDto(await this.taskService.toggleTaskById(id));
  };

  private deleteTask = async (req: FastifyRequest, reply: FastifyReply) => {
    const { id } = req.params as TaskParamsDto;
    await this.taskService.deleteTaskById(id);
    return reply.code(204).send();
  };
}
