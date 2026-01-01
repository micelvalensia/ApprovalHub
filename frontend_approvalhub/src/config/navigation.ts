import {
  Building,
  CheckCircle,
  FileText,
  GitBranch,
  Home,
  LucideIcon,
  Users,
} from "lucide-react";

export const navigationConfig = {
  admin: [
    { label: "Dashboard", href: "/admin", icon: Home },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Departments", href: "/admin/departments", icon: Building },
    { label: "Flow Builder", href: "/admin/flow", icon: GitBranch },
  ],
  approver: [
    { label: "Dashboard", href: "/approver", icon: Home },
    { label: "Approvals", href: "/approver/approvals", icon: CheckCircle },
  ],
  requester: [
    { label: "Dashboard", href: "/requester", icon: Home },
    { label: "My Requests", href: "/requester/my-request", icon: FileText },
  ],
};

export type Navigation = {
  label: string;
  href: string;
  icon: LucideIcon;
};
