"use client";

import {
  Activity, Bell, CalendarClock, FileSpreadsheet, Gauge, LayoutGrid, Mail, Network, Phone, Presentation,
  ShieldAlert, Sun, Thermometer, TrendingUp, Users, WifiOff, Zap,
} from "lucide-react";

import { useLang, usePick } from "@/lib/i18n";
import { asset, small } from "@/lib/asset";
import { ButtonLink, Feature, Pill, Section, SectionHead, Stat } from "@/components/ui";
import { Walkthrough, type Step } from "@/components/Walkthrough";
import { QuoteForm } from "@/components/QuoteForm";
import { CONTACT } from "@/components/Footer";

type T = { km: string; en: string };

// Screens from the eRoxii Solar dashboard, run against a test roof of 16 strings in two combiner
// boxes with three days of readings, in Khmer and in English.
const DAY: Step[] = [
  {
    shot: "s-dashboard", image: "/solar/{lang}/dashboard.webp", icon: LayoutGrid,
    who:   { km: "ម្ចាស់ ឬវិស្វករ", en: "Owner or engineer" },
    title: { km: "ទិដ្ឋភាពរួមផ្ទាល់", en: "The whole roof, live" },
    body:  { km: "តង់ស្យុង អំពែរ ថាមពល និងសីតុណ្ហភាពនៃប្រព័ន្ធទាំងមូល ធ្វើបច្ចុប្បន្នភាពរៀងរាល់ប៉ុន្មានវិនាទី ជាមួយចំនួនខ្សែដែលដំណើរការ មានការព្រមាន ឬឈប់។", en: "Voltage, current, power and temperature for the whole system, updated every few seconds, with how many strings are running, warning or down." },
  },
  {
    shot: "s-boxes", image: "/solar/{lang}/boxes.webp", icon: ShieldAlert,
    who:   { km: "ប្រព័ន្ធ", en: "The system" },
    title: { km: "ខ្សែមួយខូច ឃើញភ្លាម", en: "One string fails, you see it at once" },
    body:  { km: "ខ្សែនីមួយៗក្នុងប្រអប់បញ្ចូលនីមួយៗ បង្ហាញអំពែររបស់វា។ ពេលហ្វុយហ្ស៊ីបខ្សែ 2.3 ដាច់ វាប្រែជាពណ៌ក្រហម ហើយផ្ទៃដំបូលបង្ហាញការព្រមាន។", en: "Every string in every combiner box shows its own current. When the fuse of string 2.3 blew, it turned red and the roof showed a warning." },
  },
  {
    shot: "s-circuit", image: "/solar/{lang}/circuit.webp", icon: Network,
    who:   { km: "វិស្វករ", en: "Engineer" },
    title: { km: "ផែនទីសៀគ្វី", en: "The circuit, drawn out" },
    body:  { km: "ផ្ទៃដំបូល ប្រអប់បញ្ចូល និង inverter ត្រូវបានគូរតាមការតភ្ជាប់ពិត ជាមួយតម្លៃផ្ទាល់លើផ្នែកនីមួយៗ។", en: "Roof sections, combiner boxes and the inverter drawn as they are wired, with live values on each part." },
  },
  {
    shot: "s-today", image: "/solar/{lang}/today.webp", icon: Sun,
    who:   { km: "ម្ចាស់", en: "Owner" },
    title: { km: "ថ្ងៃនេះ ម៉ោងម្តង", en: "Today, hour by hour" },
    body:  { km: "ក្រាហ្វថាមពល តង់ស្យុង អំពែរ និងសីតុណ្ហភាពពេញមួយថ្ងៃ ដែលឃើញពេលពពកឆ្លងកាត់ផង។", en: "Power, voltage, current and temperature across the day, down to the passing clouds." },
  },
  {
    shot: "s-week", image: "/solar/{lang}/week.webp", icon: TrendingUp,
    who:   { km: "ម្ចាស់", en: "Owner" },
    title: { km: "ប្រៀបធៀបថ្ងៃនីមួយៗ", en: "Day against day" },
    body:  { km: "មើល ៧ ឬ ៣០ ថ្ងៃចុងក្រោយ ដើម្បីឃើញថ្ងៃមានពពក ការធ្លាក់ចុះ ឬផ្ទាំងដែលត្រូវសម្អាត។", en: "Look back 7 or 30 days to spot cloudy days, slow decline or panels that need cleaning." },
  },
  {
    shot: "s-report", image: "/solar/{lang}/report.webp", icon: FileSpreadsheet,
    who:   { km: "ម្ចាស់ និងក្រុម", en: "Owner and team" },
    title: { km: "របាយការណ៍ប្រចាំថ្ងៃ", en: "The daily report" },
    body:  { km: "រៀងរាល់ល្ងាច របាយការណ៍ PDF និង Excel ជាមួយថាមពលដែលផលិតបាន និងក្រាហ្វ ត្រូវបានផ្ញើទៅក្រុម Telegram។", en: "Every evening a PDF and Excel report with the energy produced and the graphs goes to your Telegram group." },
  },
];

