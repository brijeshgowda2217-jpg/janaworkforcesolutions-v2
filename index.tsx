import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Gallery } from "@/components/site/Gallery";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "JANA Workforce Solutions",
          slogan: "Professional Workforce Solutions You Can Trust",
          telephone: "+917619425288",
          email: "janaworkforce@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "#14/9, 11th Cross, Raghavendra Layout, Padmanabhanagar",
            addressLocality: "Bengaluru",
            postalCode: "560070",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          areaServed: "Bengaluru",
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
