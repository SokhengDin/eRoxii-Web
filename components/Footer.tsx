"use client";

import { LocalLink as Link } from "@/components/LocalLink";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";

import { usePick } from "@/lib/i18n";

export const CONTACT = {
  emails: ["din.sokheng08@gmail.com", "klengvireak@gmail.com"],
  phone:  { label: "+855 097 859 6749", href: "tel:+855978596749" },
};

const PRODUCTS = [
  { href: "/parking",                                  label: { km: "ប្រព័ន្ធចំណត ALPR", en: "Parking ALPR" },             external: false },
  { href: "/truck",                                    label: { km: "តាមដានរថយន្តដឹកខ្សាច់", en: "Truck monitoring" },    external: false },
  { href: "/solar",                                    label: { km: "តាមដានថាមពលពន្លឺព្រះអាទិត្យ", en: "Solar monitoring" }, external: false },
];

export function Footer() {
  const pick = usePick();
  return (
    <footer className="border-t border-line bg-wash">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 font-bold text-ink">
            <img src="/logo.png" alt="" className="size-8" />
            eRoxii
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted">
            ElectRobonics Matrix and Innovative Integration.{" "}
            {pick({ km: "យើងបង្កើតប្រព័ន្ធ AI មើលឃើញ និង IoT ដែលដំណើរការពិតនៅកម្ពុជា។", en: "We build AI vision and IoT systems that run in the field in Cambodia." })}
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4" aria-hidden />
            {pick({ km: "ភ្នំពេញ កម្ពុជា", en: "Phnom Penh, Cambodia" })}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">{pick({ km: "ផលិតផល", en: "Products" })}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {PRODUCTS.map((p) => (
              <li key={p.href}>
                {p.external ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
                    {pick(p.label)}
                    <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                ) : (
                  <Link href={p.href} className="hover:text-ink">{pick(p.label)}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">{pick({ km: "ទំនាក់ទំនង", en: "Contact" })}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {CONTACT.emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="inline-flex items-center gap-1.5 break-all hover:text-ink">
                  <Mail className="size-4 shrink-0" aria-hidden />
                  {e}
                </a>
              </li>
            ))}
            <li>
              <a href={CONTACT.phone.href} className="inline-flex items-center gap-1.5 hover:text-ink">
                <Phone className="size-4" aria-hidden />
                {CONTACT.phone.label}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        {pick({ km: "© ២០២៦ eRoxii។ រក្សាសិទ្ធិគ្រប់យ៉ាង។ បង្កើតនៅភ្នំពេញ។", en: "© 2026 eRoxii. All rights reserved. Built in Phnom Penh." })}
      </div>
    </footer>
  );
}
