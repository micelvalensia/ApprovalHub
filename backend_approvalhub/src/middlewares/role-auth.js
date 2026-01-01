import ApiError from "./ApiError.js";

// Define available roles
export const ROLES = {
  ADMIN: "ADMIN",
  APPROVER: "APPROVER",
  REQUESTER: "REQUESTER",
};

// Role hierarchy (higher number = more permissions)
const ROLE_HIERARCHY = {
  [ROLES.REQUESTER]: 1,
  [ROLES.APPROVER]: 2,
  [ROLES.ADMIN]: 3,
};

/**
 * Middleware untuk authorize berdasarkan role tertentu
 * @param {...string} allowedRoles - Role yang diizinkan mengakses endpoint
 */
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // Pastikan user sudah authenticated
      if (!req.user) {
        throw new ApiError(401, "Unauthorized: Token tidak valid");
      }

      // Pastikan user memiliki role
      if (!req.user.role) {
        throw new ApiError(403, "Forbidden: Role tidak ditemukan");
      }

      // Validasi role yang diizinkan
      const validRoles = Object.values(ROLES);
      const invalidRoles = allowedRoles.filter(
        (role) => !validRoles.includes(role),
      );

      if (invalidRoles.length > 0) {
        throw new ApiError(
          500,
          `Invalid roles specified: ${invalidRoles.join(", ")}`,
        );
      }

      // Check apakah user role termasuk dalam allowed roles
      if (!allowedRoles.includes(req.user.role)) {
        throw new ApiError(
          403,
          `Forbidden: Role ${req.user.role} tidak memiliki akses ke endpoint ini`,
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Middleware untuk authorize berdasarkan minimum role level
 * @param {string} minimumRole - Role minimum yang diperlukan
 */
export const authorizeMinimumRole = (minimumRole) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        throw new ApiError(401, "Unauthorized: Token tidak valid");
      }

      if (!req.user.role) {
        throw new ApiError(403, "Forbidden: Role tidak ditemukan");
      }

      const userRoleLevel = ROLE_HIERARCHY[req.user.role];
      const minimumRoleLevel = ROLE_HIERARCHY[minimumRole];

      if (!userRoleLevel || !minimumRoleLevel) {
        throw new ApiError(500, "Invalid role configuration");
      }

      if (userRoleLevel < minimumRoleLevel) {
        throw new ApiError(
          403,
          `Forbidden: Membutuhkan role minimum ${minimumRole}`,
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Shorthand middlewares untuk setiap role
 */
export const adminOnly = () => authorizeRoles(ROLES.ADMIN);
export const approverOnly = () => authorizeRoles(ROLES.APPROVER);
export const requesterOnly = () => authorizeRoles(ROLES.REQUESTER);

/**
 * Combined role middlewares
 */
export const adminOrApprover = () =>
  authorizeRoles(ROLES.ADMIN, ROLES.APPROVER);
export const approverOrRequester = () =>
  authorizeRoles(ROLES.APPROVER, ROLES.REQUESTER);
export const allRoles = () =>
  authorizeRoles(ROLES.ADMIN, ROLES.APPROVER, ROLES.REQUESTER);

/**
 * Middleware untuk check apakah user adalah owner resource atau memiliki role yang lebih tinggi
 * @param {string} userIdField - Field name untuk user ID dalam request (default: 'userId')
 */
export const authorizeOwnerOrHigherRole = (userIdField = "userId") => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        throw new ApiError(401, "Unauthorized: Token tidak valid");
      }

      // Admin bisa akses semua
      if (req.user.role === ROLES.ADMIN) {
        return next();
      }

      // Check ownership
      const resourceUserId = req.params[userIdField] || req.body[userIdField];

      if (req.user.id === parseInt(resourceUserId)) {
        return next();
      }

      // Approver bisa akses resource dari requester
      if (req.user.role === ROLES.APPROVER) {
        // Bisa ditambahkan logic tambahan untuk check apakah resource milik requester
        return next();
      }

      throw new ApiError(
        403,
        "Forbidden: Anda hanya bisa mengakses resource milik sendiri",
      );
    } catch (error) {
      next(error);
    }
  };
};
