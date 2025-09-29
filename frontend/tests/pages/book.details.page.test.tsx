import { renderWithProviders } from "../utils";
import { screen, waitFor } from "@testing-library/react";
import BookDetailsPage from "@/app/(protected)/books/[id]/page";
import api from "@/lib/api-client";

const get = api.get as jest.Mock;

test("shows book details and feedback list", async () => {
    get.mockImplementation((url: string) => {
        if (url.startsWith("/books/") && !url.endsWith("/feedback")) {
            return Promise.resolve({
                data: {
                    id: "book-1",
                    title: "Title",
                    author: "Author",
                    isbn: "123",
                },
            });
        }
        if (url.endsWith("/feedback")) {
            return Promise.resolve({
                data: {
                    data: [
                        {
                            id: "f1",
                            rating: 5,
                            comment: "Nice",
                            createdAt: new Date().toISOString(),
                        },
                    ],
                    meta: { page: 1, limit: 10, total: 1 },
                },
            });
        }
        return Promise.resolve({ data: {} });
    });

    renderWithProviders(<BookDetailsPage />);
    expect(await screen.findByText("Title")).toBeInTheDocument();
    await waitFor(() =>
        expect(screen.getByText(/approved feedback/i)).toBeInTheDocument()
    );
});
test("shows error message on API failure", async () => {
    get.mockRejectedValueOnce(new Error("API Error"));
    renderWithProviders(<BookDetailsPage />);
    await waitFor(() =>
        expect(screen.getByText(/api error/i)).toBeInTheDocument()
    );
});
test("shows no feedback message when list is empty", async () => {
    get.mockImplementation((url: string) => {
        if (url.startsWith("/books/") && !url.endsWith("/feedback")) {
            return Promise.resolve({
                data: {
                    id: "book-1",
                    title: "Title",
                    author: "Author",
                    isbn: "123",
                },
            });
        }
        if (url.endsWith("/feedback")) {
            return Promise.resolve({
                data: {
                    data: [],
                    meta: { page: 1, limit: 10, total: 0 },
                },
            });
        }
        return Promise.resolve({ data: {} });
    });
    renderWithProviders(<BookDetailsPage />);
    expect(await screen.findByText("Title")).toBeInTheDocument();
    await waitFor(() =>
        expect(screen.getByText(/no feedback yet/i)).toBeInTheDocument()
    );
});
