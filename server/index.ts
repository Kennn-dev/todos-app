import { App } from "./app.ts";
import TaskController from "./src/controllers/task.controller.ts";
import TaskRepository from "./src/repositories/task.repository.ts";
import TaskService from "./src/services/task.service.ts";

const app = App.get();
try {
  await app.initDatabase();
  await app.initPlugins();

  const taskRepository = new TaskRepository(app.fastify.pg);
  const taskService = new TaskService(taskRepository);
  const taskController = new TaskController(taskService);

  app.initRoutes([taskController]);

  await app.start();
} catch (err) {
  app.fastify.log.error(err);
  await app.close();
  process.exit(1);
}
