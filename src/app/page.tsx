import { Hero } from "@/components/home/hero";
import { Capabilities, ChannelMarquee } from "@/components/home/capabilities";
import { Features } from "@/components/home/features";
import { TiersSection } from "@/components/home/tiers";
import { CtaBand } from "@/components/home/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ChannelMarquee />
      <Capabilities />
      <Features />
      <TiersSection />
      <CtaBand />
    </>
  );
}
