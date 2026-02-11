import type { Metadata } from "next";
import { Fraunces, Quicksand } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import AuthProvider from "@/components/AuthProvider";
import { WishlistProvider } from "@/context/WishlistContext";
import { Toaster } from "react-hot-toast";

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["700"], // Fraunces is a variable font, but specifying helps sometimes
});

const quicksand = Quicksand({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Online Store | Premium Baking Toppings",
  description: "The best chocolate chips, bunties, and sprinkles for your baking needs.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Online Store",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://online-store-demo.vercel.app",
    siteName: "Online Store",
    title: "Online Store | Baking Toppings",
    description: "Premium sprinkles, chocolate chips, and bunties.",
    images: [
      {
        url: "/og-image-baking.jpg",
        width: 1200,
        height: 630,
        alt: "Online Store Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Store | Baking Toppings",
    description: "Premium baking essentials.",
    images: ["/og-image-baking.jpg"],
  },
};

export const viewport = {
  themeColor: "#6366f1",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Online Store",
  "url": "https://online-store.vercel.app",
  "logo": "https://online-store.vercel.app/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-888-BAKE-NOW",
    "contactType": "customer service"
  }
};

import { RecentlyViewedProvider } from "@/context/RecentlyViewedContext";
import NewsletterModal from "@/components/NewsletterModal";
import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${fraunces.variable} ${quicksand.variable} font-sans antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          <Toaster position="bottom-right" toastOptions={{
            style: {
              background: '#FFF9F5',
              color: '#3E2723',
              border: '1px solid #F8BBD0',
              padding: '16px',
            },
            success: {
              iconTheme: {
                primary: '#5D4037',
                secondary: '#ffffff',
              },
            },
          }}/>
          <CartProvider>
            <WishlistProvider>
              <RecentlyViewedProvider>
                <NewsletterModal />
                {children}
              </RecentlyViewedProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
