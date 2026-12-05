import Layout from "@/components/layout";
import SEO from "@/components/seo";
import Hero from "@/components/sections/services/website-development/hero";
import WhatWeBuild from "@/components/sections/services/website-development/what-we-build";
import WhyChooseUs from "@/components/sections/services/website-development/why-choose-us";
import DevelopmentProcess from "@/components/sections/services/website-development/development-process";
import Technologies from "@/components/sections/services/website-development/technologies";
import FAQ from "@/components/sections/services/website-development/faq";
import { breadcrumbSchema, pageGraph, serviceSchema } from "@/utils/schema";

const PATH = "/services/website-development-company-in-delhi";

const jsonLd = pageGraph(
  serviceSchema({
    name: "Website Development Services | Maple Matrix",
    serviceType: "Website development",
    description:
      "Build a strong online presence with custom, responsive and high-performing websites designed around your business goals.",
    path: PATH,
  }),
  breadcrumbSchema([
    { name: "Website Development Services | Maple Matrix", path: PATH },
  ]),
);

const WebsiteDevelopment = () => {
  return (
    <>
      <SEO
        title="Website Development Company in Dwarka, Delhi | Maple Matrix"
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
        <FAQ />
      </Layout>
    </>
  );
};

export default WebsiteDevelopment;
