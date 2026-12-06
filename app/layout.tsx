import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { DotCursor } from "@/components/DotCursor";
import { IntroLoader } from "@/components/IntroLoader";
import { TransitionProvider } from "@/components/TransitionProvider";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "baraqa.lab · Web design and development studio",
    template: "%s · baraqa.lab",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "baraqa.lab · Web design and development studio",
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "baraqa.lab · Web design and development studio",
    description: SITE_DESCRIPTION,
  },
};

// Runs before first paint so repeat visits never flash the intro loader.
const seenScript = `try{if(sessionStorage.getItem("bl-seen"))document.documentElement.setAttribute("data-seen","1")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
        <noscript>
          <style>{`.intro-loader{display:none}.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-green px-5 py-2.5 text-sm font-medium text-cream transition-transform duration-300 ease-out focus:translate-y-0"
        >
          Skip to content
        </a>
        <Motion>
          <IntroLoader />
          <DotCursor />
          <TransitionProvider>
            {/* Soft colour behind the glass nav so the blur has something to work with. */}
            <div
              aria-hidden
              className="pointer-events-none fixed inset-x-0 top-0 z-30 h-28 bg-gradient-to-b from-sage/80 to-transparent"
            />
            <Nav />
            <main id="main" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </main>
            <Footer />
          </TransitionProvider>
        </Motion>
      </body>
    </html>
  );
}
