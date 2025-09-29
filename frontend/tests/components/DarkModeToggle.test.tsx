import { renderWithProviders } from "../utils";
import { screen, fireEvent } from "@testing-library/react";
import DarkModeToggle from "@/components/DarkModeToggle";

test("toggles dark mode (localStorage side-effect)", () => {
    renderWithProviders(<DarkModeToggle />);
    const btn = screen.getByRole("button", { name: /toggle dark mode/i });
    fireEvent.click(btn);
    expect(localStorage.getItem("color-mode")).toBeTruthy();
});
test("toggles back to light mode (localStorage side-effect)", () => {
    renderWithProviders(<DarkModeToggle />);
    const btn = screen.getByRole("button", { name: /toggle dark mode/i });
    fireEvent.click(btn);
    fireEvent.click(btn);
    expect(localStorage.getItem("color-mode")).toBe("light");
});
