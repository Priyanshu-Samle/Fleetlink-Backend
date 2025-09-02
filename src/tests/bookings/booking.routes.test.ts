import request from "supertest";
import app from "../../app";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import {Vehicle} from "../../modal/vehicle.model";

let mongo: MongoMemoryServer;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

describe("Booking Routes", () => {
  let vehicleId: string;

  beforeEach(async () => {
  // ensure clean database then create vehicle
  await (mongoose.connection.db as any).dropDatabase();
  const vehicle = await Vehicle.create({ name: "MH12AB5678", capacity: 2000, tyres: 6 });
  vehicleId = (vehicle as any)._id.toString();
  });

  it("POST /api/bookings → should create a booking", async () => {
    const res = await request(app).post("/api/bookings").send({
      vehicleId,
  capacityRequired: 500,
      fromPincode: "560001",
      toPincode: "560078",
      startTime: "2025-09-02T10:00:00Z",
    });

  expect(res.status).toBe(201);
  expect(res.body.vehicle).toBe(vehicleId);
  });

  it("GET /api/bookings/:id → should return booking details", async () => {
    const createRes = await request(app).post("/api/bookings").send({
  vehicleId,
  capacityRequired: 500,
  fromPincode: "560001",
  toPincode: "560078",
  startTime: "2025-09-02T10:00:00Z",
    });

    const bookingId = createRes.body._id;
    const res = await request(app).get(`/api/bookings/${bookingId}`);

    expect(res.status).toBe(200);
    expect(res.body._id).toBe(bookingId);
  });
});
