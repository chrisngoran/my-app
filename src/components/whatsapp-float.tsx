"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useStore } from "@/components/store-provider";
import { cooperative } from "@/lib/data";
import { getT } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";

/** Pages that already lead with their own order or sign-in action. */
const HIDDEN = ["/buy", "/order", "/cart", "/account", "/staff", "/portal", "/farmer", "/track"];

function Float() {
  const pathname = usePathname() ?? "";
  const { lang } = useStore();
  if (HIDDEN.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return (
    <a
      href={whatsappLink(`Hello ${cooperative.shortName}, I would like a quote for green coffee.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-whatsapp anim-enter fixed right-4 z-40 gap-2 rounded-full px-5 shadow-[var(--shadow-float)] print:hidden md:hidden"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
        <path d="M16.6 14.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z" />
      </svg>
      {getT(lang).quoteOnWhatsApp}
    </a>
  );
}

/** A WhatsApp order button that stays in reach on phones, the way most customers buy. */
export function WhatsAppFloat() {
  return (
    <Suspense fallback={null}>
      <Float />
    </Suspense>
  );
}
