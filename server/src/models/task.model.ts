import { randomUUID } from "node:crypto";

import type { TaskInput } from "../dtos/task/input.dto.ts";
import { ValidationError } from "../errors/validation.error.ts";

export interface TaskProps {
  id: string | null;
  title: string | null;
  content: string | null;
  completed: boolean;
  tags: any[];
  createdDate: Date | null;
  endDate: Date | null;
}

interface ValidateTaskProps extends Pick<
  TaskProps,
  "title" | "content" | "createdDate" | "endDate" | "tags"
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
    this.props.id = props.id;
    this.props.completed = props.completed;
    this.props.title = props.title;
    this.props.createdDate = props.createdDate;
    this.props.endDate = props.endDate;
    this.props.content = props.content;
    this.props.tags = props.tags;
  }

  static create(input: TaskInput): TaskModel {
    const validInput = TaskModel.validate(input);
    const task = new TaskModel({
      ...validInput,
      id: randomUUID(),
      completed: false,
    });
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

  private static validate(input: TaskInput): ValidateTaskProps {
    if (typeof input.title !== "string" || input.title.trim() === "") {
      throw new ValidationError("Title is required");
    }

    const { createdDate, endDate } = input;
    if (createdDate && endDate && endDate.getTime() <= createdDate.getTime()) {
      throw new ValidationError("End date must be after created date");
    }

    // const tags: TagProps[] = [];
    // input.tagNames.forEach((name) => {
    //   tags.push(TagModel.create(name.trim()).toProps());
    // });

    return {
      title: input.title.trim(),
      content: input.content ?? null,
      tags: [],
      createdDate,
      endDate,
    };
  }
}
