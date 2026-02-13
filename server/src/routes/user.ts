import { Router } from "express";
import {
  loginUser,
  logout,
  registerUser,
  updateAvatar,
  updatePassword,
  updateUser,
} from "../controllers/user";
import { isLoggedIn } from "../middlewares/authMiddleware";
import { upload } from "../middlewares/multer-storage";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.put("/updateProfile", isLoggedIn, updateUser);
router.put("/updateAvatar", isLoggedIn, upload.single("avatar"), updateAvatar);
router.put("/updatePassword", isLoggedIn, updatePassword);

export default router;
