import type { TagModel } from "../models/tag.model.ts";

export interface TagRepository {
  findById(id: string): Promise<TagModel | null>;
  findByNameTag(name: string): Promise<TagModel | null>;
  save(data: TagModel): Promise<TagModel>;
}
