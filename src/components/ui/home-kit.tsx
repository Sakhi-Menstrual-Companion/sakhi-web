import { ArrowRight } from "lucide-react";
import { Link } from "next-view-transitions";

import { cn } from "@/lib/utils";

/**
 * The homepage's primitives, built on the app's own design system.
 *
 * Every measurement in here is a token the Sakhi app already owns, and the
 * token layer in globals.css says where each one came from. The short
 * version:
 *
 *   radius    `rounded-glass` 24 (DS.Radius.glassCard) for anything that
 *             reads as a panel, `rounded-card` 12 (systemCard) for a plain
 *             card, `rounded-badge` 10 (iconBadge) for an icon well.
 *   spacing   the 4pt grid, and the app's named slots: `p-card-v` 20,
 *             `px-card-h` 18, `gap-between-cards` 12.
 *   type      DS.Typography's roles, `text-h2` down to `text-caption`, all
 *             bold on titles because every title role in the app is bold.
 *   colour    groupF for the brand, groupA for the resting surfaces, and the
 *             four phase bundles for anything that needs to be a colour
 *             other than pink.
 *
 * The page uses the app's palette rather than a web approximation of it,
 * which is the whole point: someone who has the app open should recognise
 * this page as the same product.
 */

/* ------------------------------------------------------------------- type */

/** The small uppercase label above a heading, with a short rule in front. */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-label flex items-center gap-2.5 uppercase",
        tone === "dark" ? "text-white/60" : "text-rose-deep",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-px w-5 shrink-0", tone === "dark" ? "bg-white/35" : "bg-rose-soft")}
      />
      {children}
    </p>
  );
}

/**
 * The marker highlight behind a word.
 *
 * A background on the inline text itself, not a pseudo-element block, so it
 * follows the word across a line break instead of leaving a rectangle
 * stranded on the first line. `box-decoration-clone` is what makes the
 * padding and the rounding repeat on the second line rather than being
 * split between the two. The fill is the app's own card fill.
 */
export function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-badge box-decoration-clone bg-accent px-[0.1em] py-[0.02em] text-plum">
      {children}
    </span>
  );
}

/* --------------------------------------------------------------- surfaces */

/**
 * A page band.
 *
 * `phase` is the app's own screen background for the follicular and luteal
 * weeks, which is most of a month: a three-stop wash from bgTop through
 * bgMid to bgBot. It is `dsBackground(.pink)` in the app, and it is what
 * makes the top of this page read as Sakhi rather than as white.
 */
export function Band({
  tone = "white",
  id,
  className,
  children,
}: {
  tone?: "white" | "shell" | "tint" | "phase" | "ink";
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "px-5 py-xxxl sm:px-8 sm:py-[72px] lg:py-[96px]",
        tone === "white" && "bg-background text-foreground",
        tone === "shell" && "bg-background-shell text-foreground",
        tone === "tint" && "bg-tint text-foreground",
        tone === "phase" && "phase-ground text-foreground",
        tone === "ink" && "bg-ink text-white",
        className
      )}
    >
      {children}
    </section>
  );
}

/**
 * A card.
 *
 * 24 by default, which is DS.Radius.glassCard, the radius the app gives the
 * cards on its own home screen. `card` drops to 12 (systemCard) for the
 * smaller, denser cards where 24 reads as a bubble.
 */
export function Card({
  tone = "white",
  radius = "glass",
  className,
  children,
}: {
  tone?: "white" | "shell" | "tint" | "accent" | "accent-soft" | "button" | "ink";
  radius?: "glass" | "card";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden",
        radius === "glass" ? "rounded-glass" : "rounded-card",
        tone === "white" && "bg-card text-foreground",
        tone === "shell" && "bg-background-shell text-foreground",
        tone === "tint" && "bg-tint text-foreground",
        tone === "accent" && "bg-accent text-foreground",
        tone === "accent-soft" && "bg-accent-soft text-foreground",
        tone === "button" && "bg-button-fill text-foreground",
        tone === "ink" && "bg-ink-raised text-white",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * The icon well. 10pt corners, which is DS.Radius.iconBadge, rather than a
 * circle: a rounded square badge is what the app actually draws.
 */
export function IconBadge({
  children,
  size = "md",
  tone = "brand",
  className,
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  tone?: "brand" | "white" | "plum";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-badge inline-flex shrink-0 items-center justify-center",
        size === "lg" && "size-12 [&_svg]:size-[22px]",
        size === "md" && "size-10 [&_svg]:size-[18px]",
        size === "sm" && "size-7 [&_svg]:size-[15px]",
        tone === "brand" && "bg-button-fill text-secondary",
        tone === "white" && "bg-white text-secondary",
        tone === "plum" && "bg-plum text-white",
        className
      )}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ links */

/** Text, then an arrow that steps forward on hover. No underline until then. */
export function ArrowLink({
  href,
  children,
  tone = "light",
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const external = href.startsWith("http");
  const inner = (
    <>
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-300 ease-(--ease-out-soft) group-hover/arrow:translate-x-1"
        aria-hidden="true"
      />
    </>
  );
  const classes = cn(
    "group/arrow text-h4 inline-flex items-center gap-2 no-underline underline-offset-[3px] hover:underline",
    tone === "dark" ? "text-primary-soft" : "text-secondary",
    className
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/* ------------------------------------------------------- floating detail */

/**
 * One of the small cards that overlap the hero's phone.
 *
 * White rather than frosted glass. A `backdrop-blur` card over a product
 * shot is the single most copied hero detail there is, and over a busy
 * screen it turns the label inside it to mush; a solid white card with a
 * soft, plum-tinted shadow says the same thing and stays readable.
 */
export function FloatCard({
  icon,
  label,
  value,
  className,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-card shadow-card py-s pr-ml pl-s flex items-center gap-3 bg-white",
        className
      )}
    >
      <IconBadge size="sm">{icon}</IconBadge>
      <span className="block">
        <span className="text-label block text-muted-foreground uppercase">{label}</span>
        <span className="text-h4 mt-0.5 block text-foreground">{value}</span>
      </span>
    </div>
  );
}
