"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { site, type ServiceId } from "@/content/site";
import { LineReveal, Reveal, EASE } from "@/components/ui/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Cta } from "@/components/ui/Cta";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/icons";
import { submitEnquiry, type CoachingInterest, type ContactMethod } from "@/lib/enquiry";
import type { Dictionary } from "@/i18n/locales/en";

type Values = {
  name: string;
  email: string;
  country: string;
  method: ContactMethod | "";
  handle: string;
  interest: CoachingInterest | "";
  message: string;
  company: string; // honeypot
};
type FieldName = Exclude<keyof Values, "company">;
type ErrorKey = keyof Dictionary["contact"]["errors"];
type Errors = Partial<Record<FieldName, ErrorKey>>;
type Status = "idle" | "submitting" | "sent" | "not-configured" | "failed";

const METHODS: ContactMethod[] = ["email", "whatsapp", "instagram", "phone"];
const INTERESTS: CoachingInterest[] = ["personalTraining", "onlineCoaching", "bodybuilding", "physique", "general"];
const ORDER: FieldName[] = ["name", "email", "country", "method", "handle", "interest", "message"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const empty: Values = { name: "", email: "", country: "", method: "", handle: "", interest: "", message: "", company: "" };

/** Errors are stored as keys, so messages re-translate instantly when the language changes. */
function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "nameRequired";
  else if (v.name.trim().length < 2) e.name = "nameShort";
  if (!v.email.trim()) e.email = "emailRequired";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "emailInvalid";
  if (!v.country.trim()) e.country = "countryRequired";
  if (!v.method) e.method = "methodRequired";
  if (v.method && v.method !== "email" && !v.handle.trim()) e.handle = "handleRequired";
  if (!v.interest) e.interest = "interestRequired";
  if (!v.message.trim()) e.message = "messageRequired";
  else if (v.message.trim().length < 20) e.message = "messageShort";
  return e;
}

