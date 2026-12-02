import { useTodos } from "@/app/todos.hooks";
import type { ISearchQuery } from "@/models/Search.model";
import SearchQuery from "@/models/Search.model";
import type { TaskUpdatePayload } from "@/models/Task.model";
import { FileExportIcon, FileImportIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMemo, useRef, useState } from "react";
import CustomEmpty from "./empty";
import FormDrawer from "./form-drawer";
import Task from "./task";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Input } from "./ui/input";

export type Mode = { type: "create" } | { type: "edit"; id: string };
interface ListProps {
  query: ISearchQuery;
}
export default function List(props: ListProps) {
  const { query } = props;
  console.log(query);
  const {
    addTask,
    tasks,
    deleteTask,
    toggleTask,
    getFormValue,
    editTask,
    filterTasks,

    exportTasks,
    importTasks,
  } = useTodos();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>({ type: "create" });

  const isCreateMode = mode.type === "create";
  const isEditMode = mode.type === "edit";

  const handleSubmit = (payload: TaskUpdatePayload) => {
    console.log(payload);
    let result: boolean = false;
    if (isCreateMode) {
      result = addTask(payload);
    }

    if (isEditMode) {
      result = editTask(mode.id, payload);
    }

    setOpen(!result);
  };

  const handleEdit = (id: string) => {
    setOpen(true);
    setMode({ type: "edit", id });
  };

  const handleCreate = () => {
    setOpen(true);
    setMode({ type: "create" });
  };

  const getInitialValue = (id: string | null): TaskUpdatePayload => {
    const _default: TaskUpdatePayload = {
      tags: [],
      title: "",
      content: "",
      createdDate: null,
      endDate: null,
    };
    if (id === null) return _default;
    const task = getFormValue(id);
    if (!task) return _default;

    return task;
  };

  const handleInputChange = (e: any) => {
    e.preventDefault();
    importTasks(e.target.files as File[]);
  };

  const selected = (id: string | null) =>
    mode?.type === "edit" && mode.id === id;
  const formValue = getInitialValue(isCreateMode ? null : mode.id);
  const dataByQuery = useMemo(() => {
    const qs = SearchQuery.create(query);
    return filterTasks(qs);
  }, [query, filterTasks]);
  console.log("dataBYQuery", dataByQuery);

  return (
    <div className="flex flex-col gap-5">
      <div className="text-right space-x-1.5">
        <Input
          accept=".txt"
          ref={ref}
          className="invisible"
          id="import-file"
          type="file"
          onChange={handleInputChange}
        />
        <Button
          variant={"outline"}
          onClick={() => (ref.current as any).click()}
        >
          <HugeiconsIcon icon={FileImportIcon} color="currentColor" />
          <span>Import</span>
        </Button>
        {/*  */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant={"outline"}>
                <HugeiconsIcon icon={FileExportIcon} color="currentColor" />
                <span>Export</span>
              </Button>
            }
          ></DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => exportTasks("text")}>
                To text (*.txt)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => exportTasks("json")}>
                To JSON (*.json)
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        {/*  */}
      </div>
      <div className="flex flex-col gap-3">
        {!dataByQuery.length && (
          <Card>
            <CustomEmpty />
          </Card>
        )}
        {dataByQuery.map((task) => (
          <Task
            key={task.id}
            task={task}
            onDelete={deleteTask}
            onToggleCheck={toggleTask}
            onEdit={handleEdit}
            selected={selected(task.id)}
          />
        ))}
      </div>
      <div className="text-right">
        <Button onClick={handleCreate}>Create</Button>
      </div>
      <FormDrawer
        title={`${isCreateMode ? "Create" : "Edit"} ${isEditMode ? formValue.title : "Task"}`}
        open={open}
        onOpenChange={setOpen}
        onSubmit={handleSubmit}
        initialValues={formValue}
      />
    </div>
  );
}
