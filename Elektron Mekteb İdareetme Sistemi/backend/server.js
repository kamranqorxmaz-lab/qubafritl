import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import gradeRoutes from "./routes/gradeRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/grades", gradeRoutes);

app.get("/", (_, res) => res.send("API işləyir 🚀"));

app.listen(process.env.PORT || 5000, () =>
  console.log("🚀 Server started")
);