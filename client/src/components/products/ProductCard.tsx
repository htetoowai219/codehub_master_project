import RatingCoverter from "../../common/RatingCoverter";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

const ProductCard = ({
  name,
  price,
  image,
  category,
  rating,
}: ProductCardProps) => {
  return (
    <div>
      <img src={image} alt={name} className="rounded-lg" />
      <p className="font-medium my-2">{name}</p>
      <RatingCoverter count={rating} />
      <p className="text-xl font-medium">{price} MMK</p>
    </div>
  );
};

export default ProductCard;
