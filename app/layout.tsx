import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NetViz — Internet Traffic Visualizer",
  description:
    "Watch your data travel across the internet in real time. An interactive visualization of how packets travel from your browser to the server and back.",
  keywords: ["network", "visualization", "internet", "packets", "DNS", "CDN"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
