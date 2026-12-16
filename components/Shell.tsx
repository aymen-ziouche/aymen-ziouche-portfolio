import { Bricolage_Grotesque } from "next/font/google";
import Track from "./Track";
import VercelStats from "./VercelStats";
import "@/app/globals.css";

// only /v2 and /barbiers use it, so it isn't preloaded everywhere
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-b", display: "swap", preload: false });

export default function Shell({ lang, dir = "ltr", children }: { lang: string; dir?: "ltr" | "rtl"; children: React.ReactNode }) {
  return (
    <html lang={lang} dir={dir} className={bricolage.variable}>
      <body>
        {children}
        <Track />
        <VercelStats />
      </body>
    </html>
  );
}

export const Ld = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
