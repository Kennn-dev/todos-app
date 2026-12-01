import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { DATE_FORMAT } from "@/utils";
import { format } from "date-fns";
import React from "react";
import type { DayPicker } from "react-day-picker";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
type CustomDatePickerProps = React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
} & {
  placeholder?: string;
};
export default function CustomDatePicker(props: CustomDatePickerProps) {
  const {
    buttonVariant = "outline",
    placeholder = "Pick a date",
    ...rest
  } = props;
  const date =
    rest.mode === "single" || rest.mode === "range" ? rest.selected : null;

  if (rest.mode === "single") {
    console.log(rest.selected);
  }
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant={"outline"}
            data-empty={!date}
            className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
          >
            {date ? (
              format(date.toString(), DATE_FORMAT)
            ) : (
              <span>{placeholder}</span>
            )}
          </Button>
        }
      />
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar {...rest} />
      </PopoverContent>
    </Popover>
  );
}
