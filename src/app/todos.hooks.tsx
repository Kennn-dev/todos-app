import {
  // deleteTask,
  // editTask,
  // exportDataByType,
  // importTxtStringToData,
  // toggleComplete,
  type ExportType,
  type TaskUpdatePayload,
} from "@/models/Task.model";
import TaskList from "@/models/TaskList.model";
import Task from "@/models/TaskV2.model";
import { uuid } from "@/utils";
import { useState } from "react";

export function useTodos() {
  const [taskList, setTaskList] = useState<TaskList>(TaskList.create());

  const addTask = (task: TaskUpdatePayload): boolean => {
    const newTask = Task.create({
      title: task.title,
      tags: task.tags,
      completed: false,
      content: task.content,
      createdDate: task.createdDate,
      endDate: task.endDate,
      id: uuid(),
    });
    if (newTask === null) return false;
    setTaskList(taskList.addTask(newTask));
    return true;
  };

  const toggleTask = (id: string) => {
    const newTaskList = taskList.toggleComplete(id);
    setTaskList(newTaskList);
  };

  const deleteTodo = (id: string) => {
    const newTaskList = taskList.deleteTask(id);
    setTaskList(newTaskList);
  };

  const getTaskById = (id: string): Task | undefined => {
    return taskList.getTaskById(id) || undefined;
  };

  const editTask = (id: string, task: TaskUpdatePayload) => {
    const newTaskList = taskList.editTask(id, task);
    setTaskList(newTaskList);
  };

  const exportTasks = (type: ExportType) => {
    const result = taskList.exportDataByType(type);
    let blob = new Blob([result], {
      type: type === "text" ? "text/plain" : "application/json",
    });
    let elemx = window.document.createElement("a");
    elemx.href = window.URL.createObjectURL(blob);
    elemx.download = "todo_export_" + Date.now().valueOf();
    elemx.style.display = "none";
    document.body.appendChild(elemx);
    elemx.click();
    document.body.removeChild(elemx);
  };

  const importTasks = (files: File[]) => {
    if (files.length === 0) return;
    if (files.length > 1) {
      window.alert("One file upload only !");
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      if (e.target === null) {
        console.log("Read Failed");
        return;
      }
      const text = e.target.result;
      const _tasks = importTxtStringToData(text?.toString() || "");

      // setTasks(_tasks);
    };
    reader.readAsText(files[0]);
  };

  return {
    tasks: taskList.get(),
    addTask,
    toggleTask,
    deleteTask: deleteTodo,
    getTaskById,
    editTask,

    exportTasks,
    importTasks,
  };
}
