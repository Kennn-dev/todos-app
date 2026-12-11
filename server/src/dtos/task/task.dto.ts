import type { TaskModel } from "../../models/task.model.ts";
import type { TagInput } from "../tag/tag-input.dto.ts";
import type { TagDto } from "../tag/tag.dto.ts";
import type { TaskInput } from "./input.dto.ts";
import type { TaskBodyDto } from "./task-body.dto.ts";

export interface TaskDto {
  id: string;
  title: string;
  completed: boolean;
  tags: TagDto[];
  content: string | null;
  createdDate: string | null;
  endDate: string | null;
}

const toDate = (ms: string | null) => (ms == null ? null : new Date(ms));

// domain to schema
export function toTaskDto(task: TaskModel): TaskDto {
  const t = task.toProps();
  return {
    id: t.id!,
    title: t.title || "",
    completed: t.completed,
    tags: t.tags.map((tag) => tag.toProps()),
    content: t.content,
    createdDate: t.createdDate?.toISOString() ?? null,
    endDate: t.endDate?.toISOString() ?? null,
  };
}

// schema to domain
export function toTaskInput(body: TaskBodyDto): TaskInput {
  return {
    title: body.title,
    content: body.content ?? null,
    tagNames: (body.tags ?? []).map((t) => ({ name: t.name }) as TagInput),
    createdDate: toDate(body.createdDate),
    endDate: toDate(body.endDate),
  };
}
