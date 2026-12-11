import { randomUUID } from "node:crypto";

import type { TaskInput } from "../dtos/task/input.dto.ts";
import { ValidationError } from "../errors/validation.error.ts";
import { TagModel } from "./tag.model.ts";

export interface TaskProps {
  id: string | null;
  title: string | null;
  content: string | null;
  completed: boolean;
  tags: TagModel[];
  createdDate: Date | null;
  endDate: Date | null;
}

interface ValidateTaskProps extends Pick<
  TaskProps,
  "title" | "content" | "createdDate" | "endDate"
> {}

const DEFAULT_VALUE: TaskProps = {
  id: null,
  title: null,
  content: null,
  completed: false,
  createdDate: null,
  endDate: null,
  tags: [],
};
// domain
export class TaskModel {
  private props: TaskProps = DEFAULT_VALUE;
  private constructor(props: TaskProps) {
    this.props = { ...props, tags: [...props.tags] };
  }

  static create(input: TaskInput): TaskModel {
    const validInput = TaskModel.validate(input);

    const task = new TaskModel({
      ...validInput,
      id: randomUUID(),
      completed: false,
      tags: [],
    });
    // New tags get a fresh id here; the repository keeps the stored id
    // for any name that already exists.
    input.tagNames.forEach((tag) => task.addTagToTask(TagModel.create(tag.name)));
    return task;
  }

  static restore(props: TaskProps): TaskModel {
    return new TaskModel({ ...DEFAULT_VALUE, ...props, tags: [...props.tags] });
  }

  get id() {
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
      return;
    }
    this.props = { ...this.props, ...TaskModel.validate(input) };
  }

  toggleComplete(): void {
    this.props = { ...this.props, completed: !this.props.completed };
  }

  toProps(): Readonly<TaskProps> {
    return { ...this.props, tags: [...this.props.tags] };
  }

  // A tag's identity in a task is its name (unique in the tags table),
  // not the object reference.
  addTagToTask(tag: TagModel): void {
    if (this.props.tags.some((t) => t.name === tag.name)) {
      return;
    }
    this.props = { ...this.props, tags: [...this.props.tags, tag] };
  }

  private static validate(input: TaskInput): ValidateTaskProps {
    if (typeof input.title !== "string" || input.title.trim() === "") {
      throw new ValidationError("Title is required");
    }

    const { createdDate, endDate } = input;
    if (createdDate && endDate && endDate.getTime() <= createdDate.getTime()) {
      throw new ValidationError("End date must be after created date");
    }

    return {
      title: input.title.trim(),
      content: input.content ?? null,
      createdDate,
      endDate,
    };
  }
}
