import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import ServiceEnquiryForm from "@/components/sections/shared/service-enquiry-form";

const Hero = () => {
  return (
    <section
      className="
        relative flex items-center justify-center
        overflow-hidden
        hero-padding-top
        pb-16 md:pb-24
        bg-[url('/images/home/hero-bg.webp')]
        bg-cover bg-center bg-no-repeat
      ">
      {/* Warm charcoal overlay */}
      <div className="absolute inset-0 bg-[#171412]/45 pointer-events-none" />

      {/* Copper ambient glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_25%,rgba(169,132,103,0.18),transparent_65%)]" />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0E0D0C] to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <StaggerContainer>
            <AnimateOnView blur>
              <h1 className="inline-block text-xs sm:text-sm uppercase tracking-[0.2em] text-[#D4B59E] font-medium mb-4">
                Website Development Company in Delhi
              </h1>

              <p className="h1 text-[#F5F1ED] mb-5 text-balance">
                Custom Websites Built to Grow Your{" "}
                <span className="text-gradient">Business.</span>
              </p>
            </AnimateOnView>

            <AnimateOnView blur delay={0.2}>
              <p className="text-body-md text-[#E3DAD2] max-w-2xl mx-auto mb-5">
                Your website is more than just an online identity it's where
                people discover your brand, explore your services, and decide to
                work with you. Based in Dwarka, we build fast, responsive
                digital experiences that matter on every interaction.
              </p>
            </AnimateOnView>
          </StaggerContainer>

          {/* Enquiry Form */}
          <StaggerContainer className="relative mx-auto mt-16 w-full max-w-[600px]">
            <AnimateOnView delay={0.2} className="w-full">
              <div className="relative overflow-hidden rounded-2xl border border-[#493B30] bg-[#1C1917]/95 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-8">
                {/* Decorative glow */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#A98467]/10 blur-3xl" />

                <div className="relative">
                  <div className="mb-7 text-center">
                    <h2 className="text-2xl font-semibold text-[#F5F1ED] sm:text-3xl">
                      Tell Us About Your{" "}
                      <span className="text-gradient">Project.</span>
                    </h2>

                    <p className="mt-2 text-sm text-[#B8AAA0]">
                      Share a few details and our team will get in touch with
                      you.
                    </p>
                  </div>

                  <ServiceEnquiryForm variant="website" />
                </div>
              </div>
            </AnimateOnView>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default Hero;
