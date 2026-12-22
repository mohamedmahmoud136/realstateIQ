import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { ValuationContent } from "@/features/valuation/valuation-content";

export const metadata: Metadata = {
  title: "AI Property Valuation Demo",
  description: "Explore an example property calculation using sample prices per square meter in Assiut.",
};

export default function ValuationPage() {
  return (
    <div className="min-h-screen bg-[var(--color-limestone)] text-[var(--color-forest)] dark:bg-[var(--color-forest)] dark:text-[var(--color-limestone)]">
      <Navbar variant="solid" />
      <main><ValuationContent /></main>
    </div>
  );
}
