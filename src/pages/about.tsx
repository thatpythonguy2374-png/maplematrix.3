import Layout from "@/components/layout";
import SEO from "@/components/seo";
import AboutHero from "@/components/sections/about/about-hero";
import AboutTestimonials from "@/components/sections/about/about-testimonials";
import InnovationSection from "@/components/sections/about/innovation-section";
import JourneySection from "@/components/sections/about/journey-section";
import WorldwideStats from "@/components/sections/about/worldwide-stats";
import { breadcrumbSchema, pageGraph, url } from "@/utils/schema";

const jsonLd = pageGraph(
  {
    "@type": "AboutPage",
    "@id": `${url("/about")}#webpage`,
    url: url("/about"),
    name: "About Maple Matrix | Website development company in Dwarka, Delhi",
    about: { "@id": url("/#organization") },
    isPartOf: { "@id": url("/#website") },
  },
  breadcrumbSchema([{ name: "About", path: "/about" }]),
);

const About = () => {
  return (
    <>
      <SEO
        title="About Maple Matrix | Web & App Development in Dwarka, Delhi"
        description="Get know about Maple Matrix, web development company in Dwarka, New Delhi, Delhi. Offering App Development, E-commerce Development and SEO."
        canonicalUrl="/about"
        jsonLd={jsonLd}
      />
      <Layout>
        <AboutHero />
        <AboutTestimonials />
        {/* <ConfidenceSection /> */}
        <InnovationSection />
        <JourneySection />
        <WorldwideStats />
      </Layout>
    </>
  );
};

export default About;
