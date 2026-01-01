import { prismaClient } from "../../config/database.js";
import ApiError from "../../middlewares/ApiError.js";

export const getAllDepartmentsWithUserCountService = () => {
  return prismaClient.department.findMany({
    include: {
      _count: {
        select: {
          users: true,
        },
      },
    },
  });
};

export const createDepartmentService = async (data) => {
  const { name, code, description } = data;

  // Check if department with same code already exists
  const existingDept = await prismaClient.department.findFirst({
    where: { code },
  });

  if (existingDept) {
    throw new ApiError(400, "Department with this code already exists");
  }

  return prismaClient.department.create({
    data: {
      nama: name,
      code,
      description,
    },
  });
};

export const updateDepartmentService = async (id, data) => {
  // Check if department exists
  const existingDept = await prismaClient.department.findUnique({
    where: { id: parseInt(id) },
  });

  if (!existingDept) {
    throw new ApiError(404, "Department not found");
  }

  // Prepare update data - only include fields that are provided
  const updateData = {};

  if (data.name !== undefined) {
    updateData.nama = data.name;
  }

  if (data.description !== undefined) {
    updateData.description = data.description;
  }

  if (data.code !== undefined) {
    // Check if code is being changed and if new code already exists
    if (data.code !== existingDept.code) {
      const codeExists = await prismaClient.department.findFirst({
        where: {
          code: data.code,
          id: { not: parseInt(id) },
        },
      });

      if (codeExists) {
        throw new ApiError(400, "Department with this code already exists");
      }
    }
    updateData.code = data.code;
  }

  // Only update if there are fields to update
  if (Object.keys(updateData).length === 0) {
    throw new ApiError(400, "No valid fields provided for update");
  }

  return prismaClient.department.update({
    where: { id: parseInt(id) },
    data: updateData,
  });
};

export const deleteDepartmentService = async (id) => {
  // Check if department exists
  const existingDept = await prismaClient.department.findUnique({
    where: { id: parseInt(id) },
  });

  if (!existingDept) {
    throw new ApiError(404, "Department not found");
  }

  // Check if department has users
  const userCount = await prismaClient.user.count({
    where: { dept_id: parseInt(id) },
  });

  if (userCount > 0) {
    throw new ApiError(400, "Cannot delete department that has users assigned");
  }

  const deletedDepartment = await prismaClient.department.delete({
    where: {
      id: parseInt(id),
    },
  });

  return deletedDepartment;
};
