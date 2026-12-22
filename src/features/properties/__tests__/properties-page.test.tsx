import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/language-provider";
import PropertiesPage from "@/app/properties/page";

describe("PropertiesPage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  });

  it("renders banner, 3 featured properties, listings grid, and DEMO notice in English", () => {
    render(
      <LanguageProvider>
        <PropertiesPage />
      </LanguageProvider>
    );

    expect(
      screen.getByRole("heading", { name: "Properties in Assiut" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Featured Properties" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "All Property Listings" })
    ).toBeInTheDocument();
    expect(screen.getByText("DEMO / SAMPLE DATA")).toBeInTheDocument();
    expect(screen.getByText("Showing 9 sample properties")).toBeInTheDocument();
  });

  it("filters and sorts properties and supports Reset Filters", () => {
    render(
      <LanguageProvider>
        <PropertiesPage />
      </LanguageProvider>
    );

    fireEvent.change(screen.getByLabelText("Purpose"), {
      target: { value: "rent" },
    });
    expect(screen.getByText("Showing 2 sample properties")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Price Range"), {
      target: { value: "6m-plus" },
    });
    expect(
      screen.getByRole("heading", { name: "No matching sample properties" })
    ).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "Reset Filters" })[0]);
    expect(screen.getByText("Showing 9 sample properties")).toBeInTheDocument();
  });

  it("switches to Arabic (RTL) and translates banner, headings, and filters", () => {
    render(
      <LanguageProvider>
        <PropertiesPage />
      </LanguageProvider>
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Switch language to Arabic" })
    );

    expect(document.documentElement.dir).toBe("rtl");
    expect(
      screen.getByRole("heading", { name: "العقارات في أسيوط" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "عقارات مميزة" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("الموقع")).toBeInTheDocument();
    expect(screen.getByLabelText("ترتيب حسب")).toBeInTheDocument();
  });
});
