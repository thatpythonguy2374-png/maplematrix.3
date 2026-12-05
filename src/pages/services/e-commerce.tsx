import Hero from "@/components/sections/services/e-commerce/hero";
import Layout from "@/components/layout";
import SEO from "@/components/seo";
import WhatWeBuild from "@/components/sections/services/e-commerce/what-we-build";
import WhyChooseUs from "@/components/sections/services/e-commerce/why-choose-us";
import DevelopmentProcess from "@/components/sections/services/e-commerce/development-process";
import Technologies from "@/components/sections/services/e-commerce/technologies";
import FAQ from "@/components/sections/services/e-commerce/faq";

const PAGE_URL =
  "https://maplematrix.in/services/e-commerce-website-development";

const ecommerceJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "E-commerce Website Development",
      serviceType: "E-commerce website development",
      description:
        "Custom online store development in Delhi, including product catalogues, payment gateway integration and mobile-friendly checkout.",
      url: PAGE_URL,
      areaServed: { "@type": "City", name: "Delhi" },
      provider: { "@id": "https://maplematrix.in/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://maplematrix.in/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "E-commerce Website Development",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function EcommerceDevelopment() {
  return (
    <>
      <SEO
        title="E-commerce Website Development in Delhi | Maple Matrix"
        description="Maple Matrix provides e-commerce website development services in Delhi. We build secure, scalable and user-friendly online stores that help businesses sell online."
        canonicalUrl="/services/e-commerce-website-development"
        jsonLd={ecommerceJsonLd}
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
}
