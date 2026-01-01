import {
  getAllMyRequestsService,
  createRequestService,
} from "./request-service.js";
import { createRequestValidation } from "./request-validation.js";
import ApiError from "../../middlewares/ApiError.js";

export const getAllMyRequestsController = async (req, res, next) => {
  try {
    const dept_id = req.user.dept_id;
    const requests = await getAllMyRequestsService(dept_id);

    res.status(200).json({ data: requests });
  } catch (error) {
    next(error);
  }
};

export const createRequestController = async (req, res, next) => {
  try {
    // 1. Validate request body (data sudah di-parse oleh multer)
    const { error, value } = createRequestValidation.validate(req.body, {
      abortEarly: false,
    });

    if (error) {
      throw new ApiError(400, error.details.map((d) => d.message).join(", "));
    }

    // 2. Get files from multer
    const files = req.files || [];

    // 3. Create request with files
    const result = await createRequestService(value, files, req.user);

    // 4. Convert BigInt to string for JSON response
    const response = {
      ...result,
      amount: result.amount ? result.amount.toString() : null,
    };

    res.status(201).json({
      message: "Request created successfully",
      data: response,
    });
  } catch (error) {
    next(error);
  }
};
