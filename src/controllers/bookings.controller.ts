import { Request, Response } from "express";
import * as bookingService from "../services/bookings.service";

export const createBooking = async (req: Request, res: Response) => {
  try {
    const { vehicleId, capacityRequired, fromPincode, toPincode, startTime } =
      req.body;

    if (!vehicleId || !capacityRequired || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const booking = await bookingService.createBooking({
      vehicleId,
      capacityRequired,
      fromPincode,
      toPincode,
      startTime,
    });

    res.status(201).json(booking);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllBookings = async (_req: Request, res: Response) => {
  try {
    const bookings = await bookingService.getAllBookings();
    res.json(bookings);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getBookingById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Booking id required" });

    const bookings = await bookingService.getAllBookings();
    const booking = bookings.find((b: any) => b._id.toString() === id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    res.json(booking);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteBookingById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Booking id required" });
    const booking = await bookingService.deleteBookingById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
