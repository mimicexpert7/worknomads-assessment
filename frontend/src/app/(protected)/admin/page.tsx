"use client";
import {
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api-client";
import RoleGuard from "@/components/RoleGuard";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
    const { data } = useQuery<{
        users: number;
        books: number;
        pendingFeedback: number;
    }>({
        queryKey: ["admin-metrics"],
        queryFn: async () => (await api.get("/admin/metrics")).data,
    });

    const router = useRouter();

    return (
        <RoleGuard role="ADMIN">
            <Container sx={{ py: 4 }}>
                <Typography variant="h4" gutterBottom>
                    Admin Dashboard
                </Typography>
                <Grid container spacing={2}>
                    {[
                        {
                            label: "Users",
                            value: data?.users ?? 0,
                            url: "/admin/users",
                        },
                        {
                            label: "Books",
                            value: data?.books ?? 0,
                            url: "/admin/books",
                        },
                        {
                            label: "Pending Feedback",
                            value: data?.pendingFeedback ?? 0,
                            url: "/admin/feedback",
                        },
                    ].map((x) => (
                        <Grid key={x.label} item xs={12} md={4}>
                            <Card>
                                <CardContent>
                                    <Typography
                                        variant="h6"
                                        onClick={() => {
                                            router.push(x.url);
                                        }}
                                        className="cursor-pointer"
                                    >
                                        {x.label}
                                    </Typography>
                                    <Typography variant="h4">
                                        {x.value}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </RoleGuard>
    );
}
