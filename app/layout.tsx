import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import MotionEffects from "../components/MotionEffects";
import SmoothScroll from "../components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://athersoft.vercel.app"),
  title: {
    default: "Athersoft | Website & Software Development in India",
    template: "%s | Athersoft",
  },
  description:
    "Athersoft builds modern websites, custom web applications and digital solutions for businesses in India. Your Vision, Engineered.",
  applicationName: "Athersoft",
  keywords: [
    "Athersoft",
    "website development India",
    "web application development",
    "custom website development",
    "UI UX design",
    "website maintenance",
    "hosting and deployment",
    "digital solutions",
  ],
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Athersoft",
    title: "Athersoft | Your Vision, Engineered.",
    description:
      "Building Digital Experiences. Engineering Possibilities. Websites, web applications and digital solutions for businesses in India.",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Athersoft — Building Digital Experiences. Engineering Possibilities.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Athersoft | Your Vision, Engineered.",
    description:
      "Modern websites, web applications and digital solutions for businesses in India.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionEffects />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
