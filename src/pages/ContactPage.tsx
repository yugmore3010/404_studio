import { useId, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
} from "lucide-react";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Container } from "@/components/layout/Container";
import { Box, BoxGrid } from "@/components/ui/Box";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SITE_CONTENT } from "@/data/content";
import { cn } from "@/lib/cn";
import { usePageMeta } from "@/lib/usePageMeta";

interface ContactFormValues {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  projectType: SITE_CONTENT.contactPage.projectTypes[0],
  budget: SITE_CONTENT.contactPage.budgets[1],
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.projectType) {
    errors.projectType = "Select a project discipline.";
  }
  if (!values.budget) {
    errors.budget = "Select an estimated budget range.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Share at least 10 characters about your project scope.";
  }

  return errors;
}

/**
 * Placeholder async submission handler.
 * TODO: Connect this handler to Formspree (e.g. `fetch("https://formspree.io/f/YOUR_FORM_ID", ...)`)
 * or a Resend serverless endpoint (e.g. `fetch("/api/contact", { method: "POST", body: JSON.stringify(payload) })`).
 */
async function submitContactInquiry(
  payload: ContactFormValues,
): Promise<{ ok: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 650));

  // Allows verifying error state deterministically during QA without external network calls
  if (payload.message.toLowerCase().includes("[simulate-error]")) {
    throw new Error("Simulated delivery failure. Please retry or email directly.");
  }

  return { ok: true };
}

