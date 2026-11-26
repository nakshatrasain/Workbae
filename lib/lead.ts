import { z } from "zod";
import { interests, startWhen, teamSizes } from "@/content/site";

const interestIds = interests.map((i) => i.id) as [string, ...string[]];

/** Normalise Indian mobile numbers: strips spaces, dashes, +91 / 91 / 0 prefixes. */
export function normalisePhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
}

export const step1Schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Tell us your name so we know who to ask for.")
    .max(80, "That's a long name — a shorter version is fine."),
  phone: z
    .string()
    .transform(normalisePhone)
    .refine((d) => /^[6-9]\d{9}$/.test(d), "That doesn't look like a 10-digit mobile number."),
  interest: z.enum(interestIds, { errorMap: () => ({ message: "Pick what you're looking for — you can change it on the call." }) }),
});

export const step2Schema = z.object({
  teamSize: z.enum(teamSizes, { errorMap: () => ({ message: "Roughly how many of you?" }) }),
  start: z.enum(startWhen, { errorMap: () => ({ message: "When would you like to start?" }) }),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("That email looks off — or leave it empty.").max(160).optional().or(z.literal("")),
  visitDate: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), "Pick a date from the calendar."),
});

export const formSchema = step1Schema.merge(step2Schema);
export type LeadForm = z.input<typeof formSchema>;

export const metaSchema = z.object({
  utm_source: z.string().max(200).optional(),
  utm_medium: z.string().max(200).optional(),
  utm_campaign: z.string().max(200).optional(),
  utm_term: z.string().max(200).optional(),
  utm_content: z.string().max(200).optional(),
  ref: z.string().max(200).optional(),
  pageUrl: z.string().max(2000).optional(),
  referrer: z.string().max(2000).optional(),
  device: z.enum(["mobile", "tablet", "desktop"]).optional(),
  clientTimestamp: z.string().max(64).optional(),
});

/** What the API accepts. `website` is the honeypot — humans never see it. */
export const leadRequestSchema = formSchema.extend({
  meta: metaSchema.default({}),
  website: z.string().max(200).optional(),
});
export type LeadRequest = z.input<typeof leadRequestSchema>;
