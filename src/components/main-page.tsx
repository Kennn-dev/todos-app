import { EMPTY_SEARCH_QUERY, type ISearchQuery } from "@/models/Search.model";
import { useState } from "react";
import List from "./list";
import SearchForm from "./search-form";

export default function Main() {
  const [query, setQuery] = useState<ISearchQuery>(EMPTY_SEARCH_QUERY);

  return (
    <div className=" ">
      <SearchForm onSearch={setQuery} />
      <List query={query} />
    </div>
  );
}
