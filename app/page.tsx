import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import BeforeAfterGrid from "@/components/BeforeAfterGrid";
import Pricing from "@/components/Pricing";
import ServiceArea from "@/components/ServiceArea";
import Reviews from "@/components/Reviews";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <BeforeAfterGrid />
        <Pricing />
        <ServiceArea />
        <Reviews />
        <QuoteForm />
      </main>
      <Footer />
    </>
  );
}
