import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TrustedBrands from "@/components/sections/TrustedBrands";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portofolio";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <TrustedBrands />
      <Stats />
      <Services />
      <Portfolio />
      <Testimonials />
      <CTA />
    </>
  );
}