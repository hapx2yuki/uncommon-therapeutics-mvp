import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Uncommon Therapeutics | Curative Polytherapy for Rett Syndrome",
    template: "%s | Uncommon Therapeutics",
  },
  description:
    "Uncommon Therapeutics (YC W25) is developing a curative polytherapy for Rett Syndrome combining CRISPR gene editing, antisense oligonucleotides, and small molecule drugs.",
  keywords: [
    "Rett Syndrome",
    "MECP2",
    "polytherapy",
    "CRISPR",
    "gene editing",
    "ASO",
    "antisense oligonucleotide",
    "biotech",
    "rare disease",
    "Y Combinator",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://uncommon-tx.com",
    siteName: "Uncommon Therapeutics",
    title: "Uncommon Therapeutics | Curative Polytherapy for Rett Syndrome",
    description:
      "Developing a curative polytherapy for Rett Syndrome combining CRISPR gene editing, ASO, and small molecule drugs. YC W25.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Uncommon Therapeutics | Curative Polytherapy for Rett Syndrome",
    description:
      "Developing a curative polytherapy for Rett Syndrome combining CRISPR gene editing, ASO, and small molecule drugs. YC W25.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {ga4Id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${ga4Id}');
              `}
            </Script>
          </>
        )}
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${notoSansJP.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
