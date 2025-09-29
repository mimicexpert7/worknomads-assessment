import { renderWithProviders } from "../utils";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import LoginPage from "@/app/(public)/login/page";
import { signIn } from "next-auth/react";

const signInMock = signIn as unknown as jest.Mock;

test("validates email and calls signIn", async () => {
    signInMock.mockResolvedValueOnce({ ok: true });
    renderWithProviders(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: "user@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "secret123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    await waitFor(() => expect(signInMock).toHaveBeenCalled());
});

test("shows validation errors with invalid data", async () => {
    renderWithProviders(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: "invalid-email" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "short" },
    });
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    await waitFor(() => {
        expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
        expect(
            screen.getByText(/password must be at least 6 characters/i)
        ).toBeInTheDocument();
    });
});

test("shows error message on failed login", async () => {
    signInMock.mockResolvedValueOnce({
        ok: false,
        error: "Invalid credentials",
    });
    renderWithProviders(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: "user@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "secret123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    await waitFor(() => expect(signInMock).toHaveBeenCalled());
});

test("shows validation errors with invalid data", async () => {
    renderWithProviders(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: "invalid-email" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "short" },
    });
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    await waitFor(() => {
        expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
        expect(
            screen.getByText(/password must be at least 6 characters/i)
        ).toBeInTheDocument();
    });
});

test("shows error message on failed login", async () => {
    signInMock.mockResolvedValueOnce({
        ok: false,
        error: "Invalid credentials",
    });
    renderWithProviders(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: "user@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: "secret123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    await waitFor(() => {
        expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
    });
});
