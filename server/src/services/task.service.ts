import { Task, type TaskInput } from "../entities/task.entities.ts";
import { NotFoundError } from "../errors/not-found.error.ts";
import type {
  ITaskRepository,
  TaskFilter,
} from "../repositories/task.repository.ts";

export default class TaskService {
  private readonly taskRepository: ITaskRepository;

  constructor(taskRepository: ITaskRepository) {
    this.taskRepository = taskRepository;
  }

  getAllTasks(filter: TaskFilter = {}): Promise<Task[]> {
    return this.taskRepository.findAll(filter);
  }

  async getTaskById(id: string): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) throw new NotFoundError(`Task ${id} not found`);
    return task;
  }

  createTask(input: TaskInput): Promise<Task> {
    const task = Task.create(input);
    return this.taskRepository.create(task);
  }

  async updateTaskById(id: string, input: TaskInput): Promise<Task> {
    const task = await this.getTaskById(id);
    task.update(input);
    return this.taskRepository.update(task);
  }

  async toggleTaskById(id: string): Promise<Task> {
    const task = await this.getTaskById(id);
    task.toggleComplete();
    return this.taskRepository.update(task);
  }

  async deleteTaskById(id: string): Promise<void> {
    const deleted = await this.taskRepository.delete(id);
    if (!deleted) throw new NotFoundError(`Task ${id} not found`);
  }
}
