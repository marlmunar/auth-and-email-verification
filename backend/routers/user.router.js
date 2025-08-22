import express from "express";
import {
  getProfile,
  logIn,
  refreshToken,
  signUp,
} from "../controllers.js/user.controller.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/signup", signUp);
router.post("/login", logIn);
router.get("/profile", auth, getProfile);
router.post("/refresh", refreshToken);
// router.get("/verify", () => {});

export default router;
