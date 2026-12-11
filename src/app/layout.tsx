import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unnati Gaur — SDE · Fullstack Developer · AI Engineer · Forward Deployed Engineer",
  description:
    "Evidence-first engineering portfolio by Unnati Gaur — SDE, Fullstack Developer, AI Engineer & Forward Deployed Engineer (FDE). Completed Full-Stack Internship at Moutups; shipping fullstack systems, AI pipelines, and operational rigor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#090b10] text-gray-100 antialiased selection:bg-sky-500/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
