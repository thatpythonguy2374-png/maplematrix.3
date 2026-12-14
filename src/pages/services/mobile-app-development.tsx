import Layout from "@/components/layout";
import SEO from "@/components/seo";
import Hero from "@/components/sections/services/mobile-app-development/hero";
import WhatWeBuild from "@/components/sections/services/mobile-app-development/what-we-build";
import WhyChooseUs from "@/components/sections/services/mobile-app-development/why-choose-us";
import DevelopmentProcess from "@/components/sections/services/mobile-app-development/development-process";
import { FAQSection } from "@/components/sections/shared/faq-section";
import { mobileFaqs } from "@/data/faqs";
import {
  breadcrumbSchema,
  faqSchema,
  pageGraph,
  serviceSchema,
} from "@/utils/schema";

const PATH = "/services/mobile-app-development-in-delhi";

const jsonLd = pageGraph(
  serviceSchema({
    name: "Mobile App Development Company in Delhi | Maple Matrix",
    serviceType: "Mobile app development",
    description:
      "Turn your app ideas into reality with custom mobile applications designed for performance, usability and business growth.",
    path: PATH,
  }),
  breadcrumbSchema([
    { name: "Mobile App Development Company in Delhi", path: PATH },
  ]),
  faqSchema(mobileFaqs),
);

const MobileApp = () => {
  return (
    <>
      <SEO
        title="Mobile App Development Company in Delhi | Maple Matrix"
        description="Maple Matrix provides mobile app development services in Delhi. We create user-friendly, scalable and feature-rich mobile applications to support your business goals."
        canonicalUrl={PATH}
        jsonLd={jsonLd}
      />
      <Layout>
        <Hero />
        <WhatWeBuild />
        <WhyChooseUs />
        <DevelopmentProcess />
        <FAQSection faqs={mobileFaqs} includeSchema={false} />
      </Layout>
    </>
  );
};

export default MobileApp;
