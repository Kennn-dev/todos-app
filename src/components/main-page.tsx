import List from "./list";
import SearchForm from "./search-form";

export default function Main() {
  return (
    <div className=" ">
      <SearchForm />
      <div className="mt-5"></div>
      <List />
    </div>
  );
}
