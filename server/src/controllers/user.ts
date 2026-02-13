import { Request, Response } from "express";
import { User } from "../models/user";
import asyncHandler from "../utils/asyncHandler";
import generateToken from "../utils/generateToken";
import { AuthRequest } from "../middlewares/authMiddleware";
import { uploadAvatar } from "../utils/cloudinary";

// @route POST | api/register
// @desc Register a new user
// @access Public
export const registerUser = asyncHandler(
  async (req: Request, res: Response) => {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      res.status(400);
      throw new Error("User already exists with this email address");
    }

    const newUser = await User.create({
      name,
      email,
      password,
      role: "customer",
    });

    if (newUser) {
      res.status(201).json({
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      });
    }
  },
);

// @route POST | api/login
// @desc Authenticate user & get token
// @access Public
export const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser && (await existingUser.matchPassword(password))) {
    generateToken(res, existingUser._id);

    res.status(200).json({
      _id: existingUser._id,
      name: existingUser.name,
      email: existingUser.email,
      role: existingUser.role,
      avatarUrl: existingUser.avatarUrl,
    });
  } else {
    res.status(404);
    throw new Error("User not found with this credentials.");
  }
});

// @route POST | api/logout
// @desc Clear token cookie
// @access Public
export const logout = asyncHandler(async (req: Request, res: Response) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ message: "Logged out successfully" });
});

// @route PUT | api/updateProfile
// @desc Update User Profile Infomation
// @access Private | Customer
export const updateUser = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.user?._id;
    const { name, email, avatarUrl } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    if (name !== undefined) user.name = req.body.name;
    if (email !== undefined) user.email = req.body.email;
    if (avatarUrl !== undefined) user.avatarUrl = req.body.avatarUrl;

    const updatedUser = await user.save();

    if (updatedUser) {
      res.status(200).json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        avatarUrl: updatedUser.avatarUrl,
        role: updatedUser.role,
      });
    }
  },
);

// @route PUT | api/updateAvatar
// @desc Update User Profile Avatar
// @access Private | Customer
export const updateAvatar = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    if (!req.file) {
      res.status(400);
      throw new Error("No image uploaded");
    }

    const user = await User.findById(req.user?._id);

    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    const result: any = await uploadAvatar(
      req.file.buffer,
      user._id.toString(),
    );

    user.avatarUrl = result.secure_url;
    await user.save();

    res.json({
      name: user.name,
      email: user.email,
      avatarUrl: result.secure_url,
    });
  },
);

// @route PUT | api/changePassword
// @desc Change user password
// @access Private
export const updatePassword = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.user?._id;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      res.status(400);
      throw new Error("Required Credentials.");
    }

    const user = await User.findById(userId);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    const isMatch = await user.matchPassword(oldPassword);
    if (!isMatch) {
      res.status(401);
      throw new Error("Invalid Credential");
    }

    const isSame = await user.matchPassword(newPassword);
    if (isSame) {
      res.status(400);
      throw new Error("New password must be different from old password");
    }

    user.password = newPassword;
    await user.save();

    generateToken(res, user._id);

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
    });
  },
);
