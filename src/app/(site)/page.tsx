import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import cherries from "@/assets/story/cherries.jpg";
import handSorting from "@/assets/story/hand-sorting.jpg";
import { T } from "@/components/t";
import { TCall } from "@/components/t-call";
import { SHIPPING_XAF } from "@/components/storefront/catalog";
import { HeroRidge } from "@/components/storefront/hero-art";
import { StageIcon } from "@/components/process/stage-icon";
import { LotsList } from "@/components/buyers/lots-list";
import { RipenOnView } from "@/components/storefront/ripen-on-view";
import { LotSearch } from "@/components/trace/lot-search";
import { formatFcfaText } from "@/lib/currency";
import { cooperative, farmers, lots, published, saleLots } from "@/lib/data";
import type { StageId } from "@/lib/process-stages";
import type { Translations } from "@/lib/i18n";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "GREENVENTURES Cooperative Society Ltd · Traceable Arabica from Kumbo, Cameroon" },
  description: cooperative.story,
};



const STAGES: { id: StageId; key: keyof Translations }[] = [
  { id: "harvesting", key: "stage_harvesting" },
  { id: "wet-mill", key: "stage_wetMill" },
  { id: "dry-mill", key: "stage_dryMill" },
  { id: "sorting", key: "stage_sorting" },
];

const BUY_STEPS: { title: keyof Translations; text: keyof Translations }[] = [
  { title: "buyStep1Title", text: "buyStep1Text" },
  { title: "buyStep2Title", text: "buyStep2Text" },
  { title: "buyStep3Title", text: "buyStep3Text" },
];

const textLink =
  "inline-flex min-h-11 items-center font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2";

