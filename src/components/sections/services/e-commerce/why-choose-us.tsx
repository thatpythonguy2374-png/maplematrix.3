import Container from "@/components/container";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import {
  ArrowUpRight,
  Gauge,
  Layers3,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "We advise on the platform, not just build",
    description:
      "Shopify, WooCommerce and a custom store suit different businesses. We explain the trade-offs and costs before you commit.",
  },
  {
    icon: Smartphone,
    title: "SEO planned from the start",
    description:
      "Product pages, categories, schema and redirects are set up during the build, so the store is ready to be found when it launches.",
  },
  {
    icon: Gauge,
    title: "Ready for a bigger catalog",
    description:
      "Start with ten products or then thousand. The store keeps up as you grow.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-[#13110F] py-20 md:py-32">
      <div className="absolute top-1/2 -left-40 h-80 w-80 rounded-full bg-[#A98467]/10 blur-[120px]" />
      <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#C9A283]/[0.06] blur-[120px]" />

      <Container className="relative z-10">
        <AnimateOnView once blur>
          <div className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F5F1ED]">
              Why Maple Matrix for E-commerce
            </span>
            <h2 className="h2 mt-4 mb-5 text-[#F5F1ED]">
              Build to Sell{" "}
              <span className="text-gradient">Not Just to Look Good.</span>
            </h2>
            <p className="text-body-md text-[#F5F1ED]">
              An online store has one job: make it easy for people to buy. We
              build stores that are fast, simple to browse, and painless to
              check out from, so more of your visitors become customers.
            </p>
          </div>
        </AnimateOnView>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimateOnView once y={35} className="lg:col-span-2">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#C9A283]/20 bg-gradient-to-br from-[#292019] to-[#191613] p-8 md:p-10">
              <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full bg-[#C9A283]/10 blur-[90px]" />

              <div className="relative z-10 max-w-lg">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl border border-[#C9A283]/25 bg-[#C9A283]/10">
                  <Sparkles className="h-6 w-6 text-[#C9A283]" />
                </div>

                <span className="text-xs uppercase tracking-widest text-[#C9A283]">
                  Our Approach
                </span>

                <h3 className="mt-3 mb-5 text-3xl font-medium text-[#F5F1ED] md:text-4xl">
                  Every Step to Checkout Matters.
                </h3>

                <p className="mb-8 leading-relaxed text-[#B8AAA0]">
                  We look at your store the way a shopper does. Where do they
                  get stuck? What makes them hesitate? What would bring them
                  back? We fix those things first, from product pages to
                  payment, before adding anything flashy.
                </p>
              </div>

              <div className="absolute bottom-8 right-8 hidden opacity-20 md:block">
                <ShieldCheck className="h-32 w-32 text-[#C9A283]" />
              </div>
            </div>
          </AnimateOnView>

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <AnimateOnView
                key={benefit.title}
                once
                y={35}
                delay={index * 0.08}>
                <div className="h-full min-h-[240px] rounded-2xl border border-[#493B30]/60 bg-[#1C1917] p-7 transition-all duration-300 hover:border-[#C9A283]/40 hover:bg-[#211C18]">
                  <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A283]/20 bg-[#C9A283]/10">
                    <Icon className="h-5 w-5 text-[#C9A283]" />
                  </div>

                  <h3 className="mb-3 text-xl font-medium text-[#F5F1ED]">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#B8AAA0]">
                    {benefit.description}
                  </p>
                </div>
              </AnimateOnView>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
