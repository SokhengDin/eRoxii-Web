"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BadgeCheck, Banknote, Camera, CarFront, CircleCheck, Cpu, Presentation, EyeOff, FileSpreadsheet,
  Fingerprint, Gauge, KeyRound, Languages, LogIn, Mail, PlugZap, QrCode, ReceiptText, Repeat2,
  Phone, ScanLine, SearchX, ShieldCheck, SquareParking, TicketX, UserCog, UserRound, Users, Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { usePick } from "@/lib/i18n";
import { ButtonLink, Card, Feature, IconTile, Pill, Section, SectionHead, Shot, Stat, cx } from "@/components/ui";
import { LiveShot } from "@/components/LiveShot";
import { PlateDemo } from "@/components/PlateDemo";
import { Walkthrough, useShotSrc, type Step } from "@/components/Walkthrough";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { QuoteForm } from "@/components/QuoteForm";
import { CONTACT } from "@/components/Footer";

type T = { km: string; en: string };

// The four roles of the system and what each one sees and may do (tested against the backend).
const ROLES: { key: string; icon: LucideIcon; name: T; shot: string; lead: T; can: T[] }[] = [
  {
    key:  "cashier",
    icon: Wallet,
    name: { km: "បេឡាករ", en: "Cashier" },
    shot: "pay",
    lead: { km: "រថយន្តដែលកំពុងចេញ មកលើអេក្រង់ ជាមួយរូបភាពចូល និងចេញ តម្លៃ និងប៊ូតុងបង់ប្រាក់។", en: "The car at the exit comes up with its entry and exit photos, the price and the pay buttons." },
    can:  [
      { km: "ទទួលប្រាក់រៀល ឬដុល្លារ ហើយគណនាប្រាក់អាប់ជារៀល", en: "Takes riel or dollars and works out the change in riel" },
      { km: "បង្ហាញ QR សម្រាប់បង់តាម KHQR", en: "Shows a QR code for KHQR payment" },
      { km: "ដោះស្រាយសំបុត្របាត់ និងរថយន្តគ្មានការចូល", en: "Handles lost tickets and cars with no entry record" },
      { km: "លក់ និងបន្តការជាវប្រចាំខែ", en: "Sells and renews monthly subscriptions" },
      { km: "រាប់ប្រាក់ក្នុងថតដោយមិនដឹងចំនួនដែលគួរមាន (Blind count)", en: "Counts the drawer without seeing what it should hold" },
    ],
  },
  {
    key:  "security",
    icon: ShieldCheck,
    name: { km: "សន្តិសុខ", en: "Security" },
    shot: "guard",
    lead: { km: "មើលរថយន្ត និងច្រក ដោយមិនឃើញប្រាក់ ហើយមិនអាចទទួលប្រាក់បាន។", en: "Watches the cars and gates, never sees an amount and cannot take money." },
    can:  [
      { km: "មើលរថយន្តចូល ចេញ និងចតនៅខាងក្នុង", en: "Sees cars coming in, going out and parked" },
      { km: "បញ្ជាក់ស្លាកលេខដែលកាមេរ៉ាអានមិនច្បាស់", en: "Confirms a plate the camera could not read clearly" },
      { km: "រកឃើញរថយន្តនៅច្រកចេញតាមស្លាកលេខ", en: "Finds a car at the exit by its plate" },
      { km: "ចំនួនប្រាក់ត្រូវបានលាក់នៅគ្រប់កន្លែង", en: "Amounts are hidden everywhere on their screens" },
    ],
  },
  {
    key:  "manager",
    icon: UserCog,
    name: { km: "អ្នកគ្រប់គ្រង", en: "Manager" },
    shot: "review",
    lead: { km: "ពិនិត្យករណីពិសេសទាំងអស់ ជាមួយរូបភាព ហើយទទួលយក ឬមិនយល់ព្រម។", en: "Reviews every unusual case with its photos, then accepts or disputes it." },
    can:  [
      { km: "កែតម្លៃ ជាមួយមូលហេតុដែលត្រូវកត់ត្រា", en: "Changes a price, with a reason that is recorded" },
      { km: "កែស្លាកលេខដែលអានខុស និងបិទការចតចាស់", en: "Corrects misread plates and closes stale sessions" },
      { km: "បញ្ចូលរថយន្តដែលចូលពេលប្រព័ន្ធដាច់", en: "Enters cars that came in during an outage" },
      { km: "មើលវេនការងារ ប្រាក់ក្នុងថត និងប្រាក់ខែបុគ្គលិកទាំងអស់", en: "Sees every shift, cash drawer and payroll" },
      { km: "ចូលប្រព័ន្ធដោយលេខកូដពីរជាន់ (2FA)", en: "Signs in with a two-factor code" },
    ],
  },
  {
    key:  "owner",
    icon: KeyRound,
    name: { km: "ម្ចាស់", en: "Owner" },
    shot: "reports",
    lead: { km: "របាយការណ៍ចំណូល ការចត និងបុគ្គលិក ជា PDF ឬ Excel ផ្ញើតាម Telegram តាមពេលកំណត់។", en: "Revenue, parking and staff reports as PDF or Excel, sent to Telegram on a schedule." },
    can:  [
      { km: "របាយការណ៍ ១៦ ប្រភេទ ពីចំណូលដល់ប្រាក់ខែ", en: "16 reports, from revenue to salaries" },
      { km: "កំណត់តួនាទី និងសិទ្ធិរបស់បុគ្គលិកម្នាក់ៗ", en: "Sets each staff member's role and permissions" },
      { km: "កំណត់តម្លៃ គោលការណ៍ច្រក និងគម្រោងជាវ", en: "Sets tariffs, gate rules and subscription plans" },
      { km: "មើលប្រវត្តិសកម្មភាពដែលមិនអាចកែប្រែបាន", en: "Reads an activity log that cannot be altered" },
    ],
  },
];

