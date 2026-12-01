import type {
  ExportType,
  TaskQuerySearch,
  TaskUpdatePayload,
} from "./Task.model";
import type { ITask } from "./TaskV2.model";
import Task from "./TaskV2.model";

interface ITaskList {
  tasks: ITask[];
}

export default class TaskList {
  tasks: Task[] = [];

  private constructor(tasks: Task[]) {
    this.tasks = tasks;
  }

  static create() {
    return new TaskList([]);
  }

  isEmpty(): boolean {
    return this.tasks.length === 0;
  }

  get(): Task[] {
    return this.tasks;
  }

  setTasks(tasks: Task[]): void {
    this.tasks = new TaskList(tasks).get();
  }

  getTaskById(id: string): Task | null {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return null;
    return task;
  }

  addTask(task: Task): TaskList {
    return new TaskList([...this.tasks, task]);
  }

  editTask(id: string, task: TaskUpdatePayload): TaskList {
    const taskToEdit = this.getTaskById(id);

    if (
      !taskToEdit ||
      !taskToEdit.canEdit() ||
      !Task.isValidTaskName(task.title)
    )
      return this;

    taskToEdit.setTitle(task.title);
    taskToEdit.setContent(task.content);
    taskToEdit.setTags(task.tags);
    taskToEdit.setDates(task.createdDate, task.endDate);

    return new TaskList(this.tasks.map((t) => (t.id === id ? taskToEdit : t)));
  }

  deleteTask(id: string): TaskList {
    return new TaskList(this.tasks.filter((t) => t.id !== id));
  }

  private filterTasks(query: TaskQuerySearch): TaskList {
    const keyword = query.keyword.trim().toLowerCase();
    if (keyword === "") return this;
    return new TaskList(
      this.tasks.filter((t) => t.title?.toLowerCase().includes(keyword)),
    );
  }

  toggleComplete(id: string): TaskList {
    const list = this.tasks.map((t) => {
      if (t.id === id) {
        t.toggleComplete();
      }
      return t;
    });
    return new TaskList(list);
  }

  exportToTextFormat(): string {
    let str = Task.getColumnHeader();
    this.tasks.forEach((t) => {
      const _str = t.getTextFormat();
      str += "\n";
      str += _str;
    });

    return str;
  }

  mappingToJSON(): string {
    const tasks = this.tasks.map((t) => t.getJSONFormat());
    return JSON.stringify(tasks, null, 4);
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

  importTxtStringToData(str: string): TaskList {
    const emptyList = new TaskList([]);
    if (str.trim() === "") return emptyList;
    const rows = str.split("\n");

    if (rows.length <= 1) return emptyList;
    rows.shift(); // remove header
    return new TaskList(rows.map((s) => Task.stringToTask(s)));
  }
}
