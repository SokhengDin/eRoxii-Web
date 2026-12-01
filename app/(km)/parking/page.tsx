import { JsonLd } from "@/components/JsonLd";
import ParkingPage from "@/components/pages/ParkingPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("parking", "km");

export default function Page() {
  return (
    <>
      <JsonLd page="parking" lang="km" />
      <ParkingPage />
    </>
  );
}
