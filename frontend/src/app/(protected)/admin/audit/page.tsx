"use client";
import { Container, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api-client";
import DataTable from "@/components/DataTable";
import RoleGuard from "@/components/RoleGuard";
import { AuditRow } from "@/types";
import { useEffect } from "react";

export default function AdminAudit() {
    const { data: rows = [], isLoading } = useQuery({
        queryKey: ["admin-audit"],
        queryFn: async () =>
            (await api.get("/admin/audit", { params: { page: 1, limit: 50 } }))
                .data,
        select: (res) => (Array.isArray(res) ? res : res?.data ?? []),
    });

    return (
        <RoleGuard role="ADMIN">
            <Container sx={{ py: 4 }}>
                <Typography variant="h5" gutterBottom>
                    Audit Log
                </Typography>
                <DataTable<AuditRow>
                    loading={isLoading}
                    rows={rows.map((a: any) => ({
                        id: a.id,
                        action: a.action,
                        entity: a.after?.title ? a.after?.title : "",
                        actor: a.actor?.email ?? a.actorId,
                        createdAt: a.createdAt,
                    }))}
                    columns={[
                        { field: "action", headerName: "Action", width: 140 },
                        { field: "entity", headerName: "Entity", width: 180 },
                        { field: "actor", headerName: "Actor", width: 180 },
                        { field: "createdAt", headerName: "When", flex: 1 },
                    ]}
                />
            </Container>
        </RoleGuard>
    );
}
