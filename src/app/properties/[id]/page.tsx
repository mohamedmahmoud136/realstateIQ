import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { SAMPLE_PROPERTIES } from "@/features/properties/data/sample-properties";
import { PropertyDetailsContent } from "@/features/properties/property-details-content";

interface PropertyDetailsPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return SAMPLE_PROPERTIES.map((property) => ({ id: property.id }));
}

export async function generateMetadata({
  params,
}: PropertyDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const property = SAMPLE_PROPERTIES.find((item) => item.id === id);

  if (!property) {
    return {
      title: "Property Not Found",
    };
  }

  return {
    title: property.title.en,
    description: `${property.typeLabel.en} in ${property.locationLabel.en}, Assiut — ${property.areaSqm} m² sample listing on EstateIQ.`,
  };
}

export default async function PropertyDetailsPage({
  params,
}: PropertyDetailsPageProps) {
  const { id } = await params;
  const property = SAMPLE_PROPERTIES.find((item) => item.id === id);

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F3F0E8]">
      <Navbar variant="solid" />
      <main>
        <PropertyDetailsContent property={property} />
      </main>
    </div>
  );
}
