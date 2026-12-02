import { EMPTY_SEARCH_QUERY, type ISearchQuery } from "@/models/Search.model";
import { useForm } from "@tanstack/react-form";

export default function useSearchForm(
  onSearch?: (query: ISearchQuery) => void,
  initialValues: ISearchQuery = EMPTY_SEARCH_QUERY,
) {
  const form = useForm({
    defaultValues: initialValues,
    listeners: {
      onChange: ({ formApi }) => onSearch?.(formApi.state.values),
      onChangeDebounceMs: 300,
    },
    onSubmit: ({ value }) => onSearch?.(value),
  });

  const reset = () => {
    form.reset(EMPTY_SEARCH_QUERY);
    onSearch?.(initialValues);
  };

  return { form, reset };
}
