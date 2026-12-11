import type { TaskModel } from "../models/task.model.ts";

export interface TaskRepository {
  findById(id: string): Promise<TaskModel | null>;
  // update(task: TaskModel): Promise<TaskModel>;
  // delete(id: string): Promise<boolean>;
  save(data: TaskModel): Promise<TaskModel>;
}

// mail