export function Contact() {
  const { t, fmt, locale } = useI18n();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const mountedAt = useRef(0);
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    mountedAt.current = Date.now();
    // Preselect interest when a coaching "Enquire" link is used.
    const onInterest = (e: Event) => {
      const id = (e as CustomEvent<ServiceId>).detail;
      setValues((v) => ({ ...v, interest: id }));
    };
    window.addEventListener("tbh:interest", onInterest);
    return () => window.removeEventListener("tbh:interest", onInterest);
  }, []);

  const errors = validate(values);
  const showError = (f: FieldName) => (submitted || touched[f]) && errors[f];
  const needsHandle = values.method !== "" && values.method !== "email";

  const set = <K extends keyof Values>(k: K, val: Values[K]) => setValues((v) => ({ ...v, [k]: val }));
  const blur = (f: FieldName) => setTouched((s) => ({ ...s, [f]: true }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(values);
    const first = ORDER.find((f) => errs[f]);
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.focus();
      return;
    }
    // Honeypot filled → silently drop (bots only).
    if (values.company) {
      setStatus("sent");
      return;
    }
    setStatus("submitting");
    try {
      const result = await submitEnquiry({
        name: values.name.trim(),
        email: values.email.trim(),
        country: values.country.trim(),
        contactMethod: values.method as ContactMethod,
        contactHandle: needsHandle ? values.handle.trim() : undefined,
        interest: values.interest as CoachingInterest,
        message: values.message.trim(),
        locale,
        elapsedMs: Date.now() - mountedAt.current,
      });
      setStatus(result);
      if (result === "sent") {
        setValues(empty);
        setTouched({});
        setSubmitted(false);
      }
    } catch {
      setStatus("failed");
    }
  };

  const reset = () => {
    setStatus("idle");
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[data-field="name"]')?.focus());
  };

  const fieldId = (f: string) => `${uid}-${f}`;
  const errId = (f: string) => `${uid}-${f}-error`;
  const aria = (f: FieldName) => ({
    id: fieldId(f),
    "data-field": f,
    "aria-invalid": showError(f) ? true : undefined,
    "aria-describedby": showError(f) ? errId(f) : undefined,
  });

  const inputCls =
    "peer w-full border-0 border-b border-bone/20 bg-transparent px-0 py-3 text-base text-bone placeholder:text-mist/70 transition-colors duration-300 focus:border-bone focus:outline-none aria-[invalid=true]:border-danger";

  const formHidden = status === "sent" || status === "not-configured";
  const hasErrors = submitted && Object.keys(errors).length > 0;

  return (
    <section id="contact" data-scroll-anchor aria-labelledby="contact-title" className="relative bg-coal py-24 sm:py-32 lg:py-44">
      <div className="mx-auto grid max-w-[110rem] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Intro */}
        <div className="lg:col-span-5">
          <SectionLabel index="06" label={t.contact.label} />
          <LineReveal
            id="contact-title"
            lines={t.contact.title}
            className="display d-lg mt-8"
            lineClassName={(i) => (i === 1 ? "text-silver" : "")}
          />
          <Reveal delay={0.15} className="mt-8">
            <p className="max-w-md text-lg leading-relaxed text-bone/70">{t.contact.intro}</p>
          </Reveal>

          <Reveal delay={0.25} className="mt-14 border-t border-bone/15 pt-6">
            <p className="eyebrow text-mist">{t.contact.asideTitle}</p>
            <p className="mt-3 text-bone/70">{t.contact.asideText}</p>
            <ul className="mt-6 space-y-1">
              <li>
                <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-3 text-bone">
                  <InstagramIcon className="size-5" />
                  <span dir="ltr" className="link-underline font-mono text-sm">{site.social.instagram.handle}</span>
                  <span className="sr-only"> {t.a11y.newTab}</span>
                </a>
              </li>
              <li>
                <a href={site.social.youtube.url} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-3 text-bone">
                  <YouTubeIcon className="size-5" />
                  <span dir="ltr" className="link-underline font-mono text-sm">{site.social.youtube.handle}</span>
                  <span className="sr-only"> {t.a11y.newTab}</span>
                </a>
              </li>
              {site.contact.email && (
                <li>
                  <a href={`mailto:${site.contact.email}`} dir="ltr" className="link-underline inline-flex min-h-11 items-center font-mono text-sm text-bone">
                    {site.contact.email}
                  </a>
                </li>
              )}
            </ul>
          </Reveal>
        </div>

        {/* Form / states */}
        <div className="lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait" initial={false}>
            {formHidden ? (
              <motion.div
                key={status}
                ref={statusRef}
                tabIndex={-1}
                role="status"
                onAnimationComplete={() => statusRef.current?.focus()}
                className="border-t border-bone/15 pt-10 focus:outline-none"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <span aria-hidden className="flex size-14 items-center justify-center border border-bone/40">
                  {status === "sent" ? <Check className="size-6" strokeWidth={1.25} /> : <InstagramIcon className="size-6" />}
                </span>
                <p className="display d-md mt-8">
                  {status === "sent" ? t.contact.success.title : t.contact.notConnected.title}
                </p>
                <p className="mt-5 max-w-md leading-relaxed text-bone/70">
                  {status === "sent" ? t.contact.success.text : t.contact.notConnected.text}
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  {status === "not-configured" && (
                    <Cta href={site.social.instagram.url} external icon={<InstagramIcon className="size-4" />}>
                      {t.contact.notConnected.cta}
                    </Cta>
                  )}
                  <button
                    type="button"
                    onClick={reset}
                    className="link-underline inline-flex min-h-12 items-center self-start text-[0.7rem] font-medium uppercase tracking-[0.22em] text-bone/80 sm:self-center"
                  >
                    {status === "sent" ? t.contact.success.again : t.contact.notConnected.back}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                noValidate
                onSubmit={onSubmit}
                className="grid gap-x-8 gap-y-9 sm:grid-cols-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div aria-live="assertive" className="sm:col-span-2 empty:hidden">
                  {hasErrors && <p className="border-s-2 border-danger ps-4 text-sm text-danger">{t.contact.errors.summary}</p>}
                  {status === "failed" && <p className="border-s-2 border-danger ps-4 text-sm text-danger">{t.contact.errors.submitFailed}</p>}
                </div>

                <Field id={fieldId("name")} label={t.contact.fields.name.label} req={t.contact.required} error={showError("name") && t.contact.errors[errors.name!]} errId={errId("name")}>
                  <input
                    {...aria("name")}
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder={t.contact.fields.name.placeholder}
                    value={values.name}
                    onChange={(e) => set("name", e.target.value)}
                    onBlur={() => blur("name")}
                    className={inputCls}
                  />
                </Field>

                <Field id={fieldId("email")} label={t.contact.fields.email.label} req={t.contact.required} error={showError("email") && t.contact.errors[errors.email!]} errId={errId("email")}>
                  <input
                    {...aria("email")}
                    type="email"
                    name="email"
                    dir="ltr"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder={t.contact.fields.email.placeholder}
                    value={values.email}
                    onChange={(e) => set("email", e.target.value)}
                    onBlur={() => blur("email")}
                    className={`${inputCls} rtl:text-end`}
                  />
                </Field>

                <Field id={fieldId("country")} label={t.contact.fields.country.label} req={t.contact.required} error={showError("country") && t.contact.errors[errors.country!]} errId={errId("country")}>
                  <input
                    {...aria("country")}
                    type="text"
                    name="country"
                    autoComplete="country-name"
                    required
                    placeholder={t.contact.fields.country.placeholder}
                    value={values.country}
                    onChange={(e) => set("country", e.target.value)}
                    onBlur={() => blur("country")}
                    className={inputCls}
                  />
                </Field>

                <Field id={fieldId("interest")} label={t.contact.fields.interest.label} req={t.contact.required} error={showError("interest") && t.contact.errors[errors.interest!]} errId={errId("interest")}>
                  <div className="relative">
                    <select
                      {...aria("interest")}
                      name="interest"
                      required
                      value={values.interest}
                      onChange={(e) => set("interest", e.target.value as CoachingInterest)}
                      onBlur={() => blur("interest")}
                      className={`${inputCls} cursor-pointer appearance-none pe-8 ${values.interest ? "" : "text-mist/70"}`}
                    >
                      <option value="" disabled className="bg-coal">
                        {t.contact.fields.interest.placeholder}
                      </option>
                      {INTERESTS.map((i) => (
                        <option key={i} value={i} className="bg-coal text-bone">
                          {t.contact.interests[i]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown aria-hidden className="pointer-events-none absolute end-0 top-1/2 size-4 -translate-y-1/2 text-mist" strokeWidth={1.5} />
                  </div>
                </Field>

                {/* Preferred contact method */}
                <fieldset
                  className="sm:col-span-2"
                  aria-invalid={showError("method") ? true : undefined}
                  aria-describedby={showError("method") ? errId("method") : undefined}
                >
                  <legend className="mb-4 flex w-full items-baseline justify-between text-[0.7rem] font-medium uppercase tracking-[0.2em] text-silver">
                    {t.contact.fields.method.label}
                    <span className="text-[0.6rem] normal-case tracking-normal text-mist">{t.contact.required}</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {METHODS.map((m, i) => {
                      const checked = values.method === m;
                      return (
                        <label
                          key={m}
                          className={`relative flex min-h-11 cursor-pointer items-center border px-4 text-sm transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-bone ${
                            checked ? "border-bone bg-bone text-ink" : "border-bone/20 text-bone/75 hover:border-bone/60"
                          }`}
                        >
                          <input
                            type="radio"
                            name="method"
                            value={m}
                            checked={checked}
                            data-field={i === 0 ? "method" : undefined}
                            onChange={() => {
                              set("method", m);
                              blur("method");
                            }}
                            className="sr-only"
                          />
                          {t.contact.methods[m]}
                        </label>
                      );
                    })}
                  </div>
                  <ErrorText id={errId("method")} msg={showError("method") && t.contact.errors[errors.method!]} />
                </fieldset>

                <AnimatePresence initial={false}>
                  {needsHandle && (
                    <motion.div
                      key="handle"
                      className="overflow-hidden sm:col-span-2"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <Field id={fieldId("handle")} label={t.contact.fields.handle.label} req={t.contact.required} error={showError("handle") && t.contact.errors[errors.handle!]} errId={errId("handle")}>
                        <input
                          {...aria("handle")}
                          type="text"
                          name="handle"
                          dir="ltr"
                          autoComplete={values.method === "instagram" ? "off" : "tel"}
                          inputMode={values.method === "instagram" ? "text" : "tel"}
                          placeholder={t.contact.fields.handle.placeholder}
                          value={values.handle}
                          onChange={(e) => set("handle", e.target.value)}
                          onBlur={() => blur("handle")}
                          className={`${inputCls} rtl:text-end`}
                        />
                      </Field>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="sm:col-span-2">
                  <Field id={fieldId("message")} label={t.contact.fields.message.label} req={t.contact.required} error={showError("message") && t.contact.errors[errors.message!]} errId={errId("message")}>
                    <textarea
                      {...aria("message")}
                      name="message"
                      rows={5}
                      required
                      maxLength={2000}
                      placeholder={t.contact.fields.message.placeholder}
                      value={values.message}
                      onChange={(e) => set("message", e.target.value)}
                      onBlur={() => blur("message")}
                      className={`${inputCls} resize-y`}
                    />
                  </Field>
                  <p className="mt-2 text-end font-mono text-[0.65rem] text-mist tabular-nums">
                    {fmt(t.contact.characters, { count: values.message.trim().length })}
                  </p>
                </div>

                {/* Honeypot — hidden from humans and assistive tech */}
                <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor={fieldId("company")}>{t.contact.fields.company.label}</label>
                  <input
                    id={fieldId("company")}
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.company}
                    onChange={(e) => set("company", e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group/cta relative inline-flex min-h-14 w-full items-center justify-center gap-3 overflow-hidden bg-bone px-10 text-[0.74rem] font-medium uppercase tracking-[0.24em] text-ink disabled:opacity-60 sm:w-auto"
                  >
                    <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-silver transition-transform duration-500 ease-[var(--ease-cine)] group-hover/cta:scale-y-100" />
                    <span className="relative">{status === "submitting" ? t.contact.sending : t.contact.submit}</span>
                    <ArrowUpRight aria-hidden className="relative size-4 rtl:-scale-x-100" strokeWidth={1.5} />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  req,
  error,
  errId,
  children,
}: {
  id: string;
  label: string;
  req: string;
  error: string | false | undefined;
  errId: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-[0.7rem] font-medium uppercase tracking-[0.2em] text-silver">
        {label}
        <span className="text-[0.6rem] normal-case tracking-normal text-mist">{req}</span>
      </label>
      {children}
      <ErrorText id={errId} msg={error} />
    </div>
  );
}

function ErrorText({ id, msg }: { id: string; msg: string | false | undefined }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          id={id}
          className="mt-2 text-sm text-danger"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
