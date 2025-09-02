import mongoose, { Document, Schema } from "mongoose";

export interface IVehicle extends Document {
  name: string;
  capacityKg: number;             
  tyres: number;               
  createdAt: Date;
  updatedAt: Date;
}

const VehicleSchema: Schema<IVehicle> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      sparse: true, 
    },
    capacityKg: {
      type: Number,
      required: true,
      min: 100, // prevent zero capacity vehicles
    },
    tyres: {
      type: Number,
      required: true,
      min: 2,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

export const Vehicle = mongoose.model<IVehicle>("Vehicle", VehicleSchema);
