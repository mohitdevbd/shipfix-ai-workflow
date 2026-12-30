import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700", "800", "900"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "ShipFix Studio | AI App Rescue (Lovable/Bolt/Cursor) & AI Workflow Automation",
  description:
    "Turn broken Lovable, Bolt.new, and Cursor prototypes into production SaaS apps with secure Supabase RLS, Stripe webhooks, and automated AI workflows.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#09090B] text-zinc-100">{children}</body>
    </html>
  );
}
