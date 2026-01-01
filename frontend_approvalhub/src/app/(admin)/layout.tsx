"use client";

import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar/sidebar";
import {
  SidebarProvider,
  useSidebar,
} from "@/components/layout/sidebar/sidebar-provider";
import { ProtectedRoute } from "@/components/protected-route";
import { navigationConfig } from "@/config/navigation";
import { cn } from "@/lib/utils";
import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRole="ADMIN">
      <SidebarProvider>
        <AdminLayoutContent>{children}</AdminLayoutContent>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar navigation={navigationConfig.admin} />
      <div
        className={cn(
          "transition-all duration-300 w-full",
          collapsed ? "ml-16" : "ml-64",
        )}
      >
        <Header />
        <main className="flex-1 p-6 transition-all duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}
