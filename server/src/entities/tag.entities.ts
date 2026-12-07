import { randomUUID } from "node:crypto";
import { ValidationError } from "../errors/validation.error.ts";

export interface TagProps {
  id: string;
  name: string;
}

export class Tag {
  readonly id: string;
  readonly name: string;

  private constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  static isValidName(name: string | null | undefined): boolean {
    return typeof name === "string" && name.trim() !== "";
  }

  static create(name: string): Tag {
    if (!Tag.isValidName(name))
      throw new ValidationError("Tag name is required");
    return new Tag(randomUUID(), name.trim());
  }

  static restore(props: TagProps): Tag {
    return new Tag(props.id, props.name);
  }

  toJSON(): TagProps {
    return { id: this.id, name: this.name };
  }
}
