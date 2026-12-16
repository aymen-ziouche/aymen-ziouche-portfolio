"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { connect, type Wire } from "./peer";
import { initial, reduce, travels, type Action, type Active, type State } from "./state";
import { pads } from "./demos";
import { heroHits, sections } from "@/lib/two";
import { Mark } from "./bits";
import "./two.css";

/** What a visitor's phone opens after scanning: the left side of whatever the big page shows. */
export default function PhonePage() {
  const [s, setS] = useState<State>(initial);
  const [active, setActive] = useState<Active>("hero");
  const [hero, setHero] = useState(-1);
  const [link, setLink] = useState<"wait" | "on" | "off">("wait");
  const [down, setDown] = useState(false);
  const peer = useRef<ReturnType<typeof connect>>(null);

  useEffect(() => {
    const room = window.location.hash.slice(1);
    if (!/^[a-z0-9]{9}$/.test(room)) return setLink("off");
    peer.current = connect(
      room,
      "phone",
      (m: Wire) => {
        if (m.t === "peer") setLink(m.on ? "on" : "off");
        if (m.t === "state") {
          setLink("on");
          setS(m.near);
          setActive(m.active);
          setHero(m.hero);
        }
      },
      (x) => x === "closed" && setLink("off"),
    );
    if (!peer.current) setLink("off");
    return () => peer.current?.close();
  }, []);

  const act = useCallback((a: Action) => {
    setS((p) => reduce(p, a));
    peer.current?.send({ t: "act", a });
    if (a.d !== "wergonic" && travels(a)) navigator.vibrate?.(18);
  }, []);

  const sec = sections.find((x) => x.id === active);
  const Pad = sec ? pads[sec.id] : null;
  const hid = hero < 0 ? "" : `bg-${heroHits[hero % heroHits.length].id}`;
  return (
    <main className={`two remote ${sec ? `bg-${sec.id}` : active === "hero" ? hid : ""}`}>
      <p className="rm-top">
        <Mark /> {link === "on" ? (sec ? sec.nearIs : "Connected") : link === "wait" ? "Connecting" : "Not connected"}
      </p>
      {link !== "on" ? (
        <p className="rm-say">
          {link === "wait" ? "Finding your computer…" : "Open ziouche.dev on your computer, press “Use your own phone” and scan the code again."}
        </p>
      ) : Pad && sec ? (
        <div className={`rm-pad ${sec.near}`}>
          <Pad s={s} act={act} tilt />
        </div>
      ) : active === "hero" ? (
        <button
          className={`key rm-key${down ? " down" : ""}`}
          onPointerDown={() => setDown(true)}
          onPointerUp={() => setDown(false)}
          onPointerCancel={() => setDown(false)}
          onClick={() => {
            peer.current?.send({ t: "key" });
            navigator.vibrate?.(18);
          }}
        >
          here
        </button>
      ) : (
        <p className="rm-say">Nothing to tap in this part. Scroll back to a demo on the big screen.</p>
      )}
    </main>
  );
}
