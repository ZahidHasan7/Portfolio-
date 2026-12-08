import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ContactSection from "@/features/contact/ContactSection";

const renderSection = () =>
  render(
    <MemoryRouter>
      <ContactSection />
    </MemoryRouter>,
  );

const fill = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("ContactSection", () => {
  it("shows validation errors and does not submit an empty form", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    renderSection();

    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText("Please enter your name.")).toBeTruthy();
    expect(screen.getByLabelText("Your email").getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(screen.getByLabelText("Your name"));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("confirms success only after the request succeeds", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200 }));
    renderSection();

    fill("Your name", "Ada");
    fill("Your email", "ada@example.com");
    fill("Message", "Hello, I'd like to talk about a role.");
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText(/message sent/i)).toBeTruthy();
  });

  it("offers the email address when the request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    renderSection();

    fill("Your name", "Ada");
    fill("Your email", "ada@example.com");
    fill("Message", "Hello, I'd like to talk about a role.");
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText(/didn't send/i)).toBeTruthy();
  });
});
