import { App } from "./app.ts";
import TaskController from "./src/controllers/task.controller.ts";
import { PostgresDb } from "./src/database/postgresql/connection.ts";
import PostgresTaskRepository from "./src/database/postgresql/respositories/task.repostitory.ts";
import TaskService from "./src/services/task.service.ts";
// Root
const app = App.get();
try {
  await app.initPlugins();

  const db = new PostgresDb(process.env.DATABASE_URL);
  await db.start();

  const taskRepository = new PostgresTaskRepository(db.get());
  const taskService = new TaskService(taskRepository);

  // ...
  const taskController = new TaskController(taskService);
  app.initRoutes([taskController]);

  await app.start();
} catch (err) {
  app.fastify.log.error(err);
  await app.close();
  process.exit(1);
}
