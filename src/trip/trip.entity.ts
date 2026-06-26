import { Schema, model, Document, Types } from "mongoose";

export type TripStatus = "ACTIVE" | "FINISHED";

export interface ITrip extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  bicycle: Types.ObjectId;
  unlockCode: string;
  startStation: string;
  endStation: string | null;
  status: TripStatus;
  startedAt: Date;
  endedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const tripSchema = new Schema<ITrip>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    bicycle: {
      type: Schema.Types.ObjectId,
      ref: "Bicycle",
      required: true,
    },
    unlockCode: {
      type: String,
      required: true,
    },
    startStation: {
      type: String,
      required: true,
    },
    endStation: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: ["ACTIVE", "FINISHED"],
      default: "ACTIVE",
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    endedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const TripModel = model<ITrip>("Trip", tripSchema);
