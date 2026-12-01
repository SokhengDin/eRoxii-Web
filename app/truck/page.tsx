"use client";

import {
  Bell, Camera, CircleArrowDown, CircleArrowUp, Clock, Download, EyeOff, FileSpreadsheet, Hash, Images,
  Mail, Phone, Presentation, Printer, QrCode, ScanLine, Send, Truck, WifiOff,
} from "lucide-react";

import { usePick } from "@/lib/i18n";
import { asset, small } from "@/lib/asset";
import { ButtonLink, Feature, Pill, Section, SectionHead, Stat, cx } from "@/components/ui";
import { Walkthrough, type Step } from "@/components/Walkthrough";
import { QuoteForm } from "@/components/QuoteForm";
import { CONTACT } from "@/components/Footer";

type T = { km: string; en: string };

// Everything on this page comes from one real recording at a sand and rock site (11 June 2026,
// 09:00 to 09:20, three cameras). Plates are blurred in the pictures and the readings shown are
// made up (2XX-...), so no real plate is published.
const RECORDING_MIN = 19;

const COUNTS = { in: 4, out: 1, read: 5, trucks: 5 };

// A delivery, as slides.
const TRIP: Step[] = [
  {
    shot: "arrive", image: "/truck/arrive.webp", ratio: 16 / 9, icon: CircleArrowDown,
    who:   { km: "កាមេរ៉ាច្រកចូល", en: "Entry camera" },
    title: { km: "រថយន្តដឹកខ្សាច់មកដល់", en: "A sand truck arrives" },
    body:  { km: "កាមេរ៉ានៅច្រកចូលឃើញរថយន្ត ហើយចាប់ផ្តើមតាមដានវា ទោះវាឈប់ឱ្យគេត្រួតពិនិត្យក៏ដោយ។", en: "The entry camera sees the truck and starts following it, even while it stops to be checked." },
  },
  {
    shot: "follow", image: "/truck/hero.webp", ratio: 32 / 27, icon: Camera,
    who:   { km: "កាមេរ៉ាទាំងបី", en: "All three cameras" },
    title: { km: "កាមេរ៉ាទាំងអស់តាមដានរថយន្តតែមួយ", en: "Every camera follows the same truck" },
    body:  { km: "កាមេរ៉ាទិដ្ឋភាពរួម ច្រកចូល និងច្រកចេញ ដឹងថាជារថយន្តតែមួយ ដូច្នេះវាត្រូវបានរាប់តែម្តងក្នុងមួយជើងដឹក។", en: "The overview, entry and exit cameras know it is one truck, so it is counted once per trip." },
  },
  {
    shot: "read", image: "/truck/read.webp", ratio: 16 / 9, icon: ScanLine,
    who:   { km: "ប្រព័ន្ធ", en: "The system" },
    title: { km: "ស្លាកលេខត្រូវបានអាន", en: "The plate is read" },
    body:  { km: "ស្លាកលេខត្រូវបានអាន ហើយផ្ទៀងតាមទម្រង់ស្លាកលេខកម្ពុជា។ រូបថតត្រូវបានរក្សាទុកជាភស្តុតាង។", en: "The plate is read and checked against the Cambodian plate format. The photos are kept as proof." },
  },
  {
    shot: "leave", image: "/truck/leave.webp", ratio: 16 / 9, icon: CircleArrowUp,
    who:   { km: "កាមេរ៉ាច្រកចេញ", en: "Exit camera" },
    title: { km: "រថយន្តចាកចេញ", en: "The truck leaves" },
    body:  { km: "ពេលចេញ ជើងដឹកត្រូវបានបិទ។ ប្រព័ន្ធដឹងថារថយន្តនីមួយៗចូល និងចេញប៉ុន្មានដង។", en: "On the way out the trip is closed. The system knows how many times each truck came and went." },
  },
  {
    shot: "telegram", image: "/truck/telegram.webp", ratio: 600 / 995, icon: Send,
    who:   { km: "ក្រុម Telegram របស់ការដ្ឋាន", en: "The site's Telegram group" },
    title: { km: "ការជូនដំណឹងភ្លាមៗ", en: "An alert right away" },
    body:  { km: "ជើងដឹកនីមួយៗត្រូវបានផ្ញើទៅ Telegram ជាមួយរូបថត ម៉ោង ទិសដៅ និងចំនួនជើងដឹក។", en: "Each trip is posted to Telegram with photos, the time, the direction and the trip count." },
  },
  {
    shot: "report", image: "/truck/report.webp", ratio: 1920 / 930, icon: FileSpreadsheet,
    who:   { km: "ម្ចាស់ការដ្ឋាន", en: "The site owner" },
    title: { km: "របាយការណ៍ប្រចាំថ្ងៃ", en: "The daily report" },
    body:  { km: "រៀងរាល់ថ្ងៃ របាយការណ៍ Excel និង PDF រាប់ជើងដឹកតាមរថយន្តនីមួយៗ ជាមួយអក្សរខ្មែរ។", en: "Every day an Excel and PDF report counts the trips per truck, with Khmer text." },
  },
];

