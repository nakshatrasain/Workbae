"use client";

import { useEffect, useId, useRef, useState } from "react";
import { STATIC_PREVIEW } from "@/lib/asset";
import { useForm, type FieldErrors, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { interests, site, startWhen, teamSizes } from "@/content/site";
import { formSchema, normalisePhone, type LeadForm } from "@/lib/lead";
import { useSelectedInterest } from "@/lib/store";
import { trackLead } from "../Analytics";
import { Button, ButtonLink } from "../ui/Button";
import { ChatIcon } from "../icons/AmenityIcon";

type Status = "idle" | "submitting" | "error" | "success";
const STEP1: (keyof LeadForm)[] = ["name", "phone", "interest"];
const EASE = [0.22, 1, 0.36, 1] as const;

export function Enquiry() {
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="theme-dark section-y relative overflow-hidden" style={{ background: "var(--hero-light)" }}>
      <div className="container-x grid-12 gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-5">
          <p className="eyebrow flex items-center gap-2">
            <span aria-hidden className="rule-30 !w-3 opacity-70" />
            Book a visit
          </p>
          <h2 id="enquire-title" className="mt-2 text-display-2 text-ink">
            Come and sit at a desk for a minute.
          </h2>
          <p className="mt-3 max-w-[44ch] text-md text-ink-2">
            Leave your number and we&apos;ll call you back within a few hours to fix a time. Pricing on the call, no pressure.
          </p>
          <ul className="mt-5 space-y-2 text-base text-ink-2">
            {[`Visit ${site.hours.label}`, `${site.address.short}, near Durgapura Bus Stand`, "Desks from ₹5,999 per seat / month"].map((t) => (
              <li key={t} className="flex gap-2">
                <span aria-hidden className="mt-[11px] h-px w-2 shrink-0 bg-accent-text" />
                {t}
              </li>
            ))}
          </ul>
          <a
            href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent("Hi Workbae, I'd like to book a visit.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-tap items-center gap-1 text-base font-semibold text-ink underline decoration-line underline-offset-[6px] transition-colors duration-fast hover:decoration-current"
          >
            <ChatIcon /> Prefer WhatsApp? Message us
          </a>
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:col-start-7">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

function EnquiryForm() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [sent, setSent] = useState<LeadForm | null>(null);
  const metaRef = useRef<Record<string, string>>({});
  const honeypot = useRef<HTMLInputElement>(null);
  const formTop = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    getValues,
    watch,
    setFocus,
    formState: { errors },
  } = useForm<LeadForm>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", company: "", email: "", visitDate: "" },
  });

  // pre-select interest from plan cards / floor panels
  const picked = useSelectedInterest();
  useEffect(() => {
    if (picked.interest) setValue("interest", picked.interest, { shouldValidate: !!getValues("interest") });
  }, [picked, setValue, getValues]);

  // capture attribution once (first touch kept for the session)
  useEffect(() => {
    metaRef.current = captureMeta();
  }, []);

  const next = async () => {
    const ok = await trigger(STEP1, { shouldFocus: true });
    if (ok) {
      setStep(2);
      requestAnimationFrame(() => formTop.current?.focus({ preventScroll: true }));
    }
  };

  const onSubmit = async (data: LeadForm) => {
    if (STATIC_PREVIEW) {
      setStatus("error"); // no server on the static preview: nothing is sent
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          website: honeypot.current?.value || "",
          meta: { ...metaRef.current, clientTimestamp: new Date().toISOString() },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSent(data);
      setStatus("success");
      trackLead({ interest: data.interest, teamSize: data.teamSize });
    } catch {
      setStatus("error"); // input is kept — react-hook-form state is untouched
    }
  };

  const onInvalid = (errs: FieldErrors<LeadForm>) => {
    if (STEP1.some((k) => errs[k])) {
      setStep(1);
      const first = STEP1.find((k) => errs[k]);
      if (first) setTimeout(() => setFocus(first), 50);
    }
  };

  const slide = (dir: 1 | -1) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
      : { initial: { opacity: 0, x: 24 * dir }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 * dir } };

  if (status === "success" && sent) return <Success data={sent} />;

  return (
    <div className="rounded-lg bg-surface-1 p-3 shadow-3 sm:p-5">
      {/* progress */}
      <div ref={formTop} tabIndex={-1} className="outline-none" aria-live="polite">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-ink">{step === 1 ? "About you" : "A little more (30 seconds)"}</span>
          <span className="tabular-nums text-ink-2">Step {step} of 2</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1" aria-hidden>
          <span className="h-0.5 rounded-full bg-accent" />
          <span className={`h-0.5 rounded-full transition-colors duration-base ${step === 2 ? "bg-accent" : "bg-line"}`} />
        </div>
      </div>

      <form noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} className="mt-5">
        {/* honeypot: off-screen, not focusable, ignored by humans */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {step === 1 ? (
            <motion.div key="s1" {...slide(-1)} transition={{ duration: 0.3, ease: EASE }} className="space-y-4">
              <Field label="Your name" error={errors.name?.message}>
                {(id, describedBy) => (
                  <input id={id} aria-describedby={describedBy} aria-invalid={!!errors.name} autoComplete="name" className={inputCls} placeholder="e.g. Ananya Sharma" {...register("name")} />
                )}
              </Field>
              <Field label="Phone (WhatsApp)" error={errors.phone?.message} hint="We'll call or WhatsApp you on this number.">
                {(id, describedBy) => (
                  <div className="flex rounded-md bg-surface-2 shadow-[inset_0_0_0_1px_var(--c-line)] focus-within:shadow-[inset_0_0_0_2px_var(--c-focus)]">
                    <span className="flex items-center pl-2 pr-1 text-base text-ink-2" aria-hidden>
                      +91
                    </span>
                    <input
                      id={id}
                      aria-describedby={describedBy}
                      aria-invalid={!!errors.phone}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="98765 43210"
                      className={`${inputCls} !bg-transparent !shadow-none focus-visible:!outline-none`}
                      {...register("phone", {
                        onBlur: (e) => {
                          const d = normalisePhone(e.target.value);
                          if (d.length === 10) setValue("phone", `${d.slice(0, 5)} ${d.slice(5)}`);
                        },
                      })}
                    />
                  </div>
                )}
              </Field>
              <ChipGroup label="I'm interested in" name="interest" options={interests.map((i) => ({ value: i.id, label: i.label }))} register={register("interest")} error={errors.interest?.message} current={watch("interest")} />
              <Button type="button" size="lg" arrow className="w-full" onClick={next}>
                Continue
              </Button>
            </motion.div>
          ) : (
            <motion.div key="s2" {...slide(1)} transition={{ duration: 0.3, ease: EASE }} className="space-y-4">
              <ChipGroup label="Team size" name="teamSize" options={teamSizes.map((v) => ({ value: v, label: v }))} register={register("teamSize")} error={errors.teamSize?.message} current={watch("teamSize")} />
              <ChipGroup label="When do you want to start?" name="start" options={startWhen.map((v) => ({ value: v, label: v }))} register={register("start")} error={errors.start?.message} current={watch("start")} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Company" optional error={errors.company?.message}>
                  {(id, d) => <input id={id} aria-describedby={d} autoComplete="organization" className={inputCls} {...register("company")} />}
                </Field>
                <Field label="Email" optional error={errors.email?.message}>
                  {(id, d) => <input id={id} aria-describedby={d} aria-invalid={!!errors.email} type="email" inputMode="email" autoComplete="email" className={inputCls} {...register("email")} />}
                </Field>
              </div>
              <Field label="Preferred visit day" optional error={errors.visitDate?.message} hint={`Open ${site.hours.label}.`}>
                {(id, d) => <input id={id} aria-describedby={d} type="date" min={todayISO()} className={`${inputCls} [color-scheme:dark]`} {...register("visitDate")} />}
              </Field>

              {status === "error" && (
                <p role="alert" className="rounded-md bg-surface-2 p-2 text-sm text-ink">
                  {STATIC_PREVIEW ? (
                    <span className="font-semibold text-error">This is a design preview, so enquiries aren&apos;t sent from here.</span>
                  ) : (
                    <span className="font-semibold text-error">That didn&apos;t go through.</span>
                  )}{" "}
                  {STATIC_PREVIEW ? "Please" : "Your details are still here — try again, or"}{" "}
                  <a className="underline underline-offset-4" href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    message us on WhatsApp
                  </a>
                  .
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
                <Button type="button" variant="ghost" className="sm:mr-auto" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button type="submit" size="lg" arrow={status !== "submitting"} disabled={status === "submitting"} className="w-full sm:w-auto" aria-busy={status === "submitting"}>
                  {status === "submitting" ? <span className="animate-pulse">Sending…</span> : status === "error" ? "Try again" : "Request a call back"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
      <p className="mt-4 text-xs text-ink-2">We only use your details to get back to you about Workbae.</p>
    </div>
  );
}

/* ───────────── pieces ───────────── */

const inputCls =
  "block min-h-[56px] w-full rounded-md bg-surface-2 px-2 text-base text-ink placeholder:text-ink-muted shadow-[inset_0_0_0_1px_var(--c-line)] transition-shadow duration-fast focus-visible:shadow-[inset_0_0_0_2px_var(--c-focus)] focus-visible:outline-none aria-[invalid=true]:shadow-[inset_0_0_0_1px_var(--c-error)]";

function Field({
  label,
  optional,
  hint,
  error,
  children,
}: {
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: (id: string, describedBy: string | undefined) => React.ReactNode;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;
  const describedBy = [hint && hintId, error && errId].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-ink-2">(optional)</span>}
      </label>
      {children(id, describedBy)}
      {hint && !error && (
        <p id={hintId} className="mt-1 text-xs text-ink-2">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} role="alert" className="mt-1 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}

function ChipGroup({
  label,
  name,
  options,
  register,
  error,
  current,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  register: UseFormRegisterReturn;
  error?: string;
  current?: string;
}) {
  const id = useId();
  return (
    <fieldset aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="mb-1 text-sm font-semibold text-ink">{label}</legend>
      <div className="flex flex-wrap gap-1">
        {options.map((o) => (
          <label
            key={o.value}
            className={`relative inline-flex min-h-tap cursor-pointer select-none items-center rounded-full px-2 text-sm font-medium transition-[background-color,color,box-shadow] duration-fast has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus ${
              current === o.value
                ? "bg-accent text-accent-on shadow-1"
                : "bg-surface-2 text-ink shadow-[inset_0_0_0_1px_var(--c-line)] hover:shadow-[inset_0_0_0_1px_var(--c-text-2)]"
            }`}
          >
            <input type="radio" value={o.value} className="sr-only" {...register} name={name} />
            {o.label}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function Success({ data }: { data: LeadForm }) {
  const first = data.name.trim().split(/\s+/)[0];
  const interest = interests.find((i) => i.id === data.interest)?.label ?? "a space";
  const wa = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    `Hi Workbae, I'm ${data.name.trim()}. I just enquired on your website about a ${interest.toLowerCase()}${data.visitDate ? ` and would like to visit on ${prettyDate(data.visitDate)}` : ""}.`,
  )}`;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="rounded-lg bg-surface-1 p-4 shadow-3 outline-none sm:p-6"
      role="status"
    >
      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden className="text-accent-text">
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="m15 24.5 6 6 12-13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h3 className="mt-3 text-2xl text-ink">Thank you, {first}.</h3>
      <p className="mt-2 max-w-[40ch] text-md text-ink-2">
        We&apos;ll call you within a few hours to fix a time for your visit. Can&apos;t wait? We&apos;re on WhatsApp.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <ButtonLink href={wa} target="_blank" rel="noopener noreferrer" size="lg">
          <ChatIcon /> Chat on WhatsApp now
        </ButtonLink>
        {data.visitDate && <CalendarLinks date={data.visitDate} />}
      </div>
    </motion.div>
  );
}

function CalendarLinks({ date }: { date: string }) {
  // default slot: 11:00–12:00 IST (05:30–06:30 UTC)
  const d = date.replace(/-/g, "");
  const where = `${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postcode}`;
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Visit Workbae")}&dates=${d}T053000Z/${d}T063000Z&details=${encodeURIComponent(
    "Visit to Workbae coworking. We'll confirm the time on our call.",
  )}&location=${encodeURIComponent(where)}`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Workbae//Visit//EN",
    "BEGIN:VEVENT",
    `UID:${d}-${Date.now()}@workbae`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART:${d}T053000Z`,
    `DTEND:${d}T063000Z`,
    "SUMMARY:Visit Workbae",
    `LOCATION:${where.replace(/,/g, "\\,")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return (
    <>
      <ButtonLink href={google} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
        Add visit to Google Calendar
      </ButtonLink>
      <ButtonLink href={`data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`} download="workbae-visit.ics" variant="ghost" size="lg">
        Other calendar (.ics)
      </ButtonLink>
    </>
  );
}

/* ───────────── helpers ───────────── */

function todayISO() {
  const t = new Date();
  return new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function prettyDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

function captureMeta(): Record<string, string> {
  const KEY = "wb_attrib";
  const p = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref"];
  const fresh: Record<string, string> = {};
  keys.forEach((k) => {
    const v = p.get(k);
    if (v) fresh[k] = v.slice(0, 200);
  });
  let stored: Record<string, string> = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(KEY) || "{}");
    if (Object.keys(fresh).length) sessionStorage.setItem(KEY, JSON.stringify(fresh));
  } catch {
    /* storage blocked — fine */
  }
  const w = window.innerWidth;
  const ua = navigator.userAgent;
  const device = /iPad|Tablet/i.test(ua) || (w >= 768 && w < 1024 && "ontouchstart" in window) ? "tablet" : /Mobi|Android/i.test(ua) || w < 768 ? "mobile" : "desktop";
  return {
    ...(Object.keys(fresh).length ? fresh : stored),
    pageUrl: window.location.href.slice(0, 2000),
    referrer: document.referrer.slice(0, 2000),
    device,
  };
}

