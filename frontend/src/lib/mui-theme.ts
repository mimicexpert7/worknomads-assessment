"use client";
import { createTheme } from "@mui/material/styles";

export const buildTheme = (mode: "light" | "dark") =>
    createTheme({
        palette: { mode },
        components: {
            MuiButton: { defaultProps: { variant: "contained" } },
        },
    });
