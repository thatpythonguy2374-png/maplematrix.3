import Layout from "@/components/layout";
import SEO from "@/components/seo";
import Hero from "@/components/sections/services/seo/hero";
import WhatWeBuild from "@/components/sections/services/seo/what-we-build";
import WhyChooseUs from "@/components/sections/services/seo/why-choose-us";
import DevelopmentProcess from "@/components/sections/services/seo/development-process";
import FAQ from "@/components/sections/services/seo/faq";
import { breadcrumbSchema, pageGraph, serviceSchema } from "@/utils/schema";

const PATH = "/services/seo-services-in-delhi";

const jsonLd = pageGraph(
  serviceSchema({
    name: "SEO Optimization Services | Maple Matrix",
    serviceType: "Search engine optimization",
    description:
      "Build your online visibility with strategic SEO solutions focused on organic growth, search rankings and reaching the right audience.",
    path: PATH,
  }),
  breadcrumbSchema([
    { name: "SEO Optimization Services | Maple Matrix", path: PATH },
  ]),
  // faqSchema(seoFaqs),  // add once the FAQ data lives in faq-data.ts
);

const SeoServices = () => {
  return (
    <>
      <SEO
        title="SEO Services Company in Dwarka, Delhi | Maple Matrix"
        description="Improve your online visibility with SEO services from Maple Matrix in Delhi. We help businesses improve search rankings, attract organic traffic and reach potential customers."
        canonicalUrl={PATH}
        jsonLd={jsonLd}
      />
      <Layout>
        <Hero />
        <WhatWeBuild />
        <WhyChooseUs />
        <DevelopmentProcess />
        <FAQ />
      </Layout>
    </>
  );
};

export default SeoServices;
