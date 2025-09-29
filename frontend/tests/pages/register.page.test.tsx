import { renderWithProviders } from "../utils";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import RegisterPage from "@/app/(public)/register/page";
import api from "@/lib/api-client";

const post = api.post as jest.Mock;

test("registers successfully", async () => {
    post.mockResolvedValueOnce({ status: 201 });
    renderWithProviders(<RegisterPage />);
    fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: "new@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
        target: { value: "secret123" },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
        target: { value: "secret123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));
    await waitFor(() =>
        expect(post).toHaveBeenCalledWith("/auth/register", {
            email: "new@example.com",
            password: "secret123",
        })
    );
});

test("shows conflict message on duplicate email", async () => {
    post.mockRejectedValueOnce({ response: { status: 409 } });
    const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});
    renderWithProviders(<RegisterPage />);
    fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: "taken@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
        target: { value: "secret123" },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
        target: { value: "secret123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));
    await waitFor(() => expect(alertSpy).toHaveBeenCalled());
});

test("shows validation errors with invalid data", async () => {
    renderWithProviders(<RegisterPage />);
    fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: "invalid-email" },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
        target: { value: "short" },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
        target: { value: "different" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));
    await waitFor(() => {
        expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
        expect(
            screen.getByText(/password must be at least 6 characters/i)
        ).toBeInTheDocument();
        expect(screen.getByText(/passwords must match/i)).toBeInTheDocument();
    });
});
