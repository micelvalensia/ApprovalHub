"use client";

import {
  ArrowRight,
  TrendingUp,
  File,
  Timer,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";

export interface RecentActivityItem {
  id: string;
  title: string;
  requestNumber: string;
  department: string;
  requester: string;
  status: "pending" | "approved" | "rejected";
  timeAgo: string;
}

interface RecentActivityProps {
  title?: string;
  icon?: LucideIcon;
  viewAllHref?: string;
  items: RecentActivityItem[];
  maxHeight?: string;
}

const statusConfig = {
  pending: {
    icon: Timer,
    bgColor: "bg-orange-100",
    textColor: "text-orange-800/90",
    label: "Pending",
  },
  approved: {
    icon: CheckCircle,
    bgColor: "bg-green-100",
    textColor: "text-green-800/90",
    label: "Approved",
  },
  rejected: {
    icon: XCircle,
    bgColor: "bg-red-100",
    textColor: "text-red-800/90",
    label: "Rejected",
  },
};

function RecentActivityCard({ data }: { data: RecentActivityItem }) {
  const StatusIcon = statusConfig[data.status].icon;
  const statusStyle = statusConfig[data.status];

  return (
    <div className="p-5 flex justify-between items-center border-b">
      <div className="flex w-fit">
        <div className="flex gap-3">
          <div className="flex items-center justify-center">
            <div className="w-fit bg-blue-100 text-blue-600 rounded-lg p-2">
              <File size={20} />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex gap-2">
              <h3 className="text-lg font-semibold">{data.title}</h3>
              <span className="text-slate-800 font-light text-sm mt-1">
                {data.requestNumber}
              </span>
            </div>
            <div className="flex gap-3 items-center">
              <span className="text-slate-600 text-sm">{data.department}</span>
              <span className="text-slate-600 text-sm">•</span>
              <span className="text-slate-600 text-sm">{data.requester}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-fit gap-3 items-center">
        <div
          className={`flex gap-1 items-center p-2 rounded-full ${statusStyle.bgColor} ${statusStyle.textColor} font-semibold px-3 text-sm`}
        >
          <StatusIcon size={20} />
          {statusStyle.label}
        </div>
        <span className="text-xs text-slate-600">{data.timeAgo}</span>
      </div>
    </div>
  );
}

export function RecentActivity({
  title = "Recent Requests",
  icon: Icon = TrendingUp,
  viewAllHref = "#",
  items,
  maxHeight = "58vh",
}: RecentActivityProps) {
  return (
    <div className="bg-white overflow-hidden rounded-xl border border-slate-200">
      <div className="border-b flex justify-between p-5 text-blue-800">
        <div className="flex items-center gap-3 font-semibold">
          <Icon />
          {title}
        </div>
        <Link
          className="font-semibold flex items-center gap-2 hover:bg-blue-100 px-3 py-2 rounded-lg hover:text-blue-600 text-sm text-slate-600/90"
          href={viewAllHref}
        >
          View All
          <ArrowRight size={20} />
        </Link>
      </div>
      <div className={`min-h-fit max-h-[${maxHeight}] overflow-y-auto`}>
        {items.length === 0 ? (
          <div className="p-5 text-center text-slate-500">
            No recent activity
          </div>
        ) : (
          items.map((item) => <RecentActivityCard key={item.id} data={item} />)
        )}
      </div>
    </div>
  );
}
