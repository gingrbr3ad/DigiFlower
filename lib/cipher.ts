export const specimens = [
  { id: "rose", name: "Garden Rose", latin: "Rosa gallica" },
  { id: "peony", name: "Blush Peony", latin: "Paeonia lactiflora" },
  { id: "sunflower", name: "Sunflower", latin: "Helianthus annuus" },
  { id: "lily", name: "White Lily", latin: "Lilium candidum" },
] as const;

export type Specimen = typeof specimens[number]["id"];
export type Letter = { recipient: string; sender: string; message: string; specimen: Specimen };

export function encodeLetter(letter: Letter) {
  const bytes = new TextEncoder().encode(JSON.stringify(letter));
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeLetter(value: string): Letter | null {
  if (!/^[A-Za-z0-9_-]+$/.test(value) || value.length > 32000) return null;
  try {
    const bytes = Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), (char) => char.charCodeAt(0));
    const data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (typeof data?.recipient === "string" && data.recipient.length <= 80 &&
        typeof data.sender === "string" && data.sender.length <= 80 &&
        typeof data.message === "string" && data.message.length <= 3000 &&
        (data.specimen === "lavender" || specimens.some(({ id }) => id === data.specimen))) {
      return { recipient: data.recipient, sender: data.sender, message: data.message, specimen: data.specimen === "lavender" ? "lily" : data.specimen };
    }
  } catch {
    return null;
  }
  return null;
}
