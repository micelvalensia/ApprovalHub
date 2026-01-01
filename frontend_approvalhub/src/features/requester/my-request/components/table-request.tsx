import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Request } from "../../type";
import { formatDate } from "@/lib/convertDate";

function getStatusStyle(status: string) {
  const statusLower = status.toLowerCase();

  switch (statusLower) {
    case "draft":
      return "bg-gray-100 text-gray-700 border border-gray-300";
    case "pending":
      return "bg-yellow-100 text-yellow-700 border border-yellow-300";
    case "rejected":
      return "bg-red-100 text-red-700 border border-red-300";
    default:
      return "bg-blue-100 text-blue-700 border border-blue-300";
  }
}

export function TableRequest({ data }: { data: Request[] }) {
  return (
    <div className="border rounded-lg bg-white">
      <Table className="w-full">
        <colgroup>
          <col className="w-[15%]" />
          <col className="w-[35%]" />
          <col className="w-[10%]" />
          <col className="w-[8%]" />
          <col className="w-[15%]" />
          <col className="w-[17%]" />
        </colgroup>
        <TableHeader>
          <TableRow className="border-b bg-gray-50/50">
            <TableHead className="font-medium text-gray-600 py-4">
              Title
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4">
              Description
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4">
              Status
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4 text-left">
              File's
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4 text-left">
              Created At
            </TableHead>
            <TableHead className="font-medium text-gray-600 py-4 text-left">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length > 0 ? (
            data.map((item) => (
              <TableRow key={item.id} className="hover:bg-gray-50/50">
                <TableCell className="py-4">
                  <div className="font-medium text-gray-900">{item.title}</div>
                </TableCell>
                <TableCell className="py-4 whitespace-normal">
                  <div className="font-medium text-gray-900">
                    {item.description}
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </span>
                </TableCell>
                <TableCell className="py-4">
                  <div className="font-medium text-gray-900">
                    {item._count.attachments}
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div className="font-medium text-gray-900">
                    {formatDate(item.createdAt)}
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-2">
                    <button
                      className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                      title="View"
                    >
                      <Eye className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
                    </button>
                    <button
                      className="p-2 hover:bg-green-50 rounded-lg transition-colors group"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4 text-gray-600 group-hover:text-green-600" />
                    </button>
                    <button
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-gray-600 group-hover:text-red-600" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="py-4 text-center text-gray-500">
                No requests found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
