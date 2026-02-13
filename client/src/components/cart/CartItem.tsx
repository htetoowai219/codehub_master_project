import { Minus, Plus, Trash2 } from "lucide-react";

interface CartItemProps {
  name: string;
  size: string;
  color: string;
  price: number;
  image: string;
}

const CartItem = ({ name, size, color, price, image }: CartItemProps) => {
  return (
    <div className="flex justify-between border-b pb-4 border-b-gray-200">
      <div className="flex gap-2 items-center">
        <img src={image} alt={name} className="w-24 h-24 rounded-md" />
        <div className="flex flex-col">
          <span className="text-sm font-bold">{name}</span>
          <span className="text-xs font-medium text-gray-400">
            size - {size}
          </span>
          <span className="text-xs font-medium text-gray-400">
            color - {color}
          </span>
          <span className="font-bold mt-1 text-sm md:text-lg">{price} MMK</span>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between">
        <Trash2 className="w-5 h-5 text-red-600" />
        <div className="flex items-center gap-2">
          <button className="bg-black p-2 text-white rounded-md">
            <Plus className="w-2 md:w-4 h-2 md:h-4" />
          </button>
          <span className=" md:font-medium ">1</span>
          <button className="bg-black p-2 text-white rounded-md">
            <Minus className="w-2 md:w-4 h-2 md:h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
