import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ContactForm } from "@/components/features/ContactForm";

describe("ContactForm", () => {
  it("renders all form fields", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/company/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
  });

  it("renders the send button", () => {
    render(<ContactForm />);
    expect(
      screen.getByRole("button", { name: /send message/i })
    ).toBeInTheDocument();
  });

  it("allows typing in form fields", () => {
    render(<ContactForm />);

    const firstNameInput = screen.getByLabelText(/first name/i);
    fireEvent.change(firstNameInput, { target: { value: "John" } });
    expect(firstNameInput).toHaveValue("John");

    const lastNameInput = screen.getByLabelText(/last name/i);
    fireEvent.change(lastNameInput, { target: { value: "Doe" } });
    expect(lastNameInput).toHaveValue("Doe");

    const emailInput = screen.getByLabelText(/email/i);
    fireEvent.change(emailInput, { target: { value: "john@example.com" } });
    expect(emailInput).toHaveValue("john@example.com");
  });

  it("submits form successfully with valid data and shows thank you message", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { value: "Doe" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "john@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/company/i), {
      target: { value: "Test Corp" },
    });
    fireEvent.change(screen.getByLabelText(/phone/i), {
      target: { value: "+914035866390" },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "I would like to discuss a project." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    // Component renders "Thank You!" heading on success
    await waitFor(
      () => {
        expect(screen.getByText(/thank you/i)).toBeInTheDocument();
      },
      { timeout: 5000 }
    );
  });

  it("shows received message confirmation after submission", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: "Jane" },
    });
    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { value: "Doe" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "jane@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/phone/i), {
      target: { value: "+914035866390" },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "This is a test message with enough length." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    // Component renders "We've received your message..." on success
    await waitFor(
      () => {
        expect(
          screen.getByText(/we've received your message/i)
        ).toBeInTheDocument();
      },
      { timeout: 5000 }
    );
  });

  it("shows validation errors on empty submit", async () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/first name must be at least 2 characters/i)
      ).toBeInTheDocument();
    });
  });
});
