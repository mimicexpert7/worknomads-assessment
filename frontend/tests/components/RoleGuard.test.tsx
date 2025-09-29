import { renderWithProviders } from "../utils";
import { screen } from "@testing-library/react";
import RoleGuard from "@/components/RoleGuard";

jest.mock("next/navigation", () => ({
    useRouter: () => ({ replace: jest.fn() }),
}));

test("renders children for ADMIN", () => {
    const session = { user: { role: "ADMIN" } } as any;
    renderWithProviders(<RoleGuard role="ADMIN">ok</RoleGuard>, { session });
    expect(screen.getByText("ok")).toBeInTheDocument();
});

test("redirects non-admin (no children rendered)", () => {
    const session = { user: { role: "USER" } } as any;
    renderWithProviders(<RoleGuard role="ADMIN">no</RoleGuard>, { session });
    expect(screen.queryByText("no")).not.toBeInTheDocument();
});
