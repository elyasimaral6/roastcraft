import type { Metadata } from "next";

import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import StatsBar from "@/components/stats-bar";
import FeatureCard from "@/components/feature-card";
import QuoteBanner from "@/components/quote-banner";

import { homeStats, homeFeatures, homeQuote } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover RoastCraft specialty coffee, carefully sourced beans and expertly crafted roasting.",
};

export default function HomePage() {
  return (
    <div data-page="home">
      <Hero
        title="Crafted Coffee, Roasted Daily"
        subtitle="Small-batch specialty espresso and filter coffee sourced directly from independent farms."
        image="/home.jpg"
        label="SMALL-BATCH ROASTERY"
      />

      <StatsBar stats={homeStats} />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="WHY ROASTCRAFT"
          title="Every Cup Starts With Craft"
          description="We combine transparent farm partnerships with precision drum roasting so every bag tastes extraordinary."
          centered
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {homeFeatures.map((feature) => (
            <FeatureCard
              key={feature.number}
              number={feature.number}
              title={feature.title}
              description={feature.description}
              meta={feature.meta}
            />
          ))}
        </div>
      </section>

      <QuoteBanner quote={homeQuote.quote} author={homeQuote.author} />
    </div>
  );
}
