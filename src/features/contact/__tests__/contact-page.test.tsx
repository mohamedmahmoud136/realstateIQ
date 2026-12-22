import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/language-provider";
import ContactPage from "@/app/contact/page";

describe("ContactPage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  });

  it("renders Contact Us banner, form, contact info, map section, and DEMO notice", () => {
    render(
      <LanguageProvider>
        <ContactPage />
      </LanguageProvider>
    );

    expect(
      screen.getByRole("heading", { name: "Contact Us" })
    ).toBeInTheDocument();
    expect(screen.getByText("DEMO / FRONTEND PREVIEW")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Contact Information" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Assiut Office Location" })
    ).toBeInTheDocument();
  });

  it("validates required fields and displays DEMO ONLY confirmation on valid submit", async () => {
    render(
      <LanguageProvider>
        <ContactPage />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Submit Message" }));

    expect(
      await screen.findByText(
        "Please enter at least 2 characters for your full name."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText("Please enter a valid email address.")
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Sara Ahmed" },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "sara@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: "Looking for an apartment near Assiut Corniche." },
    });

    fireEvent.click(screen.getByRole("button", { name: "Submit Message" }));

    await waitFor(() => {
      const status = screen.getByRole("status");
      expect(status).toHaveTextContent("DEMO ONLY");
      expect(status).toHaveTextContent("Sara Ahmed");
    });
  });

  it("switches to Arabic (RTL) and translates headings and form labels", () => {
    render(
      <LanguageProvider>
        <ContactPage />
      </LanguageProvider>
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Switch language to Arabic" })
    );

    expect(document.documentElement.dir).toBe("rtl");
    expect(
      screen.getByRole("heading", { name: "تواصل معنا" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "معلومات التواصل" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "إرسال الرسالة" })
    ).toBeInTheDocument();
  });
});
