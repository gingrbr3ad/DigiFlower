import { Suspense } from "react";
import type { Metadata } from "next";
import Garden from "./Garden";

export const metadata: Metadata = { title: "A Garden For You", description: "A quiet note and a pressed flower, prepared for you." };

export default function Page() {
  return <Suspense fallback={<main className="loading">A Garden For You</main>}><Garden /></Suspense>;
}
