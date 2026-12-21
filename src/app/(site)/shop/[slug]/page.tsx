import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { T } from "@/components/t";
import { CATEGORY_LABELS, formatWeight } from "@/components/storefront/catalog";
import {
  LiveProductDescription,
  LiveProductImage,
  LiveProductName,
  LiveProductStock,
} from "@/components/storefront/live-product";
import { LotTag } from "@/components/storefront/lot-tag";
import { isRotating, ProductGrid } from "@/components/storefront/product-card";
import { ProductReviews } from "@/components/reviews/product-reviews";
import { ShareLinks } from "@/components/share-links";
import { ProductPurchase } from "@/components/storefront/product-purchase";
import { getFarmer, getLot, getProduct, products, published } from "@/lib/data";

// Unknown slugs must wait for the full render so notFound() returns a real 404
// instead of a streamed soft 404 with status 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
    // The card Facebook and WhatsApp show when this coffee's link is shared. No price on it: shared cards are kept for weeks.
    openGraph: {
      type: "website",
      siteName: "GREENVENTURES Cooperative Society Ltd",
      locale: "en_GB",
      title: `${product.name} · GREENVENTURES Coffee`,
      description: product.description,
      url: `/shop/${product.slug}`,
      images: [{ url: `/share/${product.slug}.jpg`, width: 1200, height: 630, alt: `${product.name}, GREENVENTURES Cooperative Society Ltd` }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  // A subscription is filled from rotating lots, so it shows no single lot record.
  const rotating = isRotating(product);
  const lot = rotating || !published.lots ? undefined : getLot(product.lotCode);
  const growers = lot && published.farmers ? lot.farmerIds.flatMap((id) => getFarmer(id) ?? []) : [];
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  // The lot tag carries processing, variety, altitude, harvest and score; these are the bag's own facts.
  const details: { labelKey: "weight" | "roast"; value: string }[] = [
    { labelKey: "weight", value: formatWeight(product.weightGrams) },
    ...(product.roast
      ? [{ labelKey: "roast" as const, value: product.roast }]
      : product.category === "green"
        ? [{ labelKey: "roast" as const, value: "Unroasted (green)" }]
        : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}${product.image}`,
    brand: { "@type": "Brand", name: "GREENVENTURES" },
    // Only real prices go into search results.
    offers: published.prices ? {
      "@type": "Offer",
      priceCurrency: "XAF",
      price: product.priceXaf,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: "GREENVENTURES Cooperative Society Ltd" },
    } : undefined,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-3 sm:pb-12 sm:pt-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2">
          <li>
            <Link href="/shop" className="inline-flex min-h-11 items-center hover:text-brand hover:underline">
              <T k="shopBreadcrumb" />
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/shop?category=${product.category}`}
              className="inline-flex min-h-11 items-center hover:text-brand hover:underline"
            >
              {CATEGORY_LABELS[product.category]}
            </Link>
          </li>
          {/* The page title repeats the name right below, so phones skip this crumb. */}
          <li aria-hidden="true" className="max-sm:hidden">
            /
          </li>
          <li aria-current="page" className="min-w-0 py-3 text-foreground [overflow-wrap:anywhere] max-sm:hidden">
            <LiveProductName slug={product.slug} fallback={product.name} />
          </li>
        </ol>
      </nav>

      {/*
        Amazon-style product page: picture, then the facts, then a buy box.
        Phones: picture, title, buy box, facts. md: picture beside the rest.
        lg: three columns, with the buy box kept in view.
      */}
      <div className="mt-2 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_18rem] lg:gap-x-8">
        <div className="relative self-start overflow-hidden rounded-2xl bg-accent-soft md:row-span-3 md:sticky md:top-36 lg:row-span-2">
          <LiveProductImage
            slug={product.slug}
            fallbackSrc={product.image}
            alt={`${product.name}, ${formatWeight(product.weightGrams)} bag`}
            preload
            className="aspect-[4/3] h-auto w-full object-cover"
          />
          {/* The bag's lot code, tagged on the image at every width, as on the shop cards. */}
          {!published.lots ? null : rotating ? (
            <span aria-hidden="true" className="type-label absolute bottom-4 left-4 rounded-md bg-sand px-2.5 py-1.5 text-brand">
              <T k="rotateLots" />
            </span>
          ) : (
            <span aria-hidden="true" className="type-stencil absolute bottom-4 left-4 rounded-md bg-sand px-2.5 py-1 text-2xl text-brand">
              {product.lotCode}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h1 className="type-h1 text-brand [overflow-wrap:anywhere]">
            <LiveProductName slug={product.slug} fallback={product.name} />
          </h1>
          <div className="mt-3">
            <LiveProductStock slug={product.slug} fallback={product.stock} />
          </div>
          <LiveProductDescription
            slug={product.slug}
            fallback={product.description}
            className="type-lead mt-4 max-w-[60ch] text-foreground [overflow-wrap:anywhere]"
          />

        </div>

        <aside
          aria-label="Order"
          className="self-start rounded-2xl border border-border bg-surface p-5 md:col-start-2 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-36"
        >
            <ProductPurchase slug={product.slug} name={product.name} priceXaf={product.priceXaf} stock={product.stock} />
          <ShareLinks path={`/shop/${product.slug}`} text={`${product.name} from GREENVENTURES Cooperative Society Ltd, Kumbo:`} />
          <p className="mt-3 flex items-center gap-2 text-sm text-muted">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            <T k="shipsFrom" />
          </p>
        </aside>

        <div className="min-w-0 md:col-start-2 lg:row-start-2">
          {product.cuppingNotes.length > 0 && (
            <section aria-labelledby="notes-heading" className="mt-6">
              <h2 id="notes-heading" className="type-label text-muted">
                <T k="tastesLike" />
              </h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {product.cuppingNotes.map((n) => (
                  <li key={n} className="rounded-lg bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                    {n}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {lot && <LotTag lot={lot} growers={growers} className="mt-8" />}
          {rotating && published.lots && (
            <p className="mt-8 max-w-[60ch] border-y border-border py-4 text-foreground">
              Each month&apos;s bags come from the freshest lots we have. Every bag carries its own lot code, so you can trace
              it to the farms that grew it.
            </p>
          )}

          <section aria-labelledby="details-heading" className="mt-8">
            <h2 id="details-heading" className="type-label text-muted">
              <T k="aboutTheBag" />
            </h2>
            <dl className="mt-2 divide-y divide-border border-y border-border">
              {details.map((d) => (
                <div key={d.labelKey} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-sm text-muted"><T k={d.labelKey} /></dt>
                  <dd className="type-data text-right">{d.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <ProductReviews slug={product.slug} />
        </div>
      </div>

      <section aria-labelledby="related-heading" className="mt-14 sm:mt-16">
        <h2 id="related-heading" className="type-h2 text-brand">
          <T k="otherCoffee" />
        </h2>
        <ProductGrid
          products={related}
          layout="row"
          prefetch={false}
          className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-4 sm:mt-6 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))]"
        />
      </section>
    </div>
  );
}
