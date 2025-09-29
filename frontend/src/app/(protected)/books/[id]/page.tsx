"use client";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api-client";
import { Book, Feedback, Paginated } from "@/types";
import {
    Container,
    Typography,
    Box,
    Divider,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";
import FeedbackForm from "@/components/FeedbackForm";
import { useParams } from "next/navigation";

export default function BookDetailsPage() {
    const params = useParams();
    const id = params?.id as string;

    const { data: book } = useQuery<Book>({
        queryKey: ["book", id],
        queryFn: async () => (await api.get(`/books/${id}`)).data,
    });

    const { data: feedback } = useQuery<Paginated<Feedback>>({
        queryKey: ["feedback", id],
        queryFn: async () => (await api.get(`/books/${id}/feedback`)).data,
    });

    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4">{book?.title}</Typography>
            <Typography color="text.secondary">
                {book?.author} — ISBN: {book?.isbn}
            </Typography>
            <Divider sx={{ my: 3 }} />

            <Typography variant="h6">Leave feedback</Typography>
            <FeedbackForm bookId={id} />

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6">Approved feedback</Typography>
            <List>
                {(feedback?.data ?? []).map((f) => (
                    <ListItem key={f.id} disableGutters>
                        <ListItemText
                            primary={`★`.repeat(f.rating)}
                            secondary={`${f.comment} — ${new Date(
                                f.createdAt
                            ).toLocaleString()}`}
                        />
                    </ListItem>
                ))}
            </List>
        </Container>
    );
}
