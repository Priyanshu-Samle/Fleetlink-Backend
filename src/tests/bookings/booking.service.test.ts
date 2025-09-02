import { createBooking } from "../../services/bookings.service";
import { Booking } from "../../modal/booking.model";
import { Vehicle } from "../../modal/vehicle.model";

describe("Booking Service", () => {
  afterEach(() => jest.restoreAllMocks());

  it("should create a booking successfully", async () => {
    const mockVehicle: any = { _id: "v1", name: "MH12AB1234", capacity: 1000 };
    const mockBooking: any = { _id: "b1", vehicle: mockVehicle._id };

    jest.spyOn(Vehicle, "findById").mockResolvedValue(mockVehicle as any);
    jest.spyOn(Booking.prototype, "save").mockResolvedValue(mockBooking as any);

    const result = await createBooking({
      vehicleId: mockVehicle._id,
      capacityRequired: 500,
      fromPincode: "560001",
      toPincode: "560078",
      startTime: "2025-09-02T10:00:00Z",
    });

    expect(result).toEqual(mockBooking);
  });

  it("should throw error if vehicle not found", async () => {
    jest.spyOn(Vehicle, "findById").mockResolvedValue(null as any);

    await expect(
      createBooking({
        vehicleId: "invalid",
        capacityRequired: 500,
        fromPincode: "560001",
        toPincode: "560078",
        startTime: "2025-09-02T10:00:00Z",
      })
    ).rejects.toThrow("Vehicle not found");
  });
});
