"use client";

import { HeaderPage } from "@/components/header-page";
import { Plus } from "lucide-react";
import { TableRequest } from "./components/table-request";
import { useQuery } from "@tanstack/react-query";
import { getAllMyRequests } from "./api/my-request";
import { useEffect } from "react";
import { Request } from "../type";

export function MyRequestContent() {
  const { data, isLoading } = useQuery<Request[]>({
    queryKey: ["my-requests"],
    queryFn: async () => {
      const response = await getAllMyRequests();
      return response.data;
    },
    refetchOnMount: true,
    staleTime: Infinity,
  });

  useEffect(() => {
    console.log(data);
  }, [data]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <HeaderPage
        title="My Request"
        subtitle="Manage your request approvals"
        teks="Add new Request"
        Icon={Plus}
        to="/requester/add-request"
      />

      <div className="mt-4">
        <TableRequest data={data || []} />
      </div>
    </div>
  );
}
