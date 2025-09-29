"use client";
import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function AppHeader() {
    const { data: session } = useSession();
    const role = (session?.user as any)?.role as "ADMIN" | "USER" | undefined;

    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    Book Portal
                </Typography>
                <Box
                    display="flex"
                    alignItems="center"
                    gap={2}
                    className="text-black"
                >
                    <Button component={Link} href="/books" color="inherit">
                        Books
                    </Button>
                    {role === "ADMIN" && (
                        <Button component={Link} href="/admin" color="inherit">
                            Admin
                        </Button>
                    )}
                    {role === "ADMIN" && (
                        <Button
                            component={Link}
                            href="/admin/audit"
                            color="inherit"
                        >
                            Audit Logs
                        </Button>
                    )}
                    <Button
                        color="inherit"
                        onClick={() => signOut({ callbackUrl: "/" })}
                    >
                        Logout
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
