import mongoose, { Document, Schema } from "mongoose";

export interface IBooking extends Document {
  vehicle: mongoose.Types.ObjectId;
  capacityRequired: number;
  fromPincode: string;
  toPincode: string;
  startTime: Date;
  endTime: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema<IBooking> = new Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },
    capacityRequired: {
      type: Number,
      required: true,
    },
    fromPincode: {
      type: String,
      required: true,
    },
    toPincode: {
      type: String,
      required: true,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Booking = mongoose.model<IBooking>("Booking", BookingSchema);
