import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Noto_Sans_Devanagari,
  Tiro_Devanagari_Marathi,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { AppShell } from "@/components/AppShell";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const tiroMarathi = Tiro_Devanagari_Marathi({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-tiro-marathi",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "तिरुपती बालाजी यात्रा | Tirupati Balaji Yatra Portal",
  description:
    "श्री व्यंकटेश्वर स्वामी तिरुपती बालाजी यात्रा निधी, जमा रक्कम, खर्च, अधिकृत पावती, फोटो व व्हिडिओ स्मृतीदालन, यात्रेकरू यादी आणि भक्तिसंग्रह.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="mr"
      className={`${notoDevanagari.variable} ${tiroMarathi.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans sacred-canvas text-ink antialiased min-h-screen flex flex-col">
        <AppProviders>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
