import type { Metadata } from "next";
import OS from "@/components/os/OS";
import SeoText from "@/components/SeoText";

export const metadata: Metadata = {
  title: "Hire Aymen Ziouche | Senior mobile engineer",
  alternates: { canonical: "/hire" },
};

export default function HirePage() {
  return (
    <>
      <SeoText />
      <OS startApp="resume" />
    </>
  );
}
