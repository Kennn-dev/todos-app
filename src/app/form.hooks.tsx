import type { TaskUpdatePayload } from "@/models/Task.model";
import { useForm } from "@tanstack/react-form";
import { useEffect } from "react";
interface TaskFormActions {
  create(data: TaskUpdatePayload): boolean;
  update(id: string, data: TaskUpdatePayload): boolean;
}
export default function useTodoForm(
  initialValues: TaskUpdatePayload,
  onSubmit: (d: TaskUpdatePayload) => void,
) {
  const form = useForm({
    defaultValues: {
      title: "",
      content: "",
      createdDate: null,
      endDate: null,
      tags: [],
    } as TaskUpdatePayload,
    validators: {},
    onSubmit(props) {
      onSubmit(props.value);
    },
  });

  function initForm(data: TaskUpdatePayload) {}

  function reset() {
    // setMode({ type: "create" });
  }

  useEffect(() => {}, [initialValues]);

  return {
    reset,
    initForm,

    form,
  };
}
