import React from "react";

import { sendContactEmail } from "@/lib/send-contact-email";

type ServiceOption = { value: string; label: string };

const SERVICE_PRESETS = {
  ecommerce: {
    source: "E-commerce service page",
    options: [
      {
        value: "E-commerce Development",
        label: "E-commerce Website Development",
      },
      { value: "Custom Online Store", label: "Custom Online Store" },
      { value: "Marketplace Development", label: "Multi-vendor Marketplace" },
      { value: "B2B E-commerce", label: "B2B E-commerce Platform" },
      { value: "E-commerce Redesign", label: "E-commerce Redesign" },
      { value: "Other", label: "Other" },
    ],
  },
  website: {
    source: "Website development service page",
    options: [
      { value: "Business Website", label: "Business Website Development" },
      { value: "Custom Website", label: "Custom Website Development" },
      { value: "Landing Page", label: "Landing Page Design" },
      { value: "Website Redesign", label: "Website Redesign" },
      { value: "Web Application", label: "Web Application Development" },
      { value: "Other", label: "Other" },
    ],
  },
  seo: {
    source: "SEO service page",
    options: [
      { value: "SEO Services", label: "SEO Services" },
      { value: "Local SEO", label: "Local SEO" },
      { value: "Technical SEO", label: "Technical SEO Audit" },
      { value: "On-page SEO", label: "On-page SEO & Content" },
      { value: "Link Building", label: "Link Building" },
      { value: "Other", label: "Other" },
    ],
  },
  mobile: {
    source: "Mobile app development service page",
    options: [
      { value: "Android App", label: "Android App Development" },
      { value: "iOS App", label: "iOS App Development" },
      {
        value: "Cross-platform App",
        label: "Cross-platform App (React Native / Flutter)",
      },
      { value: "App Redesign", label: "App UI/UX Redesign" },
      { value: "Other", label: "Other" },
    ],
  },
} satisfies Record<string, { source: string; options: ServiceOption[] }>;

export type ServiceVariant = keyof typeof SERVICE_PRESETS;

type Props = {
  /** Picks the dropdown options and the lead source for each service page */
  variant?: ServiceVariant;
  /** Optional overrides */
  source?: string;
  options?: ServiceOption[];
  defaultService?: string;
};

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-[#493B30] bg-[#0E0D0C]/80 px-4 py-3 text-sm text-[#F5F1ED] outline-none transition placeholder:text-[#786C63] focus:border-[#C9A283] focus:ring-2 focus:ring-[#C9A283]/15";

const ServiceEnquiryForm = ({
  variant = "ecommerce",
  source,
  options,
  defaultService,
}: Props) => {
  const preset = SERVICE_PRESETS[variant];
  const finalOptions = options ?? preset.options;
  const finalSource = source ?? preset.source;

  const uid = React.useId();
  const [status, setStatus] = React.useState<Status>("idle");
  const [errorMsg, setErrorMsg] = React.useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const fd = new FormData(form);

    setStatus("sending");
    setErrorMsg("");

    const result = await sendContactEmail({
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      service: String(fd.get("service") || ""),
      source: finalSource,
      botcheck: fd.get("botcheck") === "on",
    });

    if (result.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setErrorMsg(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot: hidden from people, bots tick it */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label
          htmlFor={`${uid}-name`}
          className="mb-2 block text-sm font-medium text-[#F5F1ED]">
          Full Name
        </label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          placeholder="Enter your full name"
          autoComplete="name"
          required
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor={`${uid}-phone`}
          className="mb-2 block text-sm font-medium text-[#F5F1ED]">
          Phone Number
        </label>
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          placeholder="+91 98765 43210"
          pattern="[+]?[0-9\s\-]{10,16}"
          title="Enter a valid phone number, for example +91 98765 43210"
          autoComplete="tel"
          required
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor={`${uid}-service`}
          className="mb-2 block text-sm font-medium text-[#F5F1ED]">
          Type of Service
        </label>
        <select
          id={`${uid}-service`}
          name="service"
          required
          defaultValue={defaultService ?? finalOptions[0].value}
          className="w-full appearance-none rounded-xl border border-[#493B30] bg-[#0E0D0C]/80 px-4 py-3 text-sm text-[#B8AAA0] outline-none transition focus:border-[#C9A283] focus:ring-2 focus:ring-[#C9A283]/15">
          {finalOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C9A283] to-[#8F6B52] px-6 py-3.5 text-sm font-semibold text-[#17110D] shadow-lg shadow-[#8F6B52]/15 transition hover:-translate-y-0.5 hover:shadow-[#8F6B52]/30 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0">
        {status === "sending" ? "Sending..." : "Get a Free Consultation"}
        {status !== "sending" && (
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        )}
      </button>

      <p
        role="status"
        aria-live="polite"
        className="min-h-5 text-center text-sm">
        {status === "success" && (
          <span className="text-green-400">
            Thanks! We've received your enquiry and will call you soon.
          </span>
        )}
        {status === "error" && <span className="text-red-400">{errorMsg}</span>}
      </p>

      <p className="text-center text-xs text-[#887B70]">
        Your information is safe with us. We'll only contact you about your
        enquiry.
      </p>
    </form>
  );
};

export default ServiceEnquiryForm;
