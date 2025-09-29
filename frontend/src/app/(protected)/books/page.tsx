"use client";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api-client";
import { Book, Paginated } from "@/types";
import { Container, Box, Typography, TextField, Button } from "@mui/material";
import DataTable from "@/components/DataTable";
import PaginationBar from "@/components/PaginationBar";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function BooksPage() {
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [search, setSearch] = useState("");
    const { data: session } = useSession();
    const role = (session?.user as any)?.role as "ADMIN" | "USER" | undefined;

    const { data, isLoading, refetch } = useQuery<Paginated<Book>>({
        queryKey: ["books", { page, limit, search }],
        queryFn: async () => {
            console.log("Fetching books", { page, limit, search });
            const res = await api.get("/books", {
                params: { page, limit, search },
            });
            return res.data;
        },
    });

    useEffect(() => {
        refetch();
    }, [page, limit, search, refetch]);

    return (
        <Container sx={{ py: 4 }}>
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
            >
                <Typography variant="h5">Books</Typography>
                {role === "ADMIN" && (
                    <Button
                        component={Link}
                        href="/admin/books"
                        variant="outlined"
                    >
                        Manage
                    </Button>
                )}
            </Box>
            <Box display="flex" gap={2} mb={2}>
                <TextField
                    size="small"
                    placeholder="Search title/author/isbn"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </Box>
            <DataTable
                loading={isLoading}
                rows={(data?.data ?? []).map((b) => ({
                    id: b.id,
                    title: b.title,
                    author: b.author,
                    isbn: b.isbn,
                }))}
                columns={[
                    { field: "title", headerName: "Title", flex: 1 },
                    { field: "author", headerName: "Author", flex: 1 },
                    { field: "isbn", headerName: "ISBN", width: 160 },
                ]}
                getRowLink={(row) => `/books/${row.id}`}
            />
            <PaginationBar
                page={page}
                limit={limit}
                total={data?.meta.total ?? 0}
                onPageChange={setPage}
            />
        </Container>
    );
}
