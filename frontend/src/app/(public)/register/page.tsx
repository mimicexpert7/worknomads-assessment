"use client";
import { registerSchema } from "@/lib/zod-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import api from "@/lib/api-client";
import { useRouter } from "next/navigation";
import { Container, Box, TextField, Button, Typography } from "@mui/material";

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
    });
    const router = useRouter();

    const onSubmit = async (values: z.infer<typeof registerSchema>) => {
        try {
            await api.post("/auth/register", {
                email: values.email,
                password: values.password,
            });
            alert("Registration successful! You can now log in.");
        } catch (err: any) {
            if (err.response?.status === 409) {
                alert("This email is already registered.");
            } else {
                alert("Registration failed. Please try again.");
            }
        }
        router.push("/login");
    };

    return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
            <Typography variant="h4" gutterBottom>
                Register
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
                <TextField
                    fullWidth
                    type="password"
                    label="Confirm Password"
                    margin="normal"
                    {...register("confirmPassword")}
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword?.message}
                />
                <Button type="submit" disabled={isSubmitting}>
                    Create account
                </Button>
            </Box>
        </Container>
    );
}
