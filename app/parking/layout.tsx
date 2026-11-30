import type { Metadata } from "next";

export const metadata: Metadata = {
  title:       "Parking ALPR",
  description: "eRoxii ALPR reads Cambodian plates at your parking gates, opens for members, prices visitors and keeps every riel and every shift accounted for. Running at 8 stations.",
  alternates:  { canonical: "/parking" },
};

export default function ParkingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
