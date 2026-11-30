import { isAfter } from "date-fns";
import type { Tag } from "./Tag.model";

export interface ITask {
  id: string;
  title: string;
  completed: boolean;
  // v2
  tags: Tag[];
  content: string;
  createdDate: number | null;
  endDate: number | null;
}
export interface TaskUpdatePayload extends Pick<
  ITask,
  "tags" | "title" | "content" | "createdDate" | "endDate"
> {}

export function create(task: ITask): ITask | null {
  if (!isValidTaskName(task.title)) return null;
  if (!isValidTaskDate(task.createdDate, task.endDate)) return null;
  return {
    id: task.id,
    title: task.title.trim(),
    completed: task.completed,
    tags: task.tags,
    content: task.content,
    createdDate: task.createdDate || null,
    endDate: task.endDate || null,
  };
}

export function toggleComplete(tasks: ITask[], id: string): ITask[] {
  return tasks.map((t) => {
    if (t.id === id) {
      return {
        ...t,
        completed: !t.completed,
      };
    }
    return t;
  });
}

export function deleteTask(tasks: ITask[], id: string): ITask[] {
  const ts = [...tasks];
  return ts.filter((t) => t.id !== id);
}

export function addTagToTask(task: ITask, tag: Tag): ITask {
  return {
    ...task,
    tags: [...task.tags, tag],
  };
}

export function isValidTaskName(name: string): boolean {
  if (name.trim() === "") return false;
  return true;
}

export function isValidTaskDate(
  createdDate: number | null,
  endDate: number | null,
) {
  if (createdDate === null || endDate === null) return false;
  return isAfter(endDate, createdDate);
}

export function editTask(
  id: string,
  tasks: ITask[],
  task: TaskUpdatePayload,
): ITask[] | null {
  const target = tasks.find((t) => t.id === id);
  if (!target || !canEdit(target) || !isValidTaskName(task.title)) return null;

  return tasks.map((t) =>
    t.id === id ? { ...t, ...task, title: task.title.trim() } : t,
  );
}
export const canEdit = (task: ITask) => !task.completed;

interface TaskQuerySearch {
  keyword: string;
}

export function filterTasks(tasks: ITask[], query: TaskQuerySearch) {
  const keyword = query.keyword.trim().toLowerCase();
  return tasks.filter((t) => {
    return keyword === "" || t.title.toLowerCase().includes(keyword);
  });
}