// One day at the gate, in the order it happened, each with the screen it produced.
const DAY: Step[] = [
  { shot: "login",       icon: LogIn,       who: { km: "បុគ្គលិកទាំងអស់", en: "Everyone" },  title: { km: "ចូលប្រព័ន្ធ", en: "Sign in" },
    body: { km: "បុគ្គលិកម្នាក់ៗចូលដោយគណនីរបស់ខ្លួន។ អ្នកគ្រប់គ្រង និងម្ចាស់ត្រូវការលេខកូដពីរជាន់ (2FA) ផងដែរ។", en: "Each person signs in with their own account. Managers and the owner also enter a two-factor code." } },
  { shot: "guard",       icon: ShieldCheck, who: { km: "សន្តិសុខ", en: "Security" },          title: { km: "រថយន្តមកដល់ច្រកចេញ", en: "A car reaches the exit" },
    body: { km: "សន្តិសុខឃើញរូបភាពពេលចូល និងចេញ ប៉ុន្តែមិនឃើញតម្លៃ។ ច្រកបើកតែពេលបេឡាករទទួលប្រាក់រួច។", en: "Security sees the entry and exit photos but no price. The gate opens only once the cashier has been paid." } },
  { shot: "pay",         icon: Wallet,      who: { km: "បេឡាករ", en: "Cashier" },             title: { km: "បេឡាករទទួលប្រាក់", en: "The cashier takes the money" },
    body: { km: "តម្លៃគិតតាមម៉ោង។ បេឡាករជ្រើសរៀល ដុល្លារ ឬ KHQR ហើយប្រព័ន្ធគណនាប្រាក់អាប់។", en: "The price follows the tariff. The cashier picks riel, dollars or KHQR and the system works out the change." } },
  { shot: "paid",        icon: CircleCheck, who: { km: "បេឡាករ", en: "Cashier" },             title: { km: "ច្រកបើក", en: "The gate opens" },
    body: { km: "ពេលបង់រួច ប្រព័ន្ធបញ្ជាឱ្យច្រកបើក ហើយការចតត្រូវបានបិទ។", en: "Once paid, the system tells the gate to open and the session is closed." } },
  { shot: "noentry",     icon: SearchX,     who: { km: "បេឡាករ", en: "Cashier" },             title: { km: "រថយន្តគ្មានកំណត់ត្រាចូល", en: "A car with no entry record" },
    body: { km: "ប្រព័ន្ធបង្ហាញរថយន្តស្រដៀងៗដែលទើបចូល និងតម្លៃ ២៤ ម៉ោងដែលស្នើ។ ករណីនេះទៅអ្នកគ្រប់គ្រងពិនិត្យ។", en: "The system shows similar recent entries and the suggested 24-hour price. The case goes to a manager for review." } },
  { shot: "review",      icon: BadgeCheck,  who: { km: "អ្នកគ្រប់គ្រង", en: "Manager" },      title: { km: "អ្នកគ្រប់គ្រងពិនិត្យករណី", en: "The manager reviews the cases" },
    body: { km: "ករណីពិសេសនីមួយៗមានរូបភាព ឈ្មោះបុគ្គលិក និងមូលហេតុ។ អ្នកគ្រប់គ្រងទទួលយក ឬមិនយល់ព្រម។", en: "Each unusual case comes with its photos, the staff member and the reason. The manager accepts or disputes it." } },
  { shot: "blind",       icon: Wallet,      who: { km: "បេឡាករ", en: "Cashier" },             title: { km: "រាប់ប្រាក់ចុងវេន", en: "Counting the drawer" },
    body: { km: "បេឡាកររាប់ប្រាក់ក្នុងថត ដោយមិនឃើញចំនួនដែលគួរមាន។", en: "The cashier counts the drawer without seeing what it should hold." } },
  { shot: "blindresult", icon: ReceiptText, who: { km: "បេឡាករ", en: "Cashier" },             title: { km: "ភាពខុសគ្នាបន្ទាប់ពីបិទវេន", en: "The difference, after closing" },
    body: { km: "បន្ទាប់ពីបិទវេនទើបបង្ហាញ។ នៅទីនេះខ្វះ ៥០០ រៀល ហើយវាត្រូវបានកត់ត្រា។", en: "It shows only once the shift is closed. Here the drawer is 500 riel short, and that is recorded." } },
  { shot: "payroll",     icon: Users,       who: { km: "អ្នកគ្រប់គ្រង", en: "Manager" },      title: { km: "ប្រាក់ខែពីវេនពិត", en: "Payroll from real shifts" },
    body: { km: "ម៉ោង និងប្រាក់ខែគណនាពីវេនការងារ ហើយបង្ហាញបុគ្គលិកដែលមិនទាន់មានអត្រាប្រាក់ខែ។", en: "Hours and pay come from the shifts worked, and staff without an hourly rate are flagged." } },
  { shot: "reports",     icon: FileSpreadsheet, who: { km: "ម្ចាស់", en: "Owner" },           title: { km: "ម្ចាស់អានរបាយការណ៍", en: "The owner reads the reports" },
    body: { km: "ចំណូលតាមថ្ងៃ តាមច្រក និងតាមវិធីបង់ប្រាក់ ជា PDF ឬ Excel ផ្ញើតាម Telegram។", en: "Revenue by day, by gate and by payment method, as PDF or Excel, sent to Telegram." } },
];

