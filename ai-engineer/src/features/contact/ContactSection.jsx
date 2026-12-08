import { useId } from "react";
import { Button } from "@/components/ui/Button";
import ExternalLink from "@/components/ui/ExternalLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { FORM_STATUS } from "@/constants/enums";
import { CONTACT_EMAIL, NETLIFY_FORM_NAME, SOCIAL_LINKS } from "@/constants/site";
import useContactForm from "@/features/contact/useContactForm";

const INPUT =
  "mt-1.5 block w-full border bg-surface px-3 py-2.5 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

function Field({ id, label, error = "", children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

const fieldProps = (id, error) => ({
  id,
  "aria-invalid": error ? "true" : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
  className: `${INPUT} ${error ? "border-red-600" : "border-ink/50"}`,
});

export default function ContactSection() {
  const { values, errors, status, handleChange, handleSubmit } = useContactForm(NETLIFY_FORM_NAME);
  const baseId = useId();
  const ids = { name: `${baseId}-name`, email: `${baseId}-email`, message: `${baseId}-message` };
  const isSubmitting = status === FORM_STATUS.SUBMITTING;

  // Move focus to the first invalid field so keyboard and screen-reader users hear the error.
  const onSubmit = async (event) => {
    const fieldErrors = await handleSubmit(event);
    const firstInvalid = ["name", "email", "message"].find((field) => fieldErrors[field]);
    if (firstInvalid) document.getElementById(ids[firstInvalid])?.focus();
  };

  return (
    <Section
      id="contact"
      title="Hiring for an AI or full-stack role?"
      intro="I'm looking for software engineering roles working on LLM-powered products. Email is the fastest way to reach me; the form below sends to the same inbox."
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="space-y-6">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-11 items-center gap-2 break-all text-lg font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            <Icon name="mail" className="h-5 w-5 shrink-0" />
            {CONTACT_EMAIL}
          </a>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </li>
            ))}
          </ul>
          <p className="max-w-sm text-sm text-muted">Based in Bangladesh (GMT+6) and available for remote work.</p>
        </div>

        <form
          name={NETLIFY_FORM_NAME}
          noValidate
          onSubmit={onSubmit}
          className="sheet-panel space-y-5 p-5 sm:p-6"
          aria-describedby={`${baseId}-status`}
        >
          {/* Honeypot: hidden from people, tempting for bots. */}
          <p className="hidden" aria-hidden="true">
            <label>
              Leave this empty <input name="botField" tabIndex={-1} autoComplete="off" value={values.botField} onChange={handleChange} />
            </label>
          </p>

          <Field id={ids.name} label="Your name" error={errors.name}>
            <input {...fieldProps(ids.name, errors.name)} name="name" type="text" autoComplete="name" value={values.name} onChange={handleChange} />
          </Field>

          <Field id={ids.email} label="Your email" error={errors.email}>
            <input {...fieldProps(ids.email, errors.email)} name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} />
          </Field>

          <Field id={ids.message} label="Message" error={errors.message}>
            <textarea {...fieldProps(ids.message, errors.message)} name="message" rows={5} value={values.message} onChange={handleChange} />
          </Field>

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send message"}
            </Button>
            <p id={`${baseId}-status`} role="status" aria-live="polite" className="text-sm">
              {status === FORM_STATUS.SUCCESS && <span className="text-accent">Message sent. I'll reply by email.</span>}
              {status === FORM_STATUS.ERROR && (
                <span className="text-red-700 dark:text-red-400">
                  The message didn't send. Email me directly at{" "}
                  <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
