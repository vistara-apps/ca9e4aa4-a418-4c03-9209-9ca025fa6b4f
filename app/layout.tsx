import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "VoiceVerse - Hindi Voice Commands on Base",
  description: "Connect and control your world with Hindi voice commands on Base",
  openGraph: {
    title: "VoiceVerse",
    description: "Connect and control your world with Hindi voice commands on Base",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
