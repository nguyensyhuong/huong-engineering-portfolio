import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Huong NS | Senior Flutter & React Native Engineer",
  description:
    "Premium developer portfolio for a senior Flutter and React Native engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#020202]">{children}</body>
    </html>
  );
}
