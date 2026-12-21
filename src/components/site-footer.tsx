import Link from "next/link";
import { BrandMark, BrandWordmark } from "@/components/brand-mark";
import { FollowOnFacebook } from "@/components/share-links";
import { T } from "@/components/t";
import { cooperative } from "@/lib/data";
import type { Translations } from "@/lib/i18n";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";

/*
 * The soil ground the page stands on: parchment links on Volcanic Soil (11.19:1).
 * Four columns from lg (company, coffee, cooperative, contact), two on tablets,
 * one on phones. Footer links never prefetch: they are on every page, and
 * prefetching them would spend a visitor's metered data on pages they rarely open.
 */
/** Fixed, not new Date(): the footer is prerendered, and the year changes only when the site is updated. */
const COPYRIGHT_YEAR = 2026;

const footerLink = "inline-flex min-h-11 items-center text-sand underline-offset-4 hover:underline";

type FooterLink = { href: string; label: keyof Translations };

const COFFEE: FooterLink[] = [
  { href: "/shop", label: "allCoffee" },
  { href: "/shop?category=roasted", label: "categoryRoasted" },
  { href: "/shop?category=green", label: "categoryGreen" },
  { href: "/shop?category=subscription", label: "categorySubscription" },
  { href: "/track", label: "trackMyOrder" },
];

const COOPERATIVE: FooterLink[] = [
  { href: "/our-story", label: "ourStory" },
  { href: "/process", label: "ourProcess" },
  { href: "/farmers", label: "ourFarmers" },
  { href: "/trace", label: "traceABag" },
  { href: "/account", label: "myAccount" },
];

function LinkColumn({ id, title, links }: { id: string; title: keyof Translations; links: FooterLink[] }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="type-label text-sand">
        <T k={title} />
      </h2>
      <ul className="mt-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} prefetch={false} className={footerLink}>
              <T k={l.label} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-dark mt-16 bg-brand text-sand print:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-10 px-4 py-12 text-sm sm:grid-cols-[repeat(2,minmax(0,1fr))] sm:py-14 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <Link href="/" prefetch={false} className="inline-flex min-h-11 items-center gap-2">
            <BrandMark tone="dark" className="h-12 w-12 shrink-0" />
            <BrandWordmark tone="dark" className="text-3xl leading-none" />
            <span className="sr-only">{cooperative.name}, home</span>
          </Link>
          <p className="type-title mt-4 text-sand">{cooperative.name}</p>
          <p className="mt-2 max-w-[36ch] text-mist-on-soil">
            <T k="footerTagline" />
          </p>
          <p className="mt-3 text-mist-on-soil">{cooperative.location}</p>
        </div>
        <LinkColumn id="footer-coffee" title="footerCoffee" links={COFFEE} />
        <LinkColumn id="footer-coop" title="footerCooperative" links={COOPERATIVE} />
        <div className="flex min-w-0 flex-col items-start">
          <h2 className="type-label text-sand">
            <T k="footerContact" />
          </h2>
          <ul className="mt-2">
            <li>
              <a href={phoneLink()} className={`${footerLink} type-data whitespace-nowrap`}>
                {cooperative.phone}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(`Hello ${cooperative.shortName}, I have a question about your coffee.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${cooperative.email}`} className={`${footerLink} max-w-full [overflow-wrap:anywhere]`}>
                {cooperative.email}
              </a>
            </li>
            {cooperative.facebook && (
              <li>
                <FollowOnFacebook className={`${footerLink} gap-2`} />
              </li>
            )}
          </ul>
          <p className="mt-4 text-mist-on-soil">
            <T k="footerPay" />
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-4 py-1 text-xs text-mist-on-soil max-md:pb-24">
          <span className="mr-auto py-3">
            © {COPYRIGHT_YEAR} {cooperative.name}. <T k="allRightsReserved" />
          </span>
          <Link href="/portal" prefetch={false} className={footerLink}>
            Staff platform
          </Link>
          <Link href="/farmer" prefetch={false} className={footerLink}>
            Farmer login
          </Link>
          <Link href="/staff" prefetch={false} className={footerLink}>
            Staff login
          </Link>
        </div>
      </div>
    </footer>
  );
}
