import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Gucci T-shirt",
    price: 8000,
    category: "T-shirt",
    size: ["S", "M", "L"],
    colors: ["Red", "Black"],
    images: [
      { url: "https://picsum.photos/500/500?random=1" },
      { url: "https://picsum.photos/500/500?random=2" },
    ],
  },
  {
    id: 2,
    name: "Nike Sports Hoodie",
    price: 12000,
    category: "Hoodie",
    size: ["M", "L", "XL"],
    colors: ["Gray", "Black"],
    images: [
      { url: "https://picsum.photos/500/500?random=3" },
      { url: "https://picsum.photos/500/500?random=4" },
    ],
  },
  {
    id: 3,
    name: "Adidas Jogger Pants",
    price: 9500,
    category: "Pants",
    size: ["S", "M", "L"],
    colors: ["Black", "Navy"],
    images: [
      { url: "https://picsum.photos/500/500?random=5" },
      { url: "https://picsum.photos/500/500?random=6" },
    ],
  },
  {
    id: 4,
    name: "Levi’s Denim Jacket",
    price: 18000,
    category: "Jacket",
    size: ["M", "L"],
    colors: ["Blue"],
    images: [
      { url: "https://picsum.photos/500/500?random=7" },
      { url: "https://picsum.photos/500/500?random=8" },
    ],
  },
  {
    id: 5,
    name: "Puma Running Shorts",
    price: 6000,
    category: "Shorts",
    size: ["S", "M", "L"],
    colors: ["Black", "Green"],
    images: [
      { url: "https://picsum.photos/500/500?random=9" },
      { url: "https://picsum.photos/500/500?random=10" },
    ],
  },
  {
    id: 6,
    name: "Zara Casual Shirt",
    price: 7500,
    category: "Shirt",
    size: ["S", "M", "L"],
    colors: ["White", "Blue"],
    images: [
      { url: "https://picsum.photos/500/500?random=11" },
      { url: "https://picsum.photos/500/500?random=12" },
    ],
  },
  {
    id: 7,
    name: "H&M Cotton Sweater",
    price: 9000,
    category: "Sweater",
    size: ["M", "L"],
    colors: ["Beige", "Brown"],
    images: [
      { url: "https://picsum.photos/500/500?random=13" },
      { url: "https://picsum.photos/500/500?random=14" },
    ],
  },
  {
    id: 8,
    name: "Uniqlo Slim Fit Jeans",
    price: 11000,
    category: "Jeans",
    size: ["S", "M", "L", "XL"],
    colors: ["Dark Blue", "Black"],
    images: [
      { url: "https://picsum.photos/500/500?random=15" },
      { url: "https://picsum.photos/500/500?random=16" },
    ],
  },
  {
    id: 9,
    name: "Balenciaga Oversized Tee",
    price: 22000,
    category: "T-shirt",
    size: ["M", "L", "XL"],
    colors: ["White", "Black"],
    images: [
      { url: "https://picsum.photos/500/500?random=17" },
      { url: "https://picsum.photos/500/500?random=18" },
    ],
  },
  {
    id: 10,
    name: "North Face Windbreaker",
    price: 20000,
    category: "Jacket",
    size: ["M", "L", "XL"],
    colors: ["Black", "Olive"],
    images: [
      { url: "https://picsum.photos/500/500?random=19" },
      { url: "https://picsum.photos/500/500?random=20" },
    ],
  },
];

const ProductList = () => {
  return (
    <main className="grid grid-cols-2 md:grid-cols-5 p-4 gap-6">
      {products.map((product) => (
        <ProductCard
          name={product.name}
          image={product.images[0].url}
          price={product.price}
          category={product.category}
          rating={4.5}
        />
      ))}
    </main>
  );
};

export default ProductList;
