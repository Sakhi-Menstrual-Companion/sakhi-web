import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { Link } from "next-view-transitions";

import { DownloadModal } from "@/components/ui/download-modal";
import { softwareApplicationJsonLd } from "@/lib/structured-data";

/* The layout's own title/description are generic enough to fall back on
   safely for any page that skips this export, but the homepage is the page
   most likely to be the actual search result someone lands on, so it earns
   its own more specific pair rather than inheriting the site-wide default. */
export const metadata: Metadata = {
  title: "Sakhi - Period Tracker & Women's Health App for India",
  description:
    "Sakhi is a free period tracker and health companion built for Indian women. Track your cycle, log symptoms, ask Sakhi AI, and carry a doctor-ready report into every appointment. PCOD, PMS, and 16 conditions covered. Free on iPhone, Apple Watch and Android.",
  alternates: { canonical: "/" },
};

/* Imported rather than referenced by a /public path so the emitted filename
   carries a content hash. A fixed public URL is why a replaced image kept
   showing the old picture: nothing in the URL told any cache it had changed. */
import phoneCalendar from "@/assets/framed-calendar.png";
import phoneLog from "@/assets/framed-log.png";
import phoneAskSakhi from "@/assets/framed-ask-sakhi.png";
import photoOverhead from "@/assets/lifestyle-cycle-overhead.jpg";
import photoChat from "@/assets/lifestyle-sakhi-ai-chat.jpg";
import photoLivingRoom from "@/assets/lifestyle-living-room.jpg";
import photoTrain from "@/assets/offline-train.jpg";

/*
 * THE LAYOUT.
 *
 * Karan's reference is altadaily.com, and this page is built to its measured
 * geometry rather than to an impression of it. Every section was read off
 * the live page in a headless browser at 1440px: box heights, paddings,
 * gaps, font sizes, line heights and the breakpoint each utility sits at.
 * The reference's own section heights, which this page reproduces:
 *
 *   nav           96    py-4 around a 64px pill, max-w-screen-lg
 *   hero         1388   pt-20, 468 of copy, then an 808 tall 400-wide media
 *   light band    857   py-36, a 146 text block, gap-y-[70px], a 353 strip
 *   how it works 1121   pt-0 pb-24, eyebrow + gap-y-4 + two 985 cards
 *   explore       690   pt-20, eyebrow + heading + a 482 two-by-two grid
 *   closing CTA   492   py-28, 48/18 type, two stacked 64px pills
 *   chips         344   py-16, a 30px heading and a 132 two-row chip block
 *   footer        270   pt-20 pb-6, a 116 row, a rule, a 50 row
 *
 * Three things are deliberately NOT copied, and each is a Sakhi constraint
 * rather than a shortcut.
 *
 *   The typeface. Theirs is NB International Pro, licensed and served from
 *   their own CDN, used at font-medium (500) almost everywhere. Sakhi's is
 *   Lato, which the app bundles and which ships 300/400/700 and no 500, so
 *   headings here are 700. Sizes, line heights and line breaks are theirs;
 *   only the weight differs, and because every heading has a fixed line
 *   height or an explicit break, no box changes height because of it.
 *
 *   The awards row. They run six laurel wreaths as one 1024x353 image:
 *   TIME, CFDA, Vogue, GMA. Sakhi has one real credential, the Apple
 *   success story, and the rule in this repo is that an unverified claim
 *   does not go on a marketing page. The same 1024x353 box holds six plain
 *   facts instead, each of them checkable.
 *
 *   The media. Theirs is video throughout. Sakhi's are the app's real
 *   screens and the photography already in src/assets, dropped into boxes
 *   of exactly the reference's dimensions.
 *
 * Colour is Sakhi's throughout, and the black is not a substitution: the
 * app's own dark background is BRAND_BG_DARK, pure #000000. See the token
 * layer in globals.css, where every value names the app token it came from.
 */

/* ---------------------------------------------------------------- content */

/* Where the reference puts six award wreaths. Every line here is a fact
   something in the repo can back: the Apple page is live, the store flags
   in src/lib/stores.ts are checked, and sixteen is the count on /health. */
const credentials = [
  { value: "16", label: "conditions tracked, from PCOD to anemia" },
  { value: "₹0", label: "free, with no ads and nothing sold on" },
  { value: "3", label: "platforms: iPhone, Apple Watch, Android" },
  { value: "Apple", label: "featured in its College Students stories" },
  { value: "India", label: "made here, for the women who live here" },
  { value: "Offline", label: "logging works with no signal at all" },
];

/* Two cards, and the second title is written to run to two lines at
   md:text-3xl inside a 416px column, because that is what sets the card
   height on the reference and so what sets it here. */
