import { LocalLink as Link } from "@/components/LocalLink";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { small } from "@/lib/asset";

export const cx = clsx;

// Section: one band of the page. A wash band alternates with white to separate topics.
export function Section({ id, wash, children, className }: { id?: string; wash?: boolean; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cx("py-16 sm:py-20", wash && "border-y border-line bg-wash", className)}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  );
}

export function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h2 className="text-2xl font-bold text-ink sm:text-[1.75rem]">{title}</h2>
      {sub && <p className="mt-2 text-muted">{sub}</p>}
    </div>
  );
}

// Pill: the small badge above a hero title (what, where).
export function Pill({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand">
      <Icon className="size-3.5" aria-hidden />
      {children}
    </span>
  );
}

export function IconTile({ icon: Icon, tone = "blue" }: { icon: LucideIcon; tone?: "blue" | "green" | "amber" | "violet" }) {
  const tones = {
    blue:   "bg-brand-50 text-brand",
    green:  "bg-green-50 text-green-700",
    amber:  "bg-amber-50 text-amber-700",
    violet: "bg-violet-50 text-violet-700",
  };
  return (
    <span className={cx("inline-flex size-9 shrink-0 items-center justify-center rounded-lg", tones[tone])}>
      <Icon className="size-[18px]" aria-hidden />
    </span>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("rounded-xl border border-line bg-white p-5 shadow-sm", className)}>{children}</div>;
}

// Feature: icon tile, title, one or two sentences.
export function Feature({ icon, title, body, tone }: { icon: LucideIcon; title: string; body: string; tone?: "blue" | "green" | "amber" | "violet" }) {
  return (
    <Card className="flex h-full flex-col gap-3">
      <IconTile icon={icon} tone={tone} />
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="text-sm text-muted">{body}</p>
    </Card>
  );
}

export function Stat({ icon: Icon, label, value, compact }: { icon: LucideIcon; label: string; value: string; compact?: boolean }) {
  return (
    <Card className="flex flex-col gap-1.5">
      <span className="flex items-center gap-2 text-sm text-muted">
        <Icon className="size-4 shrink-0" aria-hidden />
        {label}
      </span>
      <span className={cx("font-bold text-ink", compact ? "text-lg leading-snug" : "text-2xl")}>{value}</span>
    </Card>
  );
}

type ButtonProps = { href: string; children: ReactNode; icon?: LucideIcon; variant?: "primary" | "outline"; external?: boolean };

export function ButtonLink({ href, children, icon: Icon, variant = "primary", external }: ButtonProps) {
  const cls = cx(
    "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
    variant === "primary" ? "bg-navy text-white hover:bg-navy-600" : "border border-line bg-white text-ink hover:bg-wash",
  );
  const inner = <>{Icon && <Icon className="size-4" aria-hidden />}{children}</>;
  if (external) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>;
  return <Link href={href} className={cls}>{inner}</Link>;
}

// Shot: a real screen of a product in a browser-like frame.
// Phones get the 960 px copy; the first screen on a page (priority) loads at once, the rest when scrolled near.
export function Shot({ src, alt, className, priority = false, children }: { src: string; alt: string; className?: string; priority?: boolean; children?: ReactNode }) {
  return (
    <figure className={cx("relative overflow-hidden rounded-xl border border-line bg-white shadow-lg shadow-slate-900/5", className)}>
      <img
        src={src}
        srcSet={`${small(src)} 960w, ${src} 2160w`}
        sizes="(min-width: 1024px) 640px, 100vw"
        alt={alt}
        width={2160}
        height={1350}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="block aspect-[16/10] h-auto w-full bg-wash"
      />
      {children}
    </figure>
  );
}
