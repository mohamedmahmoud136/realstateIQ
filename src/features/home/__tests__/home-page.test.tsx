import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/components/language-provider";
import HomePage from "@/app/page";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { fill: _fill, unoptimized: _unoptimized, priority: _priority, ...rest } = props;
    void _fill;
    void _unoptimized;
    void _priority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={String(rest.alt ?? "")} {...rest} />;
  },
}));

describe("HomePage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  });

  it("renders approved English Hero content, Navbar items, and Quick Property Search", () => {
    render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    );

    expect(
      screen.getByRole("heading", {
        name: "Discover Your Property Value in Assiut",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Explore properties, estimate market value, and make smarter real-estate decisions in Assiut."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Explore Properties" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Estimate Your Property" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact Us" })).toBeInTheDocument();

    expect(screen.getByLabelText("Location")).toBeInTheDocument();
    expect(screen.getByLabelText("Property Type")).toBeInTheDocument();
    expect(screen.getByLabelText("Purpose")).toBeInTheDocument();
    expect(screen.getByLabelText("Price Range")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Search Properties" })
    ).toBeInTheDocument();
  });

  it("switches to Arabic (RTL) and updates Navbar, Hero, and Search labels", () => {
    render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Switch language to Arabic" })
    );

    expect(document.documentElement.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("ar");

    expect(
      screen.getByRole("heading", { name: "اكتشف قيمة عقارك في أسيوط" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "استكشف العقارات" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "قيّم عقارك" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "تواصل معنا" })
    ).toBeInTheDocument();

    expect(screen.getByLabelText("الموقع")).toBeInTheDocument();
    expect(screen.getByLabelText("نوع العقار")).toBeInTheDocument();
    expect(screen.getByLabelText("الغرض")).toBeInTheDocument();
    expect(screen.getByLabelText("النطاق السعري")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "ابحث عن عقار" })
    ).toBeInTheDocument();
  });

  it("shows explicit DEMO notice when Quick Property Search is submitted", () => {
    render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    );

    fireEvent.change(screen.getByLabelText("Location"), {
      target: { value: "corniche" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Search Properties" })
    );

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("DEMO");
    expect(status).toHaveTextContent("Assiut Corniche");
  });
});
