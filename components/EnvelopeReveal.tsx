"use client";

import { useEffect, useRef, useState } from "react";
import type { Letter } from "@/lib/cipher";
import { Icon, SpecimenPlate } from "./ComposerDesk";

export default function EnvelopeReveal({ letter, onBack }: { letter: Letter; onBack?: () => void }) {
  const [act, setAct] = useState<"sealed" | "opening" | "open">("sealed");
  const heading = useRef<HTMLHeadingElement>(null);
  const seal = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (act !== "opening") return;
    const timer = window.setTimeout(() => setAct("open"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 540);
    return () => window.clearTimeout(timer);
  }, [act]);
  useEffect(() => {
    if (act === "open") heading.current?.focus({ preventScroll: true });
    if (act === "sealed") seal.current?.focus();
  }, [act]);
  const recipient = letter.recipient.trim();
  return (
    <main className="recipient">
      <header className="recipient-header">{onBack ? <button className="quiet-link" onClick={onBack}><Icon name="arrow" /> Back to the desk</button> : <span className="recipient-brand"><Icon name="sprig" /> A Garden For You</span>}</header>
      {act === "open" ? (
        <div className="revealed">
          <SpecimenPlate specimen={letter.specimen} />
          <article className="received-letter">
            <div className="eyebrow"><span /> A GARDEN FOR YOU</div>
            <h1 tabIndex={-1} ref={heading}>{recipient ? `For ${recipient}` : "For you"}</h1>
            {letter.message.trim() && <p className="received-message">{letter.message}</p>}
            {letter.sender.trim() && <p className="signature">{letter.sender}</p>}
          </article>
        </div>
      ) : (
        <div className={`envelope-stage ${act === "opening" ? "is-opening" : ""}`}>
          <div className="envelope">
            <div className="envelope-fold" aria-hidden="true" />
            <div className="envelope-type"><span>PREPARED FOR</span><h1>{recipient || "You"}</h1></div>
            <button type="button" className="seal-button" ref={seal} aria-disabled={act !== "sealed"} onClick={() => setAct("opening")}>
              <span className="wax"><Icon name="seal" /></span><span>Break Seal</span>
            </button>
          </div>
        </div>
      )}
      <footer className="recipient-footer">{!onBack && <a className="quiet-link" href="./">Compose your own</a>}</footer>
    </main>
  );
}
