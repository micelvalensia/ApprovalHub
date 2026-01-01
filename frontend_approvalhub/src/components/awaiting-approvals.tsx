"use client";

import { Timer, User } from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface AwaitingApprovalItem {
  id: string;
  title: string;
  requester: string;
  waitingTime: string;
  priority: "low" | "normal" | "high" | "urgent";
}

interface AwaitingApprovalsProps {
  title?: string;
  icon?: LucideIcon;
  items: AwaitingApprovalItem[];
  maxHeight?: string;
}

const priorityConfig = {
  low: {
    bgColor: "bg-slate-100",
    textColor: "text-slate-800",
    label: "Low",
  },
  normal: {
    bgColor: "bg-orange-100",
    textColor: "text-orange-800",
    label: "Normal",
  },
  high: {
    bgColor: "bg-red-100",
    textColor: "text-red-800",
    label: "High",
  },
  urgent: {
    bgColor: "bg-red-200",
    textColor: "text-red-900",
    label: "Urgent",
  },
};

function AwaitingApprovalCard({ data }: { data: AwaitingApprovalItem }) {
  const priorityStyle = priorityConfig[data.priority];

  return (
    <div className="p-5 border-b">
      <div className="flex justify-between">
        <div className="space-y-1">
          <h3 className="font-semibold text-lg">{data.title}</h3>
          <div className="flex gap-2 items-center text-slate-500 text-sm">
            <User size={15} className="text-slate-500" />
            {data.requester}
          </div>
          <span className="text-slate-500 text-sm">{data.waitingTime}</span>
        </div>
        <div
          className={`${priorityStyle.bgColor} h-fit px-3 py-1 rounded-full font-semibold ${priorityStyle.textColor}`}
        >
          {priorityStyle.label}
        </div>
      </div>
    </div>
  );
}

export function AwaitingApprovals({
  title = "Awaiting Approvals",
  icon: Icon = Timer,
  items,
  maxHeight = "58vh",
}: AwaitingApprovalsProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 h-fit">
      <div className="border-b flex justify-between items-center p-5 text-blue-800">
        <div className="flex items-center text-black text-xl gap-3 font-semibold">
          <Icon className="text-yellow-600" />
          {title}
        </div>
        <div className="p-1 px-3 rounded-full bg-orange-50 text-orange-800">
          <span>{items.length}</span>
        </div>
      </div>
      <div className={`max-h-[${maxHeight}] overflow-auto`}>
        {items.length === 0 ? (
          <div className="p-5 text-center text-slate-500">
            No pending approvals
          </div>
        ) : (
          items.map((item) => (
            <AwaitingApprovalCard key={item.id} data={item} />
          ))
        )}
      </div>
    </div>
  );
}