export default function Home() {

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: cooperative.name,
    alternateName: cooperative.shortName,
    url: process.env.NEXT_PUBLIC_SITE_URL || undefined,
    logo: "/icon.png",
    email: cooperative.email,
    telephone: cooperative.phone,
    address: { "@type": "PostalAddress", addressLocality: "Kumbo", addressRegion: "North West Region", addressCountry: "CM" },
    sameAs: cooperative.facebook ? [cooperative.facebook] : undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      {/*
        Hero: the coffee itself on volcanic soil. On a phone the portrait photo
        fills the screen behind the words, under a soil scrim; from lg it takes
        the right half at its own resolution, with the words on soil beside it.
      */}
      <section aria-labelledby="hero-heading">
        <div className="on-dark relative isolate overflow-hidden bg-brand">
          <figure className="absolute inset-0 -z-10 lg:left-1/2">
            <Image
              src={cherries}
              alt="A cluster of Arabica coffee cherries on the branch, most ripe red, some still orange and green"
              priority
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover object-[50%_35%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_top,rgb(35_26_22/0.94)_0%,rgb(35_26_22/0.78)_42%,rgb(35_26_22/0.2)_100%)] lg:bg-[linear-gradient(to_right,var(--brand)_0%,rgb(51_34_27/0.35)_22%,transparent_45%)]"
            />
            <figcaption className="absolute bottom-3 right-4 hidden text-xs text-mist-on-soil lg:block">
              Arabica cherries ripening on the branch.
            </figcaption>
          </figure>
          <div className="mx-auto grid min-h-[82svh] max-w-6xl content-end px-4 pb-12 pt-40 sm:min-h-[70svh] lg:min-h-[600px] lg:grid-cols-2 lg:content-center lg:py-20">
            <div className="anim-enter max-w-xl lg:pr-10">
              <h1 id="hero-heading" className="type-display text-white">
                <T k="heroHeading" />
              </h1>
              <p className="type-lead mt-5 max-w-[56ch] font-[450] tracking-[0.01em] text-sand">
                <T k="heroBuyLead" />
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/buy?type=sample#quote" className="btn btn-primary btn-lg">
                  <T k="requestSample" />
                </Link>
                <Link href="/buy?type=quote#quote" className="btn btn-on-dark btn-lg">
                  <T k="getQuote" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Six farms on one ridge, once the farm records are real. */}
        {published.farmers && (
          <div className="mx-auto max-w-6xl px-4 pt-10">
            <RipenOnView className="h-64 sm:h-72 lg:h-72">
              <HeroRidge farmers={farmers} labelledBy="ridge-caption" className="h-full" />
            </RipenOnView>
          </div>
        )}

        <div className={published.lots ? "on-dark bg-brand text-sand" : "border-b border-border bg-surface"}>
          {published.lots ? (
            <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-5 px-4 py-6 lg:grid-cols-[repeat(12,minmax(0,1fr))] lg:items-end lg:py-8">
              <p id="ridge-caption" className="text-sm text-mist-on-soil lg:col-span-5 lg:pb-3">
                Member farms by altitude.
              </p>
              <div className="max-w-xl lg:col-span-7 lg:max-w-none">
                <LotSearch codes={lots.map((l) => l.code)} tone="dark" label="Have a bag? Enter its lot code" />
              </div>
            </div>
          ) : (
            // How buying works, said once, where a business buyer looks first.
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-7 sm:flex-row sm:items-center sm:justify-between lg:py-8">
              <div>
                <p className="type-title text-brand">
                  <T k="orderStripTitle" />
                </p>
                <p className="mt-1 text-muted">
                  <T k="orderStripText" />
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={whatsappLink(`Hello ${cooperative.shortName}, I would like to order coffee.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <T k="messageOnWhatsApp" />
                </a>
                <a href={phoneLink()} className="type-data inline-flex min-h-11 items-center text-lg text-brand underline-offset-4 hover:underline">
                  <span className="whitespace-nowrap">{cooperative.phone}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Current lots, as a buyer compares them, with the way to ask for a sample. */}
      <section aria-labelledby="lots-heading" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div className="max-w-[62ch]">
            <h2 id="lots-heading" className="type-h2 text-brand">
              <T k="lotsHeading" />
            </h2>
            <p className="mt-2 text-muted">
              <T k="lotsLead" />
            </p>
          </div>
          <Link href="/buy" className={textLink}>
            <T k="buyNav" />
          </Link>
        </div>
        <div className="mt-6">
          <LotsList lots={saleLots} />
        </div>
      </section>

      {/* How buying works: three steps on soil, with the button that starts them. */}
      <section aria-labelledby="how-heading" className="on-dark bg-brand text-sand">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <div className="max-w-[60ch]">
              <h2 id="how-heading" className="type-h2 text-white">
                <T k="buyStepsHeading" />
              </h2>
              <p className="mt-3 text-mist-on-soil">
                <T k="buyLead" />
              </p>
            </div>
            <Link href="/buy?type=quote#quote" className="btn btn-primary btn-lg shrink-0">
              <T k="getQuote" />
            </Link>
          </div>
          <ol className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[repeat(3,minmax(0,1fr))] md:gap-10">
            {BUY_STEPS.map((step, i) => (
              <li key={step.title} className="border-t border-white/20 pt-5">
                <span aria-hidden="true" className="type-data text-3xl text-cherry-lift tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="type-title mt-2 text-white">
                  <T k={step.title} />
                </h3>
                <p className="mt-2 max-w-[42ch] text-mist-on-soil">
                  <T k={step.text} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The cooperative in one picture and one paragraph, then the way into the full story. */}
      <section aria-labelledby="story-band-heading" className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Image
            src={handSorting}
            alt="Women at long tables under a tin roof, sorting green coffee beans by hand"
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 100vw"
            placeholder="blur"
            className="aspect-[4/5] w-full max-w-md rounded-2xl object-cover"
          />
          <div>
            <h2 id="story-band-heading" className="type-h2 max-w-[22ch] text-brand">
              <T k="storyHeading" />
            </h2>
            <p className="type-lead mt-5 max-w-[60ch] text-foreground">
              <T k="storyLead1" />
            </p>
            <Link href="/our-story" className={`${textLink} mt-4`}>
              <T k="storyMore" />
            </Link>
          </div>
        </div>
      </section>

      {/* From cherry to green bean: the four stages, each a way into the process page. */}
      <section aria-labelledby="process-teaser-heading" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="max-w-[62ch]">
              <h2 id="process-teaser-heading" className="type-h2 text-brand">
                <T k="processHeading" />
              </h2>
              <p className="mt-3 text-foreground">
                <T k="processLead" />
              </p>
            </div>
            <Link href="/process" className="btn btn-secondary shrink-0">
              <T k="processStepsLink" />
            </Link>
          </div>
          <ol className="mt-8 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-[repeat(4,minmax(0,1fr))]">
            {STAGES.map((st, i) => (
              <li key={st.id} className="bg-surface">
                <Link href={`/process#${st.id}`} prefetch={false} className="flex h-full min-h-11 flex-col gap-3 p-4 text-brand sm:p-5 pointer-fine:hover:bg-accent-soft">
                  <StageIcon id={st.id} className="h-9 w-9 text-accent" />
                  <span className="font-semibold leading-tight">
                    <span className="type-data tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>{" "}
                    <T k={st.key} />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Traceability: one sentence and the way in. The lot record above is the example. */}
      {published.lots && (
      <section aria-labelledby="trace-heading" className="border-y border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-12 sm:py-14 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-[60ch]">
            <h2 id="trace-heading" className="type-h2 text-brand">
              <T k="traceHeading" />
            </h2>
            <p className="mt-4 text-foreground">
              <T k="traceLead" />
            </p>
          </div>
          <Link href="/trace" className="btn btn-go btn-lg shrink-0">
            <T k="traceABag" />
          </Link>
        </div>
      </section>
      )}

      {/* Closing: a fact, the two ways to buy, and how to reach the cooperative. */}
      <section aria-labelledby="cta-heading" className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:pt-14">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 id="cta-heading" className="type-h2 max-w-2xl text-brand">
              {published.prices ? (
                <TCall k="shippingHeading" args={[formatFcfaText(SHIPPING_XAF.local)]} />
              ) : (
                <T k="deliveryHeading" />
              )}
            </h2>
            <p className="mt-3 max-w-[60ch] text-foreground"><T k="cafesRoasters" /></p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/buy?type=sample#quote" className="btn btn-primary btn-lg">
                <T k="requestSample" />
              </Link>
              <Link href="/buy?type=quote#quote" className="btn btn-secondary btn-lg">
                <T k="getQuote" />
              </Link>
            </div>
          </div>
          <dl className="grid content-start gap-y-4 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-1">
            <div>
              <dt className="type-label text-muted"><T k="whatsAppOrPhoneLabel" /></dt>
              <dd className="type-data mt-1 text-lg text-foreground">
                <span className="whitespace-nowrap">{cooperative.phone}</span>
              </dd>
              <dd className="flex flex-wrap gap-x-6">
                <a
                  href={whatsappLink(`Hello ${cooperative.shortName}, I have a question about your coffee.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  <T k="messageOnWhatsApp" />
                </a>
                <a
                  href={phoneLink()}
                  className="inline-flex min-h-11 items-center font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  <T k="callUs" />
                </a>
              </dd>
            </div>
            <div>
              <dt className="type-label text-muted"><T k="emailLabel" /></dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${cooperative.email}`}
                  className="inline-flex min-h-11 max-w-full items-center text-accent underline decoration-1 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-2"
                >
                  {cooperative.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="type-label text-muted"><T k="whereWeAreLabel" /></dt>
              <dd className="mt-1 text-foreground">{cooperative.location}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