const howItWorks = [
  {
    title: "Log a day in one tap",
    body: "Flow, cramps, mood, medication. Enough for an ordinary day, and skippable on the harder ones.",
    image: phoneLog,
    alt: "Logging a day in Sakhi: flow intensity, then symptoms such as cramps, acne and headache",
  },
  {
    title: "Ask what you would never type into Google",
    body: "Sakhi AI answers from her own months of logs, explains what it sees, and never diagnoses.",
    image: phoneAskSakhi,
    alt: "Ask Sakhi answering a question about working out during a period, using her own cycle history",
  },
];

const explore = [
  {
    title: "Sixteen conditions",
    body: "PCOD, endometriosis, PMDD, fibroids, anemia and eleven more, tracked beside the cycle",
    image: photoOverhead,
    alt: "A cycle journal, a calendar and a cup of tea laid out on a table from above",
  },
  {
    title: "Ask Sakhi anything",
    body: "An answer that reads her own history first, in plain words, with no diagnosis attached",
    image: photoChat,
    alt: "A young Indian woman typing a question into Sakhi on her phone",
  },
  {
    title: "Be Her Sakhi",
    body: "One trusted person can understand her better, only if and when she decides to share",
    image: photoLivingRoom,
    alt: "Two Indian women sitting together on a living room floor, mid conversation",
  },
  {
    title: "Works with no signal",
    body: "Logging, predictions and the report all work offline. Her history is on her device first",
    image: photoTrain,
    alt: "A woman using her phone by the window of a moving Indian train",
  },
];

/* ------------------------------------------------------------------- page */

export default function HomePage() {
  return (
    <div className="bg-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationJsonLd) }}
      />

      <Hero />
      <LightBand />
      <HowItWorks />
      <Explore />

      {/* The closing CTA and the chips under it live in `AppDownloadBand`,
          which the root layout renders once above the footer. That is the
          reference's own bottom, and keeping it there means every page on
          this site ends the way the homepage does rather than only this
          one. Nothing is added here. */}
    </div>
  );
}

/* ------------------------------------------------------------------- hero */

/**
 * The reference's pill pair: a filled one, then an outlined one under it.
 *
 * `px-8 py-6` in the hero and `px-8 py-4` in the closing band, which is the
 * reference's own split. The filled one carries a 32px glyph beside the
 * label, and that glyph is what makes both pills 80px tall rather than 76 in
 * the hero: it is load-bearing, not decoration.
 */
function HeroButtons() {
  return (
    <span className="flex w-full flex-col items-center justify-center gap-y-4">
      <DownloadModal>
        <button
          type="button"
          /* Primary Pink, which is BRAND_PINK and the app's own CTA colour.
             White on it measures 3.89:1, so it is used only at 18px and up,
             where WCAG's large-text bar is 3:1. The nav's 13px Download pill
             stays on Deep Pink for the same reason. */
          className="flex cursor-pointer items-center gap-x-3 rounded-full bg-primary px-8 py-6 text-lg font-bold whitespace-nowrap text-white transition-colors duration-(--duration-fast) hover:bg-secondary md:text-xl"
        >
          <ArrowDownToLine className="size-8" strokeWidth={1.75} aria-hidden="true" />
          Download Sakhi
        </button>
      </DownloadModal>
      <Link
        href="/product"
        className="rounded-full border-2 border-white px-8 py-6 text-lg font-bold text-white no-underline transition-colors duration-(--duration-fast) hover:bg-white hover:text-ink md:text-xl"
      >
        See what it does
      </Link>
    </span>
  );
}

function Hero() {
  return (
    <section className="relative z-10 flex w-full flex-col items-center overflow-hidden bg-ink pt-8 md:justify-center md:pt-20">
      <span className="flex h-full w-full flex-col items-center pt-8 max-md:px-5">
        <div className="mx-auto flex w-full max-w-screen-lg flex-col items-center">
          <h1 className="mb-6 text-center text-[50px] leading-none font-bold tracking-[-0.03em] text-white md:text-[100px] md:leading-none">
            Know your
            <br /> own body
          </h1>

          <p className="mb-6 text-left text-lg text-white/60 md:mb-10 md:text-center md:text-xl">
            The health companion for Indian women
          </p>

          <HeroButtons />
        </div>

        {/* The reference's media block exactly: full width below md, then a
            400px column centred, in a 400x808 box. Theirs is a video of the
            app; this is the app's real home screen on day two of a period,
            `object-contain` inside the same box so nothing is cropped. */}
        <span className="relative mx-auto w-full max-w-screen-2xl">
          <div className="w-full md:mx-auto md:max-w-[400px]">
            <Image
              src={phoneCalendar}
              alt="Sakhi's home screen on day 2 of a period, with the September calendar open underneath"
              priority
              quality={95}
              className="aspect-[400/808] h-auto w-full object-contain select-none"
              sizes="(min-width: 768px) 400px, 100vw"
            />
          </div>
        </span>
      </span>
    </section>
  );
}

