import { Router } from "express";
import * as vehicleController from "../controllers/vehicles.controller";

const router = Router();

router.post("/", vehicleController.createVehicle);
router.get("/available", vehicleController.getAvailableVehicles);
router.get("/", vehicleController.getAllVehicles);
router.get("/:id", vehicleController.getVehicleById);
router.delete("/:id", vehicleController.deleteVehicle);

export default router;
