"use client";

// Shows the current year in the visitor's browser, so the footer moves from
// 2026 to 2027 by itself on 1 January. No yearly edit is needed.
export default function Year() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
