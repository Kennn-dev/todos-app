import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import useTodoForm from "@/hooks/form.hooks";
import type { TaskUpdatePayload } from "@/models/Task.model";
import type { DrawerRoot } from "@base-ui/react";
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
  const { form } = useTodoForm(open, initialValues, onSubmit);

  const parsedValue = (date: number | null) => {
    if (date === null) return undefined;
    return new Date(date);
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange} swipeDirection="down">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            <DrawerDescription>Plan your mind</DrawerDescription>
          </DrawerHeader>

          <div className="p-4 px-3 flex-1 min-h-0 overflow-y-auto">
            <FieldGroup>
              <form.Field
                name="title"
                children={(field) => (
                  <Field>
                    <FieldLabel>Task title</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value!}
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
                <form.Field
                  name="createdDate"
                  children={(field) => (
                    <Field>
                      <FieldLabel>Start Date</FieldLabel>
                      <CustomDatePicker
                        key={field.name}
                        id={field.name}
                        mode="single"
                        selected={parsedValue(field.state.value)}
                        onDayBlur={field.handleBlur}
                        onSelect={(e) =>
                          field.handleChange(e ? e!.getTime() : null)
                        }
                      />
                    </Field>
                  )}
                />
                <form.Field
                  name="endDate"
                  children={(field) => (
                    <Field>
                      <FieldLabel>End Date</FieldLabel>
                      <CustomDatePicker
                        key={field.name}
                        id={field.name}
                        mode="single"
                        selected={parsedValue(field.state.value)}
                        onDayBlur={field.handleBlur}
                        onSelect={(e) =>
                          field.handleChange(e ? e!.getTime() : null)
                        }
                      />
                    </Field>
                  )}
                />
              </div>
              <form.Field
                name="tags"
                children={(field) => (
                  <Field>
                    <FieldLabel>Tags</FieldLabel>
                    <InputTags
                      key={field.name}
                      placeholder="Tags ..."
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e)}
                    />
                  </Field>
                )}
              />

              {/* <Field>
                <FieldLabel>Status</FieldLabel>
                <BadgeCombobox />
              </Field> */}
              <form.Field
                name="content"
                children={(field) => (
                  <Field>
                    <FieldLabel>Content</FieldLabel>
                    <Textarea
                      id={field.name}
                      name={field.name}
                      value={field.state.value!}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Content task ..."
                      rows={10}
                      className="min-h-40 resize-none"
                    />
                  </Field>
                )}
              />
            </FieldGroup>
          </div>

          <DrawerFooter className="pt-2">
            <Button
              // disabled={!isValidTaskName(text)}
              onClick={form.handleSubmit}
            >
              Submit
            </Button>
            <DrawerClose render={<Button variant="outline" />}>
              Cancel
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </form>
    </Drawer>
  );
}
