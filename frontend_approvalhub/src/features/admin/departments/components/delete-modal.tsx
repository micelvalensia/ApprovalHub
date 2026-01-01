import { DeleteConfirmationModal } from "@/components/delete-confirmation-modal";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  departmentName: string;
  isLoading?: boolean;
}

export function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  departmentName,
  isLoading = false,
}: DeleteModalProps) {
  return (
    <DeleteConfirmationModal
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Delete Department"
      itemName={departmentName}
      itemType="department"
      isLoading={isLoading}
    />
  );
}
