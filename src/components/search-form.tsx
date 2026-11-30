import BadgeCombobox from "./badge-combobox";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "./ui/field";
import { Input } from "./ui/input";

export default function SearchForm() {
  return (
    <FieldGroup>
      <FieldSet>
        <FieldLegend>Search</FieldLegend>
      </FieldSet>
      <Field>
        <FieldLabel>Title</FieldLabel>
        <Input type="text" />
      </Field>
      <Field>
        <FieldLabel>Status</FieldLabel>
        <BadgeCombobox />
      </Field>
    </FieldGroup>
  );
}
