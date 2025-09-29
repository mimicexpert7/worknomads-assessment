"use client";
import { useSession } from "next-auth/react";

export const useAuth = () => {
    const { data, status } = useSession();
    const user = data?.user as any | undefined;
    return { user, role: user?.role as "ADMIN" | "USER" | undefined, status };
};
