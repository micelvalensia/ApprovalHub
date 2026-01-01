"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/use-auth";

export const ProtectedRoute = ({
  children,
  allowedRole,
}: {
  children: React.ReactNode;
  allowedRole?: string;
}) => {
  const router = useRouter();
  const { isLoggedIn, isLoading, user, authChecked } = useAuth();

  useEffect(() => {
    if (!authChecked) return;

    if (!isLoggedIn) {
      router.replace("/sign-in");
      return;
    }

    if (allowedRole && user?.role !== allowedRole) {
      router.replace("/forbidden");
    }
  }, [authChecked, isLoggedIn, user, allowedRole, router]);

  if (!authChecked || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900" />
      </div>
    );
  }

  if (!isLoggedIn) return null;

  if (allowedRole && user?.role !== allowedRole) return null;

  return <>{children}</>;
};
