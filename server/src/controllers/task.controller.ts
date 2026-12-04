import TaskService from "../services/task.service";
import { BaseController } from "./app.controller";

class TaskController implements BaseController {
  key: string = "task";
  private constructor(private readonly taskService: TaskService) {}

  getAllTasks() {
    return this.taskService.getAllTask();
  }

  getRoutes(): void {}
}
