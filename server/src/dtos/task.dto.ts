import type { Task, TaskInput } from "../entities/task.entities.ts";
import type { TaskFilter } from "../repositories/task.repository.ts";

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

export interface TaskBodyDto {
  title: string;
  content?: string | null;
  tags?: { id?: string; name: string }[];
  createdDate?: number | null;
  endDate?: number | null;
}

export interface TaskQueryDto {
  keyword?: string;
  completed?: boolean;
  from?: number;
  to?: number;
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

const nullableEpoch = { type: ["integer", "null"] } as const;

export const taskParamsSchema = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string", format: "uuid" } },
} as const;

export const taskQuerySchema = {
  type: "object",
  properties: {
    keyword: { type: "string" },
    completed: { type: "boolean" },
    from: { type: "integer" },
    to: { type: "integer" },
  },
} as const;

export const taskBodySchema = {
  type: "object",
  required: ["title"],
  additionalProperties: false,
  properties: {
    title: { type: "string", minLength: 1 },
    content: { type: ["string", "null"] },
    tags: {
      type: "array",
      items: {
        type: "object",
        required: ["name"],
        properties: { id: { type: "string" }, name: { type: "string" } },
      },
    },
    createdDate: nullableEpoch,
    endDate: nullableEpoch,
  },
} as const;
