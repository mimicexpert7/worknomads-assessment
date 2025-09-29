"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { bookSchema } from "@/lib/zod-schemas";
import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import api from "@/lib/api-client";

export default function BookForm({ onSuccess }: { onSuccess?: () => void }) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<z.infer<typeof bookSchema>>({
        resolver: zodResolver(bookSchema),
    });

    const onSubmit = async (v: z.infer<typeof bookSchema>) => {
        await api.post("/books", v);
        reset();
        onSuccess?.();
    };

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} mb={2}>
            <Typography variant="h6" gutterBottom>
                Add Book
            </Typography>
            <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                    <TextField
                        label="Title"
                        fullWidth
                        {...register("title")}
                        error={!!errors.title}
                        helperText={errors.title?.message}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        label="Author"
                        fullWidth
                        {...register("author")}
                        error={!!errors.author}
                        helperText={errors.author?.message}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        label="ISBN"
                        fullWidth
                        {...register("isbn")}
                        error={!!errors.isbn}
                        helperText={errors.isbn?.message}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        label="Cover URL"
                        fullWidth
                        {...register("coverUrl")}
                        error={!!errors.coverUrl}
                        helperText={errors.coverUrl?.message}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={3}
                        {...register("description")}
                    />
                </Grid>
            </Grid>
            <Button type="submit" disabled={isSubmitting} sx={{ mt: 2 }}>
                Create
            </Button>
        </Box>
    );
}
