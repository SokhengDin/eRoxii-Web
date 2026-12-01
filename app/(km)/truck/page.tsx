import { JsonLd } from "@/components/JsonLd";
import TruckPage from "@/components/pages/TruckPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("truck", "km");

export default function Page() {
  return (
    <>
      <JsonLd page="truck" lang="km" />
      <TruckPage />
    </>
  );
}
