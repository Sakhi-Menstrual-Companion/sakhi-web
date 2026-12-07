"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Apple's scroll reveal: each direct child fades up four pixels from above
 * over 320ms, 80ms apart. The metrics, and why they are so small, are
 * documented beside `.ap-reveal` in globals.css.
 *
 * This is the quiet sibling of `AnimatedSection`, not a replacement for it.
 * That one moves the whole block 20px from below over 560ms and is what
 * every other page uses; this one is scoped to the homepage. Keeping two is
 * deliberate — merging them would either slow Apple's register down or
 * speed the rest of the site up, and both were chosen on purpose.
 *
 * The observer logic is the same proven shape as `AnimatedSection`'s, for
 * the same three reasons: anything already on screen at mount is shown at
 * once (deep links, restored scroll positions, a fast fling past the
 * element), a browser with no `IntersectionObserver` shows it rather than
 * waiting forever, and the hidden state itself lives in CSS behind
 * `.js-reveal` so a reader without JS never sees a blank page.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  /** `rapid` is Apple's 20ms stagger, for a row that should read as one gesture. */
  pace = "group",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  pace?: "group" | "rapid";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = () => el.classList.add("is-revealed");

    if (el.getBoundingClientRect().top < window.innerHeight) {
      reveal();
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("ap-reveal", pace === "rapid" && "ap-reveal-rapid", className)}
    >
      {children}
    </Tag>
  );
}
