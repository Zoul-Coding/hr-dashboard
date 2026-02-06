import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const SearchInput = () => {
  return (
    <div className="relative">
      <Input
        type="search"
        placeholder="Search..."
        className="w-full md:w-64 px-6 py-5 bg-background-color border border-border-color-input rounded text-2xl text-color-text-one leading-24 shadow-none font-poppins font-medium focus:outline-none focus:ring-2 focus:ring-primary-title-color focus:border-primary-title-color"
      />
    </div>
  );
};

export default SearchInput;
