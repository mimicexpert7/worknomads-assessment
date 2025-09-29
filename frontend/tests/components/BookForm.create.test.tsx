import { renderWithProviders } from "../utils";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import BookForm from "@/components/BookForm";
import api from "@/lib/api-client";

const post = api.post as jest.Mock;

test("creates a book with valid data", async () => {
    post.mockResolvedValueOnce({ data: { id: "1" } });
    renderWithProviders(<BookForm />);
    fireEvent.change(screen.getByLabelText(/title/i), {
        target: { value: "Clean Code" },
    });
    fireEvent.change(screen.getByLabelText(/author/i), {
        target: { value: "Robert C. Martin" },
    });
    fireEvent.change(screen.getByLabelText(/isbn/i), {
        target: { value: "9780132350884" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create/i }));
    await waitFor(() =>
        expect(post).toHaveBeenCalledWith("/books", expect.any(Object))
    );
});

test("shows validation errors with invalid data", async () => {
    renderWithProviders(<BookForm />);
    fireEvent.change(screen.getByLabelText(/title/i), {
        target: { value: "" },
    });
    fireEvent.change(screen.getByLabelText(/author/i), {
        target: { value: "" },
    });
    fireEvent.change(screen.getByLabelText(/isbn/i), {
        target: { value: "invalid-isbn" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create/i }));
    expect(await screen.findAllByRole("alert")).toHaveLength(3);
    expect(post).not.toHaveBeenCalled();
});