const MORE: GalleryItem[] = [
  { shot: "plates",    title: { km: "ស្លាកលេខ", en: "Plates" },               body: { km: "រថយន្តចូល ចេញ និងកំពុងចត ជាមួយស្ថានភាពច្បាស់លាស់។", en: "Cars in, out and parked, with how each visit ended." } },
  { shot: "shifts",    title: { km: "វេនការងារ", en: "Shifts" },              body: { km: "វេននីមួយៗ ម៉ោងចាប់ផ្តើម និងបញ្ចប់ និងចំនួនដែលខ្វះ ឬលើស។", en: "Every shift, its start and end, and any short or over cash." } },
  { shot: "tariffs",   title: { km: "តម្លៃ", en: "Tariffs" },                 body: { km: "តម្លៃតាមម៉ោង តាមប្រភេទយានយន្ត និងតាមច្រក។", en: "Prices by the hour, by vehicle type and by gate." } },
  { shot: "customers", title: { km: "អតិថិជន", en: "Customers" },             body: { km: "សមាជិក រថយន្ត និងការជាវប្រចាំខែរបស់ពួកគេ។", en: "Members, their vehicles and their monthly subscriptions." } },
  { shot: "stations",  title: { km: "ស្ថានីយ៍ និងឧបករណ៍", en: "Stations and devices" }, body: { km: "ច្រក កាមេរ៉ា និងម៉ាស៊ីនបោះពុម្ព ជាមួយស្ថានភាពផ្ទាល់។", en: "Gates, cameras and printers, with their live status." } },
  { shot: "login",     title: { km: "ចូលប្រព័ន្ធ", en: "Sign in" },           body: { km: "ខ្មែរ ឬអង់គ្លេស ជ្រើសបាននៅលើអេក្រង់ចូល។", en: "Khmer or English, chosen on the sign-in screen." } },
];

