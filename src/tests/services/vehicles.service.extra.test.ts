import { getVehicleById, deleteVehicle } from "../../services/vehicles.service";
import { Vehicle } from "../../modal/vehicle.model";

describe("Vehicles Service extra", () => {
  afterEach(() => jest.restoreAllMocks());

  it("getVehicleById returns vehicle when found", async () => {
    const mock = { _id: "v1", name: "r1" } as any;
    jest.spyOn(Vehicle, "findById").mockResolvedValue(mock as any);

    const res = await getVehicleById("v1");
    expect(res).toEqual(mock);
  });

  it("deleteVehicle returns deleted vehicle when found", async () => {
    const mock = { _id: "v2", name: "r2" } as any;
    jest.spyOn(Vehicle, "findByIdAndDelete").mockResolvedValue(mock as any);

    const res = await deleteVehicle("v2");
    expect(res).toEqual(mock);
  });
});
