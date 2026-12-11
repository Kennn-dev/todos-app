import type { TagInput } from "../dtos/tag/tag-input.dto.ts";
import { toTagDto, type TagDto } from "../dtos/tag/tag.dto.ts";
import { ValidationError } from "../errors/validation.error.ts";
import { TagModel } from "../models/tag.model.ts";
import type { TagRepository } from "../repositories/tag.repository.ts";

// behavior
export default class TagService {
  private readonly repo: TagRepository;

  constructor(tagRepository: TagRepository) {
    this.repo = tagRepository;
  }

  async createTag(input: TagInput): Promise<TagDto> {
    const tag = TagModel.create(input.name);
    // tags.name is UNIQUE: check first so the client gets a clear 400.
    if (await this.repo.findByNameTag(tag.name)) {
      throw new ValidationError(`Tag "${tag.name}" already exists`);
    }
    const saved = await this.repo.save(tag);
    return toTagDto(saved);
  }
}
