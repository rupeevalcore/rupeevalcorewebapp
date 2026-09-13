import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageProgress from "@/components/layout/PageProgress";
import WhatsAppFAB from "@/components/layout/WhatsAppFAB";
import GlobalBackground from "@/components/layout/GlobalBackground";
import LeadCaptureRoot from "@/components/lead/LeadCaptureRoot";
import { Phone, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PHONE_NUMBER, WHATSAPP_URL } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rupeevalcore.in"),
  title: "Financial Literacy Workshops in Chennai | RupeeValcore",
  description: "Practical financial literacy workshops in Chennai for schools, colleges, companies and individuals. Learn money management, banking, investing basics, taxes and financial decision-making.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Financial Literacy Workshops in Chennai | RupeeValcore",
    description: "Practical financial literacy workshops in Chennai for schools, colleges, companies and individuals. Learn money management, banking, investing basics, taxes and financial decision-making.",
    url: "https://www.rupeevalcore.in",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Literacy Workshops in Chennai | RupeeValcore",
    description: "Practical financial literacy workshops in Chennai for schools, colleges, companies and individuals.",
  },
  alternates: {
    canonical: "https://www.rupeevalcore.in",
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
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={`${inter.variable} ${ibmPlexSans.variable} antialiased font-sans bg-background text-foreground selection:bg-accent/30 selection:text-foreground page-transition`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange
        >
          <GlobalBackground />
          <a href="#main-content" className="skip-link relative z-50">
            Skip to content
          </a>
          <div className="relative z-50">
            <PageProgress />
            <Navbar />
          </div>
          <main id="main-content" className="min-h-screen pt-16 pb-20 md:pb-0 relative z-10">
            {children}
          </main>

          {/* Mobile Sticky CTA */}
          <div className="fixed bottom-0 left-0 right-0 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-background/95 backdrop-blur-lg border-t border-border/50 z-50 md:hidden animate-in slide-in-from-bottom-full shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
            <div className="flex items-center gap-2 max-w-md mx-auto">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click" className="flex-1 py-3 px-1 flex flex-col items-center justify-center gap-1 rounded-xl bg-[#25D366] text-white font-heading font-bold hover:bg-[#20b858] transition-colors text-sm leading-none min-h-[48px]">
                <FaWhatsapp size={18} />
                <span>WhatsApp</span>
              </a>
              <a href={`tel:${PHONE_NUMBER}`} data-analytics-event="phone_tap" className="flex-1 py-3 px-1 flex flex-col items-center justify-center gap-1 rounded-xl bg-accent text-accent-foreground font-heading font-bold hover:bg-accent/90 transition-colors text-sm leading-none min-h-[48px]">
                <Phone size={18} />
                <span>Call</span>
              </a>
              <a href={`mailto:contactrupeevalcore@gmail.com`} className="flex-1 py-3 px-1 flex flex-col items-center justify-center gap-1 rounded-xl bg-muted text-foreground font-heading font-bold hover:bg-muted/80 transition-colors text-sm leading-none min-h-[48px]">
                <Mail size={18} />
                <span>Email</span>
              </a>
            </div>
          </div>

          <Footer />
          <WhatsAppFAB />
          <LeadCaptureRoot />
          <Toaster theme="system" position="bottom-right" />
        </ThemeProvider>

        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        ) : null}

        {clarityId ? (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${clarityId}");
            `}
          </Script>
        ) : null}

        <script type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "EducationalOrganization",
                    "@id": "https://www.rupeevalcore.in/#organization",
                    "name": "RupeeValcore",
                    "url": "https://www.rupeevalcore.in",
                    "logo": {
                              "@type": "ImageObject",
                              "url": "https://www.rupeevalcore.in/icon.png",
                              "width": 512,
                              "height": 512
                    },
                    "description": "RupeeValcore provides practical financial literacy workshops for schools, colleges, corporates and individuals in Chennai, Tamil Nadu. MSME registered enterprise. Education-first, no financial products sold.",
                    "telephone": "+918248589694",
                    "email": "contactrupeevalcore@gmail.com",
                    "contactPoint": {
                              "@type": "ContactPoint",
                              "telephone": "+918248589694",
                              "contactType": "customer service",
                              "areaServed": "IN",
                              "availableLanguage": [
                                        "English",
                                        "Tamil"
                              ]
                    },
                    "address": {
                              "@type": "PostalAddress",
                              "addressLocality": "Chennai",
                              "addressRegion": "Tamil Nadu",
                              "addressCountry": "IN"
                    },
                    "areaServed": [
                              "Chennai",
                              "Tamil Nadu",
                              "India"
                    ],
                    "sameAs": [
                              "https://www.instagram.com/rupeevalcore_"
                    ],
                    "hasOfferCatalog": {
                              "@type": "OfferCatalog",
                              "name": "RupeeValcore Financial Literacy Offerings",
                              "itemListElement": [
                                        {
                                                  "@type": "Course",
                                                  "name": "Financial Literacy Workshops for College Students",
                                                  "description": "Placement-focused financial capability workshops for graduating college students covering salary slips, banking, income tax basics, and fraud awareness.",
                                                  "provider": {
                                                            "@id": "https://www.rupeevalcore.in/#organization"
                                                  },
                                                  "url": "https://www.rupeevalcore.in/colleges"
                                        },
                                        {
                                                  "@type": "Course",
                                                  "name": "Corporate Financial Wellness Programs",
                                                  "description": "Unbiased financial education workshops for corporate workforces covering salary management, tax regimes, and long-term financial confidence.",
                                                  "provider": {
                                                            "@id": "https://www.rupeevalcore.in/#organization"
                                                  },
                                                  "url": "https://www.rupeevalcore.in/corporate-financial-wellness"
                                        },
                                        {
                                                  "@type": "Course",
                                                  "name": "Financial Literacy Programs for School Students",
                                                  "description": "Foundational money management, savings habits, and economic awareness workshops for students from Grades 6 to 12.",
                                                  "provider": {
                                                            "@id": "https://www.rupeevalcore.in/#organization"
                                                  },
                                                  "url": "https://www.rupeevalcore.in/schools"
                                        },
                                        {
                                                  "@type": "Course",
                                                  "name": "Personal Finance Education & Mentoring",
                                                  "description": "One-to-one and couple financial education sessions covering cash flow budgeting, risk protection, and growth asset principles without product selling.",
                                                  "provider": {
                                                            "@id": "https://www.rupeevalcore.in/#organization"
                                                  },
                                                  "url": "https://www.rupeevalcore.in/individual-learning"
                                        }
                              ]
                    }
          })}}
        />
      </body>
    </html>
  );
}

