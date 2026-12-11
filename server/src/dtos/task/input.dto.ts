import type { TagInput } from "../tag/tag-input.dto.ts";

export interface TaskInput {
  title: string;
  content: string | null;
  tagNames: TagInput[];
  createdDate: Date | null;
  endDate: Date | null;
}
