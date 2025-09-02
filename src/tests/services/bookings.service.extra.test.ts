import {
  calculateRideDurationHours,
  createBooking,
  getBookingById,
} from "../../services/bookings.service";
import { Vehicle } from "../../modal/vehicle.model";
import { Booking } from "../../modal/booking.model";

describe("Bookings Service extra", () => {
  afterEach(() => jest.restoreAllMocks());

  it("calculateRideDurationHours throws on invalid pincodes", () => {
    expect(() => calculateRideDurationHours("abc", "123")).toThrow(
      "Invalid pincodes"
    );
  });

  it("createBooking throws when capacity exceeds vehicle capacity", async () => {
    jest.spyOn(Vehicle, "findById").mockResolvedValue({ capacity: 100 } as any);

    await expect(
      createBooking({
        vehicleId: "v1",
        capacityRequired: 200,
        fromPincode: "560001",
        toPincode: "560002",
        startTime: "2025-09-02T10:00:00Z",
      })
    ).rejects.toThrow("Capacity required exceeds vehicle capacity");
  });

  it("getBookingById returns booking via Booking.findById populate", async () => {
    const mockBooking = { _id: "b1", vehicle: { _id: "v1" } } as any;
    jest
      .spyOn(Booking, "findById")
      .mockImplementation(() => ({ populate: jest.fn().mockResolvedValue(mockBooking) } as any));

    const result = await getBookingById("b1");
    expect(result).toEqual(mockBooking);
  });
});
