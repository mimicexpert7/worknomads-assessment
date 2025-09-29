"use client";
import { Box, Pagination, Typography } from "@mui/material";

export default function PaginationBar({
    page,
    limit,
    total,
    onPageChange,
}: {
    page: number;
    limit: number;
    total: number;
    onPageChange: (p: number) => void;
}) {
    const pages = Math.max(1, Math.ceil(total / limit));
    return (
        <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mt={2}
        >
            <Typography variant="body2">Total: {total}</Typography>
            <Pagination
                count={pages}
                page={page}
                onChange={(_, v) => onPageChange(v)}
            />
        </Box>
    );
}
