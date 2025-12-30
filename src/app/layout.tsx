import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // 👈 Changed from Inter to Outfit
import "./globals.css";
import { Toaster } from "sonner";

// 1. Configure the premium font
const outfit = Outfit({
  subsets: ["latin"],
  // This variable allows us to use it in Tailwind/CSS as var(--font-outfit)
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Equações Razoáveis ", // 👈 Improved title
  description:
    "Equações Razoáveis Lda - Fornecendo soluções de software personalizadas e serviços de TI de alta qualidade para impulsionar o sucesso do seu negócio.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth">
      <body
        className={`${outfit.variable} antialiased bg-brand-light text-brand-dark`}>
        {children}
        <Toaster
          position="top-center"
          richColors
          theme="light" // Force light theme for consistency
          closeButton
        />
      </body>
    </html>
  );
}
