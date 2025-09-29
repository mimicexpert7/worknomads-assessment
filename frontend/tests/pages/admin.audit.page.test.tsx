import { renderWithProviders } from "../utils";
import { screen } from "@testing-library/react";
import AdminAudit from "@/app/(protected)/admin/audit/page";
import api from "@/lib/api-client";

const get = api.get as jest.Mock;

test("renders audit logs with actor email", async () => {
    get.mockResolvedValueOnce({
        data: {
            data: [
                {
                    id: "a1",
                    action: "CREATE",
                    entityId: "book-1",
                    actorId: "u1",
                    actor: { email: "admin@example.com" },
                    createdAt: "2024-01-01T00:00:00.000Z",
                },
            ],
            meta: { page: 1, limit: 50, total: 1 },
        },
    });

    renderWithProviders(<AdminAudit />, {
        session: { user: { role: "ADMIN" } } as any,
    });
    expect(await screen.findByText(/audit log/i)).toBeInTheDocument();
    expect(await screen.findByText("admin@example.com")).toBeInTheDocument();
});
