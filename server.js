import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";

 dotenv.config();

 const app = express();

 app.use(cors());
 app.use(express.json())

 connectDB();

 app.use("/api/auth",authRoutes);
 app.use("/api/notes",noteRoutes);

 app.listen(5000,()=>{
    console.log("server is running on port 5000")
 });