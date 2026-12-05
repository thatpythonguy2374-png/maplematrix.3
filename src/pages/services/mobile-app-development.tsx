import Layout from "@/components/layout";
import SEO from "@/components/seo";
import Hero from "@/components/sections/services/mobile-app-development/hero";
import WhatWeBuild from "@/components/sections/services/mobile-app-development/what-we-build";
import WhyChooseUs from "@/components/sections/services/mobile-app-development/why-choose-us";
import DevelopmentProcess from "@/components/sections/services/mobile-app-development/development-process";
import FAQ from "@/components/sections/services/mobile-app-development/faq";
import { breadcrumbSchema, pageGraph, serviceSchema } from "@/utils/schema";

const PATH = "/services/mobile-app-development-in-delhi";

const jsonLd = pageGraph(
  serviceSchema({
    name: "Mobile App Development Services | Maple Matrix",
    serviceType: "Mobile app development",
    description:
      "Turn your app ideas into reality with custom mobile applications designed for performance, usability and business growth.",
    path: PATH,
  }),
  breadcrumbSchema([
    { name: "Mobile App Development Services | Maple Matrix", path: PATH },
  ]),
);

const MobileApp = () => {
  return (
    <>
      <SEO
        title="Mobile App Development Company in Dwarka, Delhi | Maple Matrix"
        description="Maple Matrix provides mobile app development services in Delhi. We create user-friendly, scalable and feature-rich mobile applications to support your business goals."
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

export default MobileApp;
