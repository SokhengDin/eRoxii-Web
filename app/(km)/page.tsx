import { JsonLd } from "@/components/JsonLd";
import HomePage from "@/components/pages/HomePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("home", "km");

export default function Page() {
  return (
    <>
      <JsonLd page="home" lang="km" />
      <HomePage />
    </>
  );
}
