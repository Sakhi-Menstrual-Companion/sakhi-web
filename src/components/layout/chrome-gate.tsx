"use client";

import { usePathname } from "next/navigation";

/**
 * Hides the site's own navbar, closing band and footer on /replica.
 *
 * /replica is a throwaway fidelity harness: a straight rebuild of the
 * reference Karan gave (altadaily.com), with its own copy and media, used
 * only to prove the layout code reproduces it before the Sakhi theme and
 * content go on top. It has to render without this site's chrome around it
 * or the comparison is meaningless.
 *
 * The root layout is a server component and cannot read the path, so this
 * one-line client wrapper does it. Delete this file and the three usages in
 * layout.tsx together with src/app/replica when the replica has served its
 * purpose.
 */
export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/replica")) return null;
  return <>{children}</>;
}
