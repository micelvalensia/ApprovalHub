import ApiError from "../../middlewares/ApiError.js";
import {
  loginService,
  registerService,
  refreshTokenService,
  logoutService,
} from "./auth-service.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};

export const registerController = async (req, res, next) => {
  try {
    const { username, email, password, dept_id, role } = req.body;

    const user = await registerService(
      username,
      email,
      password,
      dept_id,
      role
    );

    res.status(201).json({
      success: true,
      message: "Registrasi berhasil",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { token, refresh_token } = await loginService(email, password);

    res.cookie("refresh_token", refresh_token, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 hari
    });

    res.status(200).json({
      success: true,
      message: "Login berhasil",
      data: { token },
    });
  } catch (error) {
    next(error);
  }
};

export const refreshTokenController = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) {
      throw new ApiError(401, "Refresh token tidak ditemukan");
    }

    const { token } = await refreshTokenService(refreshToken);

    res.status(200).json({
      success: true,
      message: "Token berhasil diperbarui",
      data: { token },
    });
  } catch (error) {
    next(error);
  }
};

export const logoutController = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refresh_token;

    await logoutService(refreshToken);

    res.clearCookie("refresh_token", cookieOptions);

    res.status(200).json({
      success: true,
      message: "Logout berhasil",
    });
  } catch (error) {
    next(error);
  }
};

export const getMeController = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    next(error);
  }
};
