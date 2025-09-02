import { Booking, IBooking } from "../modal/booking.model";
import { Vehicle } from "../modal/vehicle.model";

export const calculateRideDurationHours = (
  fromPincode: string,
  toPincode: string
): number => {
  const from = parseInt(fromPincode, 10);
  const to = parseInt(toPincode, 10);
  if (isNaN(from) || isNaN(to)) throw new Error("Invalid pincodes");
  return Math.abs(to - from) % 24;
};

export const createBooking = async (data: {
  vehicleId: string;
  capacityRequired: number;
  fromPincode: string;
  toPincode: string;
  startTime: string;
}): Promise<IBooking> => {
  const vehicle = await Vehicle.findById(data.vehicleId);
  if (!vehicle) throw new Error("Vehicle not found");

  if (data.capacityRequired > (vehicle as any).capacityKg) {
    throw new Error("Capacity required exceeds vehicle capacity");
  }

  // Calculate duration
  const durationHours = calculateRideDurationHours(
    data.fromPincode,
    data.toPincode
  );

  const startTime = new Date(data.startTime);
  const endTime = new Date(startTime);
  endTime.setHours(startTime.getHours() + durationHours);

  const booking = new Booking({
    vehicle: vehicle._id,
    capacityRequired: data.capacityRequired,
    fromPincode: data.fromPincode,
    toPincode: data.toPincode,
    startTime,
    endTime,
  });

  return await booking.save();
};

export const getAllBookings = async (): Promise<IBooking[]> => {
  return await Booking.find().populate("vehicle").sort({ createdAt: -1 });
};

export const getBookingById = async (id: string): Promise<IBooking | null> => {
  return await Booking.findById(id).populate("vehicle");
};

export const deleteBookingById = async (id: string): Promise<IBooking | null> => {
  return await Booking.findByIdAndDelete(id);
}
