import { notFound } from "../../middlewares/notFound.middleware";
import { errorHandler } from "../../middlewares/error.middleware";

describe("Middlewares", () => {
  it("notFound returns 404 json", () => {
  const req: any = { originalUrl: "/test-route" };
  const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };

  notFound(req, res);

  expect(res.status).toHaveBeenCalledWith(404);
  expect(res.json).toHaveBeenCalledWith({ success: false, message: `Route /test-route not found` });
  });

  it("errorHandler sends error status and message", () => {
    const err: any = { statusCode: 418, message: "test" };
    const req: any = {};
    const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const next = jest.fn();

    errorHandler(err, req, res, next as any);

    expect(res.status).toHaveBeenCalledWith(418);
    expect(res.json).toHaveBeenCalledWith({ success: false, message: "test" });
  });
});
