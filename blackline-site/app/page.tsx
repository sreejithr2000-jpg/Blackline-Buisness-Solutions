import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Approach from "@/components/Approach";
import About from "@/components/About";
import RegionBand from "@/components/RegionBand";
import Enquiry from "@/components/Enquiry";
import SiteFooter from "@/components/SiteFooter";
import Chatbot from "@/components/Chatbot";
import ScrollFallback from "@/components/ScrollFallback";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Approach />
        <About />
        <RegionBand />
        <Enquiry />
      </main>
      <SiteFooter />
      <Chatbot />
      <ScrollFallback />
    </>
  );
}