const FEATURES: { icon: typeof Zap; title: T; body: T }[] = [
  { icon: Activity,      title: { km: "តាមដានខ្សែនីមួយៗ", en: "Every string watched" },          body: { km: "អំពែររបស់ខ្សែនីមួយៗ មិនមែនតែសរុបទេ ដូច្នេះខ្សែខ្សោយមួយមិនលាក់ខ្លួន។", en: "Each string's own current, not just a total, so one weak string cannot hide." } },
  { icon: Bell,          title: { km: "ការព្រមានភ្លាមៗ", en: "Alarms at once" },                body: { km: "ហ្វុយហ្ស៊ីបដាច់ អំពែរទាប ឬខ្ពស់ពេក ត្រូវបានរាយការណ៍ភ្លាមៗ។", en: "A blown fuse, low or too-high current is flagged straight away." } },
  { icon: Gauge,         title: { km: "ថាមពល និងប្រសិទ្ធភាព", en: "Power and efficiency" },     body: { km: "ថាមពលសរុប ថាមពលដែលផលិតបាន (kWh) និងប្រសិទ្ធភាពធៀបនឹងសមត្ថភាពផ្ទាំង។", en: "Total power, energy produced (kWh) and efficiency against the rated capacity." } },
  { icon: Thermometer,   title: { km: "សីតុណ្ហភាព", en: "Temperature" },                       body: { km: "តាមដានកម្តៅក្នុងប្រអប់បញ្ចូល ព្រោះកម្តៅខ្លាំងកាត់បន្ថយផលិតកម្ម។", en: "Heat in the combiner boxes is tracked, as high heat cuts output." } },
  { icon: CalendarClock, title: { km: "របាយការណ៍តាមពេលកំណត់", en: "Scheduled reports" },       body: { km: "PDF និង Excel ជាមួយក្រាហ្វ ផ្ញើតាម Telegram តាមម៉ោងដែលអ្នកជ្រើស។", en: "PDF and Excel with graphs, sent to Telegram at the time you choose." } },
  { icon: WifiOff,       title: { km: "ដំណើរការនៅទីតាំង", en: "Runs on site" },               body: { km: "ឧបករណ៍តូចមួយនៅទីតាំង បន្តកត់ត្រា ទោះអ៊ីនធឺណិតដាច់ក៏ដោយ។", en: "A small device on site keeps recording when the internet is down." } },
  { icon: Users,         title: { km: "អ្នកប្រើ និងសិទ្ធិ", en: "Users and roles" },           body: { km: "ម្ចាស់ វិស្វករ និងអ្នកមើល ម្នាក់ៗមានសិទ្ធិផ្ទាល់ខ្លួន។", en: "Owner, engineer and viewer, each with their own rights." } },
  { icon: Zap,           title: { km: "ខ្មែរ និងអង់គ្លេស", en: "Khmer and English" },          body: { km: "ផ្ទាំងគ្រប់គ្រង និងរបាយការណ៍ ជាភាសាខ្មែរ ឬអង់គ្លេស។", en: "The dashboard and reports in Khmer or English." } },
];

const NEXT: { title: T; body: T }[] = [
  { title: { km: "យើងទាក់ទងអ្នក", en: "We contact you" },          body: { km: "ក្នុងរយៈពេល ១ ថ្ងៃធ្វើការ តាមទូរស័ព្ទ ឬអ៊ីមែល។", en: "Within one working day, by phone or email." } },
  { title: { km: "យើងមើលប្រព័ន្ធរបស់អ្នក", en: "We look at your system" }, body: { km: "ចំនួនខ្សែ ប្រអប់បញ្ចូល inverter និងអ៊ីនធឺណិតនៅទីតាំង។", en: "Number of strings, combiner boxes, the inverter and internet on site." } },
  { title: { km: "អ្នកទទួលបានតម្លៃ", en: "You get a price" },        body: { km: "តម្លៃច្បាស់លាស់សម្រាប់ឧបករណ៍ កម្មវិធី និងការដំឡើង។", en: "A clear price for the devices, software and installation." } },
];

