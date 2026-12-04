import { Tag } from "./tag.entities";

export class Task {
  readonly id: string | null = null;
  readonly title: string | null = null;
  readonly completed: boolean = false;
  readonly tags: Tag[] = [];
  readonly content: string | null = null;
  readonly createdDate: Date | null = null;
  readonly endDate: Date | null = null;

  private constructor(
    id: string,
    title: string,
    tags: Tag[],
    completed: boolean,
    content: string,
    createdDate: Date,
    endDate: Date,
  ) {
    this.id = id;
    this.title = title;
    this.tags = tags;
    this.completed = completed;
    this.content = content;
    this.createdDate = createdDate;
    this.endDate = endDate;
  }
}
