import { T } from "@/components/t";
import type { Translations } from "@/lib/i18n";

const FACTS: [keyof Translations, keyof Translations][] = [
  ["factOrigin", "factOriginValue"],
  ["factAltitude", "factAltitudeValue"],
  ["factSold", "factSoldValue"],
  ["factOrder", "factOrderValue"],
];

/** Four facts a green coffee buyer looks for first, in one strip under the hero. */
export function OriginFacts({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <dl
      className="mx-auto grid max-w-6xl grid-cols-[repeat(2,minmax(0,1fr))] gap-x-6 px-4 lg:grid-cols-[repeat(4,minmax(0,1fr))]"
    >
      {FACTS.map(([label, value]) => (
        <div key={label} className={`py-5 pr-4 ${dark ? "border-t border-white/15" : "border-t-2 border-brand"}`}>
          <dt className={`text-sm ${dark ? "text-mist-on-soil" : "text-muted"}`}>
            <T k={label} />
          </dt>
          <dd className={`type-title mt-1 ${dark ? "text-white" : "text-brand"}`}>
            <T k={value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
