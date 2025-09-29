import { screen } from "@testing-library/react";
import DataTable from "@/components/DataTable";
import { renderWithProviders } from "../utils";

type Row = { id: string; name: string; value: number };

test("renders rows and columns", () => {
    renderWithProviders(
        <DataTable<Row>
            rows={[{ id: "1", name: "Alpha", value: 42 }]}
            columns={[
                { field: "name", headerName: "Name", flex: 1 },
                { field: "value", headerName: "Value", width: 100 },
            ]}
        />
    );
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
});

test("shows loading state when loading", () => {
    renderWithProviders(
        <DataTable<Row>
            rows={[]}
            columns={[
                { field: "name", headerName: "Name", flex: 1 },
                { field: "value", headerName: "Value", width: 100 },
            ]}
            loading
        />
    );
    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(screen.queryByRole("gridcell")).not.toBeInTheDocument();
});

test("shows no data message when no rows", () => {
    renderWithProviders(
        <DataTable<Row>
            rows={[]}
            columns={[
                { field: "name", headerName: "Name", flex: 1 },
                { field: "value", headerName: "Value", width: 100 },
            ]}
        />
    );
    expect(screen.getByText(/no data/i)).toBeInTheDocument();
});
