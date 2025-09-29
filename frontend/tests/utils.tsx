import React, { PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { buildTheme } from "@/lib/mui-theme";
import { render } from "@testing-library/react";

export function renderWithProviders(
    ui: React.ReactElement,
    { session = null } = {}
) {
    const qc = new QueryClient();
    const Wrapper = ({ children }: PropsWithChildren) => (
        <SessionProvider session={session as any}>
            <QueryClientProvider client={qc}>
                <ThemeProvider theme={buildTheme("light")}>
                    <CssBaseline />
                    {children}
                </ThemeProvider>
            </QueryClientProvider>
        </SessionProvider>
    );
    return render(ui, { wrapper: Wrapper as any });
}
