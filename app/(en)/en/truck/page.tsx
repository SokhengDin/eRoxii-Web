import { JsonLd } from "@/components/JsonLd";
import TruckPage from "@/components/pages/TruckPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("truck", "en");

export default function Page() {
  return (
    <>
      <JsonLd page="truck" lang="en" />
      <TruckPage />
    </>
  );
}
