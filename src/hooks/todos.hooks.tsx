import type { Mode } from "@/components/list";
import type SearchQuery from "@/models/Search.model";
import type { ExportType, TaskUpdatePayload } from "@/models/Task.model";
import Task from "@/models/Task.model";
import TaskList from "@/models/TaskList.model";
import { uuid } from "@/utils";
import { useState } from "react";

export function useTodos() {
  const [taskList, setTaskList] = useState<TaskList>(() => TaskList.create());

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
    const next = taskList.clone();
    next.addTask(newTask);
    setTaskList(next);
    return true;
  };

  const toggleTask = (id: string) => {
    const next = taskList.clone();
    next.toggleComplete(id);
    setTaskList(next);
  };

  const deleteTodo = (id: string) => {
    const next = taskList.clone();
    next.deleteTask(id);
    setTaskList(next);
  };

  const getFormValue = (id: string): TaskUpdatePayload | null => {
    const task = taskList.getTaskById(id);
    if (!task) return null;
    const f = task.get();
    return {
      content: f.content || "",
      createdDate: f.createdDate,
      endDate: f.endDate,
      tags: f.tags,
      title: f.title || "",
    };
  };

  const editTask = (id: string, task: TaskUpdatePayload): boolean => {
    const next = taskList.clone();
    next.editTask(id, task);
    setTaskList(next);
    return true;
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
      setTaskList(TaskList.fromText(text?.toString() || ""));
    };
    reader.readAsText(files[0]);
  };

  const filterTasks = (query: SearchQuery) => {
    const list = taskList.get().filter((task) => !!query.isMatch(task));
    return list;
  };

  const handleSubmit = (
    mode: Mode,
    payload: TaskUpdatePayload,
    cb: (result: boolean) => void,
  ) => {
    let result: boolean = false;
    if (mode.type === "create") {
      result = addTask(payload);
    }
    if (mode.type === "edit") {
      result = editTask(mode.id, payload);
    }
    cb(!result);
  };

  return {
    tasks: taskList.get(),
    addTask,
    toggleTask,
    deleteTask: deleteTodo,
    getFormValue,
    editTask,
    filterTasks,

    onSubmit: handleSubmit,
    exportTasks,
    importTasks,
  };
}
