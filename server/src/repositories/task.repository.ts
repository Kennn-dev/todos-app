import type { PostgresDb } from "@fastify/postgres";
import type pg from "pg";
import { Tag, type TagProps } from "../entities/tag.entities.ts";
import { Task } from "../entities/task.entities.ts";

export interface TaskFilter {
  keyword?: string;
  completed?: boolean;
  from?: Date;
  to?: Date;
}

export interface ITaskRepository {
  findAll(filter: TaskFilter): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  create(task: Task): Promise<Task>;
  update(task: Task): Promise<Task>;
  delete(id: string): Promise<boolean>;
}

interface TaskRow {
  id: string;
  title: string;
  content: string | null;
  completed: boolean;
  created_date: Date;
  end_date: Date | null;
}

interface TaskWithTagsRow extends TaskRow {
  tags: TagProps[];
}

const SELECT_TASKS = `
  SELECT t.*,
         COALESCE(
           json_agg(json_build_object('id', g.id, 'name', g.name) ORDER BY g.name)
             FILTER (WHERE g.id IS NOT NULL),
           '[]'
         ) AS tags
  FROM tasks t
  LEFT JOIN task_tags tt ON tt.task_id = t.id
  LEFT JOIN tags g ON g.id = tt.tag_id
`;

const FIND_ALL = `
  ${SELECT_TASKS}
  WHERE ($1::text IS NULL OR t.title ILIKE '%' || $1 || '%')
    AND ($2::boolean IS NULL OR t.completed = $2)
    AND ($3::timestamptz IS NULL OR t.created_date >= $3)
    AND ($4::timestamptz IS NULL OR t.end_date IS NULL OR t.end_date <= $4)
  GROUP BY t.id
  ORDER BY t.created_date DESC, t.id
`;

const FIND_BY_ID = `${SELECT_TASKS} WHERE t.id = $1 GROUP BY t.id`;

const INSERT_TASK = `
  INSERT INTO tasks (id, title, content, completed, created_date, end_date)
  VALUES ($1, $2, $3, $4, COALESCE($5, now()), $6)
  RETURNING *
`;

const UPDATE_TASK = `
  UPDATE tasks
  SET title = $2, content = $3, completed = $4,
      created_date = COALESCE($5, created_date), end_date = $6
  WHERE id = $1
  RETURNING *
`;

const DELETE_TASK = `DELETE FROM tasks WHERE id = $1`;

const DELETE_TASK_TAGS = `DELETE FROM task_tags WHERE task_id = $1`;

const UPSERT_TAGS = `
  INSERT INTO tags (id, name)
  SELECT gen_random_uuid(), name FROM (SELECT DISTINCT unnest($1::text[]) AS name) n
  ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
  RETURNING id, name
`;

const INSERT_TASK_TAGS = `
  INSERT INTO task_tags (task_id, tag_id)
  SELECT $1, unnest($2::uuid[])
`;

export default class TaskRepository implements ITaskRepository {
  private readonly db: PostgresDb;

  constructor(db: PostgresDb) {
    this.db = db;
  }

  async findAll(filter: TaskFilter): Promise<Task[]> {
    const { rows } = await this.db.query<TaskWithTagsRow>(FIND_ALL, [
      filter.keyword?.trim() || null,
      filter.completed ?? null,
      filter.from ?? null,
      filter.to ?? null,
    ]);
    return rows.map(toEntity);
  }

  async findById(id: string): Promise<Task | null> {
    const { rows } = await this.db.query<TaskWithTagsRow>(FIND_BY_ID, [id]);
    return rows.length ? toEntity(rows[0]) : null;
  }

  create(task: Task): Promise<Task> {
    return this.save(INSERT_TASK, task);
  }

  update(task: Task): Promise<Task> {
    return this.save(UPDATE_TASK, task);
  }

  async delete(id: string): Promise<boolean> {
    const { rowCount } = await this.db.query(DELETE_TASK, [id]);
    return rowCount === 1;
  }

  private async save(sql: string, task: Task): Promise<Task> {
    const t = task.toProps();
    const client = await this.db.connect();
    try {
      await client.query("BEGIN");
      const { rows } = await client.query<TaskRow>(sql, [
        t.id,
        t.title,
        t.content,
        t.completed,
        t.createdDate,
        t.endDate,
      ]);
      const tags = await this.replaceTags(client, t.id, t.tags);
      await client.query("COMMIT");
      return toEntity({ ...rows[0], tags });
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  private async replaceTags(
    client: pg.PoolClient,
    taskId: string,
    tags: Tag[],
  ): Promise<TagProps[]> {
    await client.query(DELETE_TASK_TAGS, [taskId]);
    if (tags.length === 0) return [];

    const names = tags.map((tag) => tag.name);
    const { rows } = await client.query<TagProps>(UPSERT_TAGS, [names]);

    const tagIds = rows.map((row) => row.id);
    await client.query(INSERT_TASK_TAGS, [taskId, tagIds]);
    return rows;
  }
}

function toEntity(row: TaskWithTagsRow): Task {
  return Task.restore({
    id: row.id,
    title: row.title,
    content: row.content,
    completed: row.completed,
    createdDate: row.created_date,
    endDate: row.end_date,
    tags: row.tags.map(Tag.restore),
  });
}
