import * as bookingController from "../../controllers/bookings.controller";
import * as bookingService from "../../services/bookings.service";

describe("Bookings Controller (unit)", () => {
  afterEach(() => jest.restoreAllMocks());

  it("createBooking returns 400 when fields missing", async () => {
    const req: any = { body: {} };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    await bookingController.createBooking(req, res as any);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("createBooking returns 500 when service throws", async () => {
    const req: any = {
      body: {
        vehicleId: "v1",
        capacityRequired: 100,
        fromPincode: "560001",
        toPincode: "560002",
        startTime: "2025-09-02T10:00:00Z",
      },
    };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(bookingService, "createBooking").mockRejectedValue(new Error("fail"));

    await bookingController.createBooking(req, res as any);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "fail" });
  });

  it("getAllBookings returns 500 when service throws", async () => {
    const req: any = {};
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(bookingService, "getAllBookings").mockRejectedValue(new Error("boom"));

    await bookingController.getAllBookings(req as any, res as any);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "boom" });
  });
});
