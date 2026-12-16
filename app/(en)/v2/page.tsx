import type { Metadata } from "next";
import OS from "@/components/os/OS";
import SeoText from "@/components/SeoText";

export const metadata: Metadata = {
  title: "Aymen OS | Aymen Ziouche",
  description: "Aymen Ziouche's portfolio as a phone: a painted Annaba home screen, live widgets and an app for every project.",
  alternates: { canonical: "/v2" },
  robots: { index: false, follow: true },
};

export default function V2Page() {
  return (
    <>
      <SeoText />
      <OS />
    </>
  );
}
