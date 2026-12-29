import Link from "next/link";
import type { ReactNode } from "react";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav className="container crumbs" aria-label="Main">
        <Link href="/">Balajied Sungoh</Link>
        <Link href="/blog">Experiments</Link>
      </nav>
      {children}
    </>
  );
}
