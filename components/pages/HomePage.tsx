"use client";

import { LocalLink as Link } from "@/components/LocalLink";
import {
  ArrowRight, BookOpen, Camera, ChartLine, ExternalLink, Gauge, Handshake, MapPin, Phone, Mail,
  ScanLine, ServerCog, SquareParking, Sun, Truck, Zap,
} from "lucide-react";

import { usePick } from "@/lib/i18n";
import { LiveShot } from "@/components/LiveShot";
import { ButtonLink, Card, IconTile, Pill, Section, SectionHead, Shot, Stat } from "@/components/ui";
import { CONTACT } from "@/components/Footer";
import { useShotSrc } from "@/components/Walkthrough";

const PRODUCTS = [
  {
    icon:  SquareParking,
    title: { km: "ប្រព័ន្ធចំណតរថយន្ត ALPR", en: "Parking ALPR" },
    body:  {
      km: "កាមេរ៉ាអានស្លាកលេខនៅច្រកចូល និងចេញ បើកច្រកឱ្យសមាជិក គិតថ្លៃភ្ញៀវ ហើយកត់ត្រាគ្រប់ប្រាក់រៀល និងគ្រប់វេនការងារ។ ដំណើរការនៅស្ថានីយ៍ ៨។",
      en: "Cameras read plates at the entry and exit, open for members, price visitors, and record every riel and every shift. Running at 8 stations.",
    },
    tags:  ["Plate reading", "Gate control", "KHQR"],
    links: [
      { href: "/parking#day", label: { km: "មើលប្រព័ន្ធ", en: "See the system" }, external: false },
      { href: "/parking#quote", label: { km: "ស្នើសុំតម្លៃ", en: "Request a quote" }, external: false },
    ],
  },
  {
    icon:  Truck,
    title: { km: "តាមដានរថយន្តដឹកខ្សាច់ និងថ្ម", en: "Truck monitoring" },
    body:  {
      km: "កាមេរ៉ាច្រើនតាមដានរថយន្តដឹកខ្សាច់ និងថ្មដែលចូលការដ្ឋាន អានស្លាកលេខ និងកត់ត្រាពេលចូល និងចេញ ជាមួយរបាយការណ៍ប្រចាំថ្ងៃ។",
      en: "Several cameras follow the sand and rock trucks entering a site, read their plates and log each entry and exit, with daily reports.",
    },
    tags:  ["Every camera", "Truck tracking", "Telegram"],
    links: [
      { href: "/truck", label: { km: "មើលលទ្ធផល", en: "See the results" }, external: false },
    ],
  },
  {
    icon:  Sun,
    title: { km: "តាមដានថាមពលពន្លឺព្រះអាទិត្យ", en: "Solar monitoring" },
    body:  {
      km: "វាស់ខ្សែផ្ទាំងសូឡានីមួយៗ បង្ហាញថាមពលផ្ទាល់ ព្រមានពេលហ្វុយហ្ស៊ីបដាច់ និងផ្ញើរបាយការណ៍ប្រចាំថ្ងៃទៅ Telegram។",
      en: "Measures every string of a solar system, shows live power, warns when a fuse blows and sends a daily report to Telegram.",
    },
    tags:  ["Every string", "Fuse alarms", "Daily reports"],
    links: [
      { href: "/solar#day", label: { km: "មើលប្រព័ន្ធ", en: "See the system" }, external: false },
      { href: "/solar#quote", label: { km: "ស្នើសុំតម្លៃ", en: "Request a quote" }, external: false },
    ],
  },
];

const STEPS = [
  {
    icon:  Camera,
    title: { km: "ថតរូប", en: "Capture" },
    body:  { km: "កាមេរ៉ានៅទីតាំងចាប់រូបភាពភ្លាមៗ ពេលយានយន្ត ឬឧបករណ៍ចាប់សញ្ញាមួយកើតឡើង។", en: "A camera on site grabs a frame the moment a vehicle or a sensor triggers it." },
  },
  {
    icon:  ScanLine,
    title: { km: "ស្គាល់ និងអាន", en: "Detect and read" },
    body:  { km: "ម៉ូដែល AI ដែលបង្វឹកលើទិន្នន័យកម្ពុជា រកស្លាកលេខ ហើយអានតួអក្សរ។", en: "AI models trained on Cambodian data find the plate and read its characters." },
  },
  {
    icon:  Zap,
    title: { km: "ធ្វើសកម្មភាព និងកត់ត្រា", en: "Act and record" },
    body:  { km: "ប្រព័ន្ធបើកច្រក ឬសួរបុគ្គលិក ហើយកត់ត្រាព្រឹត្តិការណ៍ទាំងអស់ទៅផ្ទាំងគ្រប់គ្រង។", en: "The system opens the gate or asks a person, and records every event on the dashboard." },
  },
];

