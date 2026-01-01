import {
  AwaitingApprovalItem,
  AwaitingApprovals,
} from "@/components/awaiting-approvals";
import { HeaderPage } from "@/components/header-page";
import {
  RecentActivity,
  RecentActivityItem,
} from "@/components/recent-activity";
import { StatCard } from "@/components/statcard";
import { LayoutDashboard, Users, FileCheck, Clock } from "lucide-react";

// Data dummy untuk recent activity
const recentActivitiesData: RecentActivityItem[] = [
  {
    id: "1",
    title: "Q4 Budget Approval",
    requestNumber: "#REQ-001",
    department: "Finance",
    requester: "Sarah Chen",
    status: "pending",
    timeAgo: "5 Hours Ago",
  },
  {
    id: "2",
    title: "New Equipment Purchase",
    requestNumber: "#REQ-002",
    department: "IT",
    requester: "John Doe",
    status: "approved",
    timeAgo: "1 Day Ago",
  },
  {
    id: "3",
    title: "Marketing Campaign Budget",
    requestNumber: "#REQ-003",
    department: "Marketing",
    requester: "Emily Johnson",
    status: "pending",
    timeAgo: "2 Hours Ago",
  },
  {
    id: "4",
    title: "Office Renovation",
    requestNumber: "#REQ-004",
    department: "Operations",
    requester: "Michael Brown",
    status: "rejected",
    timeAgo: "3 Days Ago",
  },
  {
    id: "5",
    title: "Training Program Approval",
    requestNumber: "#REQ-005",
    department: "HR",
    requester: "Lisa Anderson",
    status: "approved",
    timeAgo: "4 Hours Ago",
  },
];

// Data dummy untuk awaiting approvals
const awaitingApprovalsData: AwaitingApprovalItem[] = [
  {
    id: "1",
    title: "Annual Leave Request",
    requester: "David Park",
    waitingTime: "Waiting for 3 days",
    priority: "normal",
  },
  {
    id: "2",
    title: "Budget Increase",
    requester: "Sarah Chen",
    waitingTime: "Waiting for 1 day",
    priority: "high",
  },
  {
    id: "3",
    title: "Equipment Purchase",
    requester: "John Doe",
    waitingTime: "Waiting for 5 hours",
    priority: "low",
  },
];

const stats = [
  {
    title: "Draft Requests",
    value: "124",
    icon: LayoutDashboard,
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-500/10",
    iconColor: "text-blue-500",
  },
  {
    title: "Pending Request",
    value: "18",
    icon: Clock,
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-500/10",
    iconColor: "text-amber-500",
  },
  {
    title: "Uncompleted Request",
    value: "89",
    icon: FileCheck,
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-green-500/10",
    iconColor: "text-green-500",
  },
  {
    title: "Completed Request",
    value: "42",
    icon: Users,
    color: "from-purple-500 to-pink-600",
    bgColor: "bg-purple-500/10",
    iconColor: "text-purple-500",
  },
];

export function RequesterContent() {
  return (
    <div className="space-y-6">
      <HeaderPage
        title="Dashboard"
        subtitle="Overview of your approval workflows"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard
            Icon={stat.icon}
            title={stat.title}
            key={i}
            value={stat.value}
            iconColor={stat.iconColor}
          />
        ))}
      </div>

      <div className="grid gap-4 grid-cols-[1fr_0.5fr]">
        <RecentActivity
          items={recentActivitiesData}
          viewAllHref="/admin/requests"
        />
        <AwaitingApprovals items={awaitingApprovalsData} />
      </div>
    </div>
  );
}
