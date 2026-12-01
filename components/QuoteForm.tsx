"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Asterisk, CircleAlert, CircleCheck, Loader2, MapPin, Send } from "lucide-react";

import { useLang, usePick } from "@/lib/i18n";
import { LANES, LIMITS, PROVINCES, SITE_TYPES, validateQuote, type QuoteField, type QuoteInput } from "@/lib/quote";
import { cx } from "@/components/ui";

const EMPTY: QuoteInput = { name: "", phone: "", email: "", place: "", province: "", siteType: "", lanes: "", message: "", website: "" };

const ERRORS = {
  required: { km: "សូមបំពេញ", en: "Required" },
  too_long: { km: "វែងពេក", en: "Too long" },
  invalid:  { km: "មិនត្រឹមត្រូវ", en: "Not valid" },
};

const FIELD_ERRORS: Partial<Record<QuoteField, { km: string; en: string }>> = {
  phone: { km: "សូមបញ្ចូលលេខទូរស័ព្ទកម្ពុជា ឧ. 012 345 678", en: "Enter a Cambodian number, e.g. 012 345 678" },
  email: { km: "សូមបញ្ចូលអ៊ីមែលត្រឹមត្រូវ", en: "Enter a valid email" },
};

// Example answers shown in the empty fields, per product.
const HINTS = {
  parking: {
    place:   { km: "ឧ. ខុនដូ ABC ផ្លូវ ២៧១ ខណ្ឌមានជ័យ", en: "e.g. ABC Condo, Street 271, Mean Chey" },
    message: { km: "ឧ. មានរថយន្តប្រហែល ៣០០ គ្រឿងក្នុងមួយថ្ងៃ ចង់បង់ប្រាក់តាម KHQR", en: "e.g. about 300 cars a day, we want KHQR payment" },
  },
  truck: {
    place:   { km: "ឧ. ការដ្ឋានសំណង់ ផ្លូវជាតិលេខ ៤ ខេត្តកណ្ដាល", en: "e.g. construction site, National Road 4, Kandal" },
    message: { km: "ឧ. រថយន្តដឹកខ្សាច់ប្រហែល ៥០ ជើងក្នុងមួយថ្ងៃ ច្រកចូល និងចេញតែមួយ", en: "e.g. about 50 sand truck trips a day, one gate in and out" },
  },
  solar: {
    place:   { km: "ឧ. រោងចក្រ ABC ដំបូលសូឡា ខណ្ឌពោធិ៍សែនជ័យ", en: "e.g. ABC factory rooftop, Pou Senchey" },
    message: { km: "ឧ. ប្រព័ន្ធ 200 kW ប្រអប់បញ្ចូល ៦ មាន inverter ២", en: "e.g. 200 kW system, 6 combiner boxes, 2 inverters" },
  },
} as const;

