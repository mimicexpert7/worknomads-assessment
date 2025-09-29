import { renderWithProviders } from "../utils";
import { screen } from "@testing-library/react";
import AppHeader from "@/components/AppHeader";

test("shows Admin link for admin role", () => {
    const session = { user: { role: "ADMIN" } } as any;
    renderWithProviders(<AppHeader />, { session });
    expect(screen.getByText(/admin/i)).toBeInTheDocument();
});

test("hides Admin link for user role", () => {
    const session = { user: { role: "USER" } } as any;
    renderWithProviders(<AppHeader />, { session });
    expect(screen.queryByText(/admin/i)).not.toBeInTheDocument();
});
test("shows Sign In button when unauthenticated", () => {
    renderWithProviders(<AppHeader />);
    expect(screen.getByText(/sign in/i)).toBeInTheDocument();
});

test("shows user email and Sign Out when authenticated", () => {
    const session = { user: { email: "user@example.com" } } as any;
    renderWithProviders(<AppHeader />, { session });
    expect(screen.getByText(/user@example.com/i)).toBeInTheDocument();
    expect(screen.getByText(/sign out/i)).toBeInTheDocument();
});
