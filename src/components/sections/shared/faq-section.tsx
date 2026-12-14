import { Helmet } from "react-helmet-async";
import { Minus, Plus } from "lucide-react";

import Container from "@/components/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  includeSchema?: boolean;
}

export const FAQSection = ({
  faqs,
  eyebrow = "Got Questions?",
  title = "Frequently Asked Questions",
  description = "Everything you need to know about our services, development process, and how Maple Matrix can help your business grow.",
  includeSchema = true,
}: FAQSectionProps) => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="pt-12 pb-12 md:pt-20 md:pb-20 xl:pt-32 xl:pb-32">
      {includeSchema && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        </Helmet>
      )}

      <Container>
        <AnimateOnView once blur>
          <div className="mb-8 text-center md:mb-20">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {eyebrow}
            </span>
            <h2 className="h2 mt-3">{title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              {description}
            </p>
          </div>
        </AnimateOnView>

        <div className="flex flex-col items-center justify-center gap-16 lg:flex-row">
          <div className="w-full max-w-[900px]">
            <AnimateOnView once y={40}>
              <Accordion
                type="single"
                collapsible
                defaultValue="item-0"
                className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border-b border-border/40 px-0">
                    <AccordionTrigger className="group py-6 text-left hover:no-underline [&>svg]:hidden">
                      <span className="h4 pr-8">{faq.question}</span>
                      <div className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                        <Minus className="absolute h-5 w-5 rotate-90 scale-0 transition-all duration-300 group-data-[state=open]:rotate-0 group-data-[state=open]:scale-100" />
                        <Plus className="absolute h-5 w-5 rotate-0 scale-100 transition-all duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:scale-0" />
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AnimateOnView>
          </div>
        </div>
      </Container>
    </section>
  );
};