export default function Home() {
  const pick = usePick();
  const src  = useShotSrc();

  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Pill icon={MapPin}>{pick({ km: "បង្កើតនៅភ្នំពេញ តាំងពីឆ្នាំ ២០២៤", en: "Built in Phnom Penh since 2024" })}</Pill>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-[2.6rem]">
              {pick({ km: "ហេដ្ឋារចនាសម្ព័ន្ធឆ្លាតវៃ សម្រាប់ការងារពិត", en: "Intelligent infrastructure for real work" })}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              {pick({
                km: "eRoxii បង្កើតប្រព័ន្ធ AI មើលឃើញ និងវេទិកា IoT ដែលកំពុងដំណើរការនៅកម្ពុជា ពីច្រកចំណតរថយន្ត ការដ្ឋានសំណង់ ដល់ប្រព័ន្ធថាមពលពន្លឺព្រះអាទិត្យ។",
                en: "eRoxii builds AI vision systems and IoT platforms that run in the field in Cambodia, from parking gates and construction sites to solar installations.",
              })}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/#products" icon={ArrowRight}>{pick({ km: "មើលផលិតផល", en: "See our products" })}</ButtonLink>
              <ButtonLink href="/parking" icon={SquareParking} variant="outline">{pick({ km: "ប្រព័ន្ធចំណត ALPR", en: "Parking ALPR" })}</ButtonLink>
            </div>
          </div>
          <LiveShot priority src={src("pay")} alt={pick({ km: "ផ្ទាំងបេឡាករ ប្រព័ន្ធចំណត eRoxii", en: "Cashier screen of the eRoxii parking system" })} />
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat icon={SquareParking} label={pick({ km: "ស្ថានីយ៍ចំណត ALPR", en: "Parking ALPR stations" })} value={pick({ km: "៨", en: "8" })} />
          <Stat icon={Truck} label={pick({ km: "ការដ្ឋានតាមដានរថយន្ត", en: "Truck monitoring sites" })} value={pick({ km: "១", en: "1" })} />
          <Stat icon={Sun} label={pick({ km: "ប្រព័ន្ធពន្លឺព្រះអាទិត្យ", en: "Solar sites monitored" })} value={pick({ km: "១", en: "1" })} />
          <Stat icon={Gauge} label={pick({ km: "ច្រកនៅតែដំណើរការ", en: "Gates keep working" })} value={pick({ km: "ទោះអ៊ីនធឺណិតដាច់", en: "Even offline" })} compact />
        </div>
      </Section>

      <Section id="products" wash>
        <SectionHead
          title={pick({ km: "ផលិតផល", en: "Products" })}
          sub={pick({ km: "ប្រព័ន្ធបីដែលកំពុងដំណើរការនៅទីតាំងពិត។", en: "Three systems running on real sites today." })}
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Card key={p.title.en} className="flex h-full flex-col">
              <IconTile icon={p.icon} />
              <h3 className="mt-4 text-lg font-semibold text-ink">{pick(p.title)}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{pick(p.body)}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{t}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4">
                {p.links.map((l) => l.external ? (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline">
                    {pick(l.label)}
                    <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                ) : (
                  <Link key={l.href} href={l.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline">
                    {pick(l.label)}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="how">
        <SectionHead
          title={pick({ km: "របៀបយើងធ្វើការ", en: "How we work" })}
          sub={pick({ km: "ផលិតផលរបស់យើងទាំងអស់ធ្វើតាមលំដាប់ដូចគ្នា នៅលើឧបករណ៍នៅទីតាំង។", en: "All our products follow the same sequence, on hardware at the site." })}
        />
        <ol className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title.en}>
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <IconTile icon={s.icon} />
                  <span className="text-sm text-muted">{pick({ km: `ជំហាន ${"១២៣"[i]}`, en: `Step ${i + 1}` })}</span>
                </div>
                <h3 className="mt-3 font-semibold text-ink">{pick(s.title)}</h3>
                <p className="mt-1.5 text-sm text-muted">{pick(s.body)}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section wash>
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold text-ink">{pick({ km: "សម្រាប់ប្រតិបត្តិករ និងដៃគូ", en: "For operators and partners" })}</h2>
            <p className="mt-3 max-w-xl text-muted">
              {pick({
                km: "ស្ថានីយ៍នីមួយៗក៏ជាប្រភពទិន្នន័យ។ ប្រតិបត្តិករចំណត អ្នកគ្រប់គ្រងអគារ និងវិនិយោគិន អាចមើលការកាន់កាប់ ចំណូល និងចលនារថយន្ត ពីស្ថានីយ៍ទាំងអស់។",
                en: "Every station is also a source of data. Parking operators, property managers and investors can follow occupancy, revenue and vehicle movement across all stations.",
              })}
            </p>
            <div className="mt-5">
              <ButtonLink href={`mailto:${CONTACT.emails[0]}`} icon={Handshake} external>
                {pick({ km: "និយាយអំពីភាពជាដៃគូ", en: "Talk to us about a partnership" })}
              </ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Stat icon={SquareParking} label={pick({ km: "ការកាន់កាប់", en: "Occupancy" })} value={pick({ km: "ផ្ទាល់", en: "Live" })} compact />
            <Stat icon={ChartLine} label={pick({ km: "ចំណូល", en: "Revenue" })} value={pick({ km: "តាមស្ថានីយ៍", en: "Per station" })} compact />
            <Stat icon={ServerCog} label={pick({ km: "ទីតាំង", en: "Sites" })} value={pick({ km: "ទូទាំងប្រទេស", en: "Nationwide" })} compact />
          </div>
        </div>
      </Section>

      <Section id="blog">
        <SectionHead title={pick({ km: "កំណត់ត្រាវិស្វកម្ម", en: "Engineering notes" })} />
        <a
          href="https://sokhengdin.dev/projects/building-a-production-smart-parking-system-from-gate-to-payment"
          target="_blank"
          rel="noreferrer"
          className="group block"
        >
          <Card className="flex flex-col gap-3 transition-colors group-hover:border-blue-200 sm:flex-row sm:items-start sm:gap-5">
            <IconTile icon={BookOpen} tone="violet" />
            <div className="flex-1">
              <p className="text-sm text-muted">{pick({ km: "ករណីសិក្សា ថ្ងៃទី ១៩ កុម្ភៈ ២០២៦", en: "Case study, 19 February 2026" })}</p>
              <h3 className="mt-1 text-lg font-semibold text-ink">
                {pick({ km: "ការកសាងប្រព័ន្ធចំណតឆ្លាតវៃ ពីច្រកដល់ការទូទាត់", en: "Building a production smart parking system, from gate to payment" })}
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                {pick({
                  km: "ពីការភ្ជាប់របាំងច្រក ដល់ការអានស្លាកលេខ ការទូទាត់ និងផ្ទាំងគ្រប់គ្រងផ្ទាល់។",
                  en: "From wiring the barrier to reading plates, taking payment and the live dashboard.",
                })}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
              {pick({ km: "អាន", en: "Read" })}
              <ExternalLink className="size-3.5" aria-hidden />
            </span>
          </Card>
        </a>
      </Section>

      <Section id="contact" wash>
        <SectionHead
          title={pick({ km: "ទំនាក់ទំនងយើង", en: "Contact us" })}
          sub={pick({ km: "ចង់ដំឡើងប្រព័ន្ធមួយនៅទីតាំងរបស់អ្នក ឬចង់ឃើញការបង្ហាញ? សរសេរ ឬទូរស័ព្ទមកយើង។", en: "Want a system at your site, or a demo first? Write or call us." })}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {CONTACT.emails.map((e) => (
            <a key={e} href={`mailto:${e}`} className="group">
              <Card className="flex items-center gap-3 transition-colors group-hover:border-blue-200">
                <IconTile icon={Mail} />
                <span className="break-all text-sm font-medium text-ink">{e}</span>
              </Card>
            </a>
          ))}
          <a href={CONTACT.phone.href} className="group">
            <Card className="flex items-center gap-3 transition-colors group-hover:border-blue-200">
              <IconTile icon={Phone} tone="green" />
              <span className="text-sm font-medium text-ink">{CONTACT.phone.label}</span>
            </Card>
          </a>
        </div>
      </Section>
    </>
  );
}
