import { randomUUID } from "node:crypto";
import { ConflictError, ValidationError } from "../errors/app.error.ts";
import { Tag } from "./tag.entities.ts";

export interface TaskProps {
  id: string;
  title: string;
  content: string | null;
  completed: boolean;
  tags: Tag[];
  createdDate: Date | null;
  endDate: Date | null;
}

export interface TaskInput {
  title: string;
  content: string | null;
  tagNames: string[];
  createdDate: Date | null;
  endDate: Date | null;
}

export class Task {
  private props: TaskProps;

  private constructor(props: TaskProps) {
    this.props = props;
  }

  static create(input: TaskInput): Task {
    const task = new Task({
      id: randomUUID(),
      completed: false,
      ...Task.validate(input),
    });
    return task;
  }

  static restore(props: TaskProps): Task {
    return new Task({ ...props, tags: [...props.tags] });
  }

  get id(): string {
    return this.props.id;
  }

  get completed(): boolean {
    return this.props.completed;
  }

  canEdit(): boolean {
    return !this.props.completed;
  }

  update(input: TaskInput): void {
    if (!this.canEdit()) {
      throw new ConflictError("Completed task cannot be edited");
    }
    this.props = { ...this.props, ...Task.validate(input) };
  }

  toggleComplete(): void {
    this.props = { ...this.props, completed: !this.props.completed };
  }

  toProps(): Readonly<TaskProps> {
    return { ...this.props, tags: [...this.props.tags] };
  }

  private static validate(input: TaskInput) {
    if (typeof input.title !== "string" || input.title.trim() === "") {
      throw new ValidationError("Title is required");
    }

    const { createdDate, endDate } = input;
    if (createdDate && endDate && endDate.getTime() <= createdDate.getTime()) {
      throw new ValidationError("End date must be after created date");
    }

    const tags: Tag[] = [];
    input.tagNames.forEach((name) => {
      tags.push(Tag.create(name.trim()));
    });

    return {
      title: input.title.trim(),
      content: input.content ?? null,
      tags,
      createdDate,
      endDate,
    };
  }
}
