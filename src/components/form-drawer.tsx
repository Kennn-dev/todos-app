import useTodoForm from "@/app/form.hooks";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { isValidTaskName, type TaskUpdatePayload } from "@/models/Task.model";
import type { DrawerRoot } from "@base-ui/react";
import BadgeCombobox from "./badge-combobox";
import CustomDatePicker from "./custom-datepicker";
import InputTags from "./input-tags";
import { Button } from "./ui/button";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

interface FormDrawerProps {
  open: boolean;
  onOpenChange: (
    open: boolean,
    eventDetails?: DrawerRoot.ChangeEventDetails,
  ) => void;

  onSubmit: (payload: TaskUpdatePayload) => void;
  title: string;
  initialValues: TaskUpdatePayload;
}

export default function FormDrawer(props: FormDrawerProps) {
  const { open, onOpenChange, onSubmit, title, initialValues } = props;
  const { text, setTags, tags, setText, form } = useTodoForm(
    initialValues,
    onSubmit,
  );

  return (
    <Drawer open={open} onOpenChange={onOpenChange} swipeDirection="down">
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>Plan your mind</DrawerDescription>
        </DrawerHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        ></form>
        <div className="p-4 px-3 flex ">
          <FieldGroup>
            <form.Field
              name="title"
              children={(field) => (
                <Field>
                  <FieldLabel>Task title</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    type="text"
                    placeholder="What next todo ?"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        form.handleSubmit();
                      }
                    }}
                  />
                </Field>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Start Date</FieldLabel>
                <CustomDatePicker />
              </Field>
              <Field>
                <FieldLabel>End Date</FieldLabel>
                <CustomDatePicker />
              </Field>
            </div>

            <Field>
              <FieldLabel>Tags</FieldLabel>
              <InputTags
                placeholder="Tags ..."
                value={tags}
                onChange={setTags}
              />
            </Field>
            <Field>
              <FieldLabel>Status</FieldLabel>
              <BadgeCombobox />
            </Field>
            <Field>
              <FieldLabel>Content</FieldLabel>
              <Textarea
                placeholder="Content task ..."
                rows={10}
                className="min-h-40 resize-none"
              />
            </Field>
          </FieldGroup>
        </div>

        <DrawerFooter>
          <Button disabled={!isValidTaskName(text)} onClick={form.handleSubmit}>
            Submit
          </Button>
          <DrawerClose render={<Button variant="outline" />}>
            Cancel
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