export default function SolarPage() {
  const pick     = usePick();
  const { lang } = useLang();
  const hero     = asset(`/solar/${lang}/dashboard.webp`);

  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Pill icon={Sun}>{pick({ km: "តាមដានថាមពលពន្លឺព្រះអាទិត្យ", en: "Solar monitoring" })}</Pill>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-[2.5rem]">
              {pick({ km: "ដឹងថាផ្ទាំងសូឡានីមួយៗ ផលិតបានប៉ុន្មាន រៀងរាល់វិនាទី", en: "Know what every solar string produces, every second" })}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              {pick({
                km: "eRoxii Solar វាស់ខ្សែផ្ទាំងសូឡានីមួយៗ នៅក្នុងប្រអប់បញ្ចូល បង្ហាញថាមពលផ្ទាល់ ព្រមានភ្លាមៗពេលហ្វុយហ្ស៊ីបដាច់ ហើយផ្ញើរបាយការណ៍ប្រចាំថ្ងៃទៅ Telegram។",
                en: "eRoxii Solar measures every string in your combiner boxes, shows live power, warns you the moment a fuse blows and sends a daily report to Telegram.",
              })}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#quote" icon={Mail}>{pick({ km: "ស្នើសុំតម្លៃ", en: "Request a quote" })}</ButtonLink>
              <ButtonLink href="#day" icon={Presentation} variant="outline">{pick({ km: "មើលប្រព័ន្ធ", en: "See the system" })}</ButtonLink>
            </div>
          </div>
          <figure className="overflow-hidden rounded-xl border border-line bg-white shadow-lg shadow-slate-900/5">
            <img
              src={hero}
              srcSet={`${small(hero)} 960w, ${hero} 2160w`}
              sizes="(min-width: 1024px) 640px, 100vw"
              alt={pick({ km: "ផ្ទាំងគ្រប់គ្រង eRoxii Solar", en: "The eRoxii Solar dashboard" })}
              width={2160}
              height={1350}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="block aspect-[16/10] h-auto w-full bg-wash"
            />
          </figure>
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat icon={Activity}        label={pick({ km: "តាមដាន", en: "Watched" })}             value={pick({ km: "ខ្សែនីមួយៗ", en: "Every string" })} />
          <Stat icon={Zap}             label={pick({ km: "ធ្វើបច្ចុប្បន្នភាព", en: "Updates" })} value={pick({ km: "រៀងរាល់ ៥ វិនាទី", en: "Every 5 s" })} />
          <Stat icon={Bell}            label={pick({ km: "ការព្រមាន", en: "Alarms" })}           value={pick({ km: "ហ្វុយហ្ស៊ីប និងអំពែរ", en: "Fuse and current" })} />
          <Stat icon={FileSpreadsheet} label={pick({ km: "របាយការណ៍", en: "Reports" })}          value={pick({ km: "រាល់ថ្ងៃ តាម Telegram", en: "Daily, on Telegram" })} />
        </div>
      </Section>

      <Section id="day" wash>
        <SectionHead
          title={pick({ km: "មួយថ្ងៃនៃប្រព័ន្ធសូឡា", en: "A day on the roof" })}
          sub={pick({ km: "អេក្រង់ពិតពីផ្ទាំងគ្រប់គ្រង។ ស្លាយចាក់ដោយខ្លួនឯង ឬអូសដើម្បីប្តូរ។", en: "Real screens from the dashboard. The slides play by themselves; swipe or use the arrows to move." })}
        />
        <Walkthrough steps={DAY} />
      </Section>

      <Section id="features">
        <SectionHead title={pick({ km: "អ្វីដែលប្រព័ន្ធធ្វើ", en: "What the system does" })} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => <Feature key={f.title.en} icon={f.icon} title={pick(f.title)} body={pick(f.body)} />)}
        </div>
      </Section>

      <Section id="quote" wash>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-[1.75rem]">{pick({ km: "ស្នើសុំតម្លៃ", en: "Request a quote" })}</h2>
            <p className="mt-2 text-muted">
              {pick({ km: "ប្រាប់យើងពីប្រព័ន្ធសូឡារបស់អ្នក ហើយយើងនឹងផ្ញើតម្លៃសម្រាប់ឧបករណ៍ កម្មវិធី និងការដំឡើង។ សម្រាប់ទីតាំងនៅកម្ពុជាប៉ុណ្ណោះ។",
                     en: "Tell us about your solar system and we will send a price for the devices, software and installation. For sites in Cambodia only." })}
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
          <QuoteForm product="solar" />
        </div>
      </Section>
    </>
  );
}
