"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo } from "react";
import { BrandMark, BrandWordmark } from "@/components/brand-mark";
import { useCatalog } from "@/lib/catalog-overrides";
import { published } from "@/lib/data";
import { CURRENCIES } from "@/lib/currency";
import { getT } from "@/lib/i18n";
import type { Currency } from "@/lib/types";
import { useStore } from "./store-provider";

type BarItem = { href: string; label: string; category?: string };

/**
 * The category bar, Amazon style: the coffee range first, then the
 * cooperative's own pages. A link is current when its path (and, for the
 * shop's categories, its category) matches the page.
 */
function BarLinks({ items, pathname, category }: { items: BarItem[]; pathname: string | null; category: string | null }) {
  return (
    <>
      {items.map((item) => {
        const path = item.href.split("?")[0];
        const current =
          item.category !== undefined
            ? pathname === "/shop" && (category ?? "") === item.category
            : pathname === path || (pathname?.startsWith(`${path}/`) ?? false);
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            aria-current={current ? "page" : undefined}
            className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-md px-2.5 text-[0.9375rem] focus-visible:-outline-offset-2 pointer-fine:hover:bg-white/10 ${
              current ? "bg-white/15 font-semibold text-white" : "font-medium text-sand"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function ActiveBarLinks({ items }: { items: BarItem[] }) {
  return <BarLinks items={items} pathname={usePathname()} category={useSearchParams().get("category")} />;
}

/** Search the coffee range. A plain GET form, so it works before the page's script has loaded. */
function SearchBox({ className = "", id }: { className?: string; id: string }) {
  const { lang } = useStore();
  const t = getT(lang);
  return (
    <form action="/shop" role="search" className={`flex min-w-0 ${className}`}>
      <label htmlFor={id} className="sr-only">
        {t.searchLabel}
      </label>
      <input
        id={id}
        name="q"
        type="search"
        enterKeyHint="search"
        placeholder={t.searchPlaceholder}
        className="min-h-11 min-w-0 flex-1 rounded-l-lg border border-r-0 border-field-border bg-surface px-3 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
      />
      <button
        type="submit"
        aria-label={t.searchLabel}
        className="inline-flex min-h-11 w-12 shrink-0 items-center justify-center rounded-r-lg bg-cherry text-white pointer-fine:hover:bg-cherry-hover"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
    </form>
  );
}

/**
 * How many bags the order list can actually send: products that exist, are on
 * sale and in stock, each line capped at the stock left. This matches the
 * order list page rather than the raw saved numbers.
 */
function useOrderableCount() {
  const { cart, loaded } = useStore();
  const { orderable: products } = useCatalog();
  const count = useMemo(
    () =>
      cart.reduce((n, item) => {
        const product = products.find((p) => p.slug === item.slug);
        if (!product || product.hidden || product.stock <= 0) return n;
        return n + Math.min(item.quantity, product.stock);
      }, 0),
    [cart, products],
  );
  return { count, loaded };
}

/** "My order" pill. The count badge pops each time something is added (not when a quantity is edited). */
function OrderPill({ className = "" }: { className?: string }) {
  const { count: itemCount, loaded } = useOrderableCount();
  const { adds, lang } = useStore();
  const t = getT(lang);
  // While prices are on request, people order on WhatsApp, so an empty order list is only clutter.
  if (!published.prices && itemCount === 0) return null;

  return (
    <Link
      href="/cart"
      aria-label={loaded ? `${t.myOrder}, ${itemCount.toLocaleString("en-GB")} ${itemCount === 1 ? "item" : "items"}` : t.myOrder}
      className={`press inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-cherry py-2 pl-3.5 pr-1.5 text-sm font-semibold text-brand-contrast pointer-fine:hover:bg-cherry-hover ${className}`}
    >
      {t.myOrder}
      {/* Empty until the saved list is read, so it never flashes "0" first. */}
      <span
        key={adds}
        aria-hidden="true"
        className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-surface px-1.5 text-xs font-bold text-cherry tabular-nums ${
          adds > 0 ? "anim-pop" : ""
        }`}
      >
        {loaded ? (itemCount > 99 ? "99+" : itemCount) : ""}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const { currency, setCurrency, lang, setLang } = useStore();
  const t = getT(lang);
  const items: BarItem[] = [
    { href: "/shop", label: t.allCoffee, category: "" },
    { href: "/shop?category=green", label: t.categoryGreen, category: "green" },
    { href: "/shop?category=roasted", label: t.categoryRoasted, category: "roasted" },
    { href: "/shop?category=micro-lot", label: t.categoryMicroLot, category: "micro-lot" },
    { href: "/shop?category=subscription", label: t.categorySubscription, category: "subscription" },
    { href: "/our-story", label: t.ourStory },
    { href: "/process", label: t.ourProcess },
    { href: "/trace", label: t.traceABag },
  ];
  // Screen readers and translation tools read the page in the language shown.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    // Stays in view from md up, where there is room for it; on a phone the page gets the whole screen.
    <header className="z-40 print:hidden md:sticky md:top-0">
      {/*
        Row 1: logo, search (md up), currency and language, sign in, order.
        Row 2 on phones: the search box, full width.
        Then the dark category bar, which scrolls sideways on phones.
      */}
      <div className="border-b border-border bg-background/95 md:backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-x-2 px-4 py-1.5 md:gap-x-4 md:py-2">
          <Link href="/" className="mr-auto inline-flex min-h-11 shrink-0 items-center gap-2 text-brand md:mr-2">
            <BrandMark className="h-9 w-9 shrink-0" />
            <BrandWordmark className="text-2xl leading-none sm:text-[1.65rem]" />
            <span className="sr-only">GREENVENTURES Coffee, home</span>
          </Link>
          <SearchBox id="search-desktop" className="hidden flex-1 md:flex" />
          <label className="sr-only" htmlFor="currency">
            Display currency
          </label>
          <select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="hidden min-h-11 rounded-lg border border-field-border bg-surface px-2 text-sm font-medium sm:block"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c === "XAF" ? "FCFA" : c}
              </option>
            ))}
          </select>
          <button
            type="button"
            aria-label={lang === "en" ? "Switch to French" : "Passer en anglais"}
            onClick={() => setLang(lang === "en" ? "fr" : "en")}
            className="min-h-11 min-w-11 shrink-0 rounded-lg border border-field-border bg-surface px-2.5 text-sm font-semibold tabular-nums"
          >
            {lang === "en" ? "FR" : "EN"}
          </button>
          <Link
            href="/account"
            prefetch={false}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 px-1 text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
            </svg>
            <span className="max-lg:sr-only">{t.signIn}</span>
          </Link>
          <OrderPill />
        </div>
        <div className="px-4 pb-2 md:hidden">
          <SearchBox id="search-mobile" />
        </div>
      </div>
      <nav aria-label="Main" className="on-dark bg-brand">
        <div className="mx-auto flex max-w-6xl gap-x-1 overflow-x-auto px-2 [mask-image:linear-gradient(to_right,#000_calc(100%-1.5rem),transparent)] [scrollbar-width:none] lg:[mask-image:none]">
          <Suspense fallback={<BarLinks items={items} pathname={null} category={null} />}>
            <ActiveBarLinks items={items} />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
