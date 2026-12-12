import type { Metadata } from "next";
import { Geist } from "next/font/google";
import MotionEffects from "../components/MotionEffects";
import SmoothScroll from "../components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://athersoft.vercel.app"),
  title: {
    default: "Athersoft | Website & Software Development in India",
    template: "%s | Athersoft",
  },
  description:
    "Custom digital solutions built around how your business actually works. We listen, find the friction and bring the right pieces together—from first conversation through launch and support.",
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
    title: "Athersoft | Software that fits your business.",
    description:
      "Custom digital solutions, thoughtfully shaped around how your business works.",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Athersoft — Software that fits your business.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Athersoft | Software that fits your business.",
    description:
      "We listen, find the friction and build custom digital solutions around your business.",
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
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionEffects />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
