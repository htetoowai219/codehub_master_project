import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "../controllers/product";
import { isAdmin, isLoggedIn } from "../middlewares/authMiddleware";
import { createProductValidator } from "../validators/product";
import { validateRequest } from "../middlewares/vlidateRequest";

const router = Router();

router.post(
  "/products",
  isLoggedIn,
  isAdmin,
  createProductValidator,
  validateRequest,
  createProduct,
);
router.put("/products/:id", isLoggedIn, isAdmin, updateProduct);
router.delete("/products/:id", isLoggedIn, isAdmin, deleteProduct);

export default router;
