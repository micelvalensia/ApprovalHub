import { cn } from "@/lib/utils";
import { ElementType } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  Icon: ElementType;
  iconColor: string;
}

export function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  Icon,
  iconColor,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "group relative bg-white rounded-2xl p-6 border border-gray-200/60 hover:shadow-lg hover:shadow-gray-100 transition-all duration-300",
      )}
    >
      <div className="flex justify-between">
        <div className="mt-auto">
          <p className="text-sm font-medium text-gray-500 mb-2">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 rounded-xl bg-linear-to-br from-gray-50 to-gray-100/50">
            <Icon
              className={cn("h-4 w-4 text-gray-700", iconColor)}
              strokeWidth={2}
            />
          </div>
          {change && (
            <span
              className={cn(
                "text-sm font-semibold",
                changeType === "positive" && "text-emerald-600",
                changeType === "negative" && "text-red-600",
                changeType === "neutral" && "text-gray-500",
              )}
            >
              {change}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
