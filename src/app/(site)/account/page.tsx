import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import cherries from "@/assets/story/cherries.jpg";
import { Suspense } from "react";
import { OrderTimeline } from "@/components/order-timeline";
import { GoogleMark } from "@/components/staff-google-button";
import { signOutCustomer } from "@/lib/customer-actions";
import { customerId } from "@/lib/customer-session";
import { customerById, hasDatabase, ordersForCustomer } from "@/lib/db";
import { googleClientConfigured } from "@/lib/google-auth";
import { T } from "@/components/t";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "My account",
  robots: { index: false, follow: false },
};

const SIGNIN_ERRORS: Record<string, string> = {
  "google-failed": "Google sign-in did not finish. Try again.",
  "google-off": "Signing in is not available yet. You can still track an order with its reference.",
};

export default function AccountPage({ searchParams }: { searchParams: Promise<{ signin?: string }> }) {
  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-x-0 top-0 h-64 bg-accent sm:h-72" />
      <div className="relative mx-auto w-full max-w-5xl px-4 pb-12 pt-6 sm:pt-12">
        <Suspense fallback={<div className="h-80 animate-pulse rounded-3xl bg-border/40 motion-reduce:animate-none" />}>
          <Account searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function Account({ searchParams }: { searchParams: Promise<{ signin?: string }> }) {
  const reason = (await searchParams).signin ?? "";
  const id = hasDatabase() ? await customerId() : null;
  const customer = id ? await customerById(id).catch(() => null) : null;

  if (!id || !customer) {
    const canSignIn = hasDatabase() && googleClientConfigured();
    return (
      <>
        <header className="anim-lift on-dark max-w-2xl text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent-soft"><T k="myAccount" /></p>
          <h1 className="type-h1 mt-2 text-white"><T k="accountWelcome" /></h1>
          <p className="type-lead mt-3 text-white/85"><T k="accountLead" /></p>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
          <section aria-labelledby="signin-heading" className="anim-lift card-hover overflow-hidden rounded-3xl border border-border bg-surface shadow-float" style={{ animationDelay: "80ms" }}>
            <div className="relative h-40 sm:h-52">
              <Image
                src={cherries}
                alt="A cluster of Arabica coffee cherries on the branch, most ripe red, some still orange and green"
                sizes="(min-width: 1024px) 560px, 100vw"
                placeholder="blur"
                priority
                className="card-photo absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute inset-x-5 bottom-3 text-sm font-semibold text-white">
                <T k="accountPhotoCaption" />
              </p>
            </div>
            <div className="p-6 sm:p-8">
              <h2 id="signin-heading" className="type-title text-brand"><T k="accountSignInTitle" /></h2>
              {SIGNIN_ERRORS[reason] && (
                <p role="alert" className="mt-4 rounded-lg bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
                  {SIGNIN_ERRORS[reason]}
                </p>
              )}
              {canSignIn ? (
                <a
                  href="/api/auth/google?as=customer&next=%2Faccount"
                  className="press mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-xl border border-field-border bg-white px-5 text-base font-semibold text-[#1f1f1f] shadow-sm pointer-fine:hover:shadow-md"
                >
                  <GoogleMark />
                  <T k="continueWithGoogle" />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="mt-5 flex min-h-14 w-full cursor-not-allowed items-center justify-center gap-3 rounded-xl border border-field-border bg-white px-5 text-base font-semibold text-[#1f1f1f] opacity-50"
                >
                  <GoogleMark />
                  <T k="continueWithGoogle" />
                </span>
              )}
              <p className="mt-3 text-center text-xs text-muted">
                <T k={canSignIn ? "accountPrivacy" : "accountsOff"} />
              </p>
              <ul className="mt-6 space-y-3 border-t border-border pt-6">
                {(["accountPerk1", "accountPerk2", "accountPerk3"] as const).map((k) => (
                  <li key={k} className="flex items-start gap-3">
                    <span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="text-foreground"><T k={k} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="grid gap-6">
            <section aria-labelledby="guest-heading" className="anim-lift card-hover rounded-3xl border border-border bg-surface p-6 shadow-float sm:p-8" style={{ animationDelay: "160ms" }}>
              <h2 id="guest-heading" className="type-title text-brand"><T k="accountGuestTitle" /></h2>
              <p className="mt-2 text-sm text-muted"><T k="trackLead" /></p>
              <form action="/track" className="mt-5 flex gap-2">
                <label className="min-w-0 flex-1">
                  <span className="sr-only">Order reference</span>
                  <input
                    name="ref"
                    placeholder="GV-7K3PQ"
                    autoCapitalize="characters"
                    autoComplete="off"
                    spellCheck={false}
                    className="block min-h-12 w-full rounded-lg border border-field-border bg-surface px-3 text-base uppercase tracking-wide text-foreground transition-shadow focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20"
                  />
                </label>
                <button type="submit" className="btn btn-primary btn-lg">
                  <T k="trackAction" />
                </button>
              </form>
            </section>

            <section className="anim-lift rounded-3xl bg-accent-soft p-6 sm:p-8" style={{ animationDelay: "240ms" }}>
              <p className="font-semibold text-brand"><T k="accountHelp" /></p>
              <a
                href={whatsappLink("Hello GREENVENTURES, I have a question about my order.")}
                className="press mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-white"
              >
                <T k="accountHelpAction" />
              </a>
            </section>
          </div>
        </div>
      </>
    );
  }

  let orders: Awaited<ReturnType<typeof ordersForCustomer>> = [];
  let failed = false;
  try {
    orders = await ordersForCustomer(id);
  } catch (e) {
    console.error("Could not read customer orders", e);
    failed = true;
  }

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-6 shadow-float sm:p-10">
      <h1 className="type-h2 text-brand"><T k="myAccount" /></h1>
      <p className="mt-2 text-muted [overflow-wrap:anywhere]">
        Signed in as {customer.name ? `${customer.name} (${customer.email})` : customer.email}.
      </p>
      <h2 className="type-title mt-8 text-brand"><T k="myOrders" /></h2>
      {failed ? (
        <p className="mt-3 text-sm text-muted"><T k="ordersLoadFailed" /></p>
      ) : orders.length === 0 ? (
        <p className="mt-3 text-muted">
          No orders yet. Orders you send on WhatsApp while signed in appear here.{" "}
          <Link href="/shop" className="font-semibold text-accent underline underline-offset-[3px]">
            <T k="browseCoffee" />
          </Link>
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          {orders.map((o) => (
            <OrderTimeline key={o.id} order={o} />
          ))}
        </div>
      )}
      <form action={signOutCustomer} className="mt-8">
        <button type="submit" className="btn btn-secondary w-full">
          <T k="signOut" />
        </button>
      </form>
    </div>
  );
}
