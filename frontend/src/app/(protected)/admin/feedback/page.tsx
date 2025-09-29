"use client";
import { Container, Typography, Button } from "@mui/material";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api-client";
import DataTable from "@/components/DataTable";
import RoleGuard from "@/components/RoleGuard";

export default function AdminFeedback() {
    const qc = useQueryClient();
    const { data, isLoading } = useQuery({
        queryKey: ["admin-feedback"],
        queryFn: async () =>
            (await api.get("/feedback", { params: { status: "pending" } }))
                .data,
    });

    const update = useMutation({
        mutationFn: async ({ id, status }: { id: string; status: string }) =>
            (await api.patch(`/feedback/${id}`, { status })).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-feedback"] }),
    });

    return (
        <RoleGuard role="ADMIN">
            <Container sx={{ py: 4 }}>
                <Typography variant="h5" gutterBottom>
                    Moderate Feedback
                </Typography>
                <DataTable
                    loading={isLoading}
                    rows={(data ?? []).map((f: any) => ({
                        id: f.id,
                        bookTitle: f.book.title,
                        rating: f.rating,
                        comment: f.comment,
                    }))}
                    columns={[
                        { field: "bookTitle", headerName: "Book", flex: 1 },
                        { field: "rating", headerName: "Rating", width: 120 },
                        { field: "comment", headerName: "Comment", flex: 2 },
                        {
                            field: "actions",
                            headerName: "Actions",
                            width: 220,
                            renderCell: (row: any) => (
                                <>
                                    <Button
                                        onClick={() =>
                                            update.mutate({
                                                id: row.id,
                                                status: "approved",
                                            })
                                        }
                                    >
                                        Approve
                                    </Button>
                                    <Button
                                        color="error"
                                        onClick={() =>
                                            update.mutate({
                                                id: row.id,
                                                status: "rejected",
                                            })
                                        }
                                    >
                                        Reject
                                    </Button>
                                </>
                            ),
                        },
                    ]}
                />
            </Container>
        </RoleGuard>
    );
}
