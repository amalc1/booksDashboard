import { HistoryButton } from "./HistoryButton";
import { SearchInput } from "./SearchInput";

const SearchSection = () => {
  return (
    <div className="ml-[15%] flex items-center gap-2">
      <HistoryButton />

      <SearchInput />
    </div>
  );
};

export default SearchSection;
