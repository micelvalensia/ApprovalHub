import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import multer from "multer";

import routes from "./routes.js";
import errorHandler from "../middlewares/error.middleware.js";

const app = express();
const upload = multer({ dest: "uploads/" });

// ===== Global middlewares =====
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// ===== Routes =====
app.use("/", routes);

// ===== Error handler =====
app.use(errorHandler);

export default app;