// What happens after a quotation request, in order.
const NEXT = [
  { title: { km: "យើងទាក់ទងអ្នក", en: "We contact you" },         body: { km: "ក្នុងរយៈពេល ១ ថ្ងៃធ្វើការ តាមទូរស័ព្ទ ឬអ៊ីមែល។", en: "Within one working day, by phone or email." } },
  { title: { km: "យើងមកមើលទីតាំង", en: "We visit the site" },      body: { km: "ពិនិត្យច្រក ចំនួនរថយន្ត ភ្លើង និងអ៊ីនធឺណិត។", en: "We look at the lanes, the traffic, power and internet." } },
  { title: { km: "អ្នកទទួលបានតម្លៃ", en: "You get a price" },     body: { km: "តម្លៃច្បាស់លាស់សម្រាប់ឧបករណ៍ កម្មវិធី ការដំឡើង និងការបង្ហាត់។", en: "A clear price for hardware, software, installation and training." } },
];

const CASES = [
  { icon: SearchX,  title: { km: "រថយន្តចេញ ដោយគ្មានការចូល", en: "A car leaves with no entry record" }, body: { km: "បេឡាករឃើញតម្លៃ ២៤ ម៉ោងដែលស្នើ។ ការគិតតិចជាងនេះ ត្រូវការអ្នកគ្រប់គ្រង។", en: "The cashier sees the suggested 24-hour price. Charging less needs a manager." } },
  { icon: Repeat2,  title: { km: "រថយន្តចូលពីរដង", en: "A car enters twice" },                body: { km: "ការចតចាស់បិទដោយគ្មានការគិតថ្លៃ ហើយករណីនេះផ្ញើទៅឱ្យពិនិត្យ។", en: "The old session closes with no charge and the case goes to review." } },
  { icon: TicketX,  title: { km: "សំបុត្របាត់", en: "A lost ticket" },                       body: { km: "បេឡាកររកការចតតាមស្លាកលេខ ហើយតម្លៃគិតឡើងវិញ។", en: "The cashier finds the session by plate and the price is worked out again." } },
  { icon: ScanLine, title: { km: "ស្លាកលេខអានមិនច្បាស់", en: "An unclear plate" },          body: { km: "រថយន្តរង់ចាំរហូតដល់បុគ្គលិកបញ្ជាក់ស្លាកលេខ ហើយការកែត្រូវបានកត់ត្រា។", en: "The car waits until staff confirm the plate, and the correction is recorded." } },
  { icon: PlugZap,  title: { km: "ប្រព័ន្ធដាច់ភ្លើង", en: "A power cut" },                  body: { km: "អ្នកគ្រប់គ្រងបញ្ចូលរថយន្តដែលបានចូលក្រោយមក។ រថយន្តដែលនៅខាងក្នុងរួចហើយមិនអាចបញ្ចូលម្តងទៀតបានទេ។", en: "A manager enters the cars that came in afterwards. A car already inside cannot be entered twice." } },
  { icon: CarFront, title: { km: "រថយន្តដូចគ្នាអានម្តងទៀតភ្លាមៗ", en: "The same car read again at once" }, body: { km: "ការអានទីពីរត្រូវបានមិនអើពើ ដូច្នេះមិនមានការចតស្ទួន។", en: "The second read is ignored, so no duplicate session is made." } },
];

