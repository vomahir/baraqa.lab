import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { DotCursor } from "@/components/DotCursor";
import { IntroLoader } from "@/components/IntroLoader";
import { TransitionProvider } from "@/components/TransitionProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "baraqa.lab · Web design and development studio",
    template: "%s · baraqa.lab",
  },
  description:
    "baraqa.lab is a two-person web design and development studio in Bangladesh, building websites for businesses and organisations in the UAE, UK and USA.",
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
          <style>{`.intro-loader{display:none}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        <Motion>
          <IntroLoader />
          <DotCursor />
          <TransitionProvider>
            <Nav />
            <main className="flex-1">{children}</main>
            <Footer />
          </TransitionProvider>
        </Motion>
      </body>
    </html>
  );
}
