import type { Task } from "../../../entities/task/task.entities.ts";
import { TaskMapper } from "../../../entities/task/task.mapper.ts";
import type { TaskModel } from "../../../models/task.model.ts";
import type { TaskRepository } from "../../../repositories/task.repository.ts";
import type { Db } from "../connection.ts";
import { FIND_BY_ID, INSERT_TASK, UPDATE_TASK } from "../queries.ts";

export default class PostgresTaskRepository implements TaskRepository {
  private readonly db: Db;

  constructor(db: Db) {
    this.db = db;
  }

  async findById(id: string): Promise<TaskModel | null> {
    const { rows } = await this.db.query<Task>(FIND_BY_ID, [id]);
    return rows.length > 0 ? TaskMapper.toDomain(rows[0]) : null;
  }

  async save(task: TaskModel): Promise<TaskModel> {
    const t = task.toProps();
    const client = await this.db.connect();
    try {
      await client.query("BEGIN");
      const params = [
        t.id,
        t.title,
        t.content,
        t.completed,
        t.createdDate,
        t.endDate,
      ];
      let { rows } = await client.query<Task>(UPDATE_TASK, params);
      if (rows.length === 0) {
        ({ rows } = await client.query<Task>(INSERT_TASK, params));
      }
      await client.query("COMMIT");
      return TaskMapper.toDomain(rows[0]);
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }
}
