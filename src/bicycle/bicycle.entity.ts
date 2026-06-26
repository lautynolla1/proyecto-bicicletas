import { Schema, model, Document, Types } from "mongoose";

export type BicycleStatus = "AVAILABLE" | "IN_USE" | "MAINTENANCE";

export interface IBicycle extends Document {
  _id: Types.ObjectId;
  code: string;
  currentStation: string;
  status: BicycleStatus;
  unlockCode: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const bicycleSchema = new Schema<IBicycle>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    currentStation: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["AVAILABLE", "IN_USE", "MAINTENANCE"],
      default: "AVAILABLE",
    },
    unlockCode: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const BicycleModel = model<IBicycle>("Bicycle", bicycleSchema);
