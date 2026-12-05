import Container from "@/components/container";
import Layout from "@/components/layout";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { breadcrumbSchema, pageGraph, url } from "@/utils/schema";

const PATH = "/legal/terms-and-condition";

const jsonLd = pageGraph(
  {
    "@type": "WebPage",
    "@id": `${url(PATH)}#webpage`,
    url: url(PATH),
    name: "Terms & Conditions | Maple Matrix",
    isPartOf: { "@id": url("/#website") },
  },
  breadcrumbSchema([{ name: "Terms & Conditions", path: PATH }]),
);

// TODO: replace with an address you actually receive mail on
const CONTACT_EMAIL = "maplematrix2374@gmail.com";

const TermsAndConditionPage = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions | Maple Matrix"
        description="Review the terms and conditions for using the Maple Matrix website and hiring us for website, mobile app, e-commerce and SEO projects."
        canonicalUrl={PATH}
        jsonLd={jsonLd}
      />
      <Layout>
        <LegalHero
          title="Terms & Conditions"
          description="Last updated - December 5, 2026"
        />
        <section>
          <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
            <article className="max-w-[1030px]">
              <p className="lead text-xl text-muted-foreground md:mb-8 mb-4">
                These terms explain how you may use our website and what you can
                expect when you hire Maple Matrix for a project. Please read
                them before you contact us or sign a project agreement.
              </p>

              <h3 className="mb-2">1. Who we are and acceptance of terms</h3>
              <p className="md:mb-8 mb-4">
                Maple Matrix ("we," "our," or "us") is a web development company
                based in Dwarka, New Delhi, India. By visiting our website at
                maplematrix.in or by engaging us for any service, you agree to
                these Terms and Conditions. If you do not agree, please do not
                use our website or services.
              </p>

              <h3 className="mb-2">2. Our services</h3>
              <p className="md:mb-8 mb-4">
                We provide website development, mobile app development,
                e-commerce website development, SEO services, and related design
                and maintenance work. The exact scope of each project, including
                features, pages, platforms, deliverables, timeline and price, is
                set out in a written proposal, quotation or agreement that you
                accept before work begins. Descriptions on this website are
                general and are not a promise of any specific deliverable.
              </p>

              <h3 className="mb-2">3. Quotes, proposals and project scope</h3>
              <p className="md:mb-8 mb-4">
                A quotation is valid for the period stated in it, and for 15
                days if no period is stated. Work outside the agreed scope, such
                as extra pages, new features, additional design rounds or
                changes of direction after approval, is a change request. We
                will tell you the cost and timeline impact, and we start that
                work only after you approve it in writing, including by email.
              </p>

              <h3 className="mb-2">4. Client responsibilities</h3>
              <p className="md:mb-8 mb-4">
                To deliver on time, we need you to provide content, images,
                logos, brand guidelines, access credentials and feedback
                promptly. You confirm that you own, or have permission to use,
                everything you give us. Delays in providing materials or
                approvals may move the delivery dates. If a project is paused by
                you for more than 30 days, we may reschedule it based on our
                availability.
              </p>

              <h3 className="mb-2">5. Fees and payment</h3>
              <p className="md:mb-8 mb-4">
                Fees, the payment schedule and any advance or milestone amounts
                are stated in your proposal or agreement. Unless the agreement
                says otherwise, an advance payment is due before work starts,
                and each invoice is due within 7 days of the invoice date. All
                amounts are in Indian rupees (INR) and exclude applicable taxes,
                including GST, which will be shown on the invoice. Third party
                costs such as domain names, hosting, paid plugins, licences,
                stock media, SMS or email services and payment gateway charges
                are separate unless the proposal includes them. We may pause
                work or withhold final files while an invoice is overdue.
              </p>

              <h3 className="mb-2">6. Revisions, approvals and delivery</h3>
              <p className="md:mb-8 mb-4">
                Each proposal states the number of revision rounds included.
                Feedback should be given in consolidated form for each round. If
                we do not receive feedback within 10 days after a deliverable is
                shared, we may treat that stage as approved and continue. Final
                files, source code and access are handed over after all payments
                due have been received.
              </p>

              <h3 className="mb-2">7. Refunds and cancellation</h3>
              <p className="md:mb-8 mb-4">
                Advance payments cover planning, design time and reserved
                capacity, and are non-refundable once work has started. If you
                cancel a project, you pay for the work completed up to the date
                of cancellation, and any amount paid beyond that will be
                refunded. If we are unable to deliver the agreed scope for
                reasons within our control, we will refund the portion of fees
                for work not delivered. Recurring services such as maintenance,
                hosting management or SEO retainers can be cancelled with 30
                days&apos; written notice.
              </p>

              <h3 className="mb-2">8. Intellectual property</h3>
              <p className="md:mb-8 mb-4">
                Once you have paid in full, you own the custom design and code
                we create specifically for your project. Material that you
                provide remains yours. We keep ownership of our pre-existing
                tools, code libraries, templates and know-how, and we grant you
                a licence to use them as part of your finished project. Open
                source and third party components stay under their own licences.
                Unless you ask us not to, we may mention the project in our
                portfolio and case studies, and we may place a small "Engineered
                by Maple Matrix" credit on the website.
              </p>

              <h3 className="mb-2">9. Confidentiality</h3>
              <p className="md:mb-8 mb-4">
                We treat non-public business information that you share with us
                as confidential and use it only to deliver your project. This
                does not apply to information that is already public, that you
                make public, or that we must disclose by law.
              </p>

              <h3 className="mb-2">10. Third-party services and results</h3>
              <p className="md:mb-8 mb-4">
                Projects often depend on third-party platforms such as hosting
                providers, app stores, payment gateways, analytics and search
                engines. Their rules, fees, approvals and outages are outside
                our control. For app store projects, approval of your app is
                decided by Apple or Google. For SEO services, search engines
                decide rankings, so we do not guarantee a particular ranking,
                traffic or sales result. We commit to carrying out the agreed
                work with reasonable skill and care.
              </p>

              <h3 className="mb-2">11. Warranty and support after launch</h3>
              <p className="md:mb-8 mb-4">
                After launch, we fix defects in our own work that are reported
                within 30 days, at no extra charge, unless your agreement states
                a different period. This does not cover changes made by others,
                new feature requests, third-party service issues, or problems
                caused by updates to platforms, browsers or plugins. Ongoing
                maintenance and support are available under a separate
                agreement.
              </p>

              <h3 className="mb-2">12. Acceptable use of our website</h3>
              <p className="md:mb-8 mb-4">
                You agree not to misuse our website. This includes trying to
                gain unauthorized access, introducing malicious code, scraping
                content without permission, or using the contact form to send
                spam or unlawful material. The content on our website, including
                text, graphics, logos and code, belongs to Maple Matrix and may
                not be copied or reused without our written permission.
              </p>

              <h3 className="mb-2">13. Disclaimer of warranties</h3>
              <p className="md:mb-8 mb-4">
                Our website is provided "as is" and "as available." We do not
                promise that it will always be uninterrupted or error-free.
                Apart from the commitments in your project agreement, we make no
                other warranties, express or implied, to the extent permitted by
                law.
              </p>

              <h3 className="mb-2">14. Limitation of liability</h3>
              <p className="md:mb-8 mb-4">
                To the maximum extent permitted by law, Maple Matrix is not
                liable for indirect, incidental, special or consequential
                losses, including loss of profits, revenue, data or business
                opportunity. Our total liability for any claim relating to a
                project is limited to the fees you paid us for that project.
                Nothing in these terms limits liability that cannot be limited
                under applicable law.
              </p>

              <h3 className="mb-2">15. Privacy</h3>
              <p className="md:mb-8 mb-4">
                How we collect and use personal information is explained in our
                Privacy Policy. By using our website or services, you also
                accept that policy.
              </p>

              <h3 className="mb-2">16. Governing law and disputes</h3>
              <p className="md:mb-8 mb-4">
                These terms are governed by the laws of India. We encourage you
                to contact us first so that we can try to resolve any concern
                informally. If we cannot, the courts at New Delhi, India have
                exclusive jurisdiction over any dispute arising from these terms
                or our services.
              </p>

              <h3 className="mb-2">17. Changes to these terms</h3>
              <p className="md:mb-8 mb-4">
                We may update these terms from time to time. The updated version
                will be posted on this page with a new "Last updated" date.
                Changes do not affect a project agreement that you have already
                signed, which continues under the terms agreed at that time.
              </p>

              <h3 className="mb-2">18. Contact us</h3>
              <p className="md:mb-8 mb-4">
                If you have any questions about these Terms and Conditions,
                please write to us at {CONTACT_EMAIL} or visit our contact page.
              </p>
            </article>
          </Container>
        </section>
      </Layout>
    </>
  );
};

export default TermsAndConditionPage;
