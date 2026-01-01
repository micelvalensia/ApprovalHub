import { prismaClient } from "../../config/database.js";
import bcrypt from "bcrypt";
import ApiError from "../../middlewares/ApiError.js";

export const getAllUsersService = async () => {
  return prismaClient.user.findMany({
    select: {
      id: true,
      dept_id: true,
      dept: {
        select: {
          id: true,
          nama: true,
        },
      },
      username: true,
      email: true,
      role: true,
    },
  });
};

export const createUserService = async (
  username,
  email,
  password,
  dept_id,
  role,
) => {
  // Check if user already exists
  const existingUser = await prismaClient.user.findFirst({
    where: {
      OR: [{ email }, { username }],
    },
  });

  if (existingUser) {
    throw new ApiError(400, "Email atau username sudah terdaftar");
  }

  // Check if department exists
  const department = await prismaClient.department.findUnique({
    where: { id: dept_id },
  });

  if (!department) {
    throw new ApiError(404, "Department tidak ditemukan");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await prismaClient.user.create({
    data: {
      username,
      email,
      password: hashedPassword,
      dept_id,
      role: role || "REQUESTER",
    },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      dept_id: true,
      dept: {
        select: {
          id: true,
          nama: true,
        },
      },
      created_at: true,
    },
  });

  return user;
};

export const updateUserService = async (id, data) => {
  const existingUser = await prismaClient.user.findUnique({
    where: { id: parseInt(id) },
  });

  if (!existingUser) {
    throw new ApiError(404, "User tidak ditemukan");
  }

  const updateData = {};

  if (data.username) {
    // Check if username already taken by another user
    const usernameExists = await prismaClient.user.findFirst({
      where: {
        username: data.username,
        id: { not: parseInt(id) },
      },
    });
    if (usernameExists) {
      throw new ApiError(400, "Username sudah digunakan");
    }
    updateData.username = data.username;
  }

  if (data.email) {
    // Check if email already taken by another user
    const emailExists = await prismaClient.user.findFirst({
      where: {
        email: data.email,
        id: { not: parseInt(id) },
      },
    });
    if (emailExists) {
      throw new ApiError(400, "Email sudah digunakan");
    }
    updateData.email = data.email;
  }

  if (data.password) {
    updateData.password = await bcrypt.hash(data.password, 10);
  }

  if (data.dept_id) {
    const department = await prismaClient.department.findUnique({
      where: { id: data.dept_id },
    });
    if (!department) {
      throw new ApiError(404, "Department tidak ditemukan");
    }
    updateData.dept_id = data.dept_id;
  }

  if (data.role) {
    updateData.role = data.role;
  }

  const updatedUser = await prismaClient.user.update({
    where: { id: parseInt(id) },
    data: updateData,
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      dept_id: true,
      dept: {
        select: {
          id: true,
          nama: true,
        },
      },
      updated_at: true,
    },
  });

  return updatedUser;
};

export const deleteUserService = async (id) => {
  const existingUser = await prismaClient.user.findFirst({
    where: { id: parseInt(id) },
  });

  if (!existingUser) {
    throw ApiError(404, "User not Found");
  }

  const deletedUser = await prismaClient.user.delete({
    where: {
      id: parseInt(id),
    },
  });

  return deletedUser;
};
