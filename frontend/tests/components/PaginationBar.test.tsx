import { renderWithProviders } from "../utils";
import { screen, fireEvent } from "@testing-library/react";
import PaginationBar from "@/components/PaginationBar";

test("changes page when clicked", () => {
    const onChange = jest.fn();
    renderWithProviders(
        <PaginationBar page={1} limit={10} total={25} onPageChange={onChange} />
    );
    fireEvent.click(screen.getByRole("button", { name: "Go to page 2" }));
    expect(onChange).toHaveBeenCalledWith(2);
});

test("disables buttons on first/last page", () => {
    const onChange = jest.fn();
    const { rerender } = renderWithProviders(
        <PaginationBar page={1} limit={10} total={25} onPageChange={onChange} />
    );
    expect(screen.getByRole("button", { name: "Go to page 2" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Go to page 2" }));
    expect(onChange).toHaveBeenCalledWith(2);
    rerender(
        <PaginationBar page={3} limit={10} total={25} onPageChange={onChange} />
    );
    expect(screen.getByRole("button", { name: "Go to page 4" })).toBeDisabled();
});

test("shows correct number of pages", () => {
    const onChange = jest.fn();
    renderWithProviders(
        <PaginationBar page={1} limit={10} total={25} onPageChange={onChange} />
    );
    expect(screen.getByText("Page 1 of 3")).toBeInTheDocument();
});
test("handles zero total items", () => {
    const onChange = jest.fn();
    renderWithProviders(
        <PaginationBar page={1} limit={10} total={0} onPageChange={onChange} />
    );
    expect(screen.getByText(/no items/i)).toBeInTheDocument();
});
test("handles total items less than limit", () => {
    const onChange = jest.fn();
    renderWithProviders(
        <PaginationBar page={1} limit={10} total={5} onPageChange={onChange} />
    );
    expect(screen.getByText("Page 1 of 1")).toBeInTheDocument();
});
