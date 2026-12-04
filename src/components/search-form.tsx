import useSearchForm from "@/hooks/search-form.hooks";
import type { ISearchQuery } from "@/models/Search.model";
import { CleanFreeIcons } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import CustomDatePicker from "./custom-datepicker";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Field, FieldGroup, FieldLabel, FieldLegend } from "./ui/field";
import { Input } from "./ui/input";

interface SearchFormProps {
  onSearch?: (query: ISearchQuery) => void;
}
export default function SearchForm({ onSearch }: SearchFormProps) {
  const { form, reset } = useSearchForm(onSearch);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldLegend is="h3">🔎 Search everything</FieldLegend>
      <FieldGroup>
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 gap-y-1 items-center">
          <form.Field name="keyword">
            {(field) => (
              <Field className="col-span-3">
                <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                <Input
                  id={field.name}
                  type="search"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </Field>
            )}
          </form.Field>
          <form.Field name="completed">
            {(field) => (
              <Field orientation={"horizontal"} className="flex-wrap">
                <FieldLabel className="flex-none block w-full">
                  &nbsp;
                </FieldLabel>
                <Checkbox
                  id={field.name}
                  checked={field.state.value === true}
                  // bỏ tick -> undefined = không lọc theo trạng thái
                  onCheckedChange={(checked) =>
                    field.handleChange(checked ? true : undefined)
                  }
                />
                <FieldLabel htmlFor={field.name}>Completed</FieldLabel>
              </Field>
            )}
          </form.Field>
          <form.Field name="from">
            {(field) => (
              <Field className="col-span-2">
                <FieldLabel>Start Date</FieldLabel>
                <CustomDatePicker
                  id={field.name}
                  mode="single"
                  selected={field.state.value}
                  onDayBlur={field.handleBlur}
                  onSelect={(d) => field.handleChange(d ?? undefined)}
                />
              </Field>
            )}
          </form.Field>
          <form.Field name="to">
            {(field) => (
              <Field className="col-span-2">
                <FieldLabel>End Date</FieldLabel>
                <CustomDatePicker
                  id={field.name}
                  mode="single"
                  selected={field.state.value}
                  onDayBlur={field.handleBlur}
                  onSelect={(d) => field.handleChange(d ?? undefined)}
                />
              </Field>
            )}
          </form.Field>
          <div className="col-span-1">
            <Field>
              <FieldLabel>&nbsp;</FieldLabel>
              <Button onClick={reset} variant={"destructive"}>
                <HugeiconsIcon icon={CleanFreeIcons} />
                <span>Clear all</span>
              </Button>
            </Field>
          </div>
        </div>
      </FieldGroup>
    </form>
  );
}
