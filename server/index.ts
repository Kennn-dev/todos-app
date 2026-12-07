import { App } from "./app.ts";
import TaskController from "./src/controllers/task.controller.ts";
import TaskRepository from "./src/repositories/task.repository.ts";
import TaskService from "./src/services/task.service.ts";

const app = App.get();

// Init here
const taskRepository = new TaskRepository(app.db);
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);

app.initRoutes([taskController]);

try {
  await app.start();
} catch (err) {
  app.fastify.log.error(err);
  await app.close();
  process.exit(1);
}
