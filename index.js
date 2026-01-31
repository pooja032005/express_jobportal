import { connectDB } from "./Db/db.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./Routes/authRoutes.js";
import jobRoutes from "./Routes/jobRoutes.js";
import applyRoutes from "./Routes/applyRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
//MIDDLEWARE
app.use(express.json());
app.use(cors());
// Connect to Database
connectDB();
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/apply", applyRoutes);
//http://localhost:5000/api/auth/register
app.listen(PORT, () => {
  console.log(` Server running on ${PORT}`);
});
