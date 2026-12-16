import Shell from "@/components/Shell";
import { base, view } from "@/lib/seo";

export const metadata = base;
export const viewport = view;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Shell lang="fr" dir="ltr">
      {children}
    </Shell>
  );
}
