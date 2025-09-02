import { Request, Response } from "express";
import * as vehicleService from "../services/vehicles.service";

export const createVehicle = async (req: Request, res: Response) => {
  try {
    const { name, capacityKg, tyres } = req.body;

    if (!name || !capacityKg || !tyres) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const vehicle = await vehicleService.createVehicle({
      name,
      capacityKg,
      tyres,
    });

    res.status(201).json(vehicle);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllVehicles = async (_req: Request, res: Response) => {
  try {
    const vehicles = await vehicleService.getAllVehicles();
    res.json(vehicles);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAvailableVehicles = async (req: Request, res: Response) => {
  try {
    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

    const capacity = Number(capacityRequired);

    if (!capacity || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({ message: "Missing query parameters" });
    }

    const vehicles = await vehicleService.getAvailableVehicles({
      capacityRequired: capacity,
      fromPincode: String(fromPincode),
      toPincode: String(toPincode),
      startTime: String(startTime),
    });

    res.json(vehicles);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getVehicleById = async (req: Request, res: Response) => {
  try {
    const vehicle = await vehicleService.getVehicleById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }
    res.json(vehicle);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteVehicle = async (req: Request, res: Response) => {
  try {
    const deleted = await vehicleService.deleteVehicle(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Vehicle not found" });
    }
    res.json({ message: "Vehicle deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
