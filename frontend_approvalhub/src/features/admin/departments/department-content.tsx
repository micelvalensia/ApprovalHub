"use client";
import { HeaderPage } from "@/components/header-page";
import { Plus } from "lucide-react";
import { DepartmentTable } from "./components/table-departments";
import { useQuery } from "@tanstack/react-query";
import { getDepartments } from "./api/department";
import { useState } from "react";
import { AddModal } from "./components/add-modal";
import {
  useCreateDepartmentMutation,
  useUpdateDepartmentMutation,
  useDeleteDepartmentMutation,
} from "./mutation";
import { EditModal } from "./components/edit-modal";
import { DeleteModal } from "./components/delete-modal";
import { toast } from "@/components/toast";

interface Department {
  id: string;
  name: string;
  code: string;
  description?: string;
}
export function DepartmentContent() {
  const [activeModal, setActiveModal] = useState<null | string>(null);
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>(null);
  const [departmentToDelete, setDepartmentToDelete] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["departments"],
    queryFn: async () => {
      const data = await getDepartments();
      return data.data;
    },
    refetchOnMount: "always",
    staleTime: Infinity,
  });

  const createMutation = useCreateDepartmentMutation();
  const updateMutation = useUpdateDepartmentMutation();
  const deleteMutation = useDeleteDepartmentMutation();

  const handleCreateDepartment = async (data: {
    name: string;
    code: string;
    description?: string;
  }) => {
    await createMutation.mutateAsync(data);
    setActiveModal(null);
  };

  const handleUpdateDepartment = async (data: {
    name: string;
    code: string;
    description?: string;
  }) => {
    if (selectedDepartment) {
      const updateData: Partial<{
        name: string;
        code: string;
        description?: string;
      }> = {};

      if (data.name !== selectedDepartment.name) {
        updateData.name = data.name;
      }

      if (data.code !== selectedDepartment.code) {
        updateData.code = data.code;
      }

      if (data.description !== (selectedDepartment.description || "")) {
        updateData.description = data.description;
      }

      // Only proceed if there are changes
      if (Object.keys(updateData).length > 0) {
        await updateMutation.mutateAsync({
          id: selectedDepartment.id,
          data: updateData,
        });
      }

      setActiveModal(null);
      setSelectedDepartment(null);
    }
  };

  const handleDelete = async (id: string) => {
    const department = data?.find((dept: any) => dept.id === id);

    if (department && department._count.users > 0) {
      toast.error(
        "Failed",
        `Cannot delete department "${department.nama}" because it has ${department._count.users} users assigned.`,
      );
      return;
    }

    if (department) {
      setDepartmentToDelete({
        id: department.id,
        name: department.nama,
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (departmentToDelete) {
      try {
        await deleteMutation.mutateAsync(departmentToDelete.id);
        setDepartmentToDelete(null);
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const handleCancelDelete = () => {
    setDepartmentToDelete(null);
  };

  const handleEditClick = (department: Department) => {
    setSelectedDepartment(department);
    setActiveModal("edit");
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setSelectedDepartment(null);
  };

  if (isLoading) {
    return <div>loading...</div>;
  }

  return (
    <div className="space-y-6">
      <HeaderPage
        teks={`Add new Departments`}
        subtitle="Manage organization departments"
        title="Departments"
        IconButton={Plus}
        button="Add new Departments"
        handleClick={() => setActiveModal("add")}
      />

      <AddModal
        isOpen={activeModal === "add"}
        onClose={handleCloseModal}
        onSubmit={handleCreateDepartment}
      />

      <EditModal
        isOpen={activeModal === "edit"}
        onClose={handleCloseModal}
        onSubmit={handleUpdateDepartment}
        department={selectedDepartment}
      />

      <DeleteModal
        isOpen={!!departmentToDelete}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        departmentName={departmentToDelete?.name || ""}
        isLoading={deleteMutation.isPending}
      />

      <DepartmentTable
        departments={data}
        onEdit={handleEditClick}
        handleDelete={handleDelete}
      />
    </div>
  );
}
