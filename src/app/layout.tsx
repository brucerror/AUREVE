import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { WishlistProvider } from "@/components/catalog/WishlistProvider";
import { CartProvider } from "@/components/cart/CartProvider";
import { AuthProvider } from "@/components/auth/AuthProvider";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "AUREVÉ — The Malaysian Gift Atelier",
    template: "%s | AUREVÉ",
  },
  description:
    "Gifting, Composed. Curated ready-made collections, a bespoke Gift Atelier, and Mira—your personal Malaysian gifting concierge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-MY"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{if(typeof window!=="undefined"&&typeof window.matchMedia==="function"){var m=window.matchMedia("(min-width:1px)");if(m&&typeof m.addEventListener!=="function"){var orig=window.matchMedia;window.matchMedia=function(q){var r=orig.call(window,q);if(r&&typeof r.addEventListener!=="function"){r.addEventListener=function(t,l){if(t==="change"&&typeof r.addListener==="function")r.addListener(l);};r.removeEventListener=function(t,l){if(t==="change"&&typeof r.removeListener==="function")r.removeListener(l);};}return r;};}}}catch(e){}})();',
          }}
        />
      </head>
      <body className="min-h-screen bg-canvas text-ivory antialiased selection:bg-gold-500/30 selection:text-ivory">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>{children}</WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
