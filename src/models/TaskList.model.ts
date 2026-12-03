import type { ExportType, TaskUpdatePayload } from "./Task.model";
import Task from "./Task.model";

export default class TaskList {
  tasks: Task[] = [];

  private constructor(tasks: Task[]) {
    this.tasks = tasks;
  }

  static create(tasks: Task[] = []): TaskList {
    return new TaskList(tasks);
  }

  clone(): TaskList {
    return new TaskList(this.tasks.map((t) => t.clone()));
  }

  static fromText(str: string): TaskList {
    if (str.trim() === "") return TaskList.create();
    const rows = str.split("\n");
    if (rows.length <= 1) return TaskList.create();
    rows.shift(); // remove header
    return TaskList.create(
      rows.map((s) => Task.stringToTask(s)).filter((v) => v !== null),
    );
  }

  isEmpty(): boolean {
    return this.tasks.length === 0;
  }

  get(): Task[] {
    return this.tasks;
  }

  getTaskById(id: string): Task | null {
    return this.tasks.find((t) => t.id === id) ?? null;
  }

  addTask(task: Task): void {
    this.tasks.push(task);
  }

  editTask(id: string, payload: TaskUpdatePayload): boolean {
    const task = this.getTaskById(id);
    if (!task || !task.canEdit() || !Task.isValidTaskName(payload.title))
      return false;

    task.setTitle(payload.title!);
    task.setContent(payload.content!);
    task.setTags(payload.tags);
    task.setDates(payload.createdDate, payload.endDate);
    return true;
  }

  deleteTask(id: string): void {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  toggleComplete(id: string): void {
    this.getTaskById(id)?.toggleComplete();
  }

  exportToTextFormat(): string {
    return [
      Task.getColumnHeader(),
      ...this.tasks.map((t) => t.getTextFormat()),
    ].join("\n");
  }

  mappingToJSON(): string {
    return JSON.stringify(
      this.tasks.map((t) => t.get()),
      null,
      4,
    );
  }

  exportDataByType(type: ExportType): string {
    if (this.isEmpty()) return "Empty data";
    if (type === "text") return this.exportToTextFormat();
    if (type === "json") return this.mappingToJSON();
    return "Invalid export type";
  }
}
