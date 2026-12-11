import type { Tag } from "../../../entities/tag/tag.entities.ts";
import type { Task } from "../../../entities/task/task.entities.ts";
import { TaskMapper } from "../../../entities/task/task.mapper.ts";
import type { TaskModel } from "../../../models/task.model.ts";
import type { TaskRepository } from "../../../repositories/task.repository.ts";
import type { Db } from "../connection.ts";
import {
  DELETE_TASK_TAGS,
  FIND_TASK_BY_ID,
  INSERT_TASK,
  INSERT_TASK_TAGS,
  UPDATE_TASK,
  UPSERT_TAGS,
} from "../queries/task.query.ts";

export default class PostgresTaskRepository implements TaskRepository {
  private readonly db: Db;

  constructor(db: Db) {
    this.db = db;
  }

  async findById(id: string): Promise<TaskModel | null> {
    const { rows } = await this.db.query<Task>(FIND_TASK_BY_ID, [id]);
    return rows.length > 0 ? TaskMapper.toDomain(rows[0]) : null;
  }

  async save(task: TaskModel): Promise<TaskModel> {
    const t = task.toProps();
    const client = await this.db.connect();
    // portable // extends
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
      const { rowCount } = await client.query(UPDATE_TASK, params);
      if (rowCount === 0) {
        await client.query(INSERT_TASK, params);
      }

      await client.query(DELETE_TASK_TAGS, [t.id]);
      if (t.tags.length > 0) {
        const { rows: tagRows } = await client.query<Tag>(UPSERT_TAGS, [
          t.tags.map((g) => g.id),
          t.tags.map((g) => g.name),
        ]);
        await client.query(INSERT_TASK_TAGS, [t.id, tagRows.map((g) => g.id)]);
      }

      const { rows } = await client.query<Task>(FIND_TASK_BY_ID, [t.id]);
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
