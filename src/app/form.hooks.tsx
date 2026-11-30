import type { Tag } from "@/models/Tag.model";
import type { TaskUpdatePayload } from "@/models/Task.model";
import { useForm } from "@tanstack/react-form";
import { useEffect, useState } from "react";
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
    } as TaskUpdatePayload,
    validators: {},
    onSubmit(props) {
      onSubmit(props.value);
    },
  });
  const [text, setText] = useState<string>(initialValues.title);
  const [tags, setTags] = useState<Tag[]>(initialValues.tags);

  function initForm(data: TaskUpdatePayload) {
    setTags(data.tags);
    setText(data.title);
  }

  function reset() {
    setText(""); //
    setTags([]); //
    // setMode({ type: "create" });
  }

  useEffect(() => {
    setTags(initialValues.tags);
    setText(initialValues.title);
  }, [initialValues]);

  return {
    text,
    setTags,
    setText,
    tags,

    reset,
    initForm,

    form,
  };
}
