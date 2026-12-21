"use client";

import type { ReactNode } from "react";
import { useStore } from "@/components/store-provider";
import { getStages, type StageId } from "@/lib/process-stages";
import { StageIcon, WetMillDiagram } from "./stage-icon";

/**
 * One processing stage: number, icon, title and summary, then its steps as a
 * numbered list and why it matters. The picture comes from the page (a server
 * component), so it is passed in as children.
 */
export function ProcessStage({ id, index, children }: { id: StageId; index: number; children?: ReactNode }) {
  const { lang } = useStore();
  const stage = getStages(lang).find((s) => s.id === id);
  if (!stage) return null;
  const headingId = `stage-${id}`;
  // The wet mill has no photograph yet, so it gets a simple drawing of its steps.
  const media = children ?? (id === "wet-mill" ? <WetMillDiagram labels={stage.steps.map((s) => s.name)} /> : null);

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-6 md:scroll-mt-24 border-t border-border py-10 sm:py-14 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12"
    >
      <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="type-data flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sand"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <StageIcon id={id} className="h-10 w-10 shrink-0 text-accent" />
        </div>
        <h2 id={headingId} className="type-h2 mt-4 text-brand">
          {stage.title}
        </h2>
        <p className="type-lead mt-3 max-w-[60ch] text-foreground">{stage.summary}</p>
        <ol className="mt-6 space-y-4">
          {stage.steps.map((step) => (
            <li key={step.name} className="border-l-2 border-sand pl-4">
              <h3 className="type-title text-brand">{step.name}</h3>
              <p className="mt-1 max-w-[60ch] text-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-[60ch] rounded-r-lg border-l-4 border-accent bg-accent-soft px-4 py-3 text-foreground">{stage.why}</p>
      </div>
      {media && <div className={`mt-8 lg:mt-0 lg:self-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>{media}</div>}
    </section>
  );
}