// Trucks caught in the recording (readings made up; the time is the camera's clock).
const CAUGHT: { image: string; lane: "in" | "out"; plate: string; time: string }[] = [
  { image: "/truck/arrive.webp", lane: "in",  plate: "2XX-0001", time: "09:00:17" },
  { image: "/truck/leave.webp",  lane: "out", plate: "2XX-0002", time: "09:11:59" },
  { image: "/truck/read.webp",   lane: "in",  plate: "2XX-0003", time: "09:16:24" },
  { image: "/truck/truck4.webp", lane: "in",  plate: "2XX-0004", time: "09:17:31" },
  { image: "/truck/truck5.webp", lane: "in",  plate: "2XX-0005", time: "09:19:21" },
];

const FEATURES: { icon: typeof Hash; title: T; body: T }[] = [
  { icon: Hash,            title: { km: "រាប់ជើងដឹក", en: "Trip counting" },                  body: { km: "រថយន្តនីមួយៗត្រូវបានរាប់តែម្តងក្នុងមួយជើងដឹក ទោះវាឈប់នៅច្រកក៏ដោយ។", en: "Each truck is counted once per trip, even when it stops at the gate." } },
  { icon: Images,          title: { km: "ភស្តុតាងជារូបថត", en: "Photo proof" },              body: { km: "រូបថតទិដ្ឋភាព និងស្លាកលេខ រក្សាទុកជាមួយជើងដឹកនីមួយៗ។", en: "Scene and plate photos are kept with every trip, to settle questions about deliveries." } },
  { icon: FileSpreadsheet, title: { km: "របាយការណ៍", en: "Reports" },                       body: { km: "របាយការណ៍ប្រចាំថ្ងៃតាមរថយន្ត ជា PDF និង Excel ជាមួយអក្សរខ្មែរ។", en: "Daily trip reports per truck in PDF and Excel, with Khmer text." } },
  { icon: Bell,            title: { km: "ការជូនដំណឹងតាម Telegram", en: "Telegram alerts" },  body: { km: "ជើងដឹកនីមួយៗអាចផ្ញើទៅក្រុម Telegram របស់ការដ្ឋាន ជាមួយរូបថត។", en: "Every trip can be posted to the site's Telegram group with photos." } },
  { icon: QrCode,          title: { km: "ប័ណ្ណដឹកជញ្ជូនមានកូដ QR", en: "Delivery tickets with QR" }, body: { km: "ម៉ាស៊ីនបោះពុម្ពនៅច្រក បោះពុម្ពប័ណ្ណដែលភ្ជាប់ទៅកំណត់ត្រាជើងដឹក។", en: "A printer at the gate prints a ticket that links to the trip record." } },
  { icon: WifiOff,         title: { km: "ដំណើរការនៅទីតាំង", en: "Runs on site" },          body: { km: "ដំណើរការលើកុំព្យូទ័រនៅការដ្ឋាន ទោះអ៊ីនធឺណិតដាច់ក៏ដោយ។", en: "Runs on a computer at the site, and keeps working when the internet is down." } },
];

const NEXT: { title: T; body: T }[] = [
  { title: { km: "យើងទាក់ទងអ្នក", en: "We contact you" },     body: { km: "ក្នុងរយៈពេល ១ ថ្ងៃធ្វើការ តាមទូរស័ព្ទ ឬអ៊ីមែល។", en: "Within one working day, by phone or email." } },
  { title: { km: "យើងមកមើលការដ្ឋាន", en: "We visit the site" }, body: { km: "យើងមើលច្រកចូល ច្រកចេញ ភ្លើង និងអ៊ីនធឺណិត។", en: "We look at the entrance, the exit, power and internet." } },
  { title: { km: "អ្នកទទួលបានតម្លៃ", en: "You get a price" },   body: { km: "តម្លៃច្បាស់លាស់សម្រាប់កាមេរ៉ា ម៉ាស៊ីនបោះពុម្ព កម្មវិធី និងការដំឡើង។", en: "A clear price for the cameras, printer, software and installation." } },
];

// Intrinsic sizes, so the page keeps its layout while pictures load.
const SIZES: Record<string, [number, number]> = {
  "/truck/hero.webp": [1280, 1080], "/truck/telegram.webp": [600, 995], "/truck/report.webp": [1600, 775],
};

