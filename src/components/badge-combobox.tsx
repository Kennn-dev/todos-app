import type { StatusType } from "./custom-badge";
import CustomBadge from "./custom-badge";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./ui/combobox";

export interface BadgeOption {
  label: string;
  value: StatusType;
}
interface BadgeComboboxProps {}
export default function BadgeCombobox(props: BadgeComboboxProps) {
  const options: BadgeOption[] = [
    {
      label: "Done",
      value: "Done",
    },
    {
      label: "Canceled",
      value: "Canceled",
    },
    {
      label: "In Progress",
      value: "In Progress",
    },
    {
      label: "New",
      value: "New",
    },
  ];
  return (
    <Combobox<BadgeOption>
      virtualized
      items={options}
      itemToStringValue={(option) => option.label}
    >
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(option: BadgeOption) => (
            <ComboboxItem key={option.value} value={option}>
              <CustomBadge type={option.value}>{option.label}</CustomBadge>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
