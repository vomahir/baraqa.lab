import Link from "next/link";
import { Logo } from "./Logo";
import { EMAIL, NAV_LINKS, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="hairline mt-24 border-t">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-75">
            A two-person web design and development studio in Bangladesh,
            working with clients in the UAE, UK and USA.
          </p>
        </div>

        <div className="text-sm">
          <h2 className="mb-3 text-xs uppercase tracking-widest opacity-75">
            Contact
          </h2>
          <ul>
            <li>
              <a href={`mailto:${EMAIL}`} className="block py-2.5 hover:underline underline-offset-4">
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2.5 hover:underline underline-offset-4"
              >
                WhatsApp {WHATSAPP_NUMBER}
              </a>
            </li>
          </ul>
        </div>

        <div className="text-sm">
          <h2 className="mb-3 text-xs uppercase tracking-widest opacity-75">
            Pages
          </h2>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-2.5 hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/book" className="block py-2.5 hover:underline underline-offset-4">
                Book free consultation
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="hairline mx-auto max-w-5xl border-t px-6 py-5 text-xs opacity-75">
        © baraqa.lab
      </div>
    </footer>
  );
}
