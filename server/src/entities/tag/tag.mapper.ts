import { TagModel } from "../../models/tag.model.ts";
import { Tag } from "./tag.entities.ts";

export class TagMapper {
  private constructor() {}
  static toDomain(entity: Tag): TagModel {
    const dm = TagModel.restore({
      id: entity.id,
      name: entity.name,
    });
    return dm;
  }

  static toEntity(tagDm: TagModel): Tag {
    const p = tagDm.toProps();
    const entity = Tag.restore(p.id, p.name);
    return entity;
  }
}
