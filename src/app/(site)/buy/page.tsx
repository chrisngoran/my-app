import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import cherries from "@/assets/story/cherries.jpg";
import handSorting from "@/assets/story/hand-sorting.jpg";
import millHuller from "@/assets/story/mill-huller.jpg";
import millLine from "@/assets/story/mill-line.jpg";
import { OriginFacts } from "@/components/buyers/origin-facts";
import { LotsList } from "@/components/buyers/lots-list";
import { QuoteForm } from "@/components/buyers/quote-form";
import { T } from "@/components/t";
import { cooperative, saleLots } from "@/lib/data";
import type { Translations } from "@/lib/i18n";
import { phoneLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Buy green coffee",
  description:
    "Green Arabica by the bag from GREENVENTURES Cooperative in Kumbo, Cameroon, for roasters and exporters. Request a sample or a quote on WhatsApp.",
};

const STEPS: { title: keyof Translations; text: keyof Translations }[] = [
  { title: "buyStep1Title", text: "buyStep1Text" },
  { title: "buyStep2Title", text: "buyStep2Text" },
  { title: "buyStep3Title", text: "buyStep3Text" },
];

export default function BuyPage() {
  return (
    <>
      <section aria-labelledby="buy-heading" className="on-dark bg-brand text-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h1 id="buy-heading" className="type-h1 text-white">
              <T k="buyHeading" />
            </h1>
            <p className="type-lead mt-4 max-w-[56ch] font-[450] text-sand">
              <T k="buyLead" />
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/buy?type=sample#quote" className="btn btn-primary btn-lg">
                <T k="requestSample" />
              </Link>
              <Link href="/buy?type=quote#quote" className="btn btn-on-dark btn-lg">
                <T k="getQuote" />
              </Link>
            </div>
          </div>
          <Image
            src={millLine}
            alt="Tall green elevator columns marked Green Ventures linking the machines of the processing line"
            sizes="(min-width: 1024px) 460px, 100vw"
            placeholder="blur"
            priority
            className="aspect-[4/3] w-full rounded-2xl object-cover object-top"
          />
        </div>
        <div className="pb-4">
          <OriginFacts tone="dark" />
        </div>
      </section>

      <section id="lots" aria-labelledby="lots-heading" className="mx-auto max-w-6xl scroll-mt-36 px-4 py-12 sm:py-16">
        <h2 id="lots-heading" className="type-h2 text-brand">
          <T k="lotsHeading" />
        </h2>
        <p className="mt-2 text-muted">
          <T k="lotsLead" />
        </p>
        <div className="mt-6">
          <LotsList lots={saleLots} />
        </div>
      </section>

      <section aria-labelledby="buy-steps-heading" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <h2 id="buy-steps-heading" className="type-h2 text-brand">
            <T k="buyStepsHeading" />
          </h2>
          <ol className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[repeat(3,minmax(0,1fr))]">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-brand pt-4">
                <span aria-hidden="true" className="type-data text-2xl text-cherry tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="type-title mt-1 text-brand">
                  <T k={s.title} />
                </h3>
                <p className="mt-2 max-w-[42ch] text-foreground">
                  <T k={s.text} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="quote" aria-labelledby="quote-heading" className="mx-auto max-w-6xl scroll-mt-36 px-4 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <div>
            <h2 id="quote-heading" className="type-h2 text-brand">
              <T k="formHeading" />
            </h2>
            <p className="mt-2 max-w-[60ch] text-muted">
              <T k="formLead" />
            </p>
            <div className="mt-6 rounded-2xl border border-border bg-surface p-5 sm:p-8">
              <QuoteForm lotCodes={saleLots.map((l) => l.code)} />
            </div>
          </div>
          <aside className="self-start rounded-2xl border border-border bg-surface p-5">
            <h3 className="type-title text-brand">
              <T k="footerContact" />
            </h3>
            <p className="mt-3">
              <a href={phoneLink()} className="type-data inline-flex min-h-11 items-center text-lg text-brand underline-offset-4 hover:underline">
                {cooperative.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${cooperative.email}`} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 [overflow-wrap:anywhere]">
                {cooperative.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-muted">{cooperative.location}</p>
          </aside>
        </div>
      </section>

      <section aria-labelledby="trust-heading" className="mx-auto max-w-6xl px-4 pb-4">
        <div className="border-t border-brand/20 pt-10">
          <div className="mb-10 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-3 sm:grid-cols-[2fr_1fr_1fr] sm:gap-4">
            <Image
              src={millHuller}
              alt="A green-painted processing machine marked Green Ventures, with a hopper, fan housing and belt-driven motor"
              sizes="(min-width: 640px) 50vw, 100vw"
              placeholder="blur"
              className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover sm:col-span-1 sm:row-span-1 sm:h-full"
            />
            <Image
              src={handSorting}
              alt="Women at long tables under a tin roof, sorting green coffee beans by hand"
              sizes="(min-width: 640px) 25vw, 50vw"
              placeholder="blur"
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
            <Image
              src={cherries}
              alt="A cluster of Arabica coffee cherries on the branch, most ripe red, some still orange and green"
              sizes="(min-width: 640px) 25vw, 50vw"
              placeholder="blur"
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
          </div>
          <h2 id="trust-heading" className="type-h2 text-brand">
            <T k="trustHeading" />
          </h2>
          <p className="mt-3 max-w-[60ch] text-foreground">
            <T k="trustLead" />
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/process" className="btn btn-secondary">
              <T k="ourProcess" />
            </Link>
            <Link href="/our-story" className="btn btn-secondary">
              <T k="ourStory" />
            </Link>
            <Link href="/trace" className="btn btn-secondary">
              <T k="traceABag" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