/* ------------------------------------------------------------- light band */

function LightBand() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-y-[70px] bg-background-shell py-20 max-md:px-4 md:py-36">
      <div className="flex w-full max-w-screen-lg flex-col gap-y-3">
        <p className="text-base font-bold tracking-wide text-foreground/60 uppercase">
          Featured by Apple
        </p>
        <p className="text-left text-2xl leading-[1.25] font-bold text-foreground md:text-3xl md:leading-[1.25]">
          Understand what your body has been telling you
        </p>
        {/* Two lines at md, which is what the reference's paragraph runs to
            and so what keeps this block 146px tall. */}
        <p className="mt-1 text-base leading-relaxed text-foreground/80 md:text-lg md:leading-7">
          Sakhi is a free period tracker for Indian women: her cycle, her symptoms, sixteen
          conditions and an AI that reads her own history, in one calm place.
        </p>
      </div>

      {/* The reference's 1024x353 awards strip. Six facts in the same box,
          three across, rather than six wreaths. */}
      <div className="grid w-full max-w-screen-lg grid-cols-2 place-content-center gap-x-6 gap-y-10 md:h-[353px] md:grid-cols-3 md:gap-x-10">
        {credentials.map((c) => (
          <div key={c.label} className="flex flex-col items-center text-center">
            <span className="text-4xl leading-none font-bold tracking-[-0.03em] text-secondary md:text-5xl">
              {c.value}
            </span>
            <span className="mt-3 max-w-[22ch] text-base leading-tight text-foreground/70">
              {c.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------- how it works */

/**
 * Its own section on the reference, not part of the band above it: the light
 * colour runs straight through, but the padding is `py-4 md:pb-24 md:pt-0`,
 * which is why there is no gap between the strip and these cards.
 */
function HowItWorks() {
  return (
    <section className="w-full bg-background-shell py-4 md:pt-0 md:pb-24">
      <div className="mx-auto flex max-w-screen-lg flex-col gap-y-4">
        <p className="text-base font-bold tracking-wide text-foreground/60 uppercase max-md:pl-4">
          How it works
        </p>
        <div className="flex w-full flex-col gap-y-4 max-md:px-4 md:grid md:grid-cols-2 md:gap-x-8">
          {howItWorks.map((card) => (
            <div
              key={card.title}
              className="flex w-full flex-col overflow-hidden rounded-3xl bg-accent pt-6 md:pt-10"
            >
              <div className="px-6 md:px-10">
                <h2 className="text-2xl font-bold text-foreground md:text-3xl">{card.title}</h2>
                <p className="mt-2 text-base leading-tight text-foreground/80">{card.body}</p>
              </div>
              {/* `mt-auto` pins the media to the bottom of the card, so the
                  shorter card's extra space opens above the phone rather
                  than below it. The box is the reference's 464x825. */}
              <div className="mt-auto aspect-[496/825] w-full min-h-0 overflow-hidden md:px-4">
                <Image
                  src={card.image}
                  alt={card.alt}
                  className="h-full w-full object-contain object-bottom select-none"
                  sizes="(min-width: 768px) 464px, 100vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- explore */

function Explore() {
  return (
    <div className="flex w-full justify-center bg-ink pt-12 md:pt-20">
      <div className="mx-auto flex w-full max-w-screen-lg flex-col">
        <p className="mb-3 text-left text-base font-bold tracking-wide text-white/60 uppercase max-md:pl-4">
          Explore Sakhi
        </p>
        <p className="mb-10 w-full px-4 text-2xl font-bold text-white md:mb-14 md:px-0 md:text-3xl">
          More of what Sakhi does for her
        </p>

        <div className="flex w-full flex-col gap-8 max-md:px-4 md:grid md:grid-cols-2">
          {explore.map((item) => (
            <div key={item.title} className="flex w-full items-center gap-x-3">
              {/* 150 square, 225 from md. Square corners, like the
                  reference: these sit directly on the black. */}
              <div className="relative size-[150px] shrink-0 overflow-hidden md:size-[225px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 225px, 150px"
                />
              </div>
              <div className="flex flex-1 flex-col gap-y-2 max-md:pr-4">
                <h2 className="text-lg font-bold text-white md:text-2xl">{item.title}</h2>
                <p className="text-base text-white/80">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
