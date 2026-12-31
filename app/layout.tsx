import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-playfair",
});

const sourceCode = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-source-code",
});

export const viewport: Viewport = {
  themeColor: "#0d9488",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://wilfred-osozi.vercel.app"),
  title: {
    default: "Wilfred Osozi — Clinical Nutritionist & Full-Stack Developer",
    template: "%s | Wilfred Osozi",
  },
  description:
    "Clinical Nutritionist, TVET Academic Leader, and Full-Stack Software Engineer building evidence-led digital health and education platforms.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Wilfred Osozi",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/assets/icons/icon-96x96.webp", sizes: "96x96", type: "image/webp" },
      { url: "/assets/icons/icon-192x192.webp", sizes: "192x192", type: "image/webp" },
    ],
    apple: [
      { url: "/assets/icons/icon-152x152.webp", sizes: "152x152", type: "image/webp" },
      { url: "/assets/icons/icon-192x192.webp", sizes: "192x192", type: "image/webp" },
    ],
  },
  openGraph: {
    title: "Wilfred Osozi — Clinical Nutritionist & Full-Stack Developer",
    description:
      "Bridging clinical healthcare, technical education, and modern full-stack engineering.",
    url: "https://wilfred-osozi.vercel.app",
    siteName: "Wilfred Osozi Portfolio",
    images: [
      {
        url: "/assets/icons/icon-512x512.webp",
        width: 512,
        height: 512,
        alt: "Wilfred Osozi",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wilfred Osozi — Clinical Nutritionist & Full-Stack Developer",
    description:
      "Bridging clinical healthcare, technical education, and modern full-stack engineering.",
    images: ["/assets/icons/icon-512x512.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${sourceCode.variable}`}
    >
      <body className="antialiased bg-[#fcfcfd] text-slate-900">
        <a
          href="#main-content"
          className="visually-hidden fixed top-3 left-3 z-[100] rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