// QuoteForm: a quotation request for a site in Cambodia, sent to the team on Telegram.
// product says which page it came from; siteType preselects the type of site.
export function QuoteForm({ product = "parking", siteType = "" }: { product?: "parking" | "truck" | "solar"; siteType?: string } = {}) {
  const pick                    = usePick();
  const { lang }                = useLang();
  const [q, setQ]               = useState<QuoteInput>({ ...EMPTY, siteType });
  const [errors, setErrors]     = useState<ReturnType<typeof validateQuote>>({});
  const [state, setState]       = useState<"idle" | "sending" | "sent" | "failed" | "limited">("idle");

  const set = (k: keyof QuoteInput) => (e: { target: { value: string } }) => {
    setQ((o) => ({ ...o, [k]: e.target.value }));
    if (errors[k as QuoteField]) setErrors((o) => ({ ...o, [k]: undefined }));
  };

  const errorText = (f: QuoteField) => {
    const code = errors[f];
    if (!code) return null;
    return pick(code === "invalid" && FIELD_ERRORS[f] ? FIELD_ERRORS[f]! : ERRORS[code]);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateQuote(q);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`quote-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setState("sending");
    try {
      const res  = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...q, lang, product }), signal: AbortSignal.timeout(20_000) });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) { setState("sent"); setQ({ ...EMPTY, siteType }); return; }
      if (res.status === 422 && body.fields) { setErrors(body.fields); setState("idle"); return; }
      setState(res.status === 429 ? "limited" : "failed");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-6">
        <CircleCheck className="size-8 text-green-600" aria-hidden />
        <h3 className="text-lg font-semibold text-ink">{pick({ km: "យើងបានទទួលសំណើរបស់អ្នក", en: "We have your request" })}</h3>
        <p className="text-sm text-muted">
          {pick({ km: "ក្រុមយើងនឹងទូរស័ព្ទ ឬផ្ញើអ៊ីមែលទៅអ្នកវិញ ក្នុងរយៈពេល ១ ថ្ងៃធ្វើការ ដើម្បីសួរអំពីទីតាំងរបស់អ្នក ហើយផ្ញើតម្លៃ។", en: "Our team will call or email you within one working day to ask about your site and send you a price." })}
        </p>
        <button type="button" onClick={() => setState("idle")} className="text-sm font-medium text-brand hover:underline">
          {pick({ km: "ផ្ញើសំណើមួយទៀត", en: "Send another request" })}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label={pick({ km: "ឈ្មោះ", en: "Your name" })} required error={errorText("name")}>
          <input id="quote-name" value={q.name} onChange={set("name")} maxLength={LIMITS.name} autoComplete="name" className={input(!!errors.name)} />
        </Field>
        <Field id="phone" label={pick({ km: "លេខទូរស័ព្ទ", en: "Phone number" })} required error={errorText("phone")}
               hint={pick({ km: "លេខកម្ពុជាប៉ុណ្ណោះ", en: "Cambodian numbers only" })}>
          <div className={cx("flex items-stretch overflow-hidden rounded-lg border bg-white focus-within:border-brand", errors.phone ? "border-red-400" : "border-line")}>
            <span className="flex items-center border-r border-line bg-wash px-3 text-sm text-muted">+855</span>
            <input id="quote-phone" value={q.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel-national" placeholder="012 345 678"
                   className="min-w-0 flex-1 px-3 py-2.5 text-sm outline-none" />
          </div>
        </Field>
        <Field id="email" label={pick({ km: "អ៊ីមែល", en: "Email" })} required error={errorText("email")}>
          <input id="quote-email" type="email" value={q.email} onChange={set("email")} maxLength={LIMITS.email} autoComplete="email" className={input(!!errors.email)} />
        </Field>
        <Field id="province" label={pick({ km: "ខេត្ត ឬរាជធានី", en: "Province" })} required error={errorText("province")}>
          <select id="quote-province" value={q.province} onChange={set("province")} className={input(!!errors.province)}>
            <option value="">{pick({ km: "ជ្រើសរើស", en: "Choose" })}</option>
            {PROVINCES.map((p) => <option key={p.code} value={p.code}>{pick(p.name)}</option>)}
          </select>
        </Field>
        <Field id="place" label={pick(product === "parking" ? { km: "ឈ្មោះ ឬអាសយដ្ឋានចំណត", en: "Parking place (name or address)" } : { km: "ឈ្មោះ ឬអាសយដ្ឋានទីតាំង", en: "Site (name or address)" })} required error={errorText("place")} wide>
          <div className={cx("flex items-stretch overflow-hidden rounded-lg border bg-white focus-within:border-brand", errors.place ? "border-red-400" : "border-line")}>
            <span className="flex items-center px-3 text-muted"><MapPin className="size-4" aria-hidden /></span>
            <input id="quote-place" value={q.place} onChange={set("place")} maxLength={LIMITS.place}
                   placeholder={pick(HINTS[product].place)}
                   className="min-w-0 flex-1 py-2.5 pr-3 text-sm outline-none" />
          </div>
        </Field>
        <Field id="siteType" label={pick({ km: "ប្រភេទទីតាំង", en: "Type of site" })} error={errorText("siteType")}>
          <select id="quote-siteType" value={q.siteType} onChange={set("siteType")} className={input(!!errors.siteType)}>
            <option value="">{pick({ km: "មិនកំណត់", en: "Not specified" })}</option>
            {SITE_TYPES.map((s) => <option key={s.code} value={s.code}>{pick(s.name)}</option>)}
          </select>
        </Field>
        <Field id="lanes" label={pick({ km: "ចំនួនច្រក", en: "Number of lanes" })} error={errorText("lanes")}>
          <select id="quote-lanes" value={q.lanes} onChange={set("lanes")} className={input(!!errors.lanes)}>
            <option value="">{pick({ km: "មិនកំណត់", en: "Not specified" })}</option>
            {LANES.map((l) => <option key={l.code} value={l.code}>{pick(l.name)}</option>)}
          </select>
        </Field>
        <Field id="message" label={pick({ km: "សារបន្ថែម", en: "Anything else" })} error={errorText("message")} wide>
          <textarea id="quote-message" value={q.message} onChange={set("message")} maxLength={LIMITS.message} rows={3}
                    placeholder={pick(HINTS[product].message)}
                    className={input(!!errors.message)} />
        </Field>

        {/* Honeypot: hidden from people and screen readers; bots fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Website<input tabIndex={-1} autoComplete="off" value={q.website} onChange={set("website")} /></label>
        </div>
      </div>

      {(state === "failed" || state === "limited") && (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          {state === "limited"
            ? pick({ km: "អ្នកបានផ្ញើសំណើច្រើនពេក។ សូមព្យាយាមម្តងទៀតក្រោយមួយម៉ោង ឬទូរស័ព្ទមកយើង។", en: "Too many requests from here. Try again in an hour, or call us." })
            : pick({ km: "មិនអាចផ្ញើបានទេពេលនេះ។ សូមព្យាយាមម្តងទៀត ឬទូរស័ព្ទមកយើង។", en: "Could not send it right now. Try again, or call us." })}
        </p>
      )}

      <div className="mt-5 flex flex-col-reverse items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs text-muted">
          {pick({ km: "យើងប្រើព័ត៌មាននេះតែដើម្បីទាក់ទងអ្នកអំពីតម្លៃប៉ុណ្ណោះ។ សម្រាប់ទីតាំងនៅកម្ពុជាប៉ុណ្ណោះ។", en: "We only use these details to contact you about the price. For sites in Cambodia only." })}
        </p>
        <button type="submit" disabled={state === "sending"}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-navy-600 disabled:opacity-70">
          {state === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
          {state === "sending" ? pick({ km: "កំពុងផ្ញើ", en: "Sending" }) : pick({ km: "ស្នើសុំតម្លៃ", en: "Request a quote" })}
        </button>
      </div>
    </form>
  );
}

function input(bad: boolean) {
  return cx("w-full rounded-lg border bg-white px-3 py-2.5 text-base outline-none sm:text-sm focus:border-brand", bad ? "border-red-400" : "border-line");
}

function Field({ id, label, required, error, hint, wide, children }: {
  id: string; label: string; required?: boolean; error?: string | null; hint?: string; wide?: boolean; children: ReactNode;
}) {
  const pick = usePick();
  return (
    <div className={cx("flex flex-col gap-1.5", wide && "sm:col-span-2")}>
      <label htmlFor={`quote-${id}`} className="text-sm font-medium text-ink">
        {label}
        {required
          ? <><Asterisk className="ml-0.5 inline size-3 -translate-y-1 text-red-600" aria-hidden /><span className="sr-only">{pick({ km: "(ចាំបាច់)", en: "(required)" })}</span></>
          : <span className="ml-1.5 text-xs font-normal text-muted">{pick({ km: "(ស្រេចចិត្ត)", en: "(optional)" })}</span>}
      </label>
      {children}
      {error ? <span className="text-xs text-red-600">{error}</span> : hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </div>
  );
}
