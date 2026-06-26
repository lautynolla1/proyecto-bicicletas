/**
 * Script de seed: inserta bicicletas de ejemplo en MongoDB.
 * Uso: ts-node src/seed.ts  (o compilarlo y correr con node)
 */
import dotenv from "dotenv";
import { connectDB } from "./config/database";
import { BicycleModel } from "./bicycle/bicycle.entity";
import mongoose from "mongoose";

dotenv.config();

const sampleBicycles = [
  { code: "BIKE-001", currentStation: "North Station", status: "AVAILABLE" },
  { code: "BIKE-002", currentStation: "South Station", status: "AVAILABLE" },
  { code: "BIKE-003", currentStation: "Central Station", status: "AVAILABLE" },
];

async function seed() {
  await connectDB();

  for (const bike of sampleBicycles) {
    const exists = await BicycleModel.findOne({ code: bike.code });
    if (!exists) {
      await BicycleModel.create(bike);
      console.log(`✅ Creada: ${bike.code}`);
    } else {
      console.log(`⏭️  Ya existe: ${bike.code}`);
    }
  }

  await mongoose.disconnect();
  console.log("Seed finalizado.");
}

seed();
