import type { ComboboxRoot } from "@base-ui/react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./ui/combobox";

export interface Option<T = any> {
  label: string;
  value: T;
}
interface CustomComboboxProps {
  items: Option[];
  onChange?: (
    value: Option | null,
    eventDetails: ComboboxRoot.ChangeEventDetails,
  ) => void;
}
export default function CustomCombobox(props: CustomComboboxProps) {
  const { items, onChange } = props;
  return (
    <Combobox virtualized items={items} onValueChange={onChange}>
      <ComboboxInput showClear placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(option: Option, index) => (
            <ComboboxItem key={index} value={option}>
              {option.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
