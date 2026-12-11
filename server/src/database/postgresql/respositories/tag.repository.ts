import type { Tag } from "../../../entities/tag/tag.entities.ts";
import { TagMapper } from "../../../entities/tag/tag.mapper.ts";
import type { TagModel } from "../../../models/tag.model.ts";
import type { TagRepository } from "../../../repositories/tag.repository.ts";
import type { Db } from "../connection.ts";
import {
  FIND_TAG_BY_ID,
  FIND_TAG_BY_NAME,
  UPSERT_TAG,
} from "../queries/tag.query.ts";

export default class PostgresTagRepository implements TagRepository {
  private readonly pool: Db;

  constructor(pgPool: Db) {
    this.pool = pgPool;
  }

  async findById(id: string): Promise<TagModel | null> {
    const { rows } = await this.pool.query<Tag>(FIND_TAG_BY_ID, [id]);
    return rows.length > 0 ? TagMapper.toDomain(rows[0]) : null;
  }

  async findByNameTag(name: string): Promise<TagModel | null> {
    const { rows } = await this.pool.query<Tag>(FIND_TAG_BY_NAME, [name]);
    return rows.length > 0 ? TagMapper.toDomain(rows[0]) : null;
  }

  async save(tag: TagModel): Promise<TagModel> {
    const t = tag.toProps();
    const { rows } = await this.pool.query<Tag>(UPSERT_TAG, [t.id, t.name]);
    return TagMapper.toDomain(rows[0]);
  }
}
