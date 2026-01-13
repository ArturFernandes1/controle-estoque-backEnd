import express from "express";
import cors from "cors";
import productRoutes from "./routes/equipment.routes.js";

const app = express();

app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://controle-estoque-silk.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

app.use("/equipment", productRoutes);

export default app;
