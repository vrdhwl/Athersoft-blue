import type { Metadata } from "next";
import { Geist } from "next/font/google";
import MotionEffects from "../components/MotionEffects";
import PageLoader from "../components/PageLoader";
import SmoothScroll from "../components/SmoothScroll";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.athersoft.com"),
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
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}