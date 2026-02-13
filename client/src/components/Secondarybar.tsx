import { Menu } from "lucide-react";

const categories = [
  "T-shirt",
  "Hoodie",
  "Jeans",
  "Jacket",
  "Sneakers",
  "Watch",
  "Accessories",
  "Gym",
];

const Secondarybar = () => {
  return (
    <header className="text-black bg-gray-200 py-2 px-10 md:px-0">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Menu />
          <p className="text-lg font-bold">Categories</p>
        </div>
        <div className="hidden md:flex items-center gap-3 font-medium text-base">
          {categories.map((category, index) => (
            <p key={index}>{category}</p>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Secondarybar;
