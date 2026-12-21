import Link from "next/link";
import { T } from "@/components/t";
import type { SaleLot } from "@/lib/types";

/**
 * The green coffee lots for sale. Phones: one block per lot with its facts
 * as a short list. Desktop: a table, the way a buyer compares offers.
 * With no lots yet, an honest note and the way to ask for a sample.
 */
export function LotsList({ lots }: { lots: SaleLot[] }) {
  if (lots.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-field-border p-6 sm:p-8">
        <p className="type-title text-brand">
          <T k="lotsSoonTitle" />
        </p>
        <p className="mt-2 max-w-[60ch] text-foreground">
          <T k="lotsSoonText" />
        </p>
        <Link href="/buy?type=sample#quote" className="btn btn-primary mt-5">
          <T k="requestSample" />
        </Link>
      </div>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 md:hidden">
        {lots.map((l) => (
          <li key={l.code} className="rounded-2xl border border-border bg-surface p-5">
            <p className="type-stencil text-2xl text-brand">{l.code}</p>
            <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm">
              <Fact k="lotProcess" v={[l.process, l.variety].filter(Boolean).join(", ")} />
              <Fact k="lotOrigin" v={l.origin} />
              <Fact k="lotAltitude" v={l.altitude} />
              <Fact k="lotGrade" v={l.grade} />
              <Fact k="lotHarvest" v={l.harvest} />
              <Fact k="lotBags" v={`${l.bagsAvailable.toLocaleString("en-GB")} × ${l.bagKg} kg`} />
            </dl>
            <Link href={`/buy?type=sample&lot=${encodeURIComponent(l.code)}#quote`} className="btn btn-secondary mt-4 w-full">
              <T k="requestSample" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-[0.9375rem]">
          <thead>
            <tr className="border-b-2 border-brand text-sm text-muted">
              {(["lotCodeLabel", "lotProcess", "lotOrigin", "lotAltitude", "lotGrade", "lotHarvest", "lotBags"] as const).map((k) => (
                <th key={k} scope="col" className="py-2 pr-4 font-semibold">
                  <T k={k} />
                </th>
              ))}
              <th scope="col" className="py-2">
                <span className="sr-only">
                  <T k="requestSample" />
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {lots.map((l) => (
              <tr key={l.code} className="border-b border-border align-middle">
                <th scope="row" className="type-stencil py-3 pr-4 text-xl text-brand">
                  {l.code}
                </th>
                <td className="py-3 pr-4">{[l.process, l.variety].filter(Boolean).join(", ")}</td>
                <td className="py-3 pr-4">{l.origin}</td>
                <td className="py-3 pr-4 tabular-nums">{l.altitude}</td>
                <td className="py-3 pr-4">{l.grade}</td>
                <td className="py-3 pr-4">{l.harvest}</td>
                <td className="type-data py-3 pr-4 tabular-nums">
                  {l.bagsAvailable.toLocaleString("en-GB")} × {l.bagKg} kg
                </td>
                <td className="py-3 text-right">
                  <Link
                    href={`/buy?type=sample&lot=${encodeURIComponent(l.code)}#quote`}
                    className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
                  >
                    <T k="requestSample" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Fact({ k, v }: { k: "lotProcess" | "lotOrigin" | "lotAltitude" | "lotGrade" | "lotHarvest" | "lotBags"; v: string }) {
  if (!v) return null;
  return (
    <>
      <dt className="text-muted">
        <T k={k} />
      </dt>
      <dd className="text-foreground">{v}</dd>
    </>
  );
}
