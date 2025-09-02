import * as vehicleController from "../../controllers/vehicles.controller";
import * as vehicleService from "../../services/vehicles.service";

describe("Vehicles Controller error branches", () => {
  afterEach(() => jest.restoreAllMocks());

  it("createVehicle returns 500 when service throws", async () => {
    const req: any = { body: { name: "r", capacity: 1, tyres: 4 } };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(vehicleService, "createVehicle").mockRejectedValue(new Error("oops"));

    await vehicleController.createVehicle(req, res as any);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "oops" });
  });

  it("getAllVehicles returns 500 when service throws", async () => {
    const req: any = {};
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(vehicleService, "getAllVehicles").mockRejectedValue(new Error("boom"));

    await vehicleController.getAllVehicles(req as any, res as any);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "boom" });
  });

  it("getVehicleById returns 500 when service throws", async () => {
    const req: any = { params: { id: "x" } };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(vehicleService, "getVehicleById").mockRejectedValue(new Error("err"));

    await vehicleController.getVehicleById(req as any, res as any);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "err" });
  });

  it("deleteVehicle returns 500 when service throws", async () => {
    const req: any = { params: { id: "x" } };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(vehicleService, "deleteVehicle").mockRejectedValue(new Error("err2"));

    await vehicleController.deleteVehicle(req as any, res as any);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "err2" });
  });
});
