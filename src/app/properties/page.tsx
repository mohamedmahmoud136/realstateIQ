import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { PropertiesPageContent } from "@/features/properties/properties-page-content";

export const metadata: Metadata = {
  title: "Properties in Assiut",
  description:
    "Browse featured residential and commercial properties in Assiut, Egypt.",
};

export default function PropertiesPage() {
  return (
    <div className="min-h-screen bg-[#F3F0E8]">
      <Navbar variant="solid" />
      <main>
        <PropertiesPageContent />
      </main>
    </div>
  );
}
