import React from "react";
import Providers from "@/app/providers";
import AppHeader from "@/components/AppHeader";

export default function ProtectedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Providers>
            <AppHeader />
            {children}
        </Providers>
    );
}
