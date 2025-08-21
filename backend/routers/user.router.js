import express from "express";
import { logIn, signUp } from "../controllers.js/user.controller.js";

const router = express.Router();

router.post("/signup", signUp);
router.post("/login", logIn);
router.get("/verify", () => {});

export default router;
