import type { Metadata, Viewport } from "next";
import { onest, unbounded } from "@/lib/fonts";
import "@/styles/globals.css";
import CardNav from "@/components/shared/CardNav";
import Footer from "@/components/shared/Footer";
import MotionProvider from "@/components/shared/MotionProvider";
import ScrollThread from "@/components/decorative/ScrollThread";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";
import { OG_IMAGES } from "@/lib/pageMetadata";
import { organizationSchema, websiteSchema } from "@/lib/structuredData";

const CF_ANALYTICS_TOKEN = "7120ab8188b34e949b4521f696556397";
const GTM_ID = "GTM-M7NN3CHB";

const DEFAULT_TITLE = "Drift: Focus Timer, Planner & App Blocker";
const DEFAULT_DESCRIPTION =
  "Plan your day, record yourself working, and keep distracting apps locked until it's done. A focus timer, daily planner and app blocker for iPhone.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Drift",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "Drift",
  keywords: [
    "Drift app",
    "Drift productivity",
    "app blocker",
    "app blocker for iPhone",
    "focus timer",
    "daily planner",
    "study timer",
    "earn screen time",
    "reduce screen time",
    "stop doomscrolling",
    "screen time app",
    "parental screen time",
    "focus app",
  ],
  authors: [{ name: "Drift", url: SITE_URL }],
  creator: "Drift",
  publisher: "Drift",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Drift",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/og-image.png"],
  },
  itunes: { appId: "6778215875" },
};

export const viewport: Viewport = {
  themeColor: "#071B3A",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function(){try{var t=localStorage.getItem('drift-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();
`;

const gtmScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${unbounded.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Google Tag Manager */}
        <script
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
        <script dangerouslySetInnerHTML={{ __html: gtmScript }} />
      </head>
      <body>
        <MotionProvider>
          <ScrollThread />
          <CardNav />
          <main>{children}</main>
          <Footer />
        </MotionProvider>

        <JsonLd data={[organizationSchema, websiteSchema]} />
        {/* Cloudflare Web Analytics: cookie-free, no consent banner needed.
            Installed manually because automatic injection doesn't reach
            Worker-served pages. The token is public by design. */}
        <script
          type="module"
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: CF_ANALYTICS_TOKEN })}
        />
      </body>
    </html>
  );
}