function Pic({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [w, h] = SIZES[src] ?? [960, 540];
  return (
    <img
      src={asset(src)}
      srcSet={`${small(asset(src))} 960w, ${asset(src)} 1600w`}
      sizes="(min-width: 1024px) 560px, 100vw"
      alt={alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}

export default function TruckPage() {
  const pick = usePick();

  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Pill icon={Truck}>{pick({ km: "ថតនៅការដ្ឋានជាក់ស្តែង ថ្ងៃទី ១១ មិថុនា ២០២៦", en: "Recorded at a real site, 11 June 2026" })}</Pill>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-[2.5rem]">
              {pick({ km: "រាល់រថយន្តដឹកខ្សាច់ និងថ្ម ត្រូវបានរាប់ និងកត់ត្រាដោយស្វ័យប្រវត្តិ", en: "Every sand and rock truck, counted and logged" })}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              {pick({
                km: "កាមេរ៉ានៅច្រកចូល និងច្រកចេញការដ្ឋាន តាមដានរាល់រថយន្តដឹកខ្សាច់ ថ្ម ឬដី អានស្លាកលេខ ហើយកត់ត្រាជើងដឹកនីមួយៗជាមួយរូបថត។ អ្នកដឹងថាអ្នកណាដឹកចូល និងនៅពេលណា ដោយមិនចាំបាច់សៀវភៅកត់ត្រា។",
                en: "Cameras at the site entrance and exit follow every truck bringing sand, rock or soil, read its plate and log each trip with photos. You know who delivered and when, without a paper logbook.",
              })}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#quote" icon={Mail}>{pick({ km: "ស្នើសុំតម្លៃ", en: "Request a quote" })}</ButtonLink>
              <ButtonLink href="#trip" icon={Presentation} variant="outline">{pick({ km: "មើលរបៀបដំណើរការ", en: "See it work" })}</ButtonLink>
            </div>
          </div>
          <figure className="overflow-hidden rounded-xl border border-line bg-slate-900 shadow-lg shadow-slate-900/5">
            <Pic priority src="/truck/hero.webp" alt={pick({ km: "កាមេរ៉ាទាំងបីនៅការដ្ឋាន តាមដានរថយន្តដឹកខ្សាច់", en: "The three site cameras following a sand truck" })} className="block aspect-[32/27] w-full object-cover" />
          </figure>
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <p className="mb-3 text-sm text-muted">
          {pick({ km: `ក្នុងវីដេអូពិតរយៈពេល ${RECORDING_MIN} នាទី`, en: `In ${RECORDING_MIN} minutes of real footage` })}
        </p>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat icon={CircleArrowDown} label={pick({ km: "រថយន្តចូល", en: "Trucks in" })}           value={pick({ km: "៤", en: String(COUNTS.in) })} />
          <Stat icon={CircleArrowUp}   label={pick({ km: "រថយន្តចេញ", en: "Trucks out" })}          value={pick({ km: "១", en: String(COUNTS.out) })} />
          <Stat icon={ScanLine}        label={pick({ km: "ស្លាកលេខដែលអានបាន", en: "Plates read" })} value={pick({ km: "៥", en: String(COUNTS.read) })} />
          <Stat icon={Truck}           label={pick({ km: "រថយន្តផ្សេងៗគ្នា", en: "Different trucks" })} value={pick({ km: "៥", en: String(COUNTS.trucks) })} />
        </div>
      </Section>

      <Section id="trip" wash>
        <SectionHead
          title={pick({ km: "ជើងដឹកមួយ ពីច្រកចូល ដល់របាយការណ៍", en: "One delivery, from the gate to the report" })}
          sub={pick({ km: "រូបភាពពិតពីការដ្ឋាន។ ស្លាយចាក់ដោយខ្លួនឯង ឬអូសដើម្បីប្តូរ។", en: "Real pictures from the site. The slides play by themselves; swipe or use the arrows to move." })}
        />
        <Walkthrough steps={TRIP} />
      </Section>

      <Section id="results">
        <SectionHead
          title={pick({ km: "រថយន្តដែលប្រព័ន្ធបានចាប់", en: "Trucks it caught" })}
          sub={pick({ km: "រូបពីវីដេអូពិត ជាមួយពេលវេលារបស់កាមេរ៉ា។", en: "Pictures from the real recording, with the camera's clock." })}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAUGHT.map((c) => (
            <li key={c.plate}>
              <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
                <Pic src={c.image} alt={pick({ km: "រថយន្តដឹកនៅច្រក", en: "Truck at the gate" })} className="block aspect-video w-full object-cover" />
                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-xs text-muted">{pick({ km: "ស្លាកលេខ", en: "Plate" })}</p>
                    <p className="text-lg font-bold text-ink">{c.plate}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                                        c.lane === "in" ? "bg-green-50 text-green-700 ring-green-200" : "bg-blue-50 text-blue-700 ring-blue-200")}>
                      {c.lane === "in" ? <CircleArrowDown className="size-3.5" aria-hidden /> : <CircleArrowUp className="size-3.5" aria-hidden />}
                      {c.lane === "in" ? pick({ km: "ចូល", en: "In" }) : pick({ km: "ចេញ", en: "Out" })}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <Clock className="size-3.5" aria-hidden />
                      {c.time}
                    </span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-start gap-2 text-xs text-muted">
          <EyeOff className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {pick({
            km: "ស្លាកលេខត្រូវបានធ្វើឱ្យព្រិល ហើយលេខដែលបង្ហាញជាឧទាហរណ៍ (Demo) ដើម្បីការពារឯកជនភាពម្ចាស់រថយន្ត។",
            en: "Plates are blurred and the numbers shown are examples, to protect the truck owners' privacy.",
          })}
        </p>
      </Section>

      <Section id="reports" wash>
        <SectionHead
          title={pick({ km: "របាយការណ៍ និងការជូនដំណឹង", en: "Reports and alerts" })}
          sub={pick({ km: "អ្វីដែលម្ចាស់ការដ្ឋានទទួលបាន ពេលរថយន្តចូល និងចេញ និងរៀងរាល់ថ្ងៃ។", en: "What the site owner gets as trucks come and go, and every day." })}
        />
        <div className="grid items-start gap-5 lg:grid-cols-[1fr_1.4fr]">
          <figure className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            <Pic src="/truck/telegram.webp" alt={pick({ km: "ការជូនដំណឹងតាម Telegram", en: "Telegram alert" })} className="block h-auto w-full" />
            <figcaption className="flex items-center gap-2 border-t border-line px-4 py-3 text-sm font-medium text-ink">
              <Send className="size-4 text-brand" aria-hidden />
              {pick({ km: "ការជូនដំណឹងតាម Telegram ពីការដ្ឋាន", en: "A Telegram alert from the site" })}
            </figcaption>
          </figure>
          <div className="space-y-5">
            <figure className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
              <Pic src="/truck/report.webp" alt={pick({ km: "របាយការណ៍ប្រចាំថ្ងៃ", en: "Daily report" })} className="block h-auto w-full" />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
                <span className="flex items-center gap-2 text-sm font-medium text-ink">
                  <FileSpreadsheet className="size-4 text-green-700" aria-hidden />
                  {pick({ km: "របាយការណ៍ប្រចាំថ្ងៃ (Excel)", en: "Daily report (Excel)" })}
                </span>
                <a href={asset("/truck/sample-report.xlsx")} download="eroxii-sample-trip-report.xlsx"
                   className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-sm font-medium text-ink hover:bg-wash">
                  <Download className="size-4" aria-hidden />
                  {pick({ km: "ទាញយកគំរូ", en: "Download a sample" })}
                </a>
              </figcaption>
            </figure>
            <Feature icon={Printer} title={pick({ km: "ប័ណ្ណដឹកជញ្ជូននៅច្រក", en: "A ticket at the gate" })}
                     body={pick({ km: "អ្នកយាមអាចបោះពុម្ពប័ណ្ណដឹកជញ្ជូនដែលមានកូដ QR ឱ្យអ្នកបើកបរ។", en: "The guard can print a delivery ticket with a QR code for the driver." })} />
          </div>
        </div>
      </Section>

      <Section id="features">
        <SectionHead title={pick({ km: "អ្វីដែលប្រព័ន្ធធ្វើ", en: "What the system does" })} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => <Feature key={f.title.en} icon={f.icon} title={pick(f.title)} body={pick(f.body)} />)}
        </div>
      </Section>

      <Section id="quote" wash>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-[1.75rem]">{pick({ km: "ស្នើសុំតម្លៃ", en: "Request a quote" })}</h2>
            <p className="mt-2 text-muted">
              {pick({ km: "ប្រាប់យើងពីការដ្ឋានរបស់អ្នក ហើយយើងនឹងផ្ញើតម្លៃសម្រាប់កាមេរ៉ា ម៉ាស៊ីនបោះពុម្ព កម្មវិធី និងការដំឡើង។ សម្រាប់ទីតាំងនៅកម្ពុជាប៉ុណ្ណោះ។",
                     en: "Tell us about your site and we will send a price for the cameras, printer, software and installation. For sites in Cambodia only." })}
            </p>
            <ol className="mt-6 space-y-3">
              {NEXT.map((n, k) => (
                <li key={n.title.en} className="flex gap-3">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">{k + 1}</span>
                  <div>
                    <p className="font-semibold text-ink">{pick(n.title)}</p>
                    <p className="text-sm text-muted">{pick(n.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a href={CONTACT.phone.href} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline">
              <Phone className="size-4" aria-hidden />
              {pick({ km: "ឬទូរស័ព្ទមកយើង", en: "Or call us" })} {CONTACT.phone.label}
            </a>
          </div>
          <QuoteForm product="truck" siteType="site" />
        </div>
      </Section>
    </>
  );
}
