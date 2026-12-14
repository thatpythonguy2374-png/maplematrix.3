import Layout from "@/components/layout";
import SEO from "@/components/seo";
import ContactForm from "@/components/sections/contact/contact-form";
import { FAQSection } from "@/components/sections/shared/faq-section";
import { contactFaqs } from "@/data/faqs";
import { breadcrumbSchema, pageGraph, url } from "@/utils/schema";

const jsonLd = pageGraph(
  {
    "@type": "ContactPage",
    "@id": `${url("/contact")}#webpage`,
    url: url("/contact"),
    name: "Contact Maple Matrix | Website development company in Dwarka",
    about: { "@id": url("/#organization") },
    isPartOf: { "@id": url("/#website") },
  },
  breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
  {
    "@type": "FAQPage",
    "@id": `${url("/contact")}#faq`,
    mainEntity: contactFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
);

const Contact = () => {
  return (
    <>
      <SEO
        title="Contact Maple Matrix | Web & App Development Dwarka"
        description="Looking for website development, app development or e-commerce website services in India? Contact Maple Matrix for custom website development, e-commerce website, app development and SEO."
        canonicalUrl="/contact"
        jsonLd={jsonLd}
      />
      <Layout>
        <ContactForm />
        <FAQSection
          faqs={contactFaqs}
          includeSchema={false}
          title="Before You Reach Out"
          description="Quick answers about consultations, project timelines, pricing quotes, and working with Maple Matrix."
        />
      </Layout>
    </>
  );
};

export default Contact;
