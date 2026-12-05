import Layout from "@/components/layout";
import SEO from "@/components/seo";
import ContactForm from "@/components/sections/contact/contact-form";
import { breadcrumbSchema, pageGraph, url } from "@/utils/schema";

const jsonLd = pageGraph(
  {
    "@type": "ContactPage",
    "@id": `${url("/contact")}#webpage`,
    url: url("/contact"),
    name: "Contact Maple Matrix | Website development company in Dwarka, Delhi",
    about: { "@id": url("/#organization") },
    isPartOf: { "@id": url("/#website") },
  },
  breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
);

const Contact = () => {
  return (
    <>
      <SEO
        title="Contact Maple Matrix | Web & App Development Dwarka, Delhi"
        description="Looking for website development, app development or e-commerce website services in India? Contact Maple Matrix for custom website development, e-commerce website, app development and SEO."
        canonicalUrl="/contact"
        jsonLd={jsonLd}
      />
      <Layout>
        <ContactForm />
      </Layout>
    </>
  );
};

export default Contact;
