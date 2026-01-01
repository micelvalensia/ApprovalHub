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

export default function RequesterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRole="REQUESTER">
      <SidebarProvider>
        <RequesterLayoutContent>{children}</RequesterLayoutContent>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

function RequesterLayoutContent({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar navigation={navigationConfig.requester} />
      <div
        className={cn(
          "transition-all duration-300 w-full",
          collapsed ? "ml-16" : "ml-64",
        )}
      >
        <Header />
        <main className="flex-1 p-8 transition-all duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}
