import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/database";

import userRoutes from "./user/user.routes";
import bicycleRoutes from "./bicycle/bicycle.routes";
import tripRoutes from "./trip/trip.routes";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/users", userRoutes);
app.use("/api/bicycles", bicycleRoutes);
app.use("/api/trips", tripRoutes);

app.get("/", (_req, res) => {
  res.json({ message: "API de bicicletas compartidas funcionando 🚲" });
});

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
}

start();
