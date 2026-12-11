import type { TagModel } from "../../models/tag.model.ts";
import type { TagBodyDto } from "./tag-body.dto.ts";
import type { TagInput } from "./tag-input.dto.ts";

export interface TagDto {
  id: string;
  name: string;
}

// domain to schema
export function toTagDto(tag: TagModel): TagDto {
  const t = tag.toProps();
  return {
    id: t.id,
    name: t.name,
  };
}

// schema to domain
export function toTagInput(body: TagBodyDto): TagInput {
  return {
    name: body.name,
  };
}
