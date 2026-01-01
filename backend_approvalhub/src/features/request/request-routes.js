import express from "express";
import {
  getAllMyRequestsController,
  createRequestController,
} from "./request-controller.js";
import { authenticate } from "../../middlewares/token.js";
import { uploadRequestFiles } from "../../config/multer.js";

const router = express.Router();

router.get("/", authenticate, getAllMyRequestsController);

router.post(
  "/",
  authenticate,
  uploadRequestFiles.array("files", 10),
  createRequestController,
);

export default router;