const CONTROLS = [
  { icon: Wallet,          title: { km: "រាប់ប្រាក់ដោយមិនដឹងចំនួន", en: "Blind cash count" },              body: { km: "បេឡាកររាប់ប្រាក់មុន ហើយឃើញភាពខុសគ្នាក្រោយបិទវេន ដូច្នេះប្រាក់ខ្វះមិនអាចលាក់បាន។", en: "Cashiers count first and see the difference after closing the shift, so a short drawer cannot be hidden." } },
  { icon: EyeOff,          title: { km: "សន្តិសុខមិនឃើញប្រាក់", en: "Security never sees money" },       body: { km: "ចំនួនប្រាក់ត្រូវបានដកចេញពីអេក្រង់ និងសារផ្ទាល់ទាំងអស់របស់ពួកគេ។", en: "Amounts are removed from their screens and from every live message they receive." } },
  { icon: BadgeCheck,      title: { km: "ការកែតម្លៃត្រូវពិនិត្យ", en: "Every price change reviewed" },   body: { km: "តម្លៃទាប ការបើកច្រកដោយដៃ និងសំបុត្របាត់ ចូលក្នុងបញ្ជីឱ្យអ្នកគ្រប់គ្រងពិនិត្យ។", en: "Discounts, manual gate opens and lost tickets land in a list for a manager to review." } },
  { icon: Fingerprint,     title: { km: "ប្រវត្តិមិនអាចកែប្រែ", en: "A log that cannot be altered" },  body: { km: "សកម្មភាពនីមួយៗភ្ជាប់ជាខ្សែសង្វាក់ ការកែប្រែណាមួយនឹងត្រូវរកឃើញ។", en: "Each action is chained to the previous one, so any tampering shows." } },
  { icon: Users,           title: { km: "សិទ្ធិតាមតួនាទី", en: "Permissions by role" },                 body: { km: "បុគ្គលិកម្នាក់ៗឃើញតែការងាររបស់ខ្លួន។ អ្នកគ្រប់គ្រងមិនអាចយកគណនីម្ចាស់ ឬដំឡើងប្រាក់ខែខ្លួនឯងបានទេ។", en: "Each person sees only their own job. A manager cannot take over the owner's account or raise their own pay." } },
  { icon: UserRound,       title: { km: "បុគ្គលិកឃើញប្រាក់ខែខ្លួន", en: "Staff see their own pay" },     body: { km: "ម៉ោងធ្វើការ និងប្រាក់ខែគណនាពីវេនការងារពិត។", en: "Hours and pay are worked out from the real shifts." } },
];

const PIPELINE = [
  { icon: Camera,     title: { km: "កាមេរ៉ា", en: "Camera" },                  body: { km: "ចាប់រូបភាពពេលរថយន្តមកដល់ច្រក។", en: "Grabs frames when a car reaches the gate." } },
  { icon: ScanLine,   title: { km: "រកស្លាកលេខ", en: "Find the plate" },        body: { km: "ម៉ូដែល YOLO ដែលបង្វឹកលើស្លាកលេខកម្ពុជា (mAP50 0.943)។", en: "A YOLO model trained on Cambodian plates (mAP50 0.943)." } },
  { icon: Languages,  title: { km: "អានតួអក្សរ", en: "Read the text" },         body: { km: "OCR អានស្លាកលេខខ្មែរ និងអង់គ្លេស ហើយផ្ទៀងជាមួយស្លាកលេខដែលស្គាល់។", en: "OCR reads Khmer and English plates and checks them against known plates." } },
  { icon: LogIn,      title: { km: "ច្រកបើក", en: "Open the gate" },             body: { km: "ម៉ាស៊ីនមេសម្រេច ហើយបញ្ជាឱ្យ Relay បើកច្រក។", en: "The server decides and tells the relay to open the gate." } },
];

