import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import sweetRoutes from "./routes/sweet.routes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Sweet Shop API running");
});

app.use("/api/auth", authRoutes);
app.use("/api/sweets", sweetRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