export function ContactPage() {
  const { contactPage, brand, footer } = SITE_CONTENT;
  const formId = useId();

  usePageMeta({
    title: "Contact",
    description: contactPage.description,
    path: "/contact",
  });

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof ContactFormValues, boolean>>
  >({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverError, setServerError] = useState<string>("");

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof ContactFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({
      name: true,
      email: true,
      projectType: true,
      budget: true,
      message: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    setServerError("");

    try {
      await submitContactInquiry(values);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : "Unable to send your brief right now. Please email us directly.",
      );
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setStatus("idle");
    setServerError("");
  };

  const inputBaseClass =
    "w-full rounded-xs border bg-white px-4 py-3 font-sans text-sm text-ink placeholder:text-ink/40 transition-colors focus:border-brand-blue focus:outline-none";

  return (
    <GradientBackdrop
      variant="hero"
      className="-mt-16 pt-16 pb-20 sm:pb-28"
    >
      <Container tone="dark">
        <div className="grid gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: HEADING, COPY, DIRECT BOXES */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <Reveal index={0}>
                <SectionLabel tone="dark" index="01">
                  {contactPage.eyebrow}
                </SectionLabel>
              </Reveal>

              <Reveal index={1}>
                <h1 className="mt-8 font-display text-3xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-[2.75rem] xl:text-5xl">
                  <span className="font-light">{contactPage.titleLight}</span>{" "}
                  <span className="font-bold">{contactPage.titleBold}</span>
                </h1>
              </Reveal>

              <Reveal index={2}>
                <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-white/75">
                  {contactPage.description}
                </p>
              </Reveal>
            </div>

            {/* Direct Contact Boxes */}
            <Reveal index={3}>
              <BoxGrid cols={1} tone="dark">
                <Box
                  tone="dark"
                  padding="sm"
                  corners
                  label="email"
                  href={`mailto:${brand.email}`}
                >
                  <div className="flex items-center gap-3">
                    <Mail
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-blue-300"
                    />
                    <span className="break-words font-display text-sm font-medium text-white sm:text-base xl:text-lg">
                      {brand.email}
                    </span>
                  </div>
                </Box>

                <Box
                  tone="dark"
                  padding="sm"
                  label="whatsapp"
                  href={brand.whatsappHref}
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-blue-300"
                    />
                    <span className="font-mono text-sm uppercase tracking-[0.06em] text-white">
                      {brand.whatsapp}
                    </span>
                  </div>
                </Box>

                <Box tone="dark" padding="sm" corners label="socials">
                  <div className="grid grid-cols-2 gap-2.5">
                    {footer.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group/soc flex items-center justify-between border border-line-dark bg-blue-950/60 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white/85 transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-blue-300 group-hover/soc:text-white"
                        />
                      </a>
                    ))}
                  </div>
                </Box>
              </BoxGrid>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: BRIEF FORM INSIDE CREAM BOX */}
          <div className="lg:col-span-7">
            <Reveal index={2} className="h-full">
              <div
                data-surface="light"
                className="h-full border border-line-light bg-cream p-6 text-ink sm:p-10"
              >
                <div className="mb-8 flex items-center justify-between border-b border-line-light pb-5">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
                    [ project brief ]
                  </span>
                  <span className="font-code text-[11px] text-ink/55">
                    RESPONSE &lt; 24H
                  </span>
                </div>

                {status === "success" ? (
                  <div
                    role="status"
                    className="border border-brand-blue bg-white p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-3 text-brand-blue">
                      <CheckCircle2 aria-hidden="true" className="h-6 w-6 shrink-0" />
                      <span className="font-mono text-xs uppercase tracking-[0.08em]">
                        [ brief received ]
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                      Thanks, {values.name}. We will reply shortly.
                    </h2>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-ink/80">
                      Your inquiry regarding <strong>{values.projectType}</strong> ({values.budget})
                      is logged. For urgent timelines, reach us directly at{" "}
                      <a
                        href={`mailto:${brand.email}`}
                        className="font-medium text-brand-blue underline underline-offset-4"
                      >
                        {brand.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex items-center gap-2 rounded-xs border border-line-light px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-ink transition-colors hover:border-brand-blue hover:text-brand-blue cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form noValidate onSubmit={handleSubmit} className="space-y-6">
                    {status === "error" ? (
                      <div
                        role="alert"
                        className="flex items-start gap-3 border border-ink bg-blue-100 p-4 text-ink"
                      >
                        <AlertCircle
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                        />
                        <div className="text-sm">
                          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-brand-blue">
                            Submission error
                          </p>
                          <p className="mt-1 font-sans text-ink/85">{serverError}</p>
                        </div>
                      </div>
                    ) : null}

                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor={`${formId}-name`}
                          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.08em] text-ink/75"
                        >
                          Name *
                        </label>
                        <input
                          id={`${formId}-name`}
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Alex Rivera"
                          value={values.name}
                          onChange={(e) => handleFieldChange("name", e.target.value)}
                          onBlur={() => handleBlur("name")}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? `${formId}-name-error` : undefined
                          }
                          className={cn(
                            inputBaseClass,
                            errors.name ? "border-brand-blue" : "border-line-light",
                          )}
                        />
                        {errors.name ? (
                          <p
                            id={`${formId}-name-error`}
                            className="mt-1.5 font-code text-xs text-brand-blue"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor={`${formId}-email`}
                          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.08em] text-ink/75"
                        >
                          Email *
                        </label>
                        <input
                          id={`${formId}-email`}
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="alex@company.com"
                          value={values.email}
                          onChange={(e) => handleFieldChange("email", e.target.value)}
                          onBlur={() => handleBlur("email")}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? `${formId}-email-error` : undefined
                          }
                          className={cn(
                            inputBaseClass,
                            errors.email ? "border-brand-blue" : "border-line-light",
                          )}
                        />
                        {errors.email ? (
                          <p
                            id={`${formId}-email-error`}
                            className="mt-1.5 font-code text-xs text-brand-blue"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Project Type */}
                      <div>
                        <label
                          htmlFor={`${formId}-projectType`}
                          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.08em] text-ink/75"
                        >
                          Project type
                        </label>
                        <select
                          id={`${formId}-projectType`}
                          name="projectType"
                          value={values.projectType}
                          onChange={(e) =>
                            handleFieldChange("projectType", e.target.value)
                          }
                          onBlur={() => handleBlur("projectType")}
                          className={cn(inputBaseClass, "border-line-light")}
                        >
                          {contactPage.projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Budget */}
                      <div>
                        <label
                          htmlFor={`${formId}-budget`}
                          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.08em] text-ink/75"
                        >
                          Budget range
                        </label>
                        <select
                          id={`${formId}-budget`}
                          name="budget"
                          value={values.budget}
                          onChange={(e) => handleFieldChange("budget", e.target.value)}
                          onBlur={() => handleBlur("budget")}
                          className={cn(inputBaseClass, "border-line-light")}
                        >
                          {contactPage.budgets.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor={`${formId}-message`}
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.08em] text-ink/75"
                      >
                        Message *
                      </label>
                      <textarea
                        id={`${formId}-message`}
                        name="message"
                        rows={5}
                        placeholder="Share project scope, key milestones, and target launch date..."
                        value={values.message}
                        onChange={(e) => handleFieldChange("message", e.target.value)}
                        onBlur={() => handleBlur("message")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? `${formId}-message-error` : undefined
                        }
                        className={cn(
                          inputBaseClass,
                          "resize-y",
                          errors.message ? "border-brand-blue" : "border-line-light",
                        )}
                      />
                      {errors.message ? (
                        <p
                          id={`${formId}-message-error`}
                          className="mt-1.5 font-code text-xs text-brand-blue"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 border-t border-line-light pt-6 sm:flex-row sm:items-center">
                      <span className="font-code text-[11px] text-ink/55">
                        Direct principal review — no automated spam.
                      </span>

                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="group inline-flex items-center justify-center gap-2.5 rounded-xs border border-brand-blue bg-brand-blue px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-white hover:text-brand-blue disabled:opacity-70 cursor-pointer"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2
                              aria-hidden="true"
                              className="h-3.5 w-3.5 motion-safe:animate-spin"
                            />
                            <span>Sending brief...</span>
                          </>
                        ) : (
                          <>
                            <span>Send inquiry</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                            />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </GradientBackdrop>
  );
}
