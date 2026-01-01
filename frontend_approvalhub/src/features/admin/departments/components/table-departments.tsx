import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Building, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Department {
  id: string;
  nama: string;
  code: string;
  description: string;
  _count: {
    users: number;
  };
}

interface DepartmentTableProps {
  departments: Department[];
  onEdit?: (department: {
    id: string;
    name: string;
    code: string;
    description?: string;
  }) => void;
  handleDelete: (value: string) => void;
}

export function DepartmentTable({
  departments,
  onEdit,
  handleDelete,
}: DepartmentTableProps) {
  const handleEdit = (department: Department) => {
    if (onEdit) {
      onEdit({
        id: department.id,
        name: department.nama,
        code: department.code,
        description: department.description,
      });
    }
  };

  return (
    <div className="border rounded-lg bg-white">
      <Table>
        <TableHeader>
          <TableRow className="border-b bg-gray-50/50">
            <TableHead className="font-medium text-gray-600 py-4">
              Department
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4">
              Code
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4">
              Employees
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4 text-right">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {departments.map((department) => (
            <TableRow key={department.id} className="hover:bg-gray-50/50">
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-md flex items-center justify-center">
                    <Building className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {department.nama}
                    </div>
                    <div className="text-sm text-gray-500">
                      {department.description}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <span className="font-medium text-gray-900">
                  {department.code}
                </span>
              </TableCell>
              <TableCell className="py-4">
                <span className="text-gray-900">{department._count.users}</span>
              </TableCell>
              <TableCell className="py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-gray-100"
                    onClick={() => handleEdit(department)}
                  >
                    <Edit className="h-4 w-4 text-gray-600" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-gray-100"
                    onClick={() => handleDelete(department.id)}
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
