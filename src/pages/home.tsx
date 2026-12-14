import { lazy, Suspense } from "react";

import Layout from "@/components/layout";
import SEO from "@/components/seo";
import Hero from "@/components/sections/home/hero";
import { homeFaqs } from "@/data/faqs";

const Features = lazy(() => import("@/components/sections/home/features"));
const Confidence = lazy(() => import("@/components/sections/home/confidence"));
const Testimonials = lazy(
  () => import("@/components/sections/home/testimonials"),
);
const FAQ = lazy(() => import("@/components/sections/shared/faq"));

// Defined outside the component so it isn't rebuilt on every render
const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://maplematrix.in/#organization",
      name: "Maple Matrix",
      url: "https://maplematrix.in/",
      logo: "https://maplematrix.in/favicon.ico",
      telephone: "+91-9582548338",
      priceRange: "₹₹",
      description:
        "Maple Matrix is a website development company in Dwarka offering custom website development, e-commerce development, SEO optimization, and mobile app development services.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sector 7, Dwarka",
        addressLocality: "Dwarka",
        addressRegion: "New Delhi",
        postalCode: "110077",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "Place", name: "Dwarka, New Delhi" },
        { "@type": "City", name: "New Delhi" },
        { "@type": "AdministrativeArea", name: "Delhi NCR" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://maplematrix.in/#website",
      url: "https://maplematrix.in/",
      name: "Maple Matrix",
      publisher: {
        "@id": "https://maplematrix.in/#organization",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://maplematrix.in/#webpage",
      url: "https://maplematrix.in/",
      name: "Website Development Company in Dwarka | Maple Matrix",
      isPartOf: { "@id": "https://maplematrix.in/#website" },
      about: { "@id": "https://maplematrix.in/#organization" },
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": "https://maplematrix.in/#faq",
      mainEntity: homeFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const Home = () => {
  return (
    <>
      <SEO
        title="Website Development Company in Dwarka | Maple Matrix"
        description="Maple Matrix is a website development company in Dwarka offering custom websites, mobile apps and e-commerce solutions for businesses."
        canonicalUrl="/"
        jsonLd={homeJsonLd}
      />
      <Layout>
        <Hero />
        <Suspense fallback={null}>
          <Features />
        </Suspense>
        <Suspense fallback={null}>
          <Confidence />
        </Suspense>
        <Suspense fallback={null}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={null}>
          <FAQ />
        </Suspense>
      </Layout>
    </>
  );
};

export default Home;
