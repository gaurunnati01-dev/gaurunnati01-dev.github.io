import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unnati Gaur — Fullstack · AI Engineer · Forward Deployed Engineer",
  description:
    "Self-updating, evidence-first engineering portfolio by Unnati Gaur. Fullstack systems, AI pipelines, and forward-deployed operational rigor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#090b10] text-gray-100 selection:bg-sky-500/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
