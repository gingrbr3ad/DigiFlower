"use client";

import { useState } from "react";
import { encodeLetter, specimens, type Letter } from "@/lib/cipher";
import { prompts } from "@/lib/prompts";
import BotanicalCanvas from "./BotanicalCanvas";

export function Icon({ name }: { name: "sprig" | "eye" | "link" | "arrow" | "seal" }) {
  const paths = {
    sprig: "M5 20C11 15 15 9 19 4M10 15C5 15 4 11 4 8c4 0 7 2 6 7Zm4-5c-2-4 0-7 3-8 1 4 0 7-3 8Zm-2 3c4-4 8-3 10-2-2 4-6 5-10 2Z",
    eye: "M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    link: "M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2",
    arrow: "M19 12H5m6 6-6-6 6-6",
    seal: "M12 21V9m0 6c-5 0-7-3-7-6 4 0 7 2 7 6Zm0-4c0-5 2-7 5-8 1 4-1 7-5 8Zm0 8c1-5 4-6 8-6-1 4-4 6-8 6Z",
  };
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export function SpecimenPlate({ specimen }: { specimen: Letter["specimen"] }) {
  const index = specimens.findIndex(({ id }) => id === specimen);
  const plant = specimens[index];
  return (
    <section className="plate" aria-label="Botanical specimen">
      <div className="plate-frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="plate-index"><span>THE BOTANICAL COLLECTION</span><span>FIG. 0{index + 1}</span></div>
      <div className="orbit" aria-hidden="true" />
      <BotanicalCanvas specimen={specimen} />
      <div className="plate-caption"><i>{plant.latin}</i></div>
    </section>
  );
}

export default function ComposerDesk({ letter, onChange, onPreview, promptIndex, onNextPrompt }: {
  letter: Letter;
  onChange: (letter: Letter) => void;
  onPreview: () => void;
  promptIndex: number;
  onNextPrompt: () => void;
}) {

  const [status, setStatus] = useState("");
  const [manualLink, setManualLink] = useState("");
  function update(fields: Partial<Letter>) {
    onChange({ ...letter, ...fields });
    setStatus("");
    setManualLink("");
  }
  function insertThought() {
    const message = [letter.message.trimEnd(), prompts[promptIndex]].filter(Boolean).join("\n\n");
    if (message.length > 3000) {
      setStatus("Make a little room in the letter to insert this thought.");
      return;
    }
    update({ message });
    onNextPrompt();
  }
  async function copyLink() {
    const url = window.location.origin + window.location.pathname + "?letter=" + encodeLetter(letter);
    try {
      await navigator.clipboard.writeText(url);
      setManualLink("");
      setStatus("Link copied to clipboard");
    } catch {
      setManualLink(url);
      setStatus("Select and copy the link below.");
    }
  }
  return (
    <main className="shell">
      <header className="masthead">
        <a href="./" className="brand"><span><Icon name="sprig" /></span>A Garden For You</a>
        <span className="header-note">A BOTANICAL CORRESPONDENCE STUDIO</span>
      </header>
      <div className="studio">
        <SpecimenPlate specimen={letter.specimen} />
        <section className="desk" aria-labelledby="desk-title">
          <div className="eyebrow"><span /> THE LETTER DESK</div>
          <h1 id="desk-title">A letter in <em>bloom.</em></h1>
          <p className="intro">Choose a flower, write a few lines, and send someone a quiet moment of their own.</p>
          <fieldset className="specimens">
            <legend>BOTANICAL SPECIMEN</legend>
            <div className="choices">
              {specimens.map((plant) => <label key={plant.id}><input type="radio" name="specimen" checked={letter.specimen === plant.id} onChange={() => update({ specimen: plant.id })} /><span>{plant.name}</span></label>)}
            </div>
          </fieldset>
          <div className="stationery">
            <label className="name-field"><span>FOR</span><input value={letter.recipient} onChange={(e) => update({ recipient: e.target.value })} maxLength={80} placeholder="Their name" /></label>
            <div className="letter-field">
              <div className="letter-label"><label htmlFor="message">YOUR LETTER</label><button type="button" className="thought" onClick={insertThought}><b aria-hidden="true">+</b> Insert a thought</button></div>
              <textarea id="message" value={letter.message} onChange={(e) => update({ message: e.target.value })} maxLength={3000} placeholder="I wanted to tell you…" />
            </div>
            <label className="name-field signed"><span>SIGNED</span><input value={letter.sender} onChange={(e) => update({ sender: e.target.value })} maxLength={80} placeholder="Your name" /></label>
          </div>
          <div className="desk-actions">
            <button className="button secondary" onClick={onPreview}><Icon name="eye" /> Preview Experience</button>
            <button className="button primary" onClick={copyLink}><Icon name="link" /> Copy Private Link</button>
          </div>
          {status && <p className="status" role="status">{status}</p>}
          {manualLink && <input className="manual-link" aria-label="Shareable letter link" value={manualLink} readOnly onFocus={(event) => event.target.select()} />}
        </section>
      </div>
      <footer className="studio-footer"><span>Anyone with the link can read your letter.</span></footer>
    </main>
  );
}
