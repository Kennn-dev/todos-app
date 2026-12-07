import type { Task, TaskInput } from "../../entities/task.entities.ts";
import type { TaskFilter } from "../../repositories/task.repository.ts";
import type { TaskBodyDto } from "./task-body.dto.ts";
import type { TaskQueryDto } from "./task-query.dto.ts";

export interface TagDto {
  id: string;
  name: string;
}

export interface TaskDto {
  id: string;
  title: string;
  completed: boolean;
  tags: TagDto[];
  content: string | null;
  createdDate: number | null;
  endDate: number | null;
}

export interface TaskParamsDto {
  id: string;
}

const toDate = (ms: number | null | undefined) =>
  ms == null ? null : new Date(ms);

export function toTaskDto(task: Task): TaskDto {
  const t = task.toProps();
  return {
    id: t.id,
    title: t.title,
    completed: t.completed,
    tags: t.tags.map((tag) => tag.toJSON()),
    content: t.content,
    createdDate: t.createdDate?.getTime() ?? null,
    endDate: t.endDate?.getTime() ?? null,
  };
}

export function toTaskInput(body: TaskBodyDto): TaskInput {
  return {
    title: body.title,
    content: body.content ?? null,
    tagNames: (body.tags ?? []).map((t) => t.name),
    createdDate: toDate(body.createdDate),
    endDate: toDate(body.endDate),
  };
}

export function toTaskFilter(query: TaskQueryDto): TaskFilter {
  return {
    keyword: query.keyword,
    completed: query.completed,
    from: toDate(query.from) ?? undefined,
    to: toDate(query.to) ?? undefined,
  };
}
