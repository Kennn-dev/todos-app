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

  setTasks(tasks: Task[]): void {
    this.tasks = tasks;
  }

  getTaskById(id: string): Task | null {
    return this.tasks.find((t) => t.id === id) ?? null;
  }

  addTask(task: Task): void {
    this.tasks.push(task);
  }

  editTask(id: string, task: TaskUpdatePayload): void {
    const taskToEdit = this.getTaskById(id);

    if (
      !taskToEdit ||
      !taskToEdit.canEdit() ||
      !Task.isValidTaskName(task.title)
    )
      return;

    taskToEdit.setTitle(task.title!);
    taskToEdit.setContent(task.content!);
    taskToEdit.setTags(task.tags);
    taskToEdit.setDates(task.createdDate, task.endDate);

    this.tasks = this.tasks.map((t) => (t.id === id ? taskToEdit : t));
  }

  deleteTask(id: string): void {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  toggleComplete(id: string): void {
    this.tasks = this.tasks.map((t) => {
      if (t.id === id) {
        t.toggleComplete();
      }
      return t;
    });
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
    let str = "";
    if (this.isEmpty()) return "Empty data";
    if (type !== "json" && type !== "text") return "Invalid export type";
    if (type === "text") {
      return this.exportToTextFormat();
    }
    if (type === "json") {
      return this.mappingToJSON();
    }
    return str;
  }

  importTxtStringToData(str: string): void {
    if (str.trim() === "") {
      this.tasks = [];
      return;
    }
    const rows = str.split("\n");

    if (rows.length <= 1) {
      this.tasks = [];
      return;
    }
    rows.shift();
    this.tasks = rows
      .map((s) => Task.stringToTask(s))
      .filter((v) => v !== null);
  }
}
