import express, { Request, Response } from "express";
import { BookingRequestBody } from "../types/booking";
import { createBooking } from "../services/createBooking";

const router = express.Router();

router.post("/create", async (req: Request, res: Response) => {
  try {
    const {
      selectedRoom,
      distributionChannelId,
      propertyId,
      arrivalDate,
      departureDate,
      villaOwnerId,
      tokens,
      guests,
      noPayment,
    } = req.body as BookingRequestBody;

    // Validation
    if (
      !selectedRoom ||
      !distributionChannelId ||
      !propertyId ||
      !arrivalDate ||
      !departureDate ||
      !villaOwnerId ||
      !tokens
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const result = await createBooking({
      selectedRoom,
      distributionChannelId,
      propertyId,
      arrivalDate,
      departureDate,
      villaOwnerId,
      tokens,
      guests,
      noPayment,
    });

    console.log("result", result);

    return res.status(200).json(result);
  } catch (error: any) {
    console.error("API Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
});

export default router;
