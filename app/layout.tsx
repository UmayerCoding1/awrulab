import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono, Italianno } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { LayoutWaper } from "@/components/layout-waper";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
});
const italianno = Italianno({
  subsets: ["latin"],
  variable: "--font-italianno",
  weight: ["400"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-accent",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AwruLab — AI Agents, Automation and Web Development",
  description:
    "AwruLab builds modern websites, AI agents, automation systems, and digital products that help businesses grow faster and work smarter.",
  keywords: [
    "AwruLab",
    "Web Development",
    "AI Agents",
    "Automation",
    "Digital Products",
    "Website Templates",
    "Tech Agency",
    "AI Automation Agency",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "antialiased",
        "font-body",
        inter.variable,
        manrope.variable,
        jetbrains.variable,
        italianno.variable,
      )}
    >
      <LayoutWaper>
        <body>
          <Navbar />
          {children}
          {/* <Footer /> */}
        </body>
      </LayoutWaper>
    </html>
  );
}
