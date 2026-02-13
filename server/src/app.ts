import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./db/dbConnect";
import userRouters from "./routes/user";
import productRouters from "./routes/product";
import errorHandler from "./middlewares/errorHandler";
import { MultlerErrorHandler } from "./middlewares/multerErrorHandler";

dotenv.config({
  path: ".env",
});

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/api", userRouters);
app.use("/api", productRouters);

app.use(errorHandler);
app.use(MultlerErrorHandler);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});
