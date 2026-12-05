import Layout from "@/components/layout";
import SEO from "@/components/seo";
import Hero from "@/components/sections/home/hero";
import { lazy, Suspense } from "react";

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
      "@type": "Organization",
      "@id": "https://maplematrix.in/#organization",
      name: "Maple Matrix",
      url: "https://maplematrix.in/",
      description:
        "Maple Matrix is a web development company in Dwarka, Delhi offering website development, e-commerce development, SEO optimization and mobile app development services.",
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
  ],
};

const Home = () => {
  return (
    <>
      <SEO
        title="Website Development Company in Dwarka, Delhi | Maple Matrix"
        description="Maple Matrix is a website development company in Dwarka, Delhi offering custom websites, mobile apps and e-commerce solutions for businesses."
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
