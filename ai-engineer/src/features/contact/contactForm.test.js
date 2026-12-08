import { describe, expect, it, vi } from "vitest";
import { encodeNetlifyForm, submitNetlifyForm, validateContact } from "@/features/contact/contactForm";

const valid = { name: "Ada", email: "ada@example.com", message: "Hello, I'd like to talk.", botField: "" };

describe("validateContact", () => {
  it("accepts a complete message", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("reports every missing field", () => {
    const errors = validateContact({ name: " ", email: "", message: "", botField: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("rejects a malformed email", () => {
    expect(validateContact({ ...valid, email: "ada@example" }).email).toMatch(/valid email/);
  });

  it("handles undefined input without throwing", () => {
    expect(() => validateContact(undefined)).not.toThrow();
  });
});

describe("encodeNetlifyForm", () => {
  it("includes the form name and trims fields", () => {
    const body = new URLSearchParams(encodeNetlifyForm("contact", { ...valid, name: "  Ada  " }));
    expect(body.get("form-name")).toBe("contact");
    expect(body.get("name")).toBe("Ada");
    expect(body.get("bot-field")).toBe("");
  });
});

describe("submitNetlifyForm", () => {
  it("posts URL-encoded data to the site root", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    await submitNetlifyForm("contact", valid, fetchImpl);
    const [url, options] = fetchImpl.mock.calls[0];
    expect(url).toBe("/");
    expect(options.method).toBe("POST");
    expect(options.headers["Content-Type"]).toBe("application/x-www-form-urlencoded");
  });

  it("throws on a non-2xx response so the UI can show an error", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, status: 404 });
    await expect(submitNetlifyForm("contact", valid, fetchImpl)).rejects.toThrow(/404/);
  });
});
