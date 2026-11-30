import Layout from "@/components/layout";
import Hero from "@/components/sections/home/hero";
import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";

const Features = lazy(() => import("@/components/sections/home/features"));
const Confidence = lazy(() => import("@/components/sections/home/confidence"));

const Testimonials = lazy(
  () => import("@/components/sections/home/testimonials"),
);
const FAQ = lazy(() => import("@/components/sections/shared/faq"));

const Home = () => {
  return (
    <>
      <Helmet>
        <title>
          Website Development Company in Dwarka, Delhi | Maple Matrix
        </title>
        <link rel="icon" type="image/png" href="/favicon.png" />

        <meta
          name="description"
          content="Maple Matrix is a website development company in Delhi offering custom website development, mobile app development, e-commerce solutions and digital services for businesses."
        />
        <link rel="canonical" href="https://www.maplematrix.in/" />
        <meta name="robots" content="index, follow" />

        <meta name="author" content="Maple Matrix" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Maple Matrix | Website Development Company in Delhi"
        />

        <meta
          property="og:description"
          content="Build your digital presence with Maple Matrix. We create custom websites, mobile applications and e-commerce solutions for growing businesses."
        />

        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Maple Matrix | Website Development Company in Delhi"
        />

        {/* Structured Data - Organization and Website */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://maplematrix.in/#organization",
                name: "Maple Matrix",
                url: "https://maplematrix.in/",
                description:
                  "Maple Matrix is a web development company in Delhi offering website development, e-commerce development, SEO optimization and mobile app development services.",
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
          })}
        </script>
      </Helmet>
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
