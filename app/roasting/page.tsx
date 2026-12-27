import type { Metadata } from "next";

import Hero from "@/components/hero";
import SectionHeading from "@/components/section-heading";
import ProcessStep from "@/components/process-step";
import StatsBar from "@/components/stats-bar";

import { roastingSteps, roastingStats } from "@/data/coffee-data";

export const metadata: Metadata = {
  title: "Roasting Process",
  description:
    "Discover how RoastCraft carefully roasts specialty coffee in small batches.",
};

export default function RoastingPage() {
  return (
    <>
      <Hero
        title="Small-Batch Precision"
        subtitle="Every drum roast is profiled by hand to bring out each origin's natural aroma and depth."
        image="/roasting.jpg"
        label="OUR CRAFT"
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          eyebrow="THE PROCESS"
          title="From Green Bean to Cup"
          description="Each origin demands its own heat curve, airflow balance, and rest window before it hits your grinder."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {roastingSteps.map((step) => (
            <ProcessStep
              key={step.number}
              number={step.number}
              category={step.category}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <StatsBar stats={roastingStats} />
      </section>
    </>
  );
}
