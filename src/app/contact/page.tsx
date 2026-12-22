import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { ContactPageContent } from "@/features/contact/contact-page-content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact EstateIQ regarding Assiut real estate listings, AI valuations, and investment inquiries.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F3F0E8]">
      <Navbar variant="solid" />
      <main>
        <ContactPageContent />
      </main>
    </div>
  );
}
