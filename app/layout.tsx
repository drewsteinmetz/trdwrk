import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRDWRKS | All trades. One standard.",
  description: "Built by the trades. Share your craftsmanship and earn respect in the field.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
