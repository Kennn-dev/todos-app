import { DATE_FORMAT, uuid } from "@/utils";
import { format, isAfter, parse } from "date-fns";
import { createTag, type Tag } from "./Tag.model";

export interface ITask {
  id: string | null;
  title: string | null;
  completed: boolean;
  // v2
  tags: Tag[];
  content: string | null;
  createdDate: number | null;
  endDate: number | null;
}
const SPLIT = " | ";

export interface TaskUpdatePayload extends Pick<
  ITask,
  "tags" | "title" | "content" | "createdDate" | "endDate"
> {}

export interface ITaskExport extends Omit<
  ITask,
  "createdDate" | "tags" | "endDate"
> {
  createdDate: string;
  tags: string;
  endDate: string;
}
export interface ITaskImport extends Omit<
  ITask,
  "createdDate" | "tags" | "completed" | "endDate"
> {
  createdDate: string;
  tags: string;
  completed: string;
  endDate: string;
}
export interface TaskQuerySearch {
  keyword: string;
}

export type ExportType = "text" | "json";

const titleToColumnKey: { [k in keyof ITaskExport]: string } = {
  id: "ID",
  title: "Title",
  tags: "Tags",
  completed: "Completed",
  content: "Content",
  createdDate: "Created Date",
  endDate: "End Date",
};

export default class Task {
  id: string | null = null;
  title: string | null = null;
  completed: boolean = false;
  // v2
  tags: Tag[] = [];
  content: string | null = null;
  createdDate: number | null = null;
  endDate: number | null = null;

  private constructor(task: ITask) {
    this.id = task.id;
    this.title = task.title;
    this.tags = task.tags;
    this.completed = task.completed;
    this.content = task.content;
    this.createdDate = task.createdDate;
    this.endDate = task.endDate;
  }

  clone(): Task {
    return new Task({ ...this.get(), tags: this.tags.map((t) => ({ ...t })) });
  }

  static isValidTaskName(name: string | null): boolean {
    if (name === null) return false;
    if (name.trim() === "") return false;
    return true;
  }

  static isValidDateValue(date: string | number | null): boolean {
    if (date === null || date === undefined || date === "") return false;
    return true;
  }

  static isValidTaskDate(
    createdDate: number | null,
    endDate: number | null,
  ): boolean {
    if (createdDate === null || endDate === null) return false;
    return isAfter(endDate, createdDate);
  }

  static create(task: ITask): Task | null {
    if (!Task.isValidTaskName(task.title)) return null;
    return new Task(task);
  }

  canEdit(): boolean {
    return !this.completed;
  }

  toggleComplete(): void {
    this.completed = !this.completed;
  }

  get(): ITask {
    return {
      id: this.id,
      title: this.title,
      completed: this.completed,
      tags: this.tags,
      content: this.content,
      createdDate: this.createdDate,
      endDate: this.endDate,
    };
  }

  setId(id: string): void {
    this.id = id;
  }

  setTitle(title: string): void {
    if (!Task.isValidTaskName(title)) throw new Error("Invalid task name");
    this.title = title.trim();
  }

  setContent(content: string): void {
    this.content = content;
  }

  setTags(tags: Tag[]): void {
    this.tags = tags;
  }

  setCompleted(completed: boolean): void {
    this.completed = completed;
  }

  setDates(createdDate: number | null, endDate: number | null): void {
    this.createdDate = createdDate;
    this.endDate = endDate;
  }

  renderDates(): string {
    return [
      this.createdDate && format(this.createdDate, DATE_FORMAT),
      this.endDate && format(this.endDate, DATE_FORMAT),
    ]
      .filter((v) => !!v)
      .join(" - ");
  }

  static getColumnHeader(): string {
    const col = Object.keys(titleToColumnKey) as (keyof ITask)[];
    const colStr = col.map((k) => titleToColumnKey[k]).join(SPLIT);
    return colStr;
  }

  getTextFormat(): string {
    const result: string[] = [];

    result.push(this.id?.substring(33) || "");
    result.push(this.title || "");
    result.push(this.tags ? this.tags.map((v) => v.name).join(",") : "");
    result.push(this.completed ? "true" : "false");
    result.push(this.content || "");
    result.push(this.createdDate ? format(this.createdDate, DATE_FORMAT) : "");
    result.push(this.endDate ? format(this.endDate, DATE_FORMAT) : "");

    return result.join(SPLIT);
  }

  getJSONFormat(): string {
    return JSON.stringify(this.get(), null, 4);
  }

  static stringToTask(rowString: string): Task | null {
    if (rowString.trim() === "") return null;
    const resultSet = rowString.split(SPLIT).map((v) => v.trim());
    const task = Task.create({
      id: uuid(),
      title: resultSet[1],
      completed: resultSet[3] === "true",
      tags: resultSet[2]
        .split(",")
        .map((t) => createTag(uuid(), t))
        .filter((v) => v !== null),
      content: resultSet[4],
      createdDate: Task.isValidDateValue(resultSet[5])
        ? parse(resultSet[5], DATE_FORMAT, new Date()).getTime()
        : null,
      endDate: Task.isValidDateValue(resultSet[6])
        ? parse(resultSet[6], DATE_FORMAT, new Date()).getTime()
        : null,
    });

    return task!;
  }
}
