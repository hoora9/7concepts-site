import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Bridge from "@/components/Bridge";
import FrameSequence from "@/components/FrameSequence";
import Features from "@/components/Features";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import AIVideography from "@/components/AIVideography";
import AITools from "@/components/AITools";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Bridge />
      <FrameSequence frameCount={302} framePath="/frames" height="500vh" />

      {/* Cream section: Solutions */}
      <Features />

      {/* Dark section: Process pipeline */}
      <Process />
      {/* Cream section: Industries */}
      <Industries />

      {/* Dark section: AI Videography Workflow */}
      <AIVideography />

      {/* Cream section: AI Tools Stack */}
      <AITools />

      {/* Dark section: CTA */}
      <CTA />

      {/* Footer */}
      <Footer />
    </>
  );
}