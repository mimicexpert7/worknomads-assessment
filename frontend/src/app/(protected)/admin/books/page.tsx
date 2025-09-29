"use client";
import { Container, Typography, Button } from "@mui/material";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api-client";
import { Book, Paginated } from "@/types";
import DataTable from "@/components/DataTable";
import BookForm from "@/components/BookForm";
import RoleGuard from "@/components/RoleGuard";

export default function AdminBooks() {
    const qc = useQueryClient();
    const { data, isLoading } = useQuery<Paginated<Book>>({
        queryKey: ["admin-books"],
        queryFn: async () =>
            (await api.get("/books", { params: { page: 1, limit: 100 } })).data,
    });

    const del = useMutation({
        mutationFn: async (id: string) =>
            (await api.delete(`/books/${id}`)).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-books"] }),
    });

    return (
        <RoleGuard role="ADMIN">
            <Container sx={{ py: 4 }}>
                <Typography variant="h5" gutterBottom>
                    Manage Books
                </Typography>
                <BookForm
                    onSuccess={() =>
                        qc.invalidateQueries({ queryKey: ["admin-books"] })
                    }
                />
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
                        {
                            field: "actions",
                            headerName: "Actions",
                            width: 160,
                            renderCell: (row: any) => (
                                <Button
                                    color="error"
                                    onClick={() => del.mutate(row.id)}
                                >
                                    Delete
                                </Button>
                            ),
                        },
                    ]}
                />
            </Container>
        </RoleGuard>
    );
}
