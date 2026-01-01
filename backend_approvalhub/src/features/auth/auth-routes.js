import express from "express";
import {
  loginController,
  registerController,
  refreshTokenController,
  logoutController,
  getMeController,
} from "./auth-controller.js";
import { validate } from "../../middlewares/validate.js";
import { loginValidation, registerValidation } from "./auth-validation.js";
import { authenticate } from "../../middlewares/token.js";

const router = express.Router();

router.post("/register", validate(registerValidation), registerController);
router.post("/login", validate(loginValidation), loginController);
router.post("/refresh-token", refreshTokenController);
router.post("/logout", logoutController);
router.get("/me", authenticate, getMeController);

export default router;
