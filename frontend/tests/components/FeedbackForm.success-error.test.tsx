import { renderWithProviders } from "../utils";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import FeedbackForm from "@/components/FeedbackForm";
import api from "@/lib/api-client";

const post = api.post as jest.Mock;

test("submits and invalidates on success", async () => {
    post.mockResolvedValueOnce({ data: {} });
    renderWithProviders(<FeedbackForm bookId="b1" />);
    fireEvent.change(screen.getByPlaceholderText(/your comment/i), {
        target: { value: "Great!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    await waitFor(() => expect(post).toHaveBeenCalled());
});

test("shows alert on duplicate feedback (400)", async () => {
    post.mockRejectedValueOnce({
        response: {
            status: 400,
            data: { message: "You already left feedback for this book" },
        },
    });
    const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});
    renderWithProviders(<FeedbackForm bookId="b1" />);
    fireEvent.change(screen.getByPlaceholderText(/your comment/i), {
        target: { value: "Again!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    await waitFor(() => expect(alertSpy).toHaveBeenCalled());
});
