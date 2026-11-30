import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";
import SiteLoader from "@/components/site-loader";
import PointerEffects from "@/components/pointer-effects";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nubira | Automatización y tecnología para empresas",
  description:
    "Automatización, sistemas a medida, consultoría tecnológica y desarrollo web empresarial para que tu negocio avance.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><SiteLoader>{children}<PointerEffects /></SiteLoader></body>
    </html>
  );
}
