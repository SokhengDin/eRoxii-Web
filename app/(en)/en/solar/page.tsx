import { JsonLd } from "@/components/JsonLd";
import SolarPage from "@/components/pages/SolarPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("solar", "en");

export default function Page() {
  return (
    <>
      <JsonLd page="solar" lang="en" />
      <SolarPage />
    </>
  );
}
