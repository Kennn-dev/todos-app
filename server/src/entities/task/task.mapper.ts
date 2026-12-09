import { TaskModel } from "../../models/task.model.ts";
import { Task } from "./task.entities.ts";

export class TaskMapper {
  private constructor() {}
  static toDomain(taskEntity: Task): TaskModel {
    const dm = TaskModel.restore({
      id: taskEntity.id,
      title: taskEntity.title,
      content: taskEntity.content,
      createdDate: taskEntity.created_date,
      endDate: taskEntity.end_date,
      completed: taskEntity.completed,
      tags: [], // TODO
    });
    return dm;
  }

  static toEntity(taskDm: TaskModel): Task {
    const p = taskDm.toProps();
    const entity = Task.restore(
      p.id!,
      p.title,
      p.content,
      p.completed,
      p.createdDate,
      p.endDate,
    );
    return entity;
  }
}
