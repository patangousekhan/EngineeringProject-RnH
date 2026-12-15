"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  X,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { company, directors, serviceOptions } from "@/lib/content";
import {
  emptyEnquiry,
  validateEnquiry,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
  type EnquiryErrors,
  type EnquiryInput,
} from "@/lib/enquiry";
import { SectionHeading } from "@/components/section-heading";
import { EASE, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "error";

const offices = [company.headOffice, company.centralOffice];

function mailtoFor(v: EnquiryInput) {
  const subject = `Project enquiry${v.service ? ` — ${v.service}` : ""}${
    v.companyName ? ` (${v.companyName})` : ""
  }`;
  const lines = [`Name: ${v.name}`];
  if (v.companyName) lines.push(`Company: ${v.companyName}`);
  lines.push(`Email: ${v.email}`);
  if (v.phone) lines.push(`Phone: ${v.phone}`);
  if (v.service) lines.push(`Service: ${v.service}`);
  lines.push("", "Project details:", v.message);
  const body = lines.join("\n");
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Floating label: sits inside the field like a placeholder, then moves to the
// top edge when the field is focused or filled. The real placeholder
// ("Enter your name") only appears once the field is focused.
const FLOAT = "top-1.5 translate-y-0 text-[10px] font-semibold tracking-[0.06em]";
const REST = "top-1/2 -translate-y-1/2 text-[13.5px]";

function Field({
  id,
  label,
  required,
  error,
  children,
  className,
  kind = "input",
  floated,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
  kind?: "input" | "textarea" | "select";
  /** Only for selects, which have no :placeholder-shown state. */
  floated?: boolean;
}) {
  const labelState =
    kind === "select"
      ? floated
        ? FLOAT
        : REST
      : cn(
          kind === "textarea" ? "top-3 translate-y-0 text-[13.5px]" : REST,
          "peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-[0.06em]",
          "peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:tracking-[0.06em]"
        );

  return (
    <div className={className}>
      <div className="relative">
        {children}
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-3.5 origin-left text-steel-500 transition-all duration-200 ease-out peer-focus:text-amber-700",
            error && "text-destructive peer-focus:text-destructive",
            labelState
          )}
        >
          {label}
          {required ? <span className="text-amber-700"> *</span> : null}
        </label>
      </div>
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-destructive"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const inputClass = (invalid: boolean) =>
  cn(
    "peer block h-12 w-full rounded-md border bg-white px-3.5 pt-4 pb-1 text-base text-navy-900 transition-[border-color,box-shadow] outline-none placeholder:text-transparent focus:border-navy-900 focus:ring-2 focus:ring-amber/35 focus:placeholder:text-steel-400 sm:text-[13.5px]",
    invalid ? "border-destructive" : "border-steel-300 hover:border-steel-400"
  );

export function Contact({ index = "11" }: { index?: string } = {}) {
  const [values, setValues] = useState<EnquiryInput>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [office, setOffice] = useState(0);
  const [serviceFocused, setServiceFocused] = useState(false);
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null);
  const closePopup = useCallback(() => setSentTo(null), []);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Pre-select a service when arriving from "Discuss this service" (/contact?service=...).
  useEffect(() => {
    const title = new URLSearchParams(window.location.search).get("service");
    if (title && serviceOptions.includes(title)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off sync from the URL on mount
      setValues((v) => ({ ...v, service: title }));
    }
  }, []);

  useEffect(() => {
    if (status === "error") statusRef.current?.focus();
  }, [status]);

  function update<K extends keyof EnquiryInput>(key: K, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) {
      setErrors((prev) => ({ ...prev, [key]: validateEnquiry(next)[key] }));
    }
  }

  function blur(key: keyof EnquiryInput) {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validateEnquiry(values)[key] }));
  }

  function fieldProps(key: keyof EnquiryInput) {
    const error = errors[key];
    return {
      id: key,
      name: key,
      value: values[key],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${key}-error` : undefined,
      onBlur: () => blur(key),
    };
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    setTouched({ name: true, companyName: true, email: true, phone: true, service: true, message: true });
    const firstInvalid = (Object.keys(found) as (keyof EnquiryInput)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerMessage("");
    const botcheck =
      (formRef.current?.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked ?? false;
    const v = Object.fromEntries(
      Object.entries(values).map(([k, val]) => [k, val.trim()])
    ) as EnquiryInput;

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New website enquiry: ${v.service || "General"} (${v.name}${v.companyName ? `, ${v.companyName}` : ""})`,
          from_name: "RnH Website",
          botcheck,
          name: v.name,
          email: v.email,
          phone: v.phone || "Not provided",
          company: v.companyName || "Not provided",
          service: v.service || "Not specified",
          message: v.message,
          page: window.location.href,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };

      if (res.ok && json.success) {
        setSentTo({ name: v.name.split(" ")[0], email: v.email });
        reset();
        return;
      }
      setStatus("error");
      setServerMessage(json.message || "We couldn't send your enquiry right now. Please try again, or contact us directly.");
    } catch {
      setStatus("error");
      setServerMessage("We couldn't reach the server. Please check your connection and try again, or contact us directly.");
    }
  }

  function reset() {
    setValues(emptyEnquiry);
    setErrors({});
    setTouched({});
    setStatus("idle");
    formRef.current?.reset();
  }

  const current = offices[office];

  return (
    <section id="contact" className="relative bg-paper py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Contact Us"
          title="Let's discuss your project."
          description="Share your scope, site and timeline. Our team will respond with clear next steps for engineering, fabrication, erection, testing or maintenance support."
          aside={<span />}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Details */}
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <div className="blueprint-grid bg-navy-900 p-7 text-white sm:p-9">
              <p className="font-mono text-[11px] tracking-[0.22em] text-amber-300 uppercase">
                {company.name}
              </p>
              <ul className="mt-7 space-y-6">
                <li>
                  <a href={company.phoneHref} className="group flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center border border-white/20 text-amber transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-navy-950">
                      <Phone className="size-4" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">Phone</span>
                      <span className="mt-1 block text-base font-semibold transition-colors group-hover:text-amber-300">{company.phone}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${company.email}`} className="group flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center border border-white/20 text-amber transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-navy-950">
                      <Mail className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">Email</span>
                      <span className="mt-1 block font-semibold break-all transition-colors group-hover:text-amber-300">{company.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={company.websiteHref} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center border border-white/20 text-amber transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-navy-950">
                      <Globe className="size-4" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">Website</span>
                      <span className="mt-1 block font-semibold transition-colors group-hover:text-amber-300">{company.website}</span>
                    </span>
                  </a>
                </li>
              </ul>

              <div className="mt-8 grid gap-6 border-t border-white/12 pt-7 sm:grid-cols-2 lg:grid-cols-1">
                {offices.map((o) => (
                  <div key={o.label} className="flex gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                    <address className="text-sm leading-relaxed text-white/75 not-italic">
                      <span className="mb-1 block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">{o.label}</span>
                      {o.lines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </address>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-t border-white/12 pt-6">
                <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">Leadership</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {directors.map((d) => (
                    <li key={d.email} className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-white/60">{d.name} —</span>
                      <a href={`mailto:${d.email}`} className="font-semibold break-all text-white transition-colors hover:text-amber-300">
                        {d.email}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Map */}
            <div className="border border-steel-200 bg-white">
              <div role="tablist" aria-label="Office location" className="grid grid-cols-2 border-b border-steel-200">
                {offices.map((o, i) => (
                  <button
                    key={o.label}
                    type="button"
                    role="tab"
                    aria-selected={office === i}
                    onClick={() => setOffice(i)}
                    className={cn(
                      "relative py-3.5 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors",
                      office === i ? "text-navy-900" : "text-steel-500 hover:text-navy-900"
                    )}
                  >
                    {o.label}
                    {office === i ? (
                      <motion.span layoutId="office-tab" className="absolute inset-x-0 -bottom-px h-0.5 bg-amber" />
                    ) : null}
                  </button>
                ))}
              </div>
              <div className="relative aspect-[16/10] bg-steel-100">
                <iframe
                  key={current.mapQuery}
                  title={`Map — RnH ${current.label}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(current.mapQuery)}&z=14&output=embed`}
                  className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(current.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:text-amber-700"
              >
                Open {current.label.toLowerCase()} in Google Maps
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
            <div className="relative border border-steel-200 bg-white p-7 sm:p-10">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-amber" />
              <p className="font-mono text-[11px] tracking-[0.22em] text-amber-700 uppercase">Project enquiry</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy-900">Tell us about your requirement.</h3>

                  <form
                    ref={formRef}
                    noValidate
                    onSubmit={onSubmit}
                    className="mt-5 grid gap-3 sm:grid-cols-2"
                  >
                    <Field id="name" label="Your Name" required error={errors.name}>
                      <input {...fieldProps("name")} autoComplete="name" placeholder="Enter your name" className={inputClass(!!errors.name)} onChange={(e) => update("name", e.target.value)} />
                    </Field>
                    <Field id="companyName" label="Company Name" error={errors.companyName}>
                      <input {...fieldProps("companyName")} autoComplete="organization" placeholder="Enter your company name" className={inputClass(!!errors.companyName)} onChange={(e) => update("companyName", e.target.value)} />
                    </Field>
                    <Field id="email" label="Email Address" required error={errors.email}>
                      <input {...fieldProps("email")} type="email" autoComplete="email" inputMode="email" placeholder="Enter your email address" className={inputClass(!!errors.email)} onChange={(e) => update("email", e.target.value)} />
                    </Field>
                    <Field id="phone" label="Phone Number" error={errors.phone}>
                      <input {...fieldProps("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="Enter your phone number" className={inputClass(!!errors.phone)} onChange={(e) => update("phone", e.target.value)} />
                    </Field>
                    <Field id="service" label="Service Interested In" error={errors.service} className="sm:col-span-2" kind="select" floated={serviceFocused || !!values.service}>
                      <select
                        {...fieldProps("service")}
                        onFocus={() => setServiceFocused(true)}
                        onBlur={() => {
                          setServiceFocused(false);
                          blur("service");
                        }}
                        className={cn(inputClass(!!errors.service), "cursor-pointer appearance-none pr-10", !values.service && !serviceFocused && "text-transparent", !values.service && serviceFocused && "text-steel-400")}
                        onChange={(e) => update("service", e.target.value)}
                      >
                        <option value="" className="text-steel-500">Select a service (optional)</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s} className="text-navy-900">{s}</option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-navy-900" aria-hidden />
                    </Field>
                    <Field id="message" label="Project Details" required error={errors.message} className="sm:col-span-2" kind="textarea">
                      <textarea {...fieldProps("message")} rows={4} placeholder="Enter your scope, site location, timeline and contract model" className={cn(inputClass(!!errors.message), "h-auto resize-y pt-6")} onChange={(e) => update("message", e.target.value)} />
                    </Field>

                    <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden />

                    <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-steel-500">Fields marked * are required.</p>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-navy-900 px-6 text-[13px] font-bold tracking-wide text-white transition-colors hover:bg-amber hover:text-navy-950 disabled:cursor-wait disabled:opacity-70"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 className="size-4 animate-spin" aria-hidden />
                            Sending…
                          </>
                        ) : (
                          <>
                            Submit Enquiry
                            <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                          </>
                        )}
                      </button>
                    </div>

                    <div aria-live="polite" className="sm:col-span-2">
                      {status === "error" ? (
                        <div ref={statusRef} tabIndex={-1} role="alert" className="flex gap-3 border border-destructive/40 bg-destructive/5 p-5 text-sm text-navy-900 outline-none">
                          <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
                          <div>
                            <p>{serverMessage}</p>
                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
                              <a href={mailtoFor(values)} className="underline decoration-amber underline-offset-4">Send by email instead</a>
                              <a href={company.phoneHref} className="underline decoration-amber underline-offset-4">Call {company.phone}</a>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </form>
            </div>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {sentTo ? <SentPopup name={sentTo.name} email={sentTo.email} onClose={closePopup} /> : null}
      </AnimatePresence>
    </section>
  );
}

function SentPopup({ name, email, onClose }: { name: string; email: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const timer = window.setTimeout(onClose, 9000);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/45 p-4 backdrop-blur-[2px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="enquiry-sent-title"
        aria-describedby="enquiry-sent-text"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="relative w-full max-w-sm overflow-hidden rounded-lg bg-white p-6 text-center shadow-2xl"
      >
        <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-amber" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-md text-steel-500 transition-colors hover:bg-paper hover:text-navy-900"
        >
          <X className="size-4" aria-hidden />
        </button>
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="size-7 text-emerald-600" strokeWidth={1.75} aria-hidden />
        </span>
        <p id="enquiry-sent-title" className="mt-4 font-display text-xl font-semibold text-navy-900">
          Enquiry sent
        </p>
        <p id="enquiry-sent-text" className="mt-1.5 text-[13.5px] leading-relaxed text-steel-600">
          Thank you, {name}. We have received your enquiry and will reply to{" "}
          <span className="font-semibold text-navy-900">{email}</span> shortly.
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-md bg-navy-900 text-[13px] font-bold text-white transition-colors hover:bg-amber hover:text-navy-950"
        >
          Done
        </button>
      </motion.div>
    </motion.div>
  );
}
