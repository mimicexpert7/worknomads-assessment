"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { feedbackSchema } from "@/lib/zod-schemas";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Box, Button, Rating, TextField } from "@mui/material";
import api from "@/lib/api-client";
import { useQueryClient } from "@tanstack/react-query";

export default function FeedbackForm({ bookId }: { bookId: string }) {
    const qc = useQueryClient();
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<z.infer<typeof feedbackSchema>>({
        resolver: zodResolver(feedbackSchema),
        defaultValues: { rating: 5, comment: "" },
    });

    const onSubmit = async (v: z.infer<typeof feedbackSchema>) => {
        try {
            await api.post(`/books/${bookId}/feedback`, v);
            qc.invalidateQueries({ queryKey: ["feedback", bookId] });
        } catch (err: any) {
            if (
                err.response?.status === 400 &&
                err.response?.data?.message?.includes("already")
            ) {
                alert("You have already submitted feedback for this book.");
            } else {
                alert("Something went wrong. Please try again.");
            }
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <Rating
                value={watch("rating")}
                onChange={(_, val) => setValue("rating", val ?? 5)}
            />
            <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Your comment"
                {...register("comment")}
                error={!!errors.comment}
                helperText={errors.comment?.message}
                sx={{ my: 1 }}
            />
            <Button type="submit" disabled={isSubmitting}>
                Submit
            </Button>
        </Box>
    );
}