export default function Parking() {
  const pick              = usePick();
  const src               = useShotSrc();
  const [role, setRole]   = useState(ROLES[0].key);
  const current           = ROLES.find((r) => r.key === role) ?? ROLES[0];

  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Pill icon={SquareParking}>{pick({ km: "ប្រព័ន្ធចំណត ALPR ដំណើរការនៅស្ថានីយ៍ ៨", en: "Parking ALPR running at 8 stations" })}</Pill>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-[2.5rem]">
              {pick({ km: "រថយន្តចូល និងចេញ អាន គិតថ្លៃ និងកត់ត្រាដោយស្វ័យប្រវត្តិ", en: "Every car in and out, read, priced and recorded" })}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              {pick({
                km: "eRoxii ALPR អានស្លាកលេខកម្ពុជានៅច្រករបស់អ្នក បើកឱ្យសមាជិក គិតថ្លៃភ្ញៀវ ហើយធ្វើឱ្យគ្រប់ប្រាក់រៀល និងគ្រប់វេនការងារ មានកំណត់ត្រាច្បាស់លាស់។",
                en: "eRoxii ALPR reads Cambodian plates at your gates, opens for members, prices visitors, and keeps every riel and every shift accounted for.",
              })}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#quote" icon={Mail}>{pick({ km: "ស្នើសុំតម្លៃ", en: "Request a quote" })}</ButtonLink>
              <ButtonLink href="#day" icon={Presentation} variant="outline">
                {pick({ km: "មើលប្រព័ន្ធ", en: "See the system" })}
              </ButtonLink>
            </div>
          </div>
          <LiveShot priority src={src("pay")} alt={pick({ km: "អេក្រង់បេឡាករ ពេលរថយន្តកំពុងបង់ប្រាក់", en: "Cashier screen while a car pays at the exit" })} />
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat icon={SquareParking} label={pick({ km: "ស្ថានីយ៍កំពុងដំណើរការ", en: "Stations running" })} value={pick({ km: "៨+", en: "8+" })} />
          <Stat icon={Gauge} label={pick({ km: "ភាពត្រឹមត្រូវរកស្លាកលេខ (mAP50)", en: "Plate detection (mAP50)" })} value="0.943" />
          <Stat icon={Languages} label={pick({ km: "ស្លាកលេខ", en: "Plates read" })} value={pick({ km: "ខ្មែរ និងអង់គ្លេស", en: "Khmer and English" })} />
          <Stat icon={QrCode} label={pick({ km: "ការបង់ប្រាក់", en: "Payment" })} value={pick({ km: "រៀល ដុល្លារ KHQR", en: "Riel, dollars, KHQR" })} />
        </div>
      </Section>

      <Section id="day" wash>
        <SectionHead
          title={pick({ km: "មួយថ្ងៃនៅច្រកចំណត", en: "A day at the gate" })}
          sub={pick({ km: "អេក្រង់ពិតពីការសាកល្បងមួយថ្ងៃពេញ ពីការចូលប្រព័ន្ធ ដល់របាយការណ៍របស់ម្ចាស់។ ស្លាយចាក់ដោយខ្លួនឯង ឬអូសដើម្បីប្តូរ។", en: "Real screens from one full day we walked through, from signing in to the owner's reports. The slides play by themselves; swipe or use the arrows to move." })}
        />
        <Walkthrough steps={DAY} />
      </Section>

      <Section id="roles">
        <SectionHead
          title={pick({ km: "ម្នាក់ៗឃើញតែការងាររបស់ខ្លួន", en: "Each person sees only their job" })}
          sub={pick({ km: "អេក្រង់ពិតពីប្រព័ន្ធ។ ជ្រើសតួនាទីមួយ ដើម្បីមើលអ្វីដែលពួកគេឃើញ និងអាចធ្វើបាន។", en: "Real screens from the system. Pick a role to see what it shows and allows." })}
        />
        <div role="tablist" aria-label={pick({ km: "តួនាទី", en: "Roles" })} className="mb-5 grid grid-cols-2 gap-1 rounded-xl border border-line bg-wash p-1 sm:inline-grid sm:grid-cols-4">
          {ROLES.map((r) => (
            <button
              key={r.key}
              type="button"
              role="tab"
              aria-selected={r.key === role}
              onClick={() => setRole(r.key)}
              className={cx(
                "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm transition-colors",
                r.key === role ? "bg-white font-semibold text-ink shadow-sm" : "text-muted hover:text-ink",
              )}
            >
              <r.icon className="size-4" aria-hidden />
              {pick(r.name)}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          {current.shot === "pay"
            ? <LiveShot src={src(current.shot)} alt={pick(current.name)} />
            : <Shot src={src(current.shot)} alt={pick(current.name)} />}
          <Card>
            <div className="flex items-center gap-3">
              <IconTile icon={current.icon} />
              <h3 className="text-lg font-semibold text-ink">{pick(current.name)}</h3>
            </div>
            <p className="mt-3 text-sm text-muted">{pick(current.lead)}</p>
            <ul className="mt-4 space-y-2.5">
              {current.can.map((c) => (
                <li key={c.en} className="flex gap-2.5 text-sm text-ink">
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-green-600" aria-hidden />
                  {pick(c)}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section id="cases" wash>
        <SectionHead
          title={pick({ km: "ករណីពិបាក ដែលប្រព័ន្ធដោះស្រាយ", en: "The hard cases, handled" })}
          sub={pick({ km: "ករណីទាំងនេះយើងបានសាកល្បងរួចហើយលើប្រព័ន្ធពិត។", en: "Each of these was tested on the real system." })}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((c) => <Feature key={c.title.en} icon={c.icon} title={pick(c.title)} body={pick(c.body)} tone="amber" />)}
        </div>
      </Section>

      <Section id="controls">
        <SectionHead
          title={pick({ km: "សាងសង់សម្រាប់ការកាន់សាច់ប្រាក់", en: "Built for people who handle cash" })}
          sub={pick({ km: "យើងបានសាកល្បងប្រព័ន្ធ ដូចជាបុគ្គលិកមិនស្មោះត្រង់ ហើយបិទគ្រប់ចន្លោះដែលរកឃើញ។", en: "We tested the system the way a dishonest employee would, and closed every gap we found." })}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONTROLS.map((c) => <Feature key={c.title.en} icon={c.icon} title={pick(c.title)} body={pick(c.body)} tone="green" />)}
        </div>
      </Section>

      <Section id="ai" wash>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHead
              title={pick({ km: "AI ដែលស្គាល់ស្លាកលេខកម្ពុជា", en: "AI that knows Cambodian plates" })}
              sub={pick({
                km: "ម៉ូដែលរបស់យើងបង្វឹកលើស្លាកលេខកម្ពុជា ហើយដំណើរការលើកុំព្យូទ័រនៅស្ថានីយ៍ សូម្បីតែកាតក្រាហ្វិកចាស់ GTX 1050 Ti (ONNX)។",
                en: "Our models are trained on Cambodian plates and run on the station's own computer, even on an older GTX 1050 Ti graphics card (ONNX).",
              })}
            />
            <ol className="space-y-3">
              {PIPELINE.map((p, i) => (
                <li key={p.title.en}>
                  <Card className="flex gap-3">
                    <IconTile icon={p.icon} />
                    <div>
                      <h3 className="font-semibold text-ink">
                        <span className="mr-2 text-sm font-normal text-muted">{pick({ km: `${"១២៣៤"[i]}.`, en: `${i + 1}.` })}</span>
                        {pick(p.title)}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted">{pick(p.body)}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-4">
            <PlateDemo />
            <div className="grid grid-cols-2 gap-4">
              <Feature icon={Cpu} title={pick({ km: "ដំណើរការនៅទីតាំង", en: "Runs on site" })} body={pick({ km: "ច្រកនៅតែដំណើរការ ទោះអ៊ីនធឺណិតដាច់។", en: "Gates keep working when the internet is down." })} />
              <Feature icon={FileSpreadsheet} title={pick({ km: "របាយការណ៍ Excel និង PDF", en: "Excel and PDF reports" })} body={pick({ km: "ផ្ញើតាម Telegram ជារៀងរាល់ថ្ងៃ។", en: "Sent to Telegram every day." })} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="screens">
        <SectionHead
          title={pick({ km: "អេក្រង់ផ្សេងទៀត", en: "More screens" })}
          sub={pick({ km: "ចុចលើរូបណាមួយ ដើម្បីមើលធំ។", en: "Click any screen to see it full size." })}
        />
        <Gallery items={MORE} />
      </Section>

      <Section id="quote" wash>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-[1.75rem]">{pick({ km: "ស្នើសុំតម្លៃ", en: "Request a quote" })}</h2>
            <p className="mt-2 text-muted">
              {pick({ km: "ប្រាប់យើងពីចំណតរបស់អ្នក ហើយយើងនឹងផ្ញើតម្លៃសម្រាប់កាមេរ៉ា ច្រក កម្មវិធី និងការដំឡើង។ សម្រាប់ទីតាំងនៅកម្ពុជាប៉ុណ្ណោះ។",
                     en: "Tell us about your car park and we will send a price for the cameras, gates, software and installation. For sites in Cambodia only." })}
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
          <QuoteForm />
        </div>
      </Section>
    </>
  );
}
