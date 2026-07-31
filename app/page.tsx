import { BentoGrid } from "@/components/BentoGrid";
import { Contact } from "@/components/Contact";
import { FeaturedBrews } from "@/components/FeaturedBrews";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HorizontalMarquee } from "@/components/motion/HorizontalMarquee";
import { Nav } from "@/components/Nav";
import { OurStory } from "@/components/OurStory";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HorizontalMarquee />
        <FeaturedBrews />
        <OurStory />
        <BentoGrid />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
