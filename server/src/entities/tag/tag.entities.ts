export class Tag {
  id: string;
  name: string;
  private constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  static restore(id: string, name: string): Tag {
    return new Tag(id, name);
  }
}
