import type { Metadata } from "next";

export const metadata: Metadata = {
  title:       "Truck monitoring",
  description: "Cameras at a construction site follow every sand, rock and soil truck, read its plate and log each trip with photos, Telegram alerts and daily reports.",
  alternates:  { canonical: "/truck" },
};

export default function TruckLayout({ children }: { children: React.ReactNode }) {
  return children;
}
