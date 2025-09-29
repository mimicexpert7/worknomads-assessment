"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

export default function RoleGuard({
    role,
    children,
}: {
    role: "ADMIN" | "USER";
    children: ReactNode;
}) {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "loading") return;
        const r = (session?.user as any)?.role;
        if (!r) router.replace("/login");
        else if (role === "ADMIN" && r !== "ADMIN") router.replace("/books");
    }, [status, session, router, role]);

    return <>{children}</>;
}
