import { Router } from "express";
import * as bookingController from "../controllers/bookings.controller";

const router = Router();

router.post("/", bookingController.createBooking);
router.get("/", bookingController.getAllBookings);
router.get("/:id", bookingController.getBookingById);
router.delete("/:id", bookingController.deleteBookingById);
export default router;
