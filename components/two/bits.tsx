"use client";
import { useMemo } from "react";
import qrcode from "qrcode-generator";

/** The logo: a cable from here to there, bent into a Z. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M15 18H46L18 46H49" fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="13" cy="18" r="10" fill="currentColor" />
      <circle cx="51" cy="46" r="10" fill="currentColor" />
    </svg>
  );
}

export function Qr({ text }: { text: string }) {
  const d = useMemo(() => {
    const q = qrcode(0, "M");
    q.addData(text);
    q.make();
    const n = q.getModuleCount();
    let p = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) p += `M${x + 2} ${y + 2}h1v1h-1z`;
    return { n: n + 4, p };
  }, [text]);
  return (
    <svg className="qr" viewBox={`0 0 ${d.n} ${d.n}`} role="img" aria-label="QR code to open the controller on your phone" shapeRendering="crispEdges">
      <path d={d.p} />
    </svg>
  );
}
