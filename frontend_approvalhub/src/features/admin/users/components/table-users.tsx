import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User } from "../type";

interface EditUserData {
  id: number;
  username: string;
  email: string;
  dept_id: number;
  role: string;
}

interface UserTableProps {
  users: User[];
  onEdit?: (user: EditUserData) => void;
  handleDelete: (value: number) => void;
}

export function UserTable({ users, onEdit, handleDelete }: UserTableProps) {
  const handleEdit = (user: User) => {
    if (onEdit) {
      onEdit({
        id: user.id,
        username: user.username,
        email: user.email,
        dept_id: user.dept_id || user.dept?.id,
        role: user.role,
      });
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role.toLowerCase()) {
      case "admin":
        return "destructive";
      case "approver":
        return "default";
      case "requester":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="border rounded-lg bg-white">
      <Table>
        <TableHeader>
          <TableRow className="border-b bg-gray-50/50">
            <TableHead className="font-medium text-gray-600 py-4">
              User
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4">
              Department
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4">
              Role
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4 text-right">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id} className="hover:bg-gray-50/50">
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-md flex items-center justify-center">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {user.username}
                    </div>
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <span className="font-medium text-gray-900">
                  {user.dept.nama}
                </span>
              </TableCell>
              <TableCell className="py-4">
                <Badge variant={getRoleBadgeVariant(user.role)}>
                  {user.role}
                </Badge>
              </TableCell>
              <TableCell className="py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-gray-100"
                    onClick={() => handleEdit(user)}
                  >
                    <Edit className="h-4 w-4 text-gray-600" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-gray-100"
                    onClick={() => handleDelete(user.id)}
                  >
                    <Trash2 className="h-4 w-4 text-gray-600" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
