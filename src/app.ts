import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import {connectDB} from "./utils/db";
import { errorHandler } from "./middlewares/error.middleware";
import { notFound } from "./middlewares/notFound.middleware";

// Routes
import vehicleRoutes from "./routes/vehicles.routes";
import bookingRoutes from "./routes/bookings.routes";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// API routes
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookings", bookingRoutes);

// Not Found Middleware
app.use(notFound);

// Error Handler Middleware
app.use(errorHandler);

export default app;
