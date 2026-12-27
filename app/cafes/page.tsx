import type { Metadata } from "next";

import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import CafeCard from "@/components/cafe-card";
import FeatureCard from "@/components/feature-card";

import { cafes, signatureDrinks } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Neighborhood Cafés",
  description:
    "Visit RoastCraft neighborhood cafés for specialty coffee, espresso and signature drinks.",
};

export default function CafesPage() {
  return (
    <>
      <Hero
        title="Warm Spaces, Slow Mornings"
        subtitle="Visit our neighborhood cafés for freshly pulled espresso, pour-overs, and calm conversation."
        image="/cafes.jpg"
        label="VISIT US"
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="LOCATIONS"
          title="Three Neighborhood Cafés"
          description="Designed with natural oak, quiet acoustics, and dedicated slow-bar counters for unhurried coffee."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {cafes.map((cafe) => (
            <CafeCard
              key={cafe.name}
              category={cafe.category}
              name={cafe.name}
              address={cafe.address}
              city={cafe.city}
              features={cafe.features}
              hours={cafe.hours}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <SectionHeading eyebrow="BEHIND THE BAR" title="Signature Drinks" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {signatureDrinks.map((drink) => (
            <FeatureCard
              key={drink.name}
              icon={drink.icon}
              title={drink.name}
              description={drink.description}
              meta={drink.price}
            />
          ))}
        </div>
      </section>
    </>
  );
}
