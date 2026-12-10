import type { Metadata } from "next";
import FaqTabs from "@/components/FaqTabs";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Visas, getting to Lombok, airport pick-up, what's included in your stay, yoga classes and more.",
};

export default function FaqPage() {
  return (
    <section className="frame bg-sand" aria-labelledby="faq-h">
      <FaqTabs />
    </section>
  );
}
