import Hero from "@/components/landing-page/sections/Hero";
import About from "@/components/landing-page/sections/About";
import HowItWorks from "@/components/landing-page/sections/HowItWorks";
import Statement from "@/components/landing-page/sections/Statement";
import FAQ from "@/components/landing-page/sections/FAQ";
import Footer from "@/components/landing-page/Footer";
export default function Home() {
  return (
    <section className="w-full">
      <Hero />
      <About />
      <HowItWorks />
      <Statement />
      <FAQ />
      <Footer />
    </section>
  );
}
