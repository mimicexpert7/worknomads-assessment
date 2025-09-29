"use client";
import React from "react";
import { CacheProvider } from "@emotion/react";
import { buildTheme } from "@/lib/mui-theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import "./globals.css";
import { muiCache } from "@/lib/mui-cache";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const theme = buildTheme("light");
    return (
        <html lang="en">
            <body>
                <CacheProvider value={muiCache}>
                    <ThemeProvider theme={theme}>
                        <CssBaseline />
                        {children}
                    </ThemeProvider>
                </CacheProvider>
            </body>
        </html>
    );
}
