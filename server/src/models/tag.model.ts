import { randomUUID } from "node:crypto";
import { ValidationError } from "../errors/validation.error.ts";

export interface TagProps {
  id: string;
  name: string;
}

export class TagModel {
  readonly id: string;
  readonly name: string;

  private constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  static isValidName(name: string | null | undefined): boolean {
    return typeof name === "string" && name.trim() !== "";
  }

  static create(name: string): TagModel {
    if (!TagModel.isValidName(name))
      throw new ValidationError("TagModel name is required");
    return new TagModel(randomUUID(), name.trim());
  }

  static restore(props: TagProps): TagModel {
    return new TagModel(props.id, props.name);
  }

  toProps(): TagProps {
    return { id: this.id, name: this.name };
  }
}
