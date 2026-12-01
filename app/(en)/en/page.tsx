import { JsonLd } from "@/components/JsonLd";
import HomePage from "@/components/pages/HomePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("home", "en");

export default function Page() {
  return (
    <>
      <JsonLd page="home" lang="en" />
      <HomePage />
    </>
  );
}
