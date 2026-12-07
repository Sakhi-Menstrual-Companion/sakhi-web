import { ArrowDownToLine } from "lucide-react";
import { Link } from "next-view-transitions";

import { cn } from "@/lib/utils";
import { DownloadModal } from "@/components/ui/download-modal";

import { appStoreLive, appStoreUrl, playStoreLive, playStoreUrl } from "@/lib/stores";

// Re-exported so existing imports of these from this file keep working.
export { appStoreUrl, playStoreUrl };

/**
 * The closing band, and the chips under it.
 *
 * Built to Karan's reference, altadaily.com, off its own markup: a black
 * section at `py-20 md:py-28` with a centred `text-3xl md:text-5xl`
 * headline, one line of `text-base text-white/60` under it, a filled pill
 * and an outlined pill stacked, then a second black section at
 * `py-10 md:py-16` holding a `flex-wrap justify-center gap-3` row of
 * `rounded-full px-8 py-4` chips.
 *
 * It lives in the root layout, directly above the footer, so it closes
 * every page rather than only the homepage, and a page never has to
 * remember to add it. A page should not render a second closing CTA of its
 * own: two of these back to back ask for the same thing twice.
 */

/** Which phones Sakhi is actually on, read off the flags rather than typed. */
const platformLine =
  appStoreLive && playStoreLive
    ? "On iPhone, Apple Watch and Android."
    : appStoreLive
      ? "On iPhone and Apple Watch."
      : playStoreLive
        ? "On Android."
        : "Coming soon to both stores.";

/* The reference asks "What's your style goal?" and sends every chip to its
   login. Sakhi asks the question a woman landing here actually has, and
   each chip goes to the page that answers it rather than to a sign-up. */
const entryPoints = [
  { label: "Understand my cycle", href: "/product#features" },
  { label: "I think I have PCOD", href: "/health" },
  { label: "My periods hurt too much", href: "/health" },
  { label: "Get ready for a doctor visit", href: "/product#features" },
  { label: "Help someone I love", href: "/product#features" },
];

/**
 * The reference's pill pair: a filled one, then an outlined one under it.
 *
 * Primary Pink on the filled one, which is `BRAND_PINK` and the app's own
 * CTA colour. White on it measures 3.89:1, so it is only ever used at 18px
 * and up, where WCAG's large-text bar is 3:1. The navbar's 13px Download
 * pill stays on Deep Pink for exactly that reason.
 */
export function StoreButtons({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return (
    <div className="flex flex-col items-center gap-y-4">
      <DownloadModal>
        <button
          type="button"
          className={cn(
            "flex cursor-pointer items-center gap-x-3 rounded-full bg-primary px-8 py-4 text-lg font-bold whitespace-nowrap text-white",
            "transition-colors duration-(--duration-fast) hover:bg-secondary"
          )}
        >
          <ArrowDownToLine className="size-8" strokeWidth={1.75} aria-hidden="true" />
          Download Sakhi
        </button>
      </DownloadModal>
      <Link
        href="/product"
        className={cn(
          "rounded-full border-2 px-8 py-4 text-lg font-bold no-underline transition-colors duration-(--duration-fast)",
          tone === "dark"
            ? "border-white text-white hover:bg-white hover:text-ink"
            : "border-ink text-ink hover:bg-ink hover:text-white"
        )}
      >
        See what it does
      </Link>
    </div>
  );
}

export function AppDownloadBand() {
  return (
    <>
      <section className="flex w-full flex-col items-center bg-ink px-4 py-20 md:py-28">
        <h2 className="mb-4 text-center text-3xl font-bold tracking-[-0.025em] text-white md:text-5xl">
          Your body already knows. Sakhi writes it down.
        </h2>
        <p className="mb-8 text-center text-base text-white/60 md:text-lg">
          Free, with no ads and nothing sold on. {platformLine}
        </p>
        <StoreButtons />
      </section>

      <section className="flex w-full flex-col items-center bg-ink py-10 max-md:px-4 md:py-16">
        <h2 className="mb-4 text-center text-2xl font-bold text-white md:text-3xl">
          What brought you here?
        </h2>
        <div className="mt-8 flex max-w-screen-lg flex-wrap justify-center gap-3">
          {entryPoints.map((e) => (
            <Link
              key={e.label}
              href={e.href}
              className="rounded-full bg-ink-raised px-8 py-4 text-center text-lg font-bold text-white no-underline transition-colors duration-(--duration-fast) hover:bg-ink-raised-hover md:text-xl"
            >
              {e.label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
