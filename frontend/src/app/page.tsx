import Link from "next/link";
import { Container, Box, Typography, Button } from "@mui/material";

export default function Home() {
    return (
        <Container sx={{ py: 8 }}>
            <Box textAlign="center">
                <Typography variant="h3" gutterBottom>
                    Book Portal
                </Typography>
                <Typography color="text.secondary" gutterBottom>
                    Please login to manage and explore books.
                </Typography>
                <Box mt={2}>
                    <Button component={Link} href="/login">
                        Login
                    </Button>
                    <Button
                        component={Link}
                        href="/register"
                        sx={{ ml: 2 }}
                        variant="outlined"
                    >
                        Register
                    </Button>
                </Box>
            </Box>
        </Container>
    );
}
