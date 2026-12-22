import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { AboutPageContent } from "@/features/about/about-page-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about EstateIQ’s mission, values and plans for property buyers, sellers and investors in Assiut.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-limestone)] text-[var(--color-forest)] dark:bg-[var(--color-forest)] dark:text-[var(--color-limestone)]">
      <Navbar variant="solid" />
      <main>
        <AboutPageContent />
      </main>
    </div>
  );
}
