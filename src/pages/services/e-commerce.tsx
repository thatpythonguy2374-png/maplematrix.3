import Hero from "@/components/sections/services/e-commerce/hero";
import Layout from "@/components/layout";
import SEO from "@/components/seo";
import WhatWeBuild from "@/components/sections/services/e-commerce/what-we-build";
import WhyChooseUs from "@/components/sections/services/e-commerce/why-choose-us";
import DevelopmentProcess from "@/components/sections/services/e-commerce/development-process";
import Technologies from "@/components/sections/services/e-commerce/technologies";
import { FAQSection } from "@/components/sections/shared/faq-section";
import { ecommerceFaqs } from "@/data/faqs";
import {
  breadcrumbSchema,
  faqSchema,
  pageGraph,
  serviceSchema,
} from "@/utils/schema";

const PATH = "/services/e-commerce-website-development";

const jsonLd = pageGraph(
  serviceSchema({
    name: "E-Commerce Website Development Company in Delhi NCR | Maple Matrix",
    serviceType: "E-commerce website development",
    description:
      "Custom online store development in Delhi, including product catalogues, payment gateway integration and mobile-friendly checkout.",
    path: PATH,
  }),
  breadcrumbSchema([{ name: "E-Commerce Website Development", path: PATH }]),
  faqSchema(ecommerceFaqs),
);

export default function EcommerceDevelopment() {
  return (
    <>
      <SEO
        title="E-Commerce Website Development in Delhi NCR | Maple Matrix"
        description="Maple Matrix provides e-commerce website development services in Delhi NCR. We build secure, scalable and user-friendly online stores that help businesses sell online."
        canonicalUrl={PATH}
        jsonLd={jsonLd}
      />
      <Layout>
        <Hero />
        <WhatWeBuild />
        <WhyChooseUs />
        <DevelopmentProcess />
        <Technologies />
        <FAQSection faqs={ecommerceFaqs} includeSchema={false} />
      </Layout>
    </>
  );
}
