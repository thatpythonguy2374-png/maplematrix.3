import Layout from "@/components/layout";
import SEO from "@/components/seo";
import Hero from "@/components/sections/services/seo/hero";
import WhatWeBuild from "@/components/sections/services/seo/what-we-build";
import WhyChooseUs from "@/components/sections/services/seo/why-choose-us";
import DevelopmentProcess from "@/components/sections/services/seo/development-process";
import { FAQSection } from "@/components/sections/shared/faq-section";
import { seoFaqs } from "@/data/faqs";
import {
  breadcrumbSchema,
  faqSchema,
  pageGraph,
  serviceSchema,
} from "@/utils/schema";

const PATH = "/services/seo-services-in-delhi";

const jsonLd = pageGraph(
  serviceSchema({
    name: "SEO Services in Delhi & Dwarka | Maple Matrix",
    serviceType: "Search engine optimization",
    description:
      "Build your online visibility with strategic SEO solutions focused on organic growth, search rankings and reaching the right audience.",
    path: PATH,
  }),
  breadcrumbSchema([{ name: "SEO Services in Delhi", path: PATH }]),
  faqSchema(seoFaqs),
);

const SeoServices = () => {
  return (
    <>
      <SEO
        title="SEO Services in Delhi & Dwarka | Maple Matrix"
        description="Improve your online visibility with SEO services from Maple Matrix in Delhi and Dwarka. We help businesses improve search rankings, attract organic traffic and reach potential customers."
        canonicalUrl={PATH}
        jsonLd={jsonLd}
      />
      <Layout>
        <Hero />
        <WhatWeBuild />
        <WhyChooseUs />
        <DevelopmentProcess />
        <FAQSection faqs={seoFaqs} includeSchema={false} />
      </Layout>
    </>
  );
};

export default SeoServices;
