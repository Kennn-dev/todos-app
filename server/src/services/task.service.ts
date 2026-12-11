import type { TaskInput } from "../dtos/task/input.dto.ts";
import { toTaskDto, type TaskDto } from "../dtos/task/task.dto.ts";
import { TaskModel } from "../models/task.model.ts";
import type { TaskRepository } from "../repositories/task.repository.ts";

// behavior
export default class TaskService {
  private readonly repo: TaskRepository;

  constructor(taskRepository: TaskRepository) {
    this.repo = taskRepository;
  }

  // Tags are resolved (existing reused, new inserted) and linked by the
  // repository inside the same transaction as the task.
  async createTask(input: TaskInput): Promise<TaskDto> {
    const task = TaskModel.create(input);
    const saved = await this.repo.save(task);
    return toTaskDto(saved);
  }
}
