import type { FastifyReply, FastifyRequest } from "fastify";
import type { TaskBodyDto } from "../dtos/task/task-body.dto.ts";
import { toTaskInput } from "../dtos/task/task.dto.ts";
import type TaskService from "../services/task.service.ts";

export default class TaskController {
  readonly key = "tasks";
  private readonly taskService: TaskService;

  constructor(taskService: TaskService) {
    this.taskService = taskService;
  }

  createTask = async (req: FastifyRequest, reply: FastifyReply) => {
    const task = await this.taskService.createTask(
      toTaskInput(req.body as TaskBodyDto),
    );
    return reply.code(201).send(task);
  };
}
