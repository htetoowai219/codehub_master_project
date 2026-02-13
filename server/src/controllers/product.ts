import { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler";
import { Product } from "../models/product";
import { AuthRequest } from "../middlewares/authMiddleware";

// @route POST | api/products
// @desc Create a new product
// @access Private / Admin
export const createProduct = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const {
      name,
      description,
      price,
      instock_count,
      category,
      sizes,
      colors,
      images,
      is_newArrival,
      is_featured,
      rating_count,
    } = req.body;

    const newProduct = await Product.create({
      name,
      description,
      price,
      instock_count,
      category,
      sizes,
      colors,
      images,
      is_newArrival,
      is_featured,
      rating_count,
      userId: req.user!._id,
    });

    if (newProduct) {
      res.status(201).json(newProduct);
    } else {
      throw new Error("Something went wrong while adding the product");
    }
  },
);

// @route PUT | api/products/:id
// @desc Update an existing product
// @access Private / Admin
export const updateProduct = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const {
      name,
      description,
      price,
      instock_count,
      category,
      sizes,
      colors,
      images,
      is_newArrival,
      is_featured,
      rating_count,
    } = req.body;

    const { id } = req.params;

    const existingProduct = await Product.findById(id);

    if (!existingProduct) {
      res.status(404);
      throw new Error("Product not found with this id.");
    }

    existingProduct.name = name || existingProduct.name;
    existingProduct.description = description || existingProduct.description;
    existingProduct.price = price || existingProduct.price;
    existingProduct.instock_count =
      instock_count || existingProduct.instock_count;
    existingProduct.category = category || existingProduct.category;
    existingProduct.sizes = sizes || existingProduct.sizes;
    existingProduct.colors = colors || existingProduct.colors;
    existingProduct.images = images || existingProduct.images;
    existingProduct.is_newArrival =
      is_newArrival || existingProduct.is_newArrival;
    existingProduct.is_featured = is_featured || existingProduct.is_featured;
    existingProduct.rating_count = rating_count || existingProduct.rating_count;

    const upadatedProduct = await existingProduct.save();

    res.status(200).json(upadatedProduct);
  },
);

// @route DELETE | api/products/:id
// @desc Delete an existing product
// @access Private / Admin
export const deleteProduct = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const existingProduct = await Product.findById(id);

    if (!existingProduct) {
      res.status(404);
      throw new Error("Product not found with this id.");
    }

    await existingProduct.deleteOne();

    res.status(200).json({ message: "Product deleted successfully" });
  },
);
