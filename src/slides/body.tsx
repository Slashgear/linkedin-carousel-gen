import type { ReactNode } from "react";

/**
 * Part of a slide that grows or shrinks with the `fill` option: the header and the footer around
 * it keep their size. Without this option, it only displays its children.
 */
export function SlideBody({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
