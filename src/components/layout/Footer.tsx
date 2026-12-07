import { Link } from "next-view-transitions";
import SakhiLogo from "@/components/ui/SakhiLogo";

// /features, /story, /vision, /team, /contributors, /contribute, /brand and
// /press are now sections of /product, /about and /resources (next.config.ts
// redirects the old paths), so the footer points straight at the merged
// pages and their anchors instead of a page that no longer exists. /health
// is its own route again (src/app/health/page.tsx), not an anchor.
const productLinks = [
  { label: "Features", href: "/product#features" },
  { label: "Health Library", href: "/health" },
];

// The three /about anchors (Our Story, Vision & Roadmap, Team) are pulled
// for now along with the nav link, so the page is not reachable from anywhere
// on the site while it is meant to stay unlisted. Leaving them here would
// have handed crawlers the exact internal links the noindex is there to
// avoid. Restore them together with the Navbar entry.

// Instagram, Twitter / X and LinkedIn were here as href="#", three links that went nowhere.
// No verified Sakhi profile URL exists in the repo or in 01-HQ, so they are out until
// Karan gives the real ones. Put each back with its real address.
const companyLinks = [
  { label: "Join Us", href: "/resources#contribute" },
  { label: "contact@teamsakhi.com", href: "mailto:contact@teamsakhi.com" },
];

// Three, not the reference's two. "Delete my account" has to be reachable
// from the site for Play's data-deletion rule, and the footer is where a
// reader looks for it, so this one column runs a line taller than the
// reference's does.
const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Delete my account", href: "/delete-account" },
];

/* One treatment for every link in here. White on the black footer, dropping
   to white/60 on hover, with no underline behind it: a footer is a dense
   grid of links and underlining on hover made the row jump. */
const linkClass =
  "text-base leading-6 text-white no-underline transition-colors duration-(--duration-fast) hover:text-white/60";

function LinkColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-y-1">
      <h2 className="mb-3 text-base text-white/60 max-md:mb-1">{heading}</h2>
      {/* The anchors are the flex items themselves. They used to be wrapped
          in a `span` each, and that wrapper inherited the body's 1.6 line
          height, making every row 26px instead of the 24 the link's own
          `leading-6` gives it. */}
      {links.map((link) =>
        link.href.startsWith("mailto:") ? (
          <a key={link.label} href={link.href} className={linkClass}>
            {link.label}
          </a>
        ) : (
          <Link key={link.label} href={link.href} className={linkClass}>
            {link.label}
          </Link>
        )
      )}
    </div>
  );
}

/**
 * The footer, built to the reference's measured geometry: `pt-20 pb-6` on
 * black, `divide-y divide-white/40` drawing the single rule, a
 * `max-w-screen-lg` row that puts the mark on the left and the link columns
 * on the right with `pb-6`, then a `pt-6` row carrying one line of `text-xs`
 * type on the left and a second item on the right.
 *
 * Two departures from the reference, both forced rather than chosen.
 *
 * It runs three link columns where the reference runs one. Theirs is a
 * product with a sign-in behind it, so its footer only has to carry Privacy
 * and Terms; this site's other pages are reachable from here and nowhere
 * else once the nav is down to two links, and dropping them would strand
 * /resources entirely. The row geometry is the reference's either way: one
 * `justify-between` row at `max-w-screen-lg`.
 *
 * The right-hand side of the bottom row is the copyright, not social marks.
 * There is no verified Sakhi profile URL anywhere in this repo or in 01-HQ,
 * and three icons linking to `#` is what used to be here.
 *
 * It renders on the server. It used to be a client component purely so that
 * twelve links could each carry `onMouseEnter`/`onMouseLeave` handlers that
 * set a colour in JS, which is a CSS hover.
 */
export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center justify-center divide-y divide-white/40 bg-ink pt-20 pb-6 max-md:px-4">
      <div className="flex w-full max-w-screen-lg justify-between pb-6 max-md:flex-col max-md:gap-y-6">
        <Link href="/" aria-label="Sakhi home" className="inline-flex items-start no-underline">
          <SakhiLogo size={22} tone="light" />
        </Link>

        <div className="flex flex-wrap gap-x-16 gap-y-10">
          <LinkColumn heading="Product" links={productLinks} />
          <LinkColumn heading="Company" links={companyLinks} />
          <LinkColumn heading="Legal" links={legalLinks} />
        </div>
      </div>

      <span className="flex w-full max-w-screen-lg items-center justify-between pt-6 max-md:flex-col max-md:items-start max-md:gap-y-2">
        {/* The flag carries no meaning the sentence has not already given,
            so it is aria-hidden and the line still reads "Made with love in
            India" to a screen reader rather than "India flag". */}
        <p className="text-xs font-light text-white">
          Made with <span className="text-primary-soft">love</span> in India{" "}
          <span aria-hidden="true">🇮🇳</span>
        </p>
        <p className="text-xs font-light text-white/50">
          &copy; {new Date().getFullYear()} Sakhi. All rights reserved.
        </p>
      </span>
    </footer>
  );
}
