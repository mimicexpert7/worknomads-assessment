"use client";
import React, { useEffect, useMemo, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { buildTheme } from "@/lib/mui-theme";
import { QueryClientProvider } from "@tanstack/react-query";
import { makeQueryClient } from "@/lib/query";
import { SessionProvider } from "next-auth/react";

export default function Providers({ children }: { children: React.ReactNode }) {
    const [mode, setMode] = useState<"light" | "dark">(() => {
        if (typeof window === "undefined") return "light";
        const saved = window.localStorage.getItem("color-mode") as
            | "light"
            | "dark"
            | null;
        if (saved) return saved;
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    });

    useEffect(() => {
        window.localStorage.setItem("color-mode", mode);
    }, [mode]);

    const theme = useMemo(() => buildTheme(mode), [mode]);
    const qc = useMemo(() => makeQueryClient(), []);

    return (
        <SessionProvider>
            <QueryClientProvider client={qc}>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    {children}
                </ThemeProvider>
            </QueryClientProvider>
        </SessionProvider>
    );
}
