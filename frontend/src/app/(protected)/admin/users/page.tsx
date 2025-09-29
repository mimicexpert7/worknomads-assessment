"use client";
import { Container, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api-client";
import DataTable from "@/components/DataTable";
import RoleGuard from "@/components/RoleGuard";
import { UserRow } from "@/types";

export default function AdminUsers() {
    const { data, isLoading } = useQuery({
        queryKey: ["admin-users"],
        queryFn: async () => (await api.get("/admin/users")).data,
    });

    return (
        <RoleGuard role="ADMIN">
            <Container sx={{ py: 4 }}>
                <Typography variant="h5" gutterBottom>
                    Users
                </Typography>
                <DataTable<UserRow>
                    loading={isLoading}
                    rows={(data ?? []).map((u: any) => ({
                        id: u.id,
                        email: u.email,
                        role: u.role,
                    }))}
                    columns={[
                        { field: "email", headerName: "Email", flex: 1 },
                        { field: "role", headerName: "Role", width: 140 },
                    ]}
                />
            </Container>
        </RoleGuard>
    );
}
