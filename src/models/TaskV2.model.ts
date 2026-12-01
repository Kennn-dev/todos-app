import { DATE_FORMAT, uuid } from "@/utils";
import { format, isAfter, parse } from "date-fns";
import { createTag, type Tag } from "./Tag.model";
import type { ITaskExport } from "./Task.model";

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

const titleToColumnKey: { [k in keyof ITaskExport]: string } = {
  id: "ID",
  completed: "Completed",
  content: "Content",
  title: "Title",
  tags: "Tags",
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

  static isValidTaskName(name: string | null): boolean {
    if (name === null) return false;
    if (name.trim() === "") return false;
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
    if (!Task.isValidTaskDate(task.createdDate, task.endDate)) return null;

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
    if (!Task.isValidTaskDate(createdDate, endDate))
      throw new Error("Invalid task dates");
    this.createdDate = createdDate;
    this.endDate = endDate;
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
    result.push(
      this.createdDate ? format(this.createdDate?.toString(), DATE_FORMAT) : "",
    );
    result.push(
      this.endDate ? format(this.endDate?.toString(), DATE_FORMAT) : "",
    );

    return result.join(SPLIT);
  }

  getJSONFormat(): string {
    return JSON.stringify(this.get(), null, 4);
  }

  static stringToTask(rowString: string): Task {
    const task = Task.create({
      id: uuid(),
      title: "",
      completed: false,
      tags: [],
      content: "",
      createdDate: null,
      endDate: null,
    });

    if (rowString.trim() === "") return task!;
    if (task === null) throw new Error("Failed to create task");
    const resultSet = rowString.split(SPLIT).map((v) => v.trim());
    task?.setId(uuid());
    task?.setTitle(resultSet[1]);
    task.setCompleted(resultSet[2] === "true");
    task?.setContent(resultSet[4]);

    task.setTags(
      resultSet[3]
        .split(",")
        .map((t) => createTag(uuid(), t))
        .filter((v) => v !== null),
    );
    task.setDates(
      resultSet[5].trim() === ""
        ? null
        : parse(resultSet[5], DATE_FORMAT, new Date()).getTime(),

      resultSet[6].trim() === ""
        ? null
        : parse(resultSet[6], DATE_FORMAT, new Date()).getTime(),
    );

    return task!;
  }

  // formatToTaskImportData(task: ITaskImport): ITask | null {
  //   const createdDateParsed = parse(task.createdDate, DATE_FORMAT, new Date());
  //   const endDateParsed = parse(task.endDate, DATE_FORMAT, new Date());

  //   const t = create({
  //     id: task.id,
  //     title: task.title,
  //     content: task.content,
  //     completed: task.completed === "true",
  //     createdDate: isValid(createdDateParsed)
  //       ? createdDateParsed.getTime()
  //       : null,
  //     endDate: isValid(endDateParsed) ? endDateParsed.getTime() : null,
  //     tags,
  //   });

  //   return t;
  // }

  // convertStringToTaskObject = (rows: string[]): ITask[] => {
  //   const tasks: ITask[] = [];

  //   rows.shift();
  //   rows.forEach((s) => {
  //     if (s.trim() === "") return;
  //     const result = s.split(SPLIT).map((v) => v.trim());

  //     const task: ITaskImport = {
  //       id: uuid(),
  //       title: result[1],
  //       completed: result[2],
  //       tags: result[3],
  //       content: result[4],
  //       createdDate: result[5],
  //       endDate: result[6],
  //     };
  //     const t = formatToTaskImportData(task);
  //     if (t !== null) {
  //       tasks.push(t);
  //     }
  //   });

  //   return tasks;
  // };

  //
}
