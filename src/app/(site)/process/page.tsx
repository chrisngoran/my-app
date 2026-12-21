import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import cherries from "@/assets/story/cherries.jpg";
import handSorting from "@/assets/story/hand-sorting.jpg";
import millLine from "@/assets/story/mill-line.jpg";
import { ProcessStage } from "@/components/process/process-stage";
import { StageIcon } from "@/components/process/stage-icon";
import { T } from "@/components/t";
import type { StageId } from "@/lib/process-stages";

export const metadata: Metadata = {
  title: "Our process",
  description:
    "How GREENVENTURES coffee goes from cherry to green bean: harvesting, wet mill processing, dry mill processing and green bean sorting.",
};

const STAGES: { id: StageId; key: "harvesting" | "wetMill" | "dryMill" | "sorting" }[] = [
  { id: "harvesting", key: "harvesting" },
  { id: "wet-mill", key: "wetMill" },
  { id: "dry-mill", key: "dryMill" },
  { id: "sorting", key: "sorting" },
];

const photoClass = "aspect-[4/3] w-full rounded-lg object-cover";

export default function ProcessPage() {
  return (
    <>
      <section aria-labelledby="process-heading" className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:pb-10 sm:pt-14">
        <div className="max-w-3xl">
          <h1 id="process-heading" className="type-h1 text-brand">
            <T k="processHeading" />
          </h1>
          <p className="type-lead mt-5 max-w-[60ch] text-foreground">
            <T k="processLead" />
          </p>
        </div>
        {/* Jump links to each stage, as icons with their names. */}
        <nav aria-label="Processing stages" className="mt-8">
          <ol className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-[repeat(4,minmax(0,1fr))]">
            {STAGES.map((s, i) => (
              <li key={s.id} className="bg-surface">
                <a
                  href={`#${s.id}`}
                  className="flex h-full min-h-11 flex-col gap-3 p-4 text-brand pointer-fine:hover:bg-accent-soft"
                >
                  <StageIcon id={s.id} className="h-9 w-9 shrink-0 text-accent" />
                  <span className="font-semibold leading-tight">
                    <span className="type-data tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>{" "}
                    <T k={`stage_${s.key}`} />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <ProcessStage id="harvesting" index={0}>
          <figure>
            <Image
              src={cherries}
              alt="A cluster of Arabica coffee cherries on the branch, most ripe red, some still orange and green"
              sizes="(min-width: 1024px) 540px, 100vw"
              placeholder="blur"
              className={photoClass}
            />
          </figure>
        </ProcessStage>
        <ProcessStage id="wet-mill" index={1} />
        <ProcessStage id="dry-mill" index={2}>
          <figure>
            <Image
              src={millLine}
              alt="Tall green elevator columns marked Green Ventures linking the machines of the processing line"
              sizes="(min-width: 1024px) 540px, 100vw"
              placeholder="blur"
              className="aspect-[4/3] w-full rounded-lg object-cover object-top"
            />
          </figure>
        </ProcessStage>
        <ProcessStage id="sorting" index={3}>
          <figure>
            <Image
              src={handSorting}
              alt="Women at long tables under a tin roof, sorting green coffee beans by hand"
              sizes="(min-width: 1024px) 540px, 100vw"
              placeholder="blur"
              className={photoClass}
            />
          </figure>
        </ProcessStage>
      </div>

      {/* Ends on mist, like Our story, so it does not run into the footer. */}
      <section aria-labelledby="process-order-heading" className="mx-auto max-w-6xl px-4 pb-4 pt-2">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-brand/20 pt-10 sm:flex-row sm:items-center">
          <h2 id="process-order-heading" className="type-h2 text-brand">
            <T k="processOrderHeading" />
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-primary btn-lg shrink-0">
              <T k="shopHarvest" />
            </Link>
            <Link href="/trace" className="btn btn-secondary btn-lg shrink-0">
              <T k="traceABag" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
