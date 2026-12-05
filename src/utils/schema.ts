const SITE_URL = "https://maplematrix.in";

export const url = (path: string) => `${SITE_URL}${path}`;

export const pageGraph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: url(item.path),
  })),
});

export const serviceSchema = (s: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) => ({
  "@type": "Service",
  "@id": `${url(s.path)}#service`,
  name: s.name,
  serviceType: s.serviceType,
  description: s.description,
  url: url(s.path),
  areaServed: { "@type": "City", name: "Delhi" },
  provider: { "@id": url("/#organization") },
});

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});