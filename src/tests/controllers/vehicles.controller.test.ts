import { createVehicle, getVehicleById, deleteVehicle } from "../../controllers/vehicles.controller";
import * as vehicleService from "../../services/vehicles.service";

describe("Vehicles Controller (unit)", () => {
  afterEach(() => jest.restoreAllMocks());

  it("createVehicle returns 400 when fields missing", async () => {
    const req: any = { body: {} };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    await createVehicle(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalled();
  });

  it("getVehicleById returns 404 when not found", async () => {
    const req: any = { params: { id: "x" } };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(vehicleService, "getVehicleById").mockResolvedValue(null as any);

    await getVehicleById(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: "Vehicle not found" });
  });

  it("deleteVehicle returns 404 when not found", async () => {
    const req: any = { params: { id: "x" } };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(vehicleService, "deleteVehicle").mockResolvedValue(null as any);

    await deleteVehicle(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: "Vehicle not found" });
  });
});
