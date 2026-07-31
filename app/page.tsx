import { BentoGrid } from "@/components/BentoGrid";
import { Contact } from "@/components/Contact";
import { FeaturedBrews } from "@/components/FeaturedBrews";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Nav } from "@/components/Nav";
import { OurStory } from "@/components/OurStory";

export default function Home() {
  return (
    <MotionProvider>
      <Nav />
      <main>
        <Hero />
        <FeaturedBrews />
        <OurStory />
        <BentoGrid />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
