import type { Metadata } from "next";
import PhonePage from "@/components/two/PhonePage";

export const metadata: Metadata = { title: "Your phone, my page | Aymen Ziouche", robots: { index: false }, alternates: { canonical: "/" } };

export default function Page() {
  return <PhonePage />;
}
