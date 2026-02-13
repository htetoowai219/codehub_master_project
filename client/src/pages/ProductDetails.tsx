import { useEffect, useState } from "react";
import { useParams } from "react-router";
import RatingCoverter from "../common/RatingCoverter";
import { Check, Minus, Plus } from "lucide-react";

const product = {
  id: 4,
  name: "Levi’s Denim Jacket",
  price: 18000,
  description:
    "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis optio corrupti sapiente!",
  category: "Jacket",
  sizes: ["M", "L"],
  colors: ["#0744ED", "#000000", "#f20fcc"],
  rating: 3,
  images: [
    { url: "https://picsum.photos/500/500?random=7" },
    { url: "https://picsum.photos/500/500?random=8" },
    { url: "https://picsum.photos/500/500?random=9" },
    { url: "https://picsum.photos/500/500?random=10" },
  ],
};
const ProductDetails = () => {
  const [selectedImage, setSelectedImage] = useState<string>();
  const [selectedColor, setSelectedColor] = useState<string>("#000000");
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const { id } = useParams();

  useEffect(() => {
    if (product.images.length > 0) {
      setSelectedImage(product.images[0].url);
    }
  }, [product]);
  useEffect(() => {
    if (product.colors.length > 0) {
      setSelectedColor("#000000");
    }
  }, [product]);

  return (
    <section className="grid grid-cols-2 gap-8">
      <div className="grid grid-cols-4">
        <div className="col-span-1 flex flex-col gap-4">
          {product.images.map((image, index) => (
            <div
              className={`${selectedImage === image.url && "border-2 border-gray-400 w-fit rounded-xl "}`}
            >
              <img
                src={image.url}
                alt={image.url}
                key={index}
                className="w-24 h-24 object-cover rounded-xl cursor-pointer"
                onClick={() => setSelectedImage(image.url)}
              />
            </div>
          ))}
        </div>
        <img
          src={selectedImage}
          alt={selectedImage}
          className="col-span-3 h-full aspect-square rounded-xl"
        />
      </div>
      <div className="flex flex-col justify-between">
        <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
        <RatingCoverter count={product.rating} />
        <p className="text-3xl font-extrabold my-2">{product.price} MMK</p>
        <p className="text-sm font-medium text-gray-400">
          {product.description}
        </p>

        <hr className="mt-4 text-gray300" />

        <h2 className="text-xl font-bold my-2">Colors</h2>
        <div className="flex items-center gap-2">
          {product.colors.map((color, index) => (
            <div
              className={`flex items-center justify-center w-6 h-6 rounded-full cursor-pointer ${selectedColor === color ? "border-2 border-gray-500" : ""}`}
              key={index}
              style={{
                backgroundColor: color,
              }}
              onClick={() => setSelectedColor(color)}
            >
              <Check
                className={`text-gray-300 w-3 h-3 ${selectedColor === color ? "block" : "hidden"}`}
              />
            </div>
          ))}
        </div>

        <hr className="mt-4 text-gray-300" />

        <h2 className="text-xl font-bold my-2">Sizes</h2>
        <div className="flex items-center gap-2">
          {product.sizes.map((size, index) => (
            <div
              className={`border border-gray-400 text-gray-400 px-4 py-2 rounded-full text-sm cursor-pointer
                ${selectedSize === size && "text-white bg-black border-black"}`}
              key={index}
              style={{
                backgroundColor: size,
              }}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </div>
          ))}
        </div>

        <hr className="mt-4 text-gray-300" />

        <div className="mt-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="bg-black p-2 text-white rounded-md">
              <Plus className="w-2 md:w-4 h-2 md:h-4" />
            </button>
            <span className=" md:font-medium ">1</span>
            <button className="bg-black p-2 text-white rounded-md">
              <Minus className="w-2 md:w-4 h-2 md:h-4" />
            </button>
          </div>
          <button className="w-full text-center py-2 bg-black text-sm font-medium text-white rounded-xl">
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
