import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Altriora — Digital Solutions Agency | Websites, Apps & AI",
  description:
    "Altriora builds powerful websites, mobile apps, and AI solutions that accelerate business growth. Trusted by 180+ clients across 24 countries.",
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
    title: "Altriora — Digital Solutions Agency",
    description:
      "Building digital products that grow your business. Websites, mobile apps, and AI solutions.",
    url: "https://altriora.com",
    siteName: "Altriora",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Altriora — Digital Solutions Agency",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://altriora.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Altriora",
              url: "https://altriora.com",
              logo: "https://altriora.com/logo.png",
              description:
                "Digital Solutions Agency specializing in websites, mobile apps, and AI solutions.",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-555-123-4567",
                contactType: "sales",
                email: "hello@altriora.com",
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
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
