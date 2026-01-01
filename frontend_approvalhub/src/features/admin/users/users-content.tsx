"use client";

import { HeaderPage } from "@/components/header-page";
import { Plus } from "lucide-react";
import { UserTable } from "./components/table-users";
import { AddModal } from "./components/add-modal";
import { EditModal, EditUserFormData } from "./components/edit-modal";
import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "./api/user";
import { useState } from "react";
import { User } from "./type";
import { UserFormData } from "./validation";
import {
  useCreateUsers,
  useUpdateUserMutation,
  useDeleteUserMutation,
} from "./mutation";
import { DeleteModal } from "./components/delete-modal";

interface EditUserData {
  id: number;
  username: string;
  email: string;
  dept_id: number;
  role: string;
}

export function UsersContent() {
  const [modalActive, setModalActive] = useState<null | string>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userToEdit, setUserToEdit] = useState<EditUserData | null>(null);

  const { data, isLoading } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const data = await getAllUsers();
      return data.data;
    },
    refetchOnMount: "always",
    staleTime: Infinity,
  });

  const createUserMutation = useCreateUsers();
  const updateUserMutation = useUpdateUserMutation();
  const deleteUserMutation = useDeleteUserMutation();

  const handleAddUser = (userData: UserFormData) => {
    createUserMutation.mutate(userData);
    setModalActive(null);
  };

  const handleEdit = (user: EditUserData) => {
    setUserToEdit(user);
    setModalActive("edit");
  };

  const handleUpdateUser = async (formData: EditUserFormData) => {
    if (userToEdit) {
      const updateData: Partial<{
        username: string;
        email: string;
        password: string;
        dept_id: number;
        role: string;
      }> = {};

      if (formData.username !== userToEdit.username) {
        updateData.username = formData.username;
      }
      if (formData.email !== userToEdit.email) {
        updateData.email = formData.email;
      }
      if (formData.password && formData.password.length > 0) {
        updateData.password = formData.password;
      }
      if (formData.dept_id !== userToEdit.dept_id) {
        updateData.dept_id = formData.dept_id;
      }
      if (formData.role !== userToEdit.role) {
        updateData.role = formData.role;
      }

      if (Object.keys(updateData).length > 0) {
        await updateUserMutation.mutateAsync({
          id: userToEdit.id,
          data: updateData,
        });
      }

      setModalActive(null);
      setUserToEdit(null);
    }
  };

  const handleDelete = (userId: number) => {
    const user = data?.find((u) => u.id === userId);
    if (user) {
      setSelectedUser(user);
      setModalActive("delete");
    }
  };

  const handleConfirmDelete = () => {
    if (selectedUser) {
      deleteUserMutation.mutate(selectedUser.id);
      setModalActive(null);
      setSelectedUser(null);
    }
  };

  const handleCloseModal = () => {
    setModalActive(null);
    setUserToEdit(null);
    setSelectedUser(null);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <HeaderPage
        subtitle="Manage users account"
        title="Users"
        button="Add User"
        IconButton={Plus}
        handleClick={() => setModalActive("add")}
      />

      <UserTable
        users={data!}
        onEdit={handleEdit}
        handleDelete={handleDelete}
      />

      <AddModal
        isOpen={modalActive === "add"}
        onClose={handleCloseModal}
        onSubmit={handleAddUser}
      />

      <EditModal
        isOpen={modalActive === "edit"}
        onClose={handleCloseModal}
        onSubmit={handleUpdateUser}
        user={userToEdit}
      />

      <DeleteModal
        userName={selectedUser?.username || ""}
        isOpen={modalActive === "delete"}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        isLoading={deleteUserMutation.isPending}
      />
    </div>
  );
}
