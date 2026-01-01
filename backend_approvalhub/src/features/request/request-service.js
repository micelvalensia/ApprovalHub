import { prismaClient } from "../../config/database.js";
import { logger } from "../../config/logging.js";
import ApiError from "../../middlewares/ApiError.js";

export async function getAllMyRequestsService(dept_id) {
  const isExistDepartment = await prismaClient.department.findUnique({
    where: { id: dept_id },
  });

  if (!isExistDepartment) {
    throw new ApiError(404, "Department not found");
  }

  logger.info(isExistDepartment);

  const getAllRequests = await prismaClient.apiRequest.findMany({
    where: {
      code: isExistDepartment.code,
    },
    select: {
      id: true,
      title: true,
      description: true,
      status: true,
      createdAt: true,
      _count: {
        select: {
          attachments: true,
        },
      },
    },
  });

  return getAllRequests;
}

export async function createRequestService(data, files, user) {
  // Get user's department for code
  const department = await prismaClient.department.findUnique({
    where: { id: user.dept_id },
  });

  if (!department) {
    throw new ApiError(404, "Department not found");
  }

  // Create request with attachments in transaction
  const result = await prismaClient.$transaction(async (tx) => {
    // 1. Create the request
    const request = await tx.apiRequest.create({
      data: {
        title: data.title,
        description: data.description || null,
        type: data.approvalType,
        amount: data.amount ? BigInt(data.amount) : null,
        code: department.code,
        status: data.status || "PENDING",
      },
    });

    // 2. Create attachments if files exist
    if (files && files.length > 0) {
      const attachments = files.map((file) => ({
        requestId: request.id,
        fileName: file.originalname,
        filePath: file.path,
        fileSize: file.size,
        mimeType: file.mimetype,
      }));

      await tx.requestAttachment.createMany({
        data: attachments,
      });
    }

    // 3. Return request with attachments
    return tx.apiRequest.findUnique({
      where: { id: request.id },
      include: {
        attachments: true,
      },
    });
  });

  return result;
}
