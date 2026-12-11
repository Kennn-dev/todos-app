import type { Tag } from "../tag/tag.entities.ts";

// db row
export class Task {
  id: string;
  title: string | null;
  content: string | null;
  completed: boolean;
  created_date: Date | null;
  end_date: Date | null;
  // json_agg of joined tags; only present on SELECT_TASKS queries
  tags?: Tag[];

  private constructor(
    id: string,
    title: string | null,
    content: string | null,
    completed: boolean,
    createdDate: Date | null,
    endDate: Date | null,
  ) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.completed = completed;
    this.created_date = createdDate;
    this.end_date = endDate;
  }

  static restore(
    id: string,
    title: string | null,
    content: string | null,
    completed: boolean,
    createdDate: Date | null,
    endDate: Date | null,
  ) {
    return new Task(id, title, content, completed, createdDate, endDate);
  }
}
