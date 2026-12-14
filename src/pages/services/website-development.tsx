import Layout from "@/components/layout";
import SEO from "@/components/seo";
import Hero from "@/components/sections/services/website-development/hero";
import WhatWeBuild from "@/components/sections/services/website-development/what-we-build";
import WhyChooseUs from "@/components/sections/services/website-development/why-choose-us";
import DevelopmentProcess from "@/components/sections/services/website-development/development-process";
import Technologies from "@/components/sections/services/website-development/technologies";
import { FAQSection } from "@/components/sections/shared/faq-section";
import { websiteFaqs } from "@/data/faqs";
import {
  breadcrumbSchema,
  faqSchema,
  pageGraph,
  serviceSchema,
} from "@/utils/schema";

const PATH = "/services/website-development-company-in-delhi";

const jsonLd = pageGraph(
  serviceSchema({
    name: "Website Development Company in Delhi | Maple Matrix",
    serviceType: "Website development",
    description:
      "Build a strong online presence with custom, responsive and high-performing websites designed around your business goals.",
    path: PATH,
  }),
  breadcrumbSchema([
    { name: "Website Development Company in Delhi", path: PATH },
  ]),
  faqSchema(websiteFaqs),
);

const WebsiteDevelopment = () => {
  return (
    <>
      <SEO
        title="Website Development Company in Delhi | Maple Matrix"
        description="Looking for a website development company in Delhi? Maple Matrix builds custom business websites, e-commerce stores and web applications tailored to your business needs."
        canonicalUrl={PATH}
        jsonLd={jsonLd}
      />
      <Layout>
        <Hero />
        <WhatWeBuild />
        <WhyChooseUs />
        <DevelopmentProcess />
        <Technologies />
        <FAQSection faqs={websiteFaqs} includeSchema={false} />
      </Layout>
    </>
  );
};

export default WebsiteDevelopment;
