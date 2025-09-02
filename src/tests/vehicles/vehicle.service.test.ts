import { createVehicle } from "../../services/vehicles.service";
import { Vehicle } from "../../modal/vehicle.model";

jest.mock("../../modal/vehicle.model");

describe("Vehicle Service", () => {
  afterEach(() => jest.restoreAllMocks());

  it("should create a vehicle successfully", async () => {
  const mockVehicle = { _id: "v1", name: "MH12AB1234", capacity: 1000 };
  jest.spyOn(Vehicle.prototype, 'save' as any).mockResolvedValue(mockVehicle as any);

  const result = await createVehicle({ name: "MH12AB1234", capacity: 1000, tyres: 6 });
  expect(result).toEqual(mockVehicle);
  });

  it("should throw error if regNo is missing", async () => {
    await expect(createVehicle({} as any)).rejects.toThrow();
  });
});
