import { createFileRoute } from "@tanstack/react-router";
import { Navbar, Hero, About, Vaidya, Conditions } from "@/components/site/Top";
import {
  Panchkarma,
  Approach,
  Process,
  Testimonials,
  FAQ,
  CTA,
  Booking,
  Contact,
  Footer,
} from "@/components/site/Bottom";
import { Toaster } from "@/components/ui/sonner";

const title = "Nityam Ayurveda | Vaidya Nidhi Pandya";
const description =
  "Personalized Ayurvedic care and Panchkarma therapies under the guidance of Vaidya Nidhi Pandya. Book a consultation.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: "Nityam Ayurveda",
          description,
          medicalSpecialty: "Ayurveda",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Vaidya />
        <Conditions />
        <Panchkarma />
        <Approach />
        <Process />
        <Testimonials />
        <FAQ />
        <CTA />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
