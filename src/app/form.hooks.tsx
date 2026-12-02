import type { TaskUpdatePayload } from "@/models/Task.model";
import { useForm } from "@tanstack/react-form";
import { useEffect } from "react";

export const EMPTY_TASK_FORM: TaskUpdatePayload = {
  title: "",
  content: "",
  createdDate: null,
  endDate: null,
  tags: [],
};

const toFormValues = (data: TaskUpdatePayload): TaskUpdatePayload => ({
  title: data.title ?? "",
  content: data.content ?? "",
  createdDate: data.createdDate ?? null,
  endDate: data.endDate ?? null,
  tags: data.tags ?? [],
});

export default function useTodoForm(
  open: boolean,
  initialValues: TaskUpdatePayload,
  onSubmit: (d: TaskUpdatePayload) => void,
) {
  const form = useForm({
    defaultValues: toFormValues(initialValues),
    onSubmit(props) {
      onSubmit(props.value);
    },
  });

  function initForm(data: TaskUpdatePayload) {
    form.reset(toFormValues(data));
  }

  function reset() {
    form.reset(EMPTY_TASK_FORM);
  }

  useEffect(() => {
    if (open) initForm(initialValues);
  }, [open]);

  return {
    reset,
    initForm,
    form,
  };
}
