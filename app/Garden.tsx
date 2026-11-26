"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import ComposerDesk from "@/components/ComposerDesk";
import EnvelopeReveal from "@/components/EnvelopeReveal";
import { prompts } from "@/lib/prompts";
import { decodeLetter, type Letter } from "@/lib/cipher";

export default function Garden() {
  const token = useSearchParams().get("letter");
  const [draft, setDraft] = useState<Letter>({ recipient: "", sender: "", message: "", specimen: "rose" });
  const [preview, setPreview] = useState(false);
  const [promptIndex, setPromptIndex] = useState(0);

  if (token !== null) {
    const letter = decodeLetter(token);
    return letter ? <EnvelopeReveal key={token} letter={letter} /> : (
      <main className="invalid"><h1>This letter couldn’t be opened.</h1><p>The link may be incomplete.</p><a className="button primary" href="./">Compose your own</a></main>
    );
  }
  return preview
    ? <EnvelopeReveal letter={draft} onBack={() => setPreview(false)} />
    : <ComposerDesk letter={draft} onChange={setDraft} onPreview={() => setPreview(true)} promptIndex={promptIndex} onNextPrompt={() => setPromptIndex((index) => (index + 1) % prompts.length)} />;
}
