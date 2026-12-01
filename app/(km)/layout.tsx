import { Shell, baseMetadata, viewport } from "@/components/Shell";

export const metadata = baseMetadata;
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="km">{children}</Shell>;
}
