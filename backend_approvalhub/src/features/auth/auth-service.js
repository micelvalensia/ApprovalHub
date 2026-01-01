import bcrypt from "bcrypt";
import { prismaClient } from "../../config/database.js";
import ApiError from "../../middlewares/ApiError.js";
import {
  generateToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../middlewares/token.js";
import { logger } from "../../config/logging.js";

export const registerService = async (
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

export const loginService = async (email, password) => {
  const user = await prismaClient.user.findFirst({
    where: { email },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    logger.error(isPasswordValid);
    throw new ApiError(401, "Invalid Username or Password");
  }

  const token = generateToken(user);
  const refresh_token = generateRefreshToken(user);

  // Simpan refresh token ke database
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7 hari

  await prismaClient.refreshToken.create({
    data: {
      token: refresh_token,
      user_id: user.id,
      expires_at: expiresAt,
    },
  });

  return { token, refresh_token };
};

export const refreshTokenService = async (refreshToken) => {
  // Verify refresh token
  const decoded = verifyRefreshToken(refreshToken);

  // Cek apakah refresh token ada di database
  const storedToken = await prismaClient.refreshToken.findUnique({
    where: { token: refreshToken },
    include: { user: true },
  });

  if (!storedToken) {
    throw new ApiError(401, "Refresh token tidak valid");
  }

  // Cek apakah token sudah expired
  if (new Date() > storedToken.expires_at) {
    // Hapus token yang expired
    await prismaClient.refreshToken.delete({
      where: { id: storedToken.id },
    });
    throw new ApiError(401, "Refresh token sudah expired");
  }

  // Generate access token baru
  const newAccessToken = generateToken(storedToken.user);

  return { token: newAccessToken };
};

export const logoutService = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(400, "Refresh token tidak ditemukan");
  }

  // Hapus refresh token dari database
  await prismaClient.refreshToken.deleteMany({
    where: { token: refreshToken },
  });

  return { message: "Logout berhasil" };
};
