import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/components/language-provider";
import { SAMPLE_PROPERTIES } from "@/features/properties/data/sample-properties";
import { PropertyDetailsContent } from "@/features/properties/property-details-content";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { fill: _fill, unoptimized: _unoptimized, priority: _priority, ...rest } =
      props;
    void _fill;
    void _unoptimized;
    void _priority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={String(rest.alt ?? "")} {...rest} />;
  },
}));

describe("PropertyDetailsContent", () => {
  const sample = SAMPLE_PROPERTIES[0];

  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  });

  it("renders property title, location, specs, AI valuation DEMO section, and tabs", () => {
    render(
      <LanguageProvider>
        <PropertyDetailsContent property={sample} />
      </LanguageProvider>
    );

    expect(
      screen.getByRole("heading", { name: sample.title.en })
    ).toBeInTheDocument();
    expect(screen.getByText("AI Valuation Preview")).toBeInTheDocument();
    expect(screen.getByText("DEMO")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Specifications" }));
    expect(screen.getByText(sample.id)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Neighborhood" }));
    expect(
      screen.getByText(/Assiut Corniche runs along the Nile Riverfront/i)
    ).toBeInTheDocument();
  });

  it("validates viewing inquiry form and shows DEMO ONLY notice on valid submit", async () => {
    render(
      <LanguageProvider>
        <PropertyDetailsContent property={sample} />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Request Viewing" }));
    expect(
      await screen.findByText(
        "Please enter at least 2 characters for your name."
      )
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Full Name"), {
      target: { value: "Mohamed" },
    });
    fireEvent.change(screen.getByLabelText("Phone or Email"), {
      target: { value: "+201001234567" },
    });
    fireEvent.change(screen.getByLabelText("Viewing Note"), {
      target: { value: "Interested in viewing tomorrow afternoon." },
    });

    fireEvent.click(screen.getByRole("button", { name: "Request Viewing" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("DEMO ONLY");
      expect(screen.getByRole("status")).toHaveTextContent("Mohamed");
    });
  });
});
