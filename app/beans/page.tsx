import type { Metadata } from "next";

import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import OriginCard from "@/components/origin-card";
import QuoteBanner from "@/components/quote-banner";

import { coffeeOrigins, beansQuote } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Our Beans",
  description:
    "Explore specialty coffee beans sourced from Colombia, Ethiopia and Guatemala.",
};

export default function BeansPage() {
  return (
    <div data-page="beans">
      <Hero
        title="Single-Origin Harvests"
        subtitle="Traceable lots from Ethiopia, Colombia, and Guatemala — selected for sweetness and clarity."
        image="/beans.jpg"
        label="CURRENT HARVEST"
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="SEASONAL LINEUP"
          title="Our Current Coffee Lots"
          description="Whole bean 340g bags, roasted to order every week and stamped with origin details."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {coffeeOrigins.map((origin) => (
            <OriginCard
              key={origin.country}
              roast={origin.roast}
              country={origin.country}
              altitude={origin.altitude}
              name={origin.name}
              description={origin.description}
              image={origin.image}
              notes={origin.notes}
              price={origin.price}
              weight={origin.weight}
              points={origin.points}
            />
          ))}
        </div>
      </section>

      <QuoteBanner quote={beansQuote.quote} author={beansQuote.author} />
    </div>
  );
}
