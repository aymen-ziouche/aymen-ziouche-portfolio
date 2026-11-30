import type { Metadata } from "next";
import OS from "@/components/os/OS";
import SeoText from "@/components/SeoText";

export const metadata: Metadata = {
  title: "Work with Aymen Ziouche | Apps and websites",
  alternates: { canonical: "/build" },
};

export default function BuildPage() {
  return (
    <>
      <SeoText />
      <OS startApp="studio" />
    </>
  );
}
