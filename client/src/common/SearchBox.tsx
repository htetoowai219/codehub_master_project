import { Search } from "lucide-react";

const SearchBox = () => {
  return (
    <div className="w-96 relative hidden md:block">
      <form>
        <input className="bg-gray-200 focus:outline-0 py-2 ps-10 text-black text-sm w-full rounded-full" />
        <Search className="absolute top-[50%] -translate-y-[50%] left-2 text-black" />
      </form>
    </div>
  );
};

export default SearchBox;
