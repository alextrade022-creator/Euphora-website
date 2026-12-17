import type { Metadata, Viewport } from "next";
import { Marcellus, Urbanist } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Toast } from "@/components/layout/Toast";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { StoreProvider } from "@/components/store/StoreProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Self-hosted at build time by next/font: no request to Google at runtime.
const marcellus = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-marcellus" });
const urbanist = Urbanist({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--font-urbanist" });

const description =
  "Waterproof, sweat-proof, anti-tarnish jewellery in 18K gold PVD on 316L stainless steel. Made for everyday — order on WhatsApp, cash on delivery across India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Euphora — Gold that stays gold",
    template: "%s · Euphora",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Euphora",
    locale: "en_IN",
    title: "Euphora — Gold that stays gold",
    description,
    images: [{ url: "/images/lifestyle/hero-billboard.jpg", width: 2400, height: 1800, alt: "Euphora" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${marcellus.variable} ${urbanist.variable}`}>
      <body>
        <StoreProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="top">{children}</main>
            <Footer />
            <WhatsAppFab />
            <CartDrawer />
            <Toast />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
