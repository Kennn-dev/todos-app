import { isAfter } from "date-fns";

import { DATE_FORMAT, uuid } from "@/utils";
import { format, isValid, parse } from "date-fns";
import { createTag, type Tag } from "./Tag.model";
const SPLIT = " | ";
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
//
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
//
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

export interface TaskQuerySearch {
  keyword: string;
}

export function filterTasks(tasks: ITask[], query: TaskQuerySearch) {
  const keyword = query.keyword.trim().toLowerCase();
  return tasks.filter((t) => {
    return keyword === "" || t.title.toLowerCase().includes(keyword);
  });
}
export type ExportType = "text" | "json";

const titleToColumnKey: { [k in keyof ITaskExport]: string } = {
  id: "ID",
  completed: "Completed",
  content: "Content",
  title: "Title",
  tags: "Tags",
  createdDate: "Created Date",
  endDate: "End Date",
};

function formatToTaskExportData(task: ITask): ITaskExport {
  return {
    ...task,
    id: task.id.substring(33),
    tags: task.tags.map((v) => v.name).join(","),
    createdDate: task.createdDate
      ? format(task.createdDate?.toString(), DATE_FORMAT)
      : "",
    endDate: task.endDate ? format(task.endDate.toString(), DATE_FORMAT) : "",
  };
}

function formatToTaskImportData(task: ITaskImport): ITask | null {
  const createdDateParsed = parse(task.createdDate, DATE_FORMAT, new Date());
  const endDateParsed = parse(task.endDate, DATE_FORMAT, new Date());
  const tags = task.tags
    .split(",")
    .map((t) => createTag(uuid(), t))
    .filter((v) => v !== null);

  const t = create({
    id: task.id,
    title: task.title,
    content: task.content,
    completed: task.completed === "true",
    createdDate: isValid(createdDateParsed)
      ? createdDateParsed.getTime()
      : null,
    endDate: isValid(endDateParsed) ? endDateParsed.getTime() : null,
    tags,
  });

  return t;
}

export function exportDataByType(tasks: ITask[], type: ExportType) {
  let str = "";

  if (tasks.length === 0) return "Empty data";
  if (type !== "json" && type !== "text") return "Invalid export type";
  if (type === "text") {
    str = exportToStringData(tasks);
  }
  if (type === "json") {
    str = mappingToJSON(tasks);
  }

  return str;
}

function exportToStringData(tasks: ITask[]): string {
  let str = "";
  const col = Object.keys(tasks[0]) as (keyof ITask)[];

  const colStr = col.map((k) => titleToColumnKey[k]).join(SPLIT);
  str += colStr;
  tasks.forEach((t) => {
    const _str = col
      .map((k) => formatToTaskExportData(t)[k]?.toString())
      .join(SPLIT);
    str += "\n";
    str += _str;
  });

  return str;
}

export function importTxtStringToData(str: string): ITask[] {
  if (str.trim() === "") return [];
  const rows = str.split("\n");

  if (rows.length <= 1) return [];

  return convertStringToTaskObject(rows);
}

const convertStringToTaskObject = (rows: string[]): ITask[] => {
  const tasks: ITask[] = [];

  rows.shift();
  rows.forEach((s) => {
    if (s.trim() === "") return;
    const result = s.split(SPLIT).map((v) => v.trim());

    const task: ITaskImport = {
      id: uuid(),
      title: result[1],
      completed: result[2],
      tags: result[3],
      content: result[4],
      createdDate: result[5],
      endDate: result[6],
    };
    const t = formatToTaskImportData(task);
    if (t !== null) {
      tasks.push(t);
    }
  });

  return tasks;
};

const mappingToJSON = (tasks: ITask[]): string => {
  return JSON.stringify(tasks, null, 4);
};
