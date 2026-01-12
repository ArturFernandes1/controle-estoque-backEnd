// src/app.js
import express from "express";
import cors from "cors";
import productRoutes from "./routes/equipment.routes.js";

const app = express();

app.use(cors());
app.use(express.json()); // permite receber JSON

app.use("/equipment", productRoutes);


export default app;
