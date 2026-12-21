"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useStore } from "@/components/store-provider";
import { cooperative } from "@/lib/data";
import { getT } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";

const field =
  "mt-1 min-h-11 w-full rounded-lg border border-field-border bg-surface px-3 text-base text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";
const labelCls = "type-label block text-foreground";

/**
 * A sample or quote request. Nothing is stored: the request becomes a
 * WhatsApp message (or an email) that the buyer sends themselves.
 */
function Form({ lotCodes }: { lotCodes: string[] }) {
  const params = useSearchParams();
  const { lang } = useStore();
  const t = getT(lang);
  const [kind, setKind] = useState<"sample" | "quote">(params.get("type") === "sample" ? "sample" : "quote");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [place, setPlace] = useState("");
  const initialLot = params.get("lot") ?? "";
  const [lot, setLot] = useState(lotCodes.includes(initialLot) ? initialLot : "");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState<"kg" | "bags">("bags");
  const [delivery, setDelivery] = useState("");
  const [notes, setNotes] = useState("");

  const ready = name.trim() !== "" && place.trim() !== "";
  const lines = [
    `Hello ${cooperative.shortName}, I would like ${kind === "sample" ? "a sample" : "a quote"}.`,
    `Name: ${name.trim()}`,
    company.trim() && `Company: ${company.trim()}`,
    `Town and country: ${place.trim()}`,
    `Coffee: ${lot || "Any green Arabica"}`,
    qty.trim() && `Quantity: ${qty.trim()} ${unit}`,
    delivery.trim() && `Deliver to: ${delivery.trim()}`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ].filter(Boolean) as string[];
  const message = lines.join("\n");
  const subject = `${kind === "sample" ? "Sample request" : "Quote request"}: ${name.trim()}`;

  return (
    <form
      className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-[repeat(2,minmax(0,1fr))]"
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
      }}
    >
      <fieldset className="sm:col-span-2">
        <legend className={labelCls}>{t.formWant}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(["sample", "quote"] as const).map((k) => (
            <label
              key={k}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-4 font-medium ${
                kind === k ? "border-brand bg-brand text-brand-contrast" : "border-field-border bg-surface text-foreground"
              }`}
            >
              <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
              {k === "sample" ? t.formSample : t.formQuote}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="q-name" className={labelCls}>
          {t.formName}
        </label>
        <input id="q-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="q-company" className={labelCls}>
          {t.formCompany}
        </label>
        <input id="q-company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="q-place" className={labelCls}>
          {t.formPlace}
        </label>
        <input id="q-place" required value={place} onChange={(e) => setPlace(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="q-lot" className={labelCls}>
          {t.formLot}
        </label>
        <select id="q-lot" value={lot} onChange={(e) => setLot(e.target.value)} className={field}>
          <option value="">{t.formAnyLot}</option>
          {lotCodes.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="q-qty" className={labelCls}>
          {t.formQty}
        </label>
        <div className="mt-1 flex gap-2">
          <input
            id="q-qty"
            inputMode="numeric"
            value={qty}
            onChange={(e) => setQty(e.target.value.replace(/[^\d.,]/g, ""))}
            className={`${field} mt-0 flex-1`}
          />
          <label htmlFor="q-unit" className="sr-only">
            {t.formQty}
          </label>
          <select id="q-unit" value={unit} onChange={(e) => setUnit(e.target.value as "kg" | "bags")} className={`${field} mt-0 w-28`}>
            <option value="bags">{t.formUnitBags}</option>
            <option value="kg">{t.formUnitKg}</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="q-delivery" className={labelCls}>
          {t.formDelivery}
        </label>
        <input id="q-delivery" value={delivery} onChange={(e) => setDelivery(e.target.value)} className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="q-notes" className={labelCls}>
          {t.formNotes}
        </label>
        <textarea id="q-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={`${field} py-2`} />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={!ready} className="btn btn-whatsapp btn-lg disabled:opacity-50">
          {t.formSendWhatsApp}
        </button>
        <a
          href={ready ? `mailto:${cooperative.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}` : undefined}
          aria-disabled={!ready}
          className={`inline-flex min-h-11 items-center font-semibold underline underline-offset-4 ${ready ? "text-accent" : "pointer-events-none text-muted"}`}
        >
          {t.formSendEmail}
        </a>
        {!ready && <p className="text-sm text-muted">{t.formNeedName}</p>}
      </div>
    </form>
  );
}

export function QuoteForm({ lotCodes }: { lotCodes: string[] }) {
  return (
    <Suspense fallback={<div className="h-96" aria-hidden="true" />}>
      <Form lotCodes={lotCodes} />
    </Suspense>
  );
}
