import {
  createUserService,
  deleteUserService,
  getAllUsersService,
  updateUserService,
} from "./user-service.js";

export const getAllUsersController = async (req, res, next) => {
  try {
    const data = await getAllUsersService();

    res.status(200).json({ data });
  } catch (error) {
    next(error);
  }
};

export const createUserController = async (req, res, next) => {
  try {
    const { username, email, password, dept_id, role } = req.body;

    const user = await createUserService(
      username,
      email,
      password,
      dept_id,
      role,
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

export const deleteUserController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedUser = await deleteUserService(id);

    res.status(200).json({ success: true, data: deletedUser });
  } catch (error) {
    next(error);
  }
};

export const updateUserController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const updatedUser = await updateUserService(id, data);

    res.status(200).json({
      success: true,
      message: "User berhasil diupdate",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};
