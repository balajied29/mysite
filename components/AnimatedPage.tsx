import { ReactNode } from "react";

/** Fade-in done in CSS, so the page still shows if scripts fail or are slow. */
export default function AnimatedPage({ children }: { children: ReactNode }) {
  return <div className="rise">{children}</div>;
}
