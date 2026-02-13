import mongoose from "mongoose";

interface Image {
  url: string;
  public_alt: string;
}

interface IProduct extends mongoose.Document {
  name: string;
  description: string;
  price: number;
  instock_count: number;
  category: string;
  sizes: string[];
  colors: string[];
  images: Image[];
  is_newArrival: boolean;
  is_featured: boolean;
  rating_count: number;
  userId: mongoose.Types.ObjectId;
}

const productSchema = new mongoose.Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    instock_count: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    sizes: {
      type: [String],
      required: true,
    },
    colors: {
      type: [String],
      required: true,
    },
    images: {
      type: [
        {
          url: String,
          public_alt: String,
        },
      ],
    },
    is_newArrival: {
      type: Boolean,
      required: true,
    },
    is_featured: {
      type: Boolean,
      required: true,
    },
    rating_count: {
      type: Number,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      requireddPaths: true,
    },
  },
  { timestamps: true },
);

export const Product = mongoose.model<IProduct>("Product", productSchema);
