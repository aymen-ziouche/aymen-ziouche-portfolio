import type { Metadata } from "next";
import StatsPage from "@/components/StatsPage";

export const metadata: Metadata = { title: "Stats", robots: { index: false, follow: false } };
export default function Page() {
  return <StatsPage />;
}
