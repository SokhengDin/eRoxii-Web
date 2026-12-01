import { JsonLd } from "@/components/JsonLd";
import ParkingPage from "@/components/pages/ParkingPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("parking", "en");

export default function Page() {
  return (
    <>
      <JsonLd page="parking" lang="en" />
      <ParkingPage />
    </>
  );
}
