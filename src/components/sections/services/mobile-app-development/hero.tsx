import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { Helmet } from "react-helmet-async";
import ServiceEnquiryForm from "@/components/sections/shared/service-enquiry-form";
const Hero = () => {
  <Helmet>
    <title>
      Mobile App Development Company in Dwarka, Delhi | Maple Matrix
    </title>

    <meta
      name="description"
      content="Maple Matrix provides mobile app development services in Delhi. We create user-friendly, scalable and feature-rich mobile applications to support your business goals."
    />

    <link
      rel="canonical"
      href="https://maplematrix.in/services/mobile-app-development-in-delhi"
    />

    <meta name="robots" content="index, follow" />
    <meta name="author" content="Maple Matrix" />

    <meta
      property="og:title"
      content="Mobile App Development Services | Maple Matrix"
    />
    <meta
      property="og:description"
      content="Turn your app ideas into reality with custom mobile applications designed for performance, usability and business growth."
    />
    <meta property="og:type" content="website" />
    <meta
      property="og:url"
      content="https://maplematrix.in/services/mobile-app-development-in-delhi"
    />

    <meta name="twitter:card" content="summary_large_image" />
    <meta
      name="twitter:title"
      content="Mobile App Development | Maple Matrix"
    />
    <meta
      name="twitter:description"
      content="Build powerful mobile applications with custom app development solutions from Maple Matrix."
    />
  </Helmet>;

  return (
    <section
      className="
        relative flex items-center justify-center
        overflow-hidden
        hero-padding-top
        pb-16 md:pb-24
        bg-[url('/images/home/hero-bg.webp')]
        bg-cover bg-center bg-no-repeat
      "
    >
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
              <h1 className="h1 text-[#F5F1ED] mb-5">
                Let's Turn Your Ideas Into Powerful Mobile{" "}
                <span className="text-gradient"> Experiences.</span>
              </h1>
            </AnimateOnView>

            <AnimateOnView blur delay={0.2}>
              <p className="text-body-md text-[#E3DAD2] max-w-2xl mx-auto mb-5">
                We build, design and develop Android, iOS and cross platform
                mobile applications that delivers seamless user experience. You
                will get a complete working application with design by your
                approval.
              </p>
            </AnimateOnView>
          </StaggerContainer>

          {/* Device showcase */}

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
                </div>
                <ServiceEnquiryForm variant="mobile" />
              </div>
            </AnimateOnView>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default Hero;
