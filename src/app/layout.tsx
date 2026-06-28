import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jaynox — Digital Solutions Agency | Websites, Apps & AI",
  description:
    "Jaynox builds powerful websites, mobile apps, and AI solutions that accelerate business growth. Trusted by 180+ clients across 24 countries.",
  keywords: [
    "web development",
    "mobile app development",
    "AI solutions",
    "digital agency",
    "website design",
    "SEO",
    "UI UX design",
    "business software",
  ],
  openGraph: {
    title: "Jaynox — Digital Solutions Agency",
    description:
      "Building digital products that grow your business. Websites, mobile apps, and AI solutions.",
    url: "https://jaynox.com",
    siteName: "Jaynox",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaynox — Digital Solutions Agency",
    description:
      "Building digital products that grow your business. Websites, mobile apps, and AI solutions.",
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
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="canonical" href="https://jaynox.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Jaynox",
              url: "https://jaynox.com",
              logo: "https://jaynox.com/logo.png",
              description:
                "Digital Solutions Agency specializing in websites, mobile apps, and AI solutions.",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-555-123-4567",
                contactType: "sales",
                email: "hello@jaynox.com",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Innovation Drive, Suite 400",
                addressLocality: "San Francisco",
                addressRegion: "CA",
                postalCode: "94105",
                addressCountry: "US",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
