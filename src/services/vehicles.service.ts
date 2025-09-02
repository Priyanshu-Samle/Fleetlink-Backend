import { Vehicle, IVehicle } from "../modal/vehicle.model";
import { Booking } from "../modal/booking.model";
import { calculateRideDurationHours } from "./bookings.service";

export const createVehicle = async (data: {
  name: string;
  capacityKg: number;
  tyres: number;
}): Promise<IVehicle> => {

  if (!data || !data.name || !data.capacityKg || !data.tyres) {
    throw new Error("registrationNumber, capacity and tyres are required");
  }

  const vehicle = new Vehicle(data);
  return await vehicle.save();
};


export const getAllVehicles = async (): Promise<IVehicle[]> => {
  return await Vehicle.find().sort({ createdAt: -1 });
};


export const getVehicleById = async (id: string): Promise<IVehicle | null> => {
  return await Vehicle.findById(id);
};


export const deleteVehicle = async (id: string): Promise<IVehicle | null> => {
  return await Vehicle.findByIdAndDelete(id);
};


export const getAvailableVehicles = async (params: {
  capacityRequired: number;
  fromPincode: string;
  toPincode: string;
  startTime: string; // ISO
}): Promise<Array<any>> => {
  const { capacityRequired, fromPincode, toPincode, startTime } = params;

  if (
    capacityRequired === undefined ||
    !fromPincode ||
    !toPincode ||
    !startTime
  ) {
    throw new Error("capacityRequired, fromPincode, toPincode and startTime are required");
  }

  const durationHours = calculateRideDurationHours(fromPincode, toPincode);

  const start = new Date(startTime);
  if (isNaN(start.getTime())) throw new Error("Invalid startTime");
  const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);

  const bookedVehicleIds = await Booking.find({
    startTime: { $lt: end },
    endTime: { $gt: start },
  }).distinct("vehicle");

  const vehicles = await Vehicle.find({
    capacityKg: { $gte: capacityRequired },
    _id: { $nin: bookedVehicleIds },
  });

  return vehicles.map((v) => ({
    _id: (v._id as any).toString(),
    name: v.name,
    capacityKg: v.capacityKg,
    tyres: v.tyres,
    createdAt: v.createdAt,
    estimatedRideDurationHours: durationHours,
  }));
};
