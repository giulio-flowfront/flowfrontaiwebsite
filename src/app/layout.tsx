import type { Metadata } from "next";
import { dmSans, instrumentSerif, jetbrainsMono } from "@/lib/fonts";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./front.css";

const title = "FlowFront AI | An AI receptionist for your business phone";
const description =
  "FlowFront answers your business phone day and night, writes down who called and what they need, and puts every call in one inbox. We set it all up for you. For home services, clinics, salons, med spas, auto shops and any business that books by phone.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://flowfrontai.com"),
  openGraph: { title, description, type: "website" },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        {children}
        <div aria-hidden className="grain-overlay" />
      </body>
    </html>
  );
}
