import {
  getAllDepartmentsWithUserCountService,
  createDepartmentService,
  updateDepartmentService,
  deleteDepartmentService,
} from "./department-service.js";

export const getAllDepartmentsWithUserCountController = async (
  req,
  res,
  next,
) => {
  try {
    const data = await getAllDepartmentsWithUserCountService();

    res.status(200).json({ data });
  } catch (error) {
    next(error);
  }
};

export const createDepartmentController = async (req, res, next) => {
  try {
    const { name, code, description } = req.body;

    const data = await createDepartmentService({
      name,
      code,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Department created successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateDepartmentController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, code, description } = req.body;

    const data = await updateDepartmentService(id, {
      name,
      code,
      description,
    });

    res.status(200).json({
      success: true,
      message: "Department updated successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDepartmentController = async (req, res, next) => {
  try {
    const { id } = req.params;

    const data = await deleteDepartmentService(id);

    res.status(200).json({
      success: true,
      message: "Department deleted successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
};
