import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { InvestmentContent } from "@/features/investment/investment-content";

export const metadata: Metadata = {
  title: "Investment Opportunities in Assiut",
  description: "Explore sample Assiut properties, illustrative returns and a demo price trend.",
};

export default function InvestmentPage() {
  return (
    <div className="min-h-screen bg-[var(--color-limestone)] text-[var(--color-forest)] dark:bg-[var(--color-forest)] dark:text-[var(--color-limestone)]">
      <Navbar variant="solid" />
      <main>
        <InvestmentContent />
      </main>
    </div>
  );
}
