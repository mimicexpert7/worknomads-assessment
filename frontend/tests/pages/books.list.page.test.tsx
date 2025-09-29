import { renderWithProviders } from "../utils";
import { screen, waitFor } from "@testing-library/react";
import BooksPage from "@/app/(protected)/books/page";
import api from "@/lib/api-client";

const get = api.get as jest.Mock;

test("renders books list with pagination", async () => {
    get.mockResolvedValueOnce({
        data: {
            data: [{ id: "1", title: "A", author: "X", isbn: "111" }],
            meta: { page: 1, limit: 10, total: 1 },
        },
    });
    renderWithProviders(<BooksPage />);
    expect(await screen.findByText(/books/i)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText("A")).toBeInTheDocument());
});
test("shows error message on API failure", async () => {
    get.mockRejectedValueOnce(new Error("API Error"));
    renderWithProviders(<BooksPage />);
    await waitFor(() =>
        expect(screen.getByText(/api error/i)).toBeInTheDocument()
    );
});
test("shows no books message when list is empty", async () => {
    get.mockResolvedValueOnce({
        data: { data: [], meta: { page: 1, limit: 10, total: 0 } },
    });
    renderWithProviders(<BooksPage />);
    await waitFor(() =>
        expect(screen.getByText(/no books found/i)).toBeInTheDocument()
    );
});
