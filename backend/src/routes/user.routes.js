import express from "express";
import auth from "../middlewares/auth.middleware.js";
import role from "../middlewares/role.middleware.js";
import {
  getAllUsers,
  activateUser,
  deactivateUser,
  getMyProfile,
  updateProfile,
  changePassword,
} from "../controllers/user.controller.js";

const router = express.Router();

/* ================= USER ROUTES ================= */

// Get logged-in user's profile
router.get("/me", auth, getMyProfile);

// Update logged-in user's profile
router.put("/me", auth, updateProfile);

// Change password
router.put("/change-password", auth, changePassword);

/* ================= ADMIN ROUTES ================= */

// Get all users
router.get("/", auth, role("admin"), getAllUsers);

// Activate user
router.patch("/:id/activate", auth, role("admin"), activateUser);

// Deactivate user
router.patch("/:id/deactivate", auth, role("admin"), deactivateUser);

export default router;
