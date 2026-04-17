import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("Navbar", () => {
  it("renders the ValuStrat logo image", () => {
    renderWithRouter(<Navbar />);
    // Logo is an <img> with alt text, not a text node
    expect(screen.getByAltText(/ValuStrat Logo/i)).toBeInTheDocument();
  });

  it("renders all desktop navigation links", () => {
    renderWithRouter(<Navbar />);
    // Nav links are rendered in the desktop pill nav
    expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Expertise").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Services").length).toBeGreaterThan(0);
    expect(screen.getAllByText("About Us").length).toBeGreaterThan(0);
  });

  it("renders the Contact Us CTA link", () => {
    renderWithRouter(<Navbar />);
    expect(screen.getByRole("link", { name: /contact us/i })).toBeInTheDocument();
  });

  it("opens mobile menu when hamburger button is clicked", async () => {
    renderWithRouter(<Navbar />);
    const menuButton = screen.getByRole("button", { name: /open menu/i });
    fireEvent.click(menuButton);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /close menu/i })).toBeInTheDocument();
    });
  });

  it("closes mobile menu when close button is clicked", async () => {
    renderWithRouter(<Navbar />);
    const menuButton = screen.getByRole("button", { name: /open menu/i });
    fireEvent.click(menuButton);

    await waitFor(() => {
      const closeButton = screen.getByRole("button", { name: /close menu/i });
      fireEvent.click(closeButton);
    });

    await waitFor(() => {
      expect(screen.queryByRole("button", { name: /close menu/i })).not.toBeInTheDocument();
    });
  });

  it("closes mobile menu when Escape key is pressed", async () => {
    renderWithRouter(<Navbar />);
    const menuButton = screen.getByRole("button", { name: /open menu/i });
    fireEvent.click(menuButton);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /close menu/i })).toBeInTheDocument();
    });

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => {
      expect(screen.queryByRole("button", { name: /close menu/i })).not.toBeInTheDocument();
    });
  });

  it("has proper ARIA attributes on mobile menu button", () => {
    renderWithRouter(<Navbar />);
    const menuButton = screen.getByRole("button", { name: /open menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveAttribute("aria-controls", "mobile-menu");
  });
});
