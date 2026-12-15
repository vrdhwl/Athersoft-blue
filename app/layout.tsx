import type { Metadata } from "next";
import { Geist } from "next/font/google";
import MotionEffects from "../components/MotionEffects";
import PageLoader from "../components/PageLoader";
import SmoothScroll from "../components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://athersoft.vercel.app"),
  title: {
    default: "Athersoft | Digital solutions & cybersecurity in India",
    template: "%s | Athersoft",
  },
  description:
    "Websites, custom software and cybersecurity services for growing businesses. Athersoft helps teams build digital experiences, assess security risks and protect what matters.",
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
    "cybersecurity services India",
    "vulnerability assessment and penetration testing",
    "ISO 27001 readiness",
    "AI-assisted security risk assessment",
    "security awareness and phishing simulation",
    "data privacy and compliance audits",
    "cybersecurity partner program",
  ],
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Athersoft",
    title: "Athersoft | Digital solutions & cybersecurity.",
    description:
      "Websites, custom software and cybersecurity services that help growing businesses build and operate with confidence.",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Athersoft — Digital solutions and cybersecurity.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Athersoft | Digital solutions & cybersecurity.",
    description:
      "Websites, custom software and cybersecurity services for growing businesses.",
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
      <head>
        {/* Inline loader styles prevent a flash before global CSS is ready. */}
        <style>{`
          #loader {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: grid;
            place-items: center;
            align-content: center;
            gap: 22px;
            background: #080e1b;
            transition: opacity .18s ease, visibility 0s linear .18s;
            --loader-progress: 8%;
          }
          #loader.hide {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
          }
          .loader-mark {
            width: 48px;
            height: 44px;
            animation: loader-pulse .8s ease-in-out infinite alternate;
          }
          .loader-progress {
            width: 148px;
            height: 2px;
            overflow: hidden;
            background: rgba(119, 166, 255, .18);
            border-radius: 999px;
          }
          .loader-progress span {
            display: block;
            width: var(--loader-progress);
            height: 100%;
            background: #77a6ff;
            box-shadow: 0 0 10px rgba(119, 166, 255, .7);
            transition: width .18s ease-out;
          }
          body.loading {
            overflow: hidden;
          }
          @keyframes loader-pulse {
            to { opacity: .55; transform: scale(.94); }
          }
        `}</style>
      </head>
      <body className="loading min-h-full flex flex-col">
        <PageLoader />
        <MotionEffects />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
