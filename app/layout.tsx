import type { Metadata } from "next";
import "./globals.css";

const description = "A quiet note and a pressed flower, prepared for you.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "A Garden For You",
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "A Garden For You", description, type: "website", images: [{ url: "/garden-card.png", width: 1200, height: 630, alt: "A Garden For You botanical correspondence card" }] },
  twitter: { card: "summary_large_image", title: "A Garden For You", description, images: ["/garden-card.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
