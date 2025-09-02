import { Router } from "express";
import vehicleRoutes from "./vehicles.routes";
import bookingRoutes from "./bookings.routes";

const router = Router();

router.use("/vehicles", vehicleRoutes);
router.use("/bookings", bookingRoutes);

export default router;
