import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Frontend Jobs India | Find Frontend Developer Jobs",
    template: "%s | Frontend Jobs India"
  },
  description: "The largest job board for Frontend Developers in India. Discover React, Vue, Angular, and JavaScript jobs at top product companies like Google, Amazon, Flipkart.",
  keywords: ["frontend jobs", "react jobs", "vue jobs", "angular jobs", "javascript jobs", "typescript jobs", "india", "bangalore", "remote jobs"],
  authors: [{ name: "Frontend Jobs India" }],
  creator: "Frontend Jobs India",
  metadataBase: new URL("https://frontend-jobs-v2.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Frontend Jobs India | Find Frontend Developer Jobs",
    description: "Discover the best React, Vue, Angular jobs at top product companies in India. 100+ active positions.",
    type: "website",
    locale: "en_IN",
    siteName: "Frontend Jobs India",
    images: [{
      url: "/og-image.svg",
      width: 1200,
      height: 630,
      alt: "Frontend Jobs India - Find Frontend Developer Jobs"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Frontend Jobs India",
    description: "Find the best Frontend Developer jobs in India",
    images: ["/og-image.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Add when you have it
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} font-sans antialiased min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
