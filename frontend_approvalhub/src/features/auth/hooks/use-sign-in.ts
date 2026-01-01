import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { signInApi } from "../api/auth-api";
import { jwtDecode } from "jwt-decode";
import { setToken } from "@/lib/auth-utils";

export const useSignIn = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: signInApi,
    onSuccess: (data) => {
      if (data.success) {
        const token = data.data?.token;

        setToken(token!);

        const decoded: any = jwtDecode(token!);
        const role = decoded.role;

        switch (role) {
          case "ADMIN":
            router.replace("/admin");
            break;

          case "APPROVER":
            router.replace("/approver");
            break;

          case "REQUESTER":
            router.replace("/requester");
            break;

          default:
            router.replace("/sign-in");
        }
      }
    },
    onError: (error: any) => {
      console.error("Login error:", error);
    },
  });
};
