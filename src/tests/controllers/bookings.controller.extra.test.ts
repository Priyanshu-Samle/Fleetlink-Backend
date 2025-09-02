import * as bookingController from "../../controllers/bookings.controller";
import * as bookingService from "../../services/bookings.service";

describe("Bookings Controller extra branches", () => {
  afterEach(() => jest.restoreAllMocks());

  it("getAllBookings returns bookings on success", async () => {
    const req: any = {};
    const res: any = { json: jest.fn() };

    const mock = [{ _id: "b1" }];
    jest.spyOn(bookingService, "getAllBookings").mockResolvedValue(mock as any);

    await bookingController.getAllBookings(req as any, res as any);

    expect(res.json).toHaveBeenCalledWith(mock);
  });

  it("getBookingById returns 400 when id missing", async () => {
    const req: any = { params: {} };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    await bookingController.getBookingById(req as any, res as any);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("getBookingById returns 404 when booking not found", async () => {
    const req: any = { params: { id: "x" } };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(bookingService, "getAllBookings").mockResolvedValue([] as any);

    await bookingController.getBookingById(req as any, res as any);

    expect(res.status).toHaveBeenCalledWith(404);
  });

  it("getBookingById returns 500 when service throws", async () => {
    const req: any = { params: { id: "x" } };
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    jest.spyOn(bookingService, "getAllBookings").mockRejectedValue(new Error("boom"));

    await bookingController.getBookingById(req as any, res as any);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "boom" });
  });
});
