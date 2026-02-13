import { body } from "express-validator";

export const createProductValidator = [
  body("name").notEmpty().withMessage("Name is required."),
  body("description").notEmpty().withMessage("Description is required."),
  body("price").isNumeric().withMessage("Price is required."),
  body("instock_count").isInt().withMessage("Instock_count is required."),
  body("category").notEmpty().withMessage("Category is required."),
  body("sizes").isArray({ min: 1 }).withMessage("Sizes must be array."),
  body("colors").isArray({ min: 1 }).withMessage("Colors must be array."),
  body("images.*.url").notEmpty().withMessage("Each image must have url."),
  body("images.*.alt")
    .notEmpty()
    .withMessage("Each image must have alt."),
  body("is_newArrival")
    .isBoolean()
    .withMessage("is_newArrival must be boolean."),
  body("is_featured").isBoolean().withMessage("is_featured must be boolean."),
  body("rating_count").isInt().withMessage("rating_count must be integer."),
];

//  name,
//       description,
//       price,
//       instock_count,
//       category,
//       sizes,
//       colors,
//       images,
//       is_newArrival,
//       is_featured,
//       rating_count,
