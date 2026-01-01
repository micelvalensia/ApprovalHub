"use client";
import { ClipboardList, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "./sidebar-provider";
import { Navigation } from "@/config/navigation";

export function Sidebar({ navigation }: { navigation: Navigation[] }) {
  const { collapsed, toggleCollapsed } = useSidebar();
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen border-r bg-white z-40 flex flex-col transition-all duration-300 ",
        collapsed ? "w-16" : "w-64",
      )}
    >
      {/* Logo Section */}
      <div className="h-16 flex items-center justify-between px-4 border-b ">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <ClipboardList className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-black text-lg tracking-tight">
                ApprovalHub
              </span>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
          onClick={toggleCollapsed}
        >
          <ChevronLeft
            className={cn(
              "w-4 h-4 transition-transform duration-300",
              collapsed && "rotate-180",
            )}
          />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative overflow-hidden",
                collapsed && "justify-center px-2",
                isActive
                  ? "bg-linear-to-br from-blue-500 to-indigo-600 text-white"
                  : "text-slate-300 hover:bg-blue-700/50 hover:text-white",
              )}
            >
              {isActive && (
                <div className="absolute inset-0 bg-linear-to-r from-blue-400/20 to-indigo-400/20 animate-pulse" />
              )}
              <item.icon
                className={cn(
                  "w-5 h-5 shrink-0 relative text-slate-600/70 z-10 transition-transform group-hover:text-white",
                  isActive && "drop-shadow-lg text-white",
                )}
              />
              {!collapsed && (
                <span
                  className={`truncate group-hover:text-white ${isActive ? "text-white font-semibold" : "text-slate-600 font-medium text-sm relative z-10"}`}
                >
                  {item.label}
                </span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
