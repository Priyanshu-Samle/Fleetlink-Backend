import request from "supertest";
import app from "../../app";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";

let mongo: MongoMemoryServer;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

describe("Vehicle Routes", () => {
  beforeEach(async () => {
    // ensure clean database for each test
    await (mongoose.connection.db as any).dropDatabase();
  });

  it("POST /api/vehicles → should create a new vehicle", async () => {
    const res = await request(app)
      .post("/api/vehicles")
      .send({ name: "MH12AB1234", capacity: 1000, tyres: 6 });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("MH12AB1234");
  });

  it("GET /api/vehicles/search → should return empty list if no vehicles", async () => {
    const res = await request(app).get("/api/vehicles");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("GET /api/vehicles/:id → should return created vehicle", async () => {
    const createRes = await request(app)
      .post("/api/vehicles")
      .send({ name: "MH12AB9999", capacity: 1200, tyres: 6 });

    const id = createRes.body._id;
    const res = await request(app).get(`/api/vehicles/${id}`);

    expect(res.status).toBe(200);
    expect(res.body._id).toBe(id);
  });

  it("DELETE /api/vehicles/:id → should delete vehicle", async () => {
    const createRes = await request(app)
      .post("/api/vehicles")
      .send({ name: "MH12AB8888", capacity: 1300, tyres: 6 });

    const id = createRes.body._id;
    const del = await request(app).delete(`/api/vehicles/${id}`);

    expect(del.status).toBe(200);
    expect(del.body.message).toBe("Vehicle deleted successfully");
  });
});
