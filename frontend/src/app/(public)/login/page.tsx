"use client";
import { loginSchema } from "@/lib/zod-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
    Container,
    Box,
    TextField,
    Button,
    Typography,
    Alert,
} from "@mui/material";
import Link from "next/link";

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
    });
    const router = useRouter();
    const onSubmit = async (values: z.infer<typeof loginSchema>) => {
        const res = await signIn("credentials", { ...values, redirect: false });
        if (res?.ok) router.replace("/books");
        else alert("Login failed. Please check your credentials.");
    };

    return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
            <Typography variant="h4" gutterBottom>
                Login
            </Typography>
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <TextField
                    fullWidth
                    label="Email"
                    margin="normal"
                    {...register("email")}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                />
                <TextField
                    fullWidth
                    type="password"
                    label="Password"
                    margin="normal"
                    {...register("password")}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                />
                <Button type="submit" disabled={isSubmitting}>
                    Login
                </Button>
                <Button
                    component={Link}
                    href="/register"
                    sx={{ ml: 2 }}
                    variant="outlined"
                >
                    Register
                </Button>
            </Box>
            <Alert sx={{ mt: 2 }} severity="info">
                Use credentials seeded in the backend (e.g., admin@example.com)
            </Alert>
        </Container>
    );
}
